/**
 * CTU-Daanbantayan University ID OCR & Verification Module
 * Validates uploaded/captured CTU-DB ID cards against user-provided details.
 */

const TESSERACT_CDN = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
let tesseractLoadPromise = null;

/**
 * Lazily load Tesseract.js from CDN once for client-side OCR scanning.
 */
export const loadTesseractOcr = () => {
    if (typeof window === 'undefined') return Promise.resolve(null);
    if (window.Tesseract?.recognize) return Promise.resolve(window.Tesseract);
    if (tesseractLoadPromise) return tesseractLoadPromise;

    tesseractLoadPromise = new Promise((resolve) => {
        const existing = document.querySelector(`script[src="${TESSERACT_CDN}"]`);
        if (existing) {
            existing.addEventListener('load', () => resolve(window.Tesseract || null), { once: true });
            existing.addEventListener('error', () => resolve(null), { once: true });
            setTimeout(() => resolve(window.Tesseract || null), 8000);
            return;
        }
        const script = document.createElement('script');
        script.src = TESSERACT_CDN;
        script.async = true;
        script.onload = () => resolve(window.Tesseract || null);
        script.onerror = () => resolve(null);
        document.head.appendChild(script);
    });
    return tesseractLoadPromise;
};

/**
 * Load an image File or DataURL into an HTMLImageElement.
 */
const loadImageElement = (source) => new Promise((resolve, reject) => {
    const readSrc = (src) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('Could not read the selected ID card image.'));
        img.src = src;
    };
    if (typeof source === 'string') {
        readSrc(source);
        return;
    }
    if (source && typeof FileReader !== 'undefined') {
        const reader = new FileReader();
        reader.onload = () => readSrc(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read the ID image file.'));
        reader.readAsDataURL(source);
        return;
    }
    reject(new Error('Unsupported ID card image source.'));
});

/**
 * Compress an ID card photo into a crisp JPEG data URL for OCR and Firestore preview.
 */
export const compressIdCardImage = async (source, maxWidth = 960, quality = 0.8) => {
    const img = await loadImageElement(source);
    const scale = img.width > maxWidth ? (maxWidth / img.width) : 1;
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    // (2026-07-13) Keep compressed ID image under 420KB for Firestore 1MB limit; was unbounded
    let out = canvas.toDataURL('image/jpeg', quality);
    if (out.length > 420000) out = canvas.toDataURL('image/jpeg', 0.6);
    if (out.length > 420000) out = canvas.toDataURL('image/jpeg', 0.42);
    return out;
};

/**
 * Create a high-contrast grayscale canvas copy to improve OCR on laminated ID photos.
 */
const buildContrastOcrDataUrl = async (dataUrl) => {
    const img = await loadImageElement(dataUrl);
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = imgData.data;
    const contrast = 1.45;
    const intercept = 128 * (1 - contrast);
    for (let i = 0; i < d.length; i += 4) {
        const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        const boosted = Math.max(0, Math.min(255, gray * contrast + intercept));
        d[i] = d[i + 1] = d[i + 2] = boosted;
    }
    ctx.putImageData(imgData, 0, 0);
    return canvas.toDataURL('image/jpeg', 0.9);
};

const normalizeUpper = (value) => String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();

const levenshtein = (a, b) => {
    const m = a.length;
    const n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        }
    }
    return dp[m][n];
};

const extractCandidateIdNumbers = (normalizedText) => {
    const found = new Set();
    const compact = normalizedText.replace(/[Oo]/g, '0').replace(/[Il|]/g, '1');
    const runs = normalizedText.match(/\b[\dOIl|\-\s]{7,13}\b/gi) || [];
    for (const run of runs) {
        const digits = run.replace(/[Oo]/g, '0').replace(/[Il|]/g, '1').replace(/\D/g, '');
        if (digits.length === 7) found.add(digits);
    }
    const pureDigits = compact.match(/\d{7}/g) || [];
    for (const d of pureDigits) found.add(d);
    return Array.from(found);
};

const tokenMatchesOcr = (token, ocrWords, normalizedOcr) => {
    if (!token) return false;
    if (normalizedOcr.includes(token)) return true;
    if (token.length < 4) return ocrWords.includes(token);
    const maxDist = token.length >= 6 ? 2 : 1;
    return ocrWords.some((word) => Math.abs(word.length - token.length) <= maxDist && levenshtein(token, word) <= maxDist);
};

/**
 * Evaluate extracted OCR text against user-supplied ID number, full name, and CTU-DB markings.
 */
export const verifyCtuIdText = ({ ocrText = '', idNumber = '', fullName = '', role = 'student' }) => {
    const cleanId = String(idNumber || '').replace(/\D/g, '').slice(0, 7);
    const normalizedOcr = normalizeUpper(ocrText).replace(/\s+/g, ' ').trim();
    const alphaNumericOcr = normalizedOcr.replace(/[^A-Z0-9\s]/g, ' ');
    const ocrWords = alphaNumericOcr.split(/\s+/).filter(Boolean);

    // 1. Check CTU-Daanbantayan campus / university markings
    const ctuPatterns = [
        /CEBU\s+TECHNOLOGICAL/,
        /TECHNOLOGICAL\s+UNIVERSITY/,
        /\bCTU\b/,
        /CTU[\s-]*DB/,
        /DAANBANTAYAN/,
        /\bREPUBLIC\s+OF\s+THE\s+PHILIPPINES\b.*\bUNIVERSITY\b/
    ];
    const ctuBrandingMatch = ctuPatterns.some((re) => re.test(alphaNumericOcr))
        || (ocrWords.some((w) => levenshtein(w, 'DAANBANTAYAN') <= 2))
        || (ocrWords.some((w) => levenshtein(w, 'TECHNOLOGICAL') <= 2));

    // 2. Check 7-digit ID number match
    const detectedIds = extractCandidateIdNumbers(normalizedOcr);
    const compressedDigits = normalizedOcr.replace(/[Oo]/g, '0').replace(/[Il|]/g, '1').replace(/[^0-9]/g, '');
    const idNumberMatch = Boolean(cleanId.length === 7 && (detectedIds.includes(cleanId) || compressedDigits.includes(cleanId)));

    // 3. Check full name tokens against OCR text (ignoring 1-char middle initials & suffixes)
    const ignoredSuffixes = new Set(['JR', 'SR', 'II', 'III', 'IV', 'V']);
    const nameTokens = normalizeUpper(fullName)
        .replace(/[^A-Z\s]/g, ' ')
        .split(/\s+/)
        .filter((t) => t.length >= 2 && !ignoredSuffixes.has(t));

    const matchedTokens = nameTokens.filter((token) => tokenMatchesOcr(token, ocrWords, alphaNumericOcr));
    const lastToken = nameTokens.length ? nameTokens[nameTokens.length - 1] : '';
    const firstTokens = nameTokens.length > 1 ? nameTokens.slice(0, -1) : nameTokens;
    const lastNameMatched = lastToken ? tokenMatchesOcr(lastToken, ocrWords, alphaNumericOcr) : false;
    const firstNameMatched = firstTokens.some((t) => tokenMatchesOcr(t, ocrWords, alphaNumericOcr));
    const tokenRatio = nameTokens.length ? (matchedTokens.length / nameTokens.length) : 0;
    const nameMatch = nameTokens.length >= 2
        ? (lastNameMatched && firstNameMatched && tokenRatio >= 0.5)
        : (nameTokens.length === 1 && matchedTokens.length === 1);

    // 4. Role clue inspection (warning only, does not hard-block when student/staff cards vary)
    const normRole = String(role || 'student').toLowerCase();
    const hasStaffKeyword = /\b(FACULTY|STAFF|EMPLOYEE|INSTRUCTOR|PERSONNEL)\b/.test(alphaNumericOcr);
    const hasStudentKeyword = /\b(STUDENT|BSIT|BSBA|BEED|BSED|BSHM|BTLED|BSIE|BSMB)\b/.test(alphaNumericOcr);
    const roleHintConflict = (normRole === 'student' && hasStaffKeyword && !hasStudentKeyword)
        || (normRole === 'staff' && hasStudentKeyword && !hasStaffKeyword);

    const passedChecks = [ctuBrandingMatch, idNumberMatch, nameMatch].filter(Boolean).length;
    const matchScore = Math.round((passedChecks / 3) * 100);
    const passed = ctuBrandingMatch && idNumberMatch && nameMatch;

    const failureReasons = [];
    if (!ctuBrandingMatch) {
        failureReasons.push('No CTU / Cebu Technological University - Daanbantayan markings were detected on this ID image.');
    }
    if (!idNumberMatch) {
        if (detectedIds.length) {
            failureReasons.push(`ID number ${cleanId || '(missing)'} does not match the ID number read from the card (${detectedIds.join(', ')}).`);
        } else {
            failureReasons.push(`Could not find your 7-digit ID number (${cleanId || 'missing'}) on the ID card image.`);
        }
    }
    if (!nameMatch) {
        failureReasons.push('The full name you entered does not match the name printed on the ID card.');
    }
    if (roleHintConflict) {
        failureReasons.push(`The card text looks like a ${normRole === 'student' ? 'Staff/Faculty' : 'Student'} ID rather than a ${normRole} ID.`);
    }

    return {
        passed,
        matchScore,
        checks: {
            ctuBranding: ctuBrandingMatch,
            idNumberMatch,
            nameMatch,
            roleHintConflict
        },
        detectedIds,
        matchedTokens,
        totalNameTokens: nameTokens.length,
        ocrSnippet: normalizedOcr.slice(0, 420),
        failureReasons
    };
};

/**
 * Scan an uploaded/captured ID image with Tesseract OCR and verify all user details.
 */
export const runCtuIdVerification = async ({ fileOrDataUrl, idNumber, fullName, role = 'student', onProgress = null }) => {
    if (!fileOrDataUrl) {
        return {
            ok: false,
            ocrAvailable: true,
            status: 'unverified',
            matchScore: 0,
            checks: { ctuBranding: false, idNumberMatch: false, nameMatch: false, roleHintConflict: false },
            detectedIds: [],
            ocrSnippet: '',
            failureReasons: ['Please upload or capture a clear photo of your CTU-DB ID card.']
        };
    }

    const ocrImage = await compressIdCardImage(fileOrDataUrl, 1100, 0.86);
    const previewImage = await compressIdCardImage(ocrImage, 640, 0.72);
    const Tesseract = await loadTesseractOcr();

    if (!Tesseract?.recognize) {
        return {
            ok: false,
            ocrAvailable: false,
            status: 'pending_review',
            matchScore: 0,
            checks: { ctuBranding: false, idNumberMatch: false, nameMatch: false, roleHintConflict: false },
            detectedIds: [],
            ocrText: '',
            ocrSnippet: '',
            compressedImage: previewImage,
            failureReasons: ['OCR scanner could not load offline. Your ID was saved for Admin manual verification.']
        };
    }

    const recognizeWithTimeout = (imgSrc, weightOffset = 0, weightSpan = 1) => Promise.race([
        Tesseract.recognize(imgSrc, 'eng', {
            logger: (msg) => {
                if (typeof onProgress === 'function' && msg?.status === 'recognizing text') {
                    const pct = Math.min(99, Math.round((weightOffset + (msg.progress || 0) * weightSpan) * 100));
                    onProgress(pct);
                }
            }
        }),
        new Promise((_, reject) => setTimeout(() => reject(new Error('OCR scan timed out')), 28000))
    ]);

    try {
        const pass1 = await recognizeWithTimeout(ocrImage, 0, 0.7);
        const text1 = pass1?.data?.text || '';
        let evalResult = verifyCtuIdText({ ocrText: text1, idNumber, fullName, role });
        let combinedText = text1;

        if (!evalResult.passed) {
            const enhancedUrl = await buildContrastOcrDataUrl(ocrImage);
            const pass2 = await recognizeWithTimeout(enhancedUrl, 0.7, 0.3);
            const text2 = pass2?.data?.text || '';
            combinedText = `${text1}\n${text2}`.trim();
            evalResult = verifyCtuIdText({ ocrText: combinedText, idNumber, fullName, role });
        }

        if (typeof onProgress === 'function') onProgress(100);

        return {
            ok: evalResult.passed,
            ocrAvailable: true,
            status: evalResult.passed ? 'ocr_verified' : 'ocr_mismatch',
            ocrText: combinedText,
            compressedImage: previewImage,
            ...evalResult
        };
    } catch (err) {
        return {
            ok: false,
            ocrAvailable: false,
            status: 'pending_review',
            matchScore: 0,
            checks: { ctuBranding: false, idNumberMatch: false, nameMatch: false, roleHintConflict: false },
            detectedIds: [],
            ocrText: '',
            ocrSnippet: '',
            compressedImage: previewImage,
            failureReasons: [`OCR scan interrupted (${err?.message || 'timeout'}). You can retry with a clearer photo or wait for Admin review.`]
        };
    }
};

/**
 * Return true only once an Admin has approved the user's CTU-DB ID.
 */
// (2026-07-13) Accept verified status or verified boolean consistently; was status string only
export const isAccountAdminApproved = (profile) => {
    return String(profile?.idVerificationStatus || '').toLowerCase() === 'verified' || profile?.verified === true;
};

/**
 * Shared UI controller for CTU-DB ID card upload, camera capture, and live OCR matching.
 */
export const createCtuIdUploaderController = ({
    uploadBtn, captureBtn, fileInput, cameraInput,
    previewWrap, previewImg, statusEl, checkCtuEl, checkIdEl, checkNameEl,
    getIdNumber, getFullName, getRole, missingImageMessage
}) => {
    let selectedFileOrUrl = null;
    let lastScan = null;
    let activeScanPromise = null;

    const setPill = (el, state) => {
        if (!el) return;
        el.classList.remove('is-pass', 'is-fail');
        if (state === true) el.classList.add('is-pass');
        else if (state === false) el.classList.add('is-fail');
    };

    const applyCheckResult = (res) => {
        if (!res) return;
        setPill(checkCtuEl, res.checks?.ctuBranding);
        setPill(checkIdEl, res.checks?.idNumberMatch);
        setPill(checkNameEl, res.checks?.nameMatch);
        if (!statusEl) return;
        statusEl.classList.remove('is-match', 'is-mismatch');
        if (res.ocrAvailable === false) {
            statusEl.textContent = 'Offline scanner unavailable — ID will be sent for Admin manual review.';
            return;
        }
        if (res.passed) {
            statusEl.classList.add('is-match');
            statusEl.textContent = `OCR Matched (${res.matchScore}%) — Ready to submit for Admin approval.`;
        } else {
            statusEl.classList.add('is-mismatch');
            statusEl.textContent = res.failureReasons?.[0] || 'Details do not match the CTU-DB ID card.';
        }
    };

    const runScanNow = async () => {
        if (!selectedFileOrUrl) return null;
        if (statusEl) {
            statusEl.classList.remove('is-match', 'is-mismatch');
            statusEl.textContent = 'Scanning CTU-DB ID card (0%)...';
        }
        setPill(checkCtuEl, null);
        setPill(checkIdEl, null);
        setPill(checkNameEl, null);

        const scanPromise = runCtuIdVerification({
            fileOrDataUrl: selectedFileOrUrl,
            idNumber: getIdNumber(),
            fullName: getFullName(),
            role: getRole(),
            onProgress: (pct) => {
                if (statusEl) statusEl.textContent = `Scanning CTU-DB ID card (${pct}%)...`;
            }
        });
        activeScanPromise = scanPromise;
        const result = await scanPromise;
        if (activeScanPromise === scanPromise) {
            activeScanPromise = null;
            lastScan = result;
            applyCheckResult(result);
        }
        return result;
    };

    const handleFilePicked = (file) => {
        if (!file) return;
        selectedFileOrUrl = file;
        lastScan = null;
        const reader = new FileReader();
        reader.onload = () => {
            if (previewImg) previewImg.src = String(reader.result || '');
            if (previewWrap) previewWrap.hidden = false;
            runScanNow().catch(() => { });
        };
        reader.readAsDataURL(file);
    };

    uploadBtn?.addEventListener('click', () => fileInput?.click());
    captureBtn?.addEventListener('click', () => cameraInput?.click());
    fileInput?.addEventListener('change', (e) => handleFilePicked(e.target?.files?.[0]));
    cameraInput?.addEventListener('change', (e) => handleFilePicked(e.target?.files?.[0]));

    const refreshLiveMatch = () => {
        if (!lastScan || !lastScan.ocrAvailable || !lastScan.ocrText) return;
        const recheck = verifyCtuIdText({
            ocrText: lastScan.ocrText,
            idNumber: getIdNumber(),
            fullName: getFullName(),
            role: getRole()
        });
        lastScan = {
            ...lastScan,
            ...recheck,
            ok: recheck.passed,
            status: recheck.passed ? 'ocr_verified' : 'ocr_mismatch'
        };
        applyCheckResult(lastScan);
    };

    const reset = () => {
        selectedFileOrUrl = null;
        lastScan = null;
        activeScanPromise = null;
        if (fileInput) fileInput.value = '';
        if (cameraInput) cameraInput.value = '';
        if (previewImg) previewImg.src = '';
        if (previewWrap) previewWrap.hidden = true;
        if (statusEl) {
            statusEl.classList.remove('is-match', 'is-mismatch');
            statusEl.textContent = 'Ready to scan CTU-DB ID...';
        }
        setPill(checkCtuEl, null);
        setPill(checkIdEl, null);
        setPill(checkNameEl, null);
    };

    const ensureVerifiedOnSubmit = async () => {
        if (!selectedFileOrUrl) {
            throw new Error(missingImageMessage || 'Please upload or capture a clear photo of your CTU-DB issued ID card.');
        }
        if (activeScanPromise) {
            await activeScanPromise;
        }
        if (!lastScan) {
            await runScanNow();
        } else {
            refreshLiveMatch();
        }
        if (lastScan?.ocrAvailable && !lastScan.passed) {
            throw new Error(lastScan.failureReasons?.[0] || 'Entered details do not match the CTU-DB ID card.');
        }
        return lastScan;
    };

    return { reset, refreshLiveMatch, ensureVerifiedOnSubmit };
};

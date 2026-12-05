const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./public-CTqKioF8.js","./install-sw-jcNbtKrC.js","./preload-helper-DTATth7K.js","./id-verification-DkVSGp9F.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,o as r,r as i,t as a}from"./preload-helper-DTATth7K.js";/* empty css               */r();var o=e(),s=`<div class="onboarding-container">\r
        <!-- (2026-07-13) Step 1: Require Camera & Microphone + optional Gallery; was camera only -->\r
        <div class="permission-card active" id="cameraCard">\r
            <div class="progress-bar">\r
                <div class="progress-dot active"></div>\r
                <div class="progress-dot"></div>\r
                <div class="progress-dot"></div>\r
                <div class="progress-dot"></div>\r
            </div>\r
\r
            <div class="permission-icon camera">\r
                <span class="material-symbols-outlined">photo_camera</span>\r
            </div>\r
\r
            <h1 class="card-title">Camera &amp; Microphone</h1>\r
            <p class="card-subtitle">Securo needs camera and microphone access to capture emergency photo/video evidence and profile photos.</p>\r
\r
            <div class="feature-list">\r
                <div class="feature-item">\r
                    <div class="feature-icon">\r
                        <span class="material-symbols-outlined">emergency</span>\r
                    </div>\r
                    <div class="feature-text">\r
                        <p class="feature-title">Emergency Documentation</p>\r
                        <p class="feature-desc">Capture photo/video evidence during SOS alerts</p>\r
                    </div>\r
                </div>\r
                <div class="feature-item">\r
                    <div class="feature-icon">\r
                        <span class="material-symbols-outlined">folder_special</span>\r
                    </div>\r
                    <div class="feature-text">\r
                        <p class="feature-title">Secure Vault Storage</p>\r
                        <p class="feature-desc">Store incident media in your private encrypted vault</p>\r
                    </div>\r
                </div>\r
                <div class="feature-item">\r
                    <div class="feature-icon">\r
                        <span class="material-symbols-outlined">account_circle</span>\r
                    </div>\r
                    <div class="feature-text">\r
                        <p class="feature-title">Profile Photos</p>\r
                        <p class="feature-desc">Take profile pictures and update your avatar</p>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <div id="cameraStatus"></div>\r
\r
            <button class="btn-primary" id="grantCameraBtn">\r
                <span class="material-symbols-outlined">photo_camera</span>\r
                <span>Allow Camera &amp; Mic</span>\r
            </button>\r
\r
            <!-- (2026-07-13) Block access without camera & mic; was camera only -->\r
            <div class="permission-requirement-notice">\r
                <span class="material-symbols-outlined">lock</span>\r
                <span>Camera &amp; microphone access are required to unlock Securo</span>\r
            </div>\r
        </div>\r
\r
        <!-- Step 2: Location Permission -->\r
        <div class="permission-card" id="locationCard">\r
            <div class="progress-bar">\r
                <div class="progress-dot active"></div>\r
                <div class="progress-dot active"></div>\r
                <div class="progress-dot"></div>\r
                <div class="progress-dot"></div>\r
            </div>\r
\r
            <div class="permission-icon location">\r
                <span class="material-symbols-outlined">location_on</span>\r
            </div>\r
\r
            <h1 class="card-title">Location Services</h1>\r
            <p class="card-subtitle">Location access is critical for emergency response, attendance tracking, and guardian monitoring.</p>\r
\r
            <div class="warning-box">\r
                <strong>⚠️ Safety Critical</strong>\r
                <p>Without location access, emergency responders cannot find you during SOS alerts. This permission is strongly recommended for your safety.</p>\r
            </div>\r
\r
            <div class="feature-list">\r
                <div class="feature-item">\r
                    <div class="feature-icon">\r
                        <span class="material-symbols-outlined">emergency</span>\r
                    </div>\r
                    <div class="feature-text">\r
                        <p class="feature-title">Emergency Response</p>\r
                        <p class="feature-desc">Share your exact location during SOS alerts</p>\r
                    </div>\r
                </div>\r
                <div class="feature-item">\r
                    <div class="feature-icon">\r
                        <span class="material-symbols-outlined">schedule</span>\r
                    </div>\r
                    <div class="feature-text">\r
                        <p class="feature-title">Auto Attendance</p>\r
                        <p class="feature-desc">Automatic check-in/out when entering campus</p>\r
                    </div>\r
                </div>\r
                <div class="feature-item">\r
                    <div class="feature-icon">\r
                        <span class="material-symbols-outlined">family_restroom</span>\r
                    </div>\r
                    <div class="feature-text">\r
                        <p class="feature-title">Guardian Monitoring</p>\r
                        <p class="feature-desc">Parents can see your live location for safety</p>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <div id="locationStatus"></div>\r
\r
            <button class="btn-primary" id="grantLocationBtn">\r
                <span class="material-symbols-outlined">location_on</span>\r
                <span>Allow Location Access</span>\r
            </button>\r
\r
            <!-- (2026-07-13) Block access without location; was skip button -->\r
            <div class="permission-requirement-notice">\r
                <span class="material-symbols-outlined">lock</span>\r
                <span>Location access is strictly required to unlock Securo</span>\r
            </div>\r
        </div>\r
\r
        <!-- (2026-07-13) Step 3: Optional Notifications permission card; was missing -->\r
        <div class="permission-card" id="notificationsCard">\r
            <div class="progress-bar">\r
                <div class="progress-dot active"></div>\r
                <div class="progress-dot active"></div>\r
                <div class="progress-dot active"></div>\r
                <div class="progress-dot"></div>\r
            </div>\r
\r
            <div class="permission-icon location">\r
                <span class="material-symbols-outlined">notifications_active</span>\r
            </div>\r
\r
            <h1 class="card-title">Safety Notifications</h1>\r
            <p class="card-subtitle">Allow notifications to receive instant SOS alerts, GAD Support replies, and campus geofence updates.</p>\r
\r
            <div class="feature-list">\r
                <div class="feature-item">\r
                    <div class="feature-icon">\r
                        <span class="material-symbols-outlined">emergency</span>\r
                    </div>\r
                    <div class="feature-text">\r
                        <p class="feature-title">Instant SOS Alerts</p>\r
                        <p class="feature-desc">Immediate alerts when an emergency signal is triggered</p>\r
                    </div>\r
                </div>\r
                <div class="feature-item">\r
                    <div class="feature-icon">\r
                        <span class="material-symbols-outlined">forum</span>\r
                    </div>\r
                    <div class="feature-text">\r
                        <p class="feature-title">GAD Support Replies</p>\r
                        <p class="feature-desc">Know right away when a counselor or admin responds</p>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <div id="notificationsStatus"></div>\r
\r
            <button class="btn-primary" id="grantNotificationsBtn">\r
                <span class="material-symbols-outlined">notifications_active</span>\r
                <span>Allow Notifications</span>\r
            </button>\r
\r
            <button class="btn-secondary" id="skipNotificationsBtn" type="button" style="margin-top:10px; width:100%;">\r
                <span>Skip for Now (Optional)</span>\r
            </button>\r
        </div>\r
\r
        <!-- Step 4: Complete -->\r
        <div class="permission-card" id="completeCard">\r
            <div class="progress-bar">\r
                <div class="progress-dot active"></div>\r
                <div class="progress-dot active"></div>\r
                <div class="progress-dot active"></div>\r
                <div class="progress-dot active"></div>\r
            </div>\r
\r
            <div class="permission-icon complete">\r
                <span class="material-symbols-outlined">check_circle</span>\r
            </div>\r
\r
            <h1 class="card-title">All Set!</h1>\r
            <p class="card-subtitle">Your Securo safety companion is ready. You can now access all emergency features and campus tools.</p>\r
\r
            <div class="complete-checklist">\r
                <div class="checklist-item">\r
                    <div class="checklist-icon">\r
                        <span class="material-symbols-outlined">check</span>\r
                    </div>\r
                    <div class="feature-text">\r
                        <p class="feature-title" id="cameraCheckText">Camera &amp; Mic: Not Granted</p>\r
                    </div>\r
                </div>\r
                <div class="checklist-item">\r
                    <div class="checklist-icon">\r
                        <span class="material-symbols-outlined">check</span>\r
                    </div>\r
                    <div class="feature-text">\r
                        <p class="feature-title" id="locationCheckText">Location: Not Granted</p>\r
                    </div>\r
                </div>\r
                <div class="checklist-item">\r
                    <div class="checklist-icon">\r
                        <span class="material-symbols-outlined">notifications</span>\r
                    </div>\r
                    <div class="feature-text">\r
                        <p class="feature-title" id="notificationsCheckText">Notifications: Optional</p>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <button class="btn-primary" id="finishBtn">\r
                <span class="material-symbols-outlined">dashboard</span>\r
                <span>Go to Dashboard</span>\r
            </button>\r
\r
            <button class="btn-secondary pub-permissions-u1" id="retryPermissionsBtn">\r
                <span class="material-symbols-outlined">refresh</span>\r
                <span>Grant Missing Permissions</span>\r
            </button>\r
        </div>\r
\r
        <!-- (2026-07-13) Forced re-prompt popup on deny; prev: badge only -->\r
        <div id="permissionDeniedModal" class="permission-denied-overlay pub-permissions-u1">\r
            <div class="permission-denied-box">\r
                <div class="denied-icon-badge">\r
                    <span class="material-symbols-outlined" id="deniedModalIcon">warning</span>\r
                </div>\r
                <h2 class="denied-title" id="deniedModalTitle">Permission Required</h2>\r
                <p class="denied-desc" id="deniedModalDesc">Camera access is required for campus safety.</p>\r
                <!-- (2026-07-13) Dynamic instructions wrapper; prev: hardcoded browser text -->\r
                <div class="denied-instructions" id="deniedInstructionsContainer">\r
                    <p>To enable access in your browser:</p>\r
                    <ol>\r
                        <li>Tap the <strong>Site Controls 🔒</strong> icon in your address bar</li>\r
                        <li>Set <strong>Camera</strong> / <strong>Location</strong> to <strong>Allow</strong></li>\r
                        <li>Tap <strong>Retry Permission</strong> below</li>\r
                    </ol>\r
                </div>\r
                <button class="btn-primary" id="retryDeniedPromptBtn">\r
                    <span class="material-symbols-outlined">refresh</span>\r
                    <span>Retry Permission</span>\r
                </button>\r
                <!-- (2026-07-13) One-tap Android App Settings button on APK; was manual -->\r
                <button class="btn-secondary" id="openAppSettingsBtn" type="button" style="display:none; margin-top:10px; width:100%;">\r
                    <span class="material-symbols-outlined">settings</span>\r
                    <span>Open App Settings</span>\r
                </button>\r
            </div>\r
        </div>\r
    </div>\r
\r
    \r
    <!-- (2026-07-13) Link consolidated public module; was inline script -->\r
`,c=t(),l=()=>a(()=>import(`./public-CTqKioF8.js`),__vite__mapDeps([0,1,2,3]),import.meta.url);function u(){return(0,c.jsx)(n,{templateHtml:s,loadController:l,bodyClass:`page-permissions`,dataPage:`permissions`})}var d=document.getElementById(`root`);d&&(0,o.createRoot)(d).render((0,c.jsx)(i,{children:(0,c.jsx)(u,{})}));
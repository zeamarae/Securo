# Graph Report - securo  (2026-11-30)

## Corpus Check
- Large corpus: 275 files · ~893,016 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 2752 nodes · 7379 edges · 114 communities (101 shown, 13 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 507 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Staff Portal Operations
- Student Portal & SOS
- Admin Command Center
- Vite Preload Bundle Helpers
- Built APK Page Bundles
- Parent Dashboard & Vault
- Bundled GAD Messenger UI
- Firestore Database Layer
- Service Worker Asset References
- Bundled APK Database Layer
- Vite Runtime Chunk A
- Vite Runtime Chunk B
- Bundled Admin Assets
- Bundled Staff Assets
- Authentication & Session Guard
- Vite Runtime Chunk C
- Guardian Live Tracking & SOS
- Vite Runtime Chunk D
- Admin Filtering & User Relations
- Bundled Student Assets
- Student Cluster
- Install Sw Cluster
- Admin Cluster
- Staff Cluster
- Auth Cluster
- Db Cluster
- Db Cluster
- Db Cluster
- Admin B Icqrfp Cluster
- Staff Dl9Plfqc Cluster
- Student Cluster
- Student Dv64Ayid Cluster
- Staff Cluster
- Install Sw Zx8Zm4Ln Cluster
- Db Cluster
- Student Cluster
- Student Dv64Ayid Cluster
- Preload Helper Dtatth7K Cluster
- Student Dv64Ayid Cluster
- Admin Cluster
- Admin Cluster
- Staff Dl9Plfqc Cluster
- Preload Helper Dtatth7K Cluster
- Student Cluster
- Staff Cluster
- Admin B Icqrfp Cluster
- Staff Dl9Plfqc Cluster
- Staff Cluster
- Student Cluster
- Staff Cluster
- Student Dv64Ayid Cluster
- Db Cluster
- Student Dv64Ayid Cluster
- Mainactivity Cluster
- Manifest Cluster
- Package Cluster
- Manifest Cluster
- Admin Cluster
- Landingpage Cluster
- Student Cluster
- Admin B Icqrfp Cluster
- Db Cluster
- Admin Cluster
- Portalshell Cluster
- Staff Cluster
- Exampleunittest Cluster
- Emergency Contacts Cluster
- Staff Cluster
- Install Sw Cluster
- Package Cluster
- Convert To React Cluster
- Reacterrorboundary Cluster
- Gad Messenger Ui Cluster
- Package Cluster
- Auth.Fixture Cluster
- Staff Cluster
- Student Cluster
- Admin Cluster
- Preloader Cluster
- Router Cluster
- Student Cluster
- Student Dv64Ayid Cluster
- Staff Dl9Plfqc Cluster
- Preloader Cluster
- Router Cluster
- Sync Www Cluster
- Jsconfig Cluster
- Parent Cluster
- Aboutpage Cluster
- Adminportalpage Cluster
- Hotlinespage Cluster
- Incidentreportpage Cluster
- Permissionsonboardingpage Cluster
- Roleselectionpage Cluster
- Settingspage Cluster
- Staffportalpage Cluster
- Studentportalpage Cluster
- Termspage Cluster
- Staff Cluster
- Student Cluster
- Tester Cluster
- Staff Cluster
- Student Cluster
- Package Cluster
- Service Worker Cluster
- Service Worker Cluster

## God Nodes (most connected - your core abstractions)
1. `i()` - 94 edges
2. `n()` - 48 edges
3. `a()` - 46 edges
4. `r()` - 44 edges
5. `t()` - 42 edges
6. `l()` - 40 edges
7. `react` - 32 edges
8. `C()` - 32 edges
9. `n()` - 31 edges
10. `loadAllData()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `checkSosTrigger` --calls--> `logSOS()`  [EXTRACTED]
  staff/staff.js → js/db.js
- `loadAnalytics()` --calls--> `getAllGuardianLinksAdmin()`  [EXTRACTED]
  admin/admin.js → js/db.js
- `loadAnalytics()` --calls--> `getAllUsers()`  [EXTRACTED]
  admin/admin.js → js/db.js
- `ensureAdminFirebaseSession()` --calls--> `saveUserProfile()`  [EXTRACTED]
  admin/admin.js → js/db.js
- `openAdminSosAlarmModal()` --calls--> `getUserProfile()`  [EXTRACTED]
  admin/admin.js → js/db.js

## Import Cycles
- None detected.

## Communities (114 total, 13 thin omitted)

### Community 0 - "Staff Portal Operations"
Cohesion: 0.01
Nodes (156): academicStandingCopy, academicStandingText, anonymousSupportToggle, appState, appView, attendanceActionIcon, attendanceActionIconWrap, attendanceActionMessage (+148 more)

### Community 1 - "Student Portal & SOS"
Cohesion: 0.01
Nodes (157): academicStandingCopy, academicStandingText, _activeGuardianResponseIds, anonymousSupportToggle, appState, appView, attendanceActionIcon, attendanceActionIconWrap (+149 more)

### Community 2 - "Admin Command Center"
Cohesion: 0.01
Nodes (134): activeUserAvatar, activeUserBeacon, activeUserDossierPanel, activeUserIdTag, activeUserName, activeUserRoleBadge, activeUserStatus, ADMIN_CAMPUS_CENTER (+126 more)

### Community 3 - "Vite Preload Bundle Helpers"
Cohesion: 0.03
Nodes (125): af(), ah(), ai(), ap(), Ar(), At(), Bd(), bh() (+117 more)

### Community 4 - "Built APK Page Bundles"
Cohesion: 0.09
Nodes (51): u(), u(), u(), u(), openMessageActionMenu(), u(), b(), u() (+43 more)

### Community 5 - "Parent Dashboard & Vault"
Cohesion: 0.04
Nodes (72): getAttendanceHistory(), subscribeToGuardianSharedEmergencyPosts(), CAMPUS_BUILDINGS, CAMPUS_CENTER, cancelDeleteAccountBtn, closeGuardianNotifDropdown, closeGuardianSupportChat(), closeGuardianVaultViewer() (+64 more)

### Community 6 - "Bundled GAD Messenger UI"
Cohesion: 0.06
Nodes (51): za(), E(), an(), B(), Be(), Cn(), Ct(), dn() (+43 more)

### Community 7 - "Firestore Database Layer"
Cohesion: 0.06
Nodes (59): addDeletedMsgId(), applyGadLikesOverlay(), buildThreadsFromMessages(), deleteChatMessage(), deleteEmergencyPost(), deleteGADMessage(), deleteGADPost(), doesGuardianLinkMatchStudent() (+51 more)

### Community 8 - "Service Worker Asset References"
Cohesion: 0.06
Nodes (40): le(), A(), ae(), b(), Be(), Ce(), d(), e() (+32 more)

### Community 9 - "Bundled APK Database Layer"
Cohesion: 0.04
Nodes (20): applyGadLikesOverlay(), deleteGADPost(), doesGuardianLinkMatchStudent(), findExistingGuardianStudentLink(), getAttendanceHistory(), getGADPosts(), getGuardianLinkRecords(), getUserActivitySummary() (+12 more)

### Community 10 - "Vite Runtime Chunk A"
Cohesion: 0.07
Nodes (62): Aa(), al(), ba(), bl(), Ca(), cl(), da(), dl() (+54 more)

### Community 11 - "Vite Runtime Chunk B"
Cohesion: 0.07
Nodes (58): ac(), as(), bc(), n(), bs(), cc(), componentDidCatch(), cs() (+50 more)

### Community 12 - "Bundled Admin Assets"
Cohesion: 0.07
Nodes (38): a(), Be(), bi(), br(), dn(), e(), ei(), fa() (+30 more)

### Community 13 - "Bundled Staff Assets"
Cohesion: 0.08
Nodes (40): Aa(), ba(), Ca(), ci(), Ea(), Fa(), Ga(), ht() (+32 more)

### Community 14 - "Authentication & Session Guard"
Cohesion: 0.08
Nodes (40): changePassword(), checkAuth(), forgotPassword(), getFriendlyAuthMessage(), getPreferredAuthRole(), googleProvider, login(), loginWithGoogle() (+32 more)

### Community 15 - "Vite Runtime Chunk C"
Cohesion: 0.11
Nodes (39): ae(), b(), bo(), c(), f(), g(), h(), l() (+31 more)

### Community 16 - "Guardian Live Tracking & SOS"
Cohesion: 0.11
Nodes (40): markAccountNotificationRead(), subscribeToStudentAttendance(), subscribeToStudentLocation(), subscribeToStudentSOS(), clearSosMarker(), clearStudentMarker(), escapeHtml(), formatChildCampusEventTime() (+32 more)

### Community 17 - "Vite Runtime Chunk D"
Cohesion: 0.09
Nodes (39): an(), au(), bu(), Cp(), cu(), Du(), El(), eu() (+31 more)

### Community 18 - "Admin Filtering & User Relations"
Cohesion: 0.13
Nodes (36): applyFilters(), buildUserRelations(), closeUserActionMenu(), debouncedApplyFilters, ensureAdminFirebaseSession(), ensureLazyOverviewWidget(), escapeHtml(), formatAdminTime() (+28 more)

### Community 19 - "Bundled Student Assets"
Cohesion: 0.10
Nodes (28): ai(), Ba(), Bi(), ci(), Fr(), gi(), Ha(), it() (+20 more)

### Community 20 - "Student Cluster"
Cohesion: 0.14
Nodes (31): setStudentLocationSharingStatus(), captureSosLocationSnapshot(), checkCampusGeofence(), checkSosTrigger, downloadVaultItem(), ensureCapacitorLocationPermission(), focusBuilding(), formatCampusEventTime() (+23 more)

### Community 21 - "Install Sw Cluster"
Cohesion: 0.10
Nodes (23): ensureStyles(), getInitials(), initGadMessengerUI(), closeOtherHeaderPopups(), closePopover(), openPopover(), THEME_TOKENS, initializeOfflineSupport() (+15 more)

### Community 22 - "Admin Cluster"
Cohesion: 0.13
Nodes (30): dedupeUsersList(), extractCoords(), extractUsersFromLogs(), fetchAllSafetyRecords(), getManagedUserById(), getRecordTimeMs(), isGenericReporterName(), loadAllData() (+22 more)

### Community 23 - "Staff Cluster"
Cohesion: 0.14
Nodes (29): fetchLatestCampusMapConfig(), updateStudentLiveLocation(), checkCampusGeofence(), downloadVaultItem(), ensureCapacitorLocationPermission(), focusBuilding(), formatCampusEventTime(), getActiveCampusBuildings() (+21 more)

### Community 24 - "Auth Cluster"
Cohesion: 0.10
Nodes (21): changePassword(), googleProvider, login(), loginWithGoogle(), logout(), roleIdToEmail(), signUp(), staffIdToEmail() (+13 more)

### Community 25 - "Db Cluster"
Cohesion: 0.16
Nodes (28): assertGuardianCapacityForRequest(), cleanupInviteNotifications(), createGuardianLinkFromStudent(), createGuardianLinkRequest(), findStudentUidByStudentId(), getAcceptedStudentGuardianLinks(), getAllUsers(), getLinksForStudent() (+20 more)

### Community 26 - "Db Cluster"
Cohesion: 0.16
Nodes (28): assertGuardianCapacityForRequest(), cleanupInviteNotifications(), createGuardianLinkFromStudent(), createGuardianLinkRequest(), findStudentUidByStudentId(), getAcceptedStudentGuardianLinks(), getAllUsers(), getLinksForStudent() (+20 more)

### Community 27 - "Db Cluster"
Cohesion: 0.12
Nodes (24): deleteCurrentUserAccount(), deleteUserRecord(), getGuardianRequestsForStudent(), getStudentBootstrapProfile(), getUserProfile(), isPermissionDeniedError(), readLocalUsers(), saveUserProfile() (+16 more)

### Community 28 - "Admin B Icqrfp Cluster"
Cohesion: 0.18
Nodes (27): An(), ba(), Ca(), di(), Dr(), Er(), fi(), gi() (+19 more)

### Community 29 - "Staff Dl9Plfqc Cluster"
Cohesion: 0.17
Nodes (26): A(), ao(), at(), Bn(), bo(), ct(), Gn(), go() (+18 more)

### Community 30 - "Student Cluster"
Cohesion: 0.12
Nodes (25): deleteAccountNotification(), buildGuardianRequestNotification(), buildLocationReminderNotification(), escapeHtml(), formatGadAuthor(), formatNotificationTimestamp(), getGuardianBaseUrl(), getNotificationIcon() (+17 more)

### Community 31 - "Student Dv64Ayid Cluster"
Cohesion: 0.18
Nodes (25): We(), A(), ao(), dt(), et(), go(), gt(), ho() (+17 more)

### Community 32 - "Staff Cluster"
Cohesion: 0.18
Nodes (24): calculateStats(), formatAttendanceLocation(), formatDateShort(), formatDateTime12(), formatTime12(), getAttendanceLogDate(), getAttendanceQueueKey(), getIsTimedInFromHistory() (+16 more)

### Community 33 - "Install Sw Zx8Zm4Ln Cluster"
Cohesion: 0.12
Nodes (10): ensureModalStyles(), hideLoadingOverlay(), $n(), remove(), rr(), setButtonLoading(), showLoadingOverlay(), showModal() (+2 more)

### Community 34 - "Db Cluster"
Cohesion: 0.15
Nodes (24): addDeletedMsgId(), buildThreadsFromMessages(), deleteChatMessage(), deleteGADMessage(), getAllChatThreads(), getAllChatThreadsOnce(), getMsgSec(), hydrateChatCacheFromIdb() (+16 more)

### Community 35 - "Student Cluster"
Cohesion: 0.19
Nodes (23): calculateStats(), formatAttendanceLocation(), formatDateShort(), formatDateTime12(), formatTime12(), getAttendanceLogDate(), getAttendanceQueueKey(), getIsTimedInFromHistory() (+15 more)

### Community 36 - "Student Dv64Ayid Cluster"
Cohesion: 0.15
Nodes (21): i(), ki(), di(), Ei(), fi(), hr(), J(), ji() (+13 more)

### Community 37 - "Preload Helper Dtatth7K Cluster"
Cohesion: 0.15
Nodes (21): er(), ir(), nr(), tr(), bn(), s(), dn(), fn() (+13 more)

### Community 38 - "Student Dv64Ayid Cluster"
Cohesion: 0.20
Nodes (21): at(), Bn(), bo(), co(), ct(), Do(), fo(), Gn() (+13 more)

### Community 39 - "Admin Cluster"
Cohesion: 0.13
Nodes (19): closeAdminSosAlarmModal(), downloadCSV(), downloadDailyCsvReport(), downloadDailyExcelReport(), executeAdminLogout(), getAllVaultItems(), getLocalDateString(), hideAdminPreloader() (+11 more)

### Community 40 - "Admin Cluster"
Cohesion: 0.21
Nodes (19): closeGeofenceEditorModal(), closePlaceEditorModal(), createPlaceEditorPinIcon(), deleteCampusMarkerByIndex(), escapePlaceHtml(), getActiveAdminBuildings(), getActiveAdminGeofencePolygon(), openGeofenceEditorModal() (+11 more)

### Community 41 - "Staff Dl9Plfqc Cluster"
Cohesion: 0.20
Nodes (19): O(), ar(), er(), fr(), ir(), Ja(), $n(), nr() (+11 more)

### Community 42 - "Preload Helper Dtatth7K Cluster"
Cohesion: 0.16
Nodes (16): Bp(), cm(), em(), hn(), jp(), on(), $p(), pm() (+8 more)

### Community 43 - "Student Cluster"
Cohesion: 0.23
Nodes (18): markThreadMessagesSeen(), countUnreadAdminMsgs(), enterGadChatMode(), gadMessengerUI, gadMsgToMs(), getGadReadTs(), getGadReadTsKey(), getGadThreadId() (+10 more)

### Community 44 - "Staff Cluster"
Cohesion: 0.14
Nodes (18): playMessagePing(), buildGuardianRequestNotification(), buildLocationReminderNotification(), escapeHtml(), formatGadAuthor(), formatNotificationTimestamp(), getNotificationIcon(), getNotificationTimestampMs() (+10 more)

### Community 45 - "Admin B Icqrfp Cluster"
Cohesion: 0.13
Nodes (18): bn(), Cn(), gn(), ja(), ka(), mn(), mr(), ni() (+10 more)

### Community 46 - "Staff Dl9Plfqc Cluster"
Cohesion: 0.22
Nodes (18): co(), dr(), dt(), et(), gt(), lt(), nt(), pt() (+10 more)

### Community 47 - "Staff Cluster"
Cohesion: 0.21
Nodes (17): attachPhotoToActiveSOS(), autoPostCapture(), deduplicateVaultItems(), enterVaultSelectionMode(), exitVaultSelectionMode(), getPlayableVideoUrl(), getVaultCacheKey(), getVaultSelectionKey() (+9 more)

### Community 48 - "Student Cluster"
Cohesion: 0.21
Nodes (17): toggleEmergencyPostGuardianAccess(), autoPostCapture(), deduplicateVaultItems(), enterVaultSelectionMode(), exitVaultSelectionMode(), getPlayableVideoUrl(), getVaultCacheKey(), getVaultSelectionKey() (+9 more)

### Community 49 - "Staff Cluster"
Cohesion: 0.24
Nodes (17): countUnreadAdminMsgs(), enterGadChatMode(), gadMessengerUI, gadMsgToMs(), getGadReadTs(), getGadReadTsKey(), getGadThreadId(), getSavedAnonAlias() (+9 more)

### Community 50 - "Student Dv64Ayid Cluster"
Cohesion: 0.18
Nodes (15): a(), c(), l(), o(), s(), cr(), Aa(), Da() (+7 more)

### Community 51 - "Db Cluster"
Cohesion: 0.20
Nodes (16): deleteUserRecord(), getGuardianRequestsForStudent(), getStudentBootstrapProfile(), getUserProfile(), isPermissionDeniedError(), readLocalUsers(), saveUserProfile(), subscribeToStudentLinks() (+8 more)

### Community 52 - "Student Dv64Ayid Cluster"
Cohesion: 0.26
Nodes (16): D(), Qn(), ar(), cr(), er(), gr(), ir(), lr() (+8 more)

### Community 54 - "Manifest Cluster"
Cohesion: 0.13
Nodes (14): background_color, categories, description, display, icons, name, orientation, prefer_related_applications (+6 more)

### Community 55 - "Package Cluster"
Cohesion: 0.13
Nodes (14): author, description, keywords, license, main, name, version, @capacitor/android (+6 more)

### Community 56 - "Manifest Cluster"
Cohesion: 0.13
Nodes (14): background_color, categories, description, display, icons, name, orientation, prefer_related_applications (+6 more)

### Community 57 - "Admin Cluster"
Cohesion: 0.22
Nodes (14): calcGeoDistanceMeters(), getAccurateQuickSosLocation(), getNearestPinnedLandmark(), getQuickRegionalLocation(), getSosLogTimestampMs(), isPointInPolygon(), openAdminSosAlarmModal(), playAdminSosSirenBurst() (+6 more)

### Community 58 - "Landingpage Cluster"
Cohesion: 0.16
Nodes (4): App(), LANDING_IMAGE_MAP, LandingPage(), loadController()

### Community 59 - "Student Cluster"
Cohesion: 0.15
Nodes (14): closeChat(), closeEmergencyCameraPanel(), handleUniversalBackClose(), openEmergencyCamera(), setSosIdleState(), startEmergencyCamera(), startSosHold(), stepHoldAnimation() (+6 more)

### Community 60 - "Admin B Icqrfp Cluster"
Cohesion: 0.24
Nodes (14): aa(), da(), ea(), ia(), kn(), la(), na(), oa() (+6 more)

### Community 61 - "Db Cluster"
Cohesion: 0.21
Nodes (14): deleteEmergencyPost(), getAllEmergencyPosts(), getEmergencyPostById(), getGuardianSharedEmergencyPosts(), getUserEmergencyPosts(), logAttendance(), mergeEmergencyPosts(), processOfflineQueue() (+6 more)

### Community 62 - "Admin Cluster"
Cohesion: 0.18
Nodes (13): attachThreadDeleteGesture(), formatThreadTimestamp(), getOtherUserIdFromThread(), getThreadClientInfo(), getThreadLastActivityMs(), getThreadParticipantRole(), getUserPresenceStatus(), handleAdminSendMessage() (+5 more)

### Community 63 - "Portalshell Cluster"
Cohesion: 0.22
Nodes (7): CLEAN_ROUTE_MAP, PortalShell(), rootEl, loadController(), LoginPage(), loadController(), ProfilePage()

### Community 64 - "Staff Cluster"
Cohesion: 0.17
Nodes (13): closeChat(), closeEmergencyCameraPanel(), handleUniversalBackClose(), openEmergencyCamera(), setSosIdleState(), startEmergencyCamera(), startSosHold(), stepHoldAnimation() (+5 more)

### Community 66 - "Emergency Contacts Cluster"
Cohesion: 0.27
Nodes (8): addEmergencyContact(), createSOSFabWithContacts(), DEFAULT_CONTACTS, getCampusContacts(), getEmergencyContacts(), initiateCall(), renderEmergencyContactWidget(), showAddContactModal()

### Community 67 - "Staff Cluster"
Cohesion: 0.23
Nodes (12): getGuardianBaseUrl(), goToSlide(), openInviteParentModal(), playCameraShutterSound(), renderGuardianWatchers(), showToast(), snapSelfiePhoto(), startCircleLiveCamera() (+4 more)

### Community 68 - "Install Sw Cluster"
Cohesion: 0.35
Nodes (8): initializeOfflineSupport(), registerServiceWorker(), requestBackgroundSync(), requestNotificationPermission(), setupConnectivityListeners(), setupServiceWorkerListeners(), showUpdateNotification(), updateOfflineQueueIndicator()

### Community 69 - "Package Cluster"
Cohesion: 0.18
Nodes (11): dependencies, @capacitor/android, @capacitor/app, @capacitor/camera, @capacitor/cli, @capacitor/core, @capacitor/geolocation, @capacitor/local-notifications (+3 more)

### Community 70 - "Convert To React Cluster"
Cohesion: 0.20
Nodes (5): vite, @vitejs/plugin-react, pages, root, CLEAN_REWRITES

### Community 71 - "Reacterrorboundary Cluster"
Cohesion: 0.24
Nodes (4): react-dom, ReactErrorBoundary, rootEl, rootEl

### Community 72 - "Gad Messenger Ui Cluster"
Cohesion: 0.33
Nodes (7): ensureStyles(), getInitials(), initGadMessengerUI(), closeOtherHeaderPopups(), closePopover(), openPopover(), THEME_TOKENS

### Community 73 - "Package Cluster"
Cohesion: 0.22
Nodes (9): scripts, apk:build, apk:sync, build, dev, preview, test, test:headed (+1 more)

### Community 75 - "Staff Cluster"
Cohesion: 0.28
Nodes (9): fileToDataUrl(), handleCaptureEnd(), handleCaptureStart(), resetCameraZoom(), startRecordingTicker(), startVideoRecording(), stopRecordingTicker(), stopVideoRecording() (+1 more)

### Community 76 - "Student Cluster"
Cohesion: 0.28
Nodes (9): fileToDataUrl(), handleCaptureEnd(), handleCaptureStart(), resetCameraZoom(), startRecordingTicker(), startVideoRecording(), stopRecordingTicker(), stopVideoRecording() (+1 more)

### Community 77 - "Admin Cluster"
Cohesion: 0.25
Nodes (8): createAttendanceChart(), createSOSTypeChart(), createUserDistributionChart(), displayRecentActivity(), loadAnalytics(), getAllAuditLogs(), getAttendanceStats(), getSOSStats()

### Community 78 - "Preloader Cluster"
Cohesion: 0.54
Nodes (6): dismissFallback(), ensureGSAP(), ensureOverlay(), initPreloader(), runAnimation(), runTransitionDismiss()

### Community 79 - "Router Cluster"
Cohesion: 0.39
Nodes (5): cleanURL(), goBack(), interceptLinks(), navigate(), resolveShortRoute()

### Community 80 - "Student Cluster"
Cohesion: 0.39
Nodes (8): goToSlide(), playCameraShutterSound(), snapSelfiePhoto(), startCircleLiveCamera(), stopCircleLiveCamera(), toTitleCase(), triggerFullscreenOnboarding(), updateFsAvatarPreview()

### Community 81 - "Student Dv64Ayid Cluster"
Cohesion: 0.29
Nodes (7): a(), n(), qn(), ht(), mt(), Yn(), yr()

### Community 82 - "Staff Dl9Plfqc Cluster"
Cohesion: 0.43
Nodes (8): ai(), fi(), hi(), ii(), mi(), ni(), ri(), ti()

### Community 83 - "Preloader Cluster"
Cohesion: 0.54
Nodes (6): dismissFallback(), ensureGSAP(), ensureOverlay(), initPreloader(), runAnimation(), runTransitionDismiss()

### Community 84 - "Router Cluster"
Cohesion: 0.39
Nodes (5): cleanURL(), goBack(), interceptLinks(), navigate(), resolveShortRoute()

### Community 85 - "Sync Www Cluster"
Cohesion: 0.29
Nodes (6): cleanRouteMirrors, copyRecursive(), distDir, landingOnlyPatterns, rootDir, wwwDir

### Community 86 - "Jsconfig Cluster"
Cohesion: 0.33
Nodes (5): compilerOptions, module, moduleResolution, target, exclude

### Community 87 - "Parent Cluster"
Cohesion: 0.47
Nodes (3): react, rootEl, ParentPortalPage()

### Community 88 - "Aboutpage Cluster"
Cohesion: 0.40
Nodes (3): rootEl, AboutPage(), loadController()

### Community 89 - "Adminportalpage Cluster"
Cohesion: 0.40
Nodes (3): rootEl, AdminPortalPage(), loadController()

### Community 90 - "Hotlinespage Cluster"
Cohesion: 0.40
Nodes (3): rootEl, HotlinesPage(), loadController()

### Community 91 - "Incidentreportpage Cluster"
Cohesion: 0.40
Nodes (3): rootEl, IncidentReportPage(), loadController()

### Community 92 - "Permissionsonboardingpage Cluster"
Cohesion: 0.40
Nodes (3): rootEl, loadController(), PermissionsOnboardingPage()

### Community 93 - "Roleselectionpage Cluster"
Cohesion: 0.40
Nodes (3): rootEl, loadController(), RoleSelectionPage()

### Community 94 - "Settingspage Cluster"
Cohesion: 0.40
Nodes (3): rootEl, loadController(), SettingsPage()

### Community 95 - "Staffportalpage Cluster"
Cohesion: 0.40
Nodes (3): rootEl, loadController(), StaffPortalPage()

### Community 96 - "Studentportalpage Cluster"
Cohesion: 0.40
Nodes (3): rootEl, loadController(), StudentPortalPage()

### Community 97 - "Termspage Cluster"
Cohesion: 0.40
Nodes (3): rootEl, loadController(), TermsPage()

### Community 98 - "Staff Cluster"
Cohesion: 0.33
Nodes (6): createAnonymousSupportSessionId(), getSupportThreadState(), handleSendMessage(), openChat(), renderMessages(), syncChatViewport()

### Community 99 - "Student Cluster"
Cohesion: 0.33
Nodes (6): createAnonymousSupportSessionId(), getSupportThreadState(), handleSendMessage(), openChat(), renderMessages(), syncChatViewport()

### Community 100 - "Tester Cluster"
Cohesion: 0.40
Nodes (3): puppeteer, puppeteer, puppeteer

### Community 101 - "Staff Cluster"
Cohesion: 0.60
Nodes (5): applyStaffProfileToUI(), isRealProfileName(), readCachedStaffProfile(), resolveBestProfileName(), saveLocalUserDirectoryEntry()

### Community 102 - "Student Cluster"
Cohesion: 0.60
Nodes (5): applyStudentProfileToUI(), isRealProfileName(), readCachedStudentProfile(), resolveBestProfileName(), saveLocalUserDirectoryEntry()

### Community 104 - "Package Cluster"
Cohesion: 0.67
Nodes (3): devDependencies, vite, @vitejs/plugin-react

## Knowledge Gaps
- **7 isolated node(s):** `@capacitor/android`, `@capacitor/app`, `@capacitor/camera`, `@capacitor/cli`, `@capacitor/core` (+2 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 820 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Parent Cluster` to `Studentportalpage Cluster`, `Termspage Cluster`, `Hotlinespage Cluster`, `Reacterrorboundary Cluster`, `Staffportalpage Cluster`, `Package Cluster`, `Aboutpage Cluster`, `Adminportalpage Cluster`, `Landingpage Cluster`, `Incidentreportpage Cluster`, `Permissionsonboardingpage Cluster`, `Roleselectionpage Cluster`, `Settingspage Cluster`, `Portalshell Cluster`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Are the 30 inferred relationships involving `i()` (e.g. with `about-Btg9qoW6.js` and `admin-CyU9iGbk.js`) actually correct?**
  _`i()` has 30 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@capacitor/android`, `@capacitor/app`, `@capacitor/camera` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Staff Portal Operations` be split into smaller, more focused modules?**
  _Cohesion score 0.011627906976744186 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `Package Cluster` to `Package Cluster`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Are the 26 inferred relationships involving `n()` (e.g. with `ac()` and `eu()`) actually correct?**
  _`n()` has 26 INFERRED edges - model-reasoned connections that need verification._
- **Should `Student Portal & SOS` be split into smaller, more focused modules?**
  _Cohesion score 0.011627906976744186 - nodes in this community are weakly interconnected._
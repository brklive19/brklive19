BRKLIVE19 MULTI-USER MIGRATION — STAGE 1 STAGING PACKAGE

This package is based on BRKLIVE19-Firebase-OTP-Update.zip.
It adds:
- multiuser-data.js: UID-scoped path helpers (no reads/writes by itself)
- multiuser-migration-preview.html: admin session + local JSON parsing/review only

It intentionally does NOT change the existing production pages, Firebase rules, or database.
The existing scorer and eight overlay theme files still use legacy shared paths. They must not be switched to users/{uid} until all controllers, overlays, and the private OBS delivery service are updated and tested together.

HOW TO TEST SAFELY
1. Deploy this package only to a separate staging site/branch, not over the live website.
2. Sign in as the existing admin at brklive19.in in the same browser profile.
3. Open /multiuser-migration-preview.html on the staging origin.
4. Select the browser backup JSON and Firebase RTDB export JSON.
5. Confirm admin UID and local parse summary.
6. Send a screenshot. No writes occur.

PROPOSED DATA LAYOUT
users/{uid}/tournaments
users/{uid}/matches
users/{uid}/players
users/{uid}/cricket/liveScoreByMatch/{matchId}
users/{uid}/cricket/liveScore
users/{uid}/football/live/{matchId}
users/{uid}/football/penaltyShootout/{matchId}
users/{uid}/settings/themes
users/{uid}/publishedOverlays/{matchId}
users/{uid}/migration

SECURITY WARNING
Do not deploy proposed rules yet. Do not remove legacy root nodes. Private OBS links require an authenticated server/Cloudflare Worker token validator; Firebase RTDB rules cannot safely validate an arbitrary opaque URL token by themselves.

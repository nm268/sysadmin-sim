# SysAdmin & M365 Interview Simulator

Interactive Microsoft Cloud & Remote IT lab built by **Nigel Moore** — combining incident simulations, Microsoft Graph telemetry (with a 1-click zero-credential **Recruiter Demo Sandbox** plus official MSAL.js OAuth 2.0 BYO-tenant integration), a timed interview rubric coach, curated video training, and a native iOS wrapper.

## Quick Start (Web)

Run a local web server from this folder:

```bash
python3 -m http.server 8765
```

Or open the hosted static site directly and click **Try Demo Tenant (No Sign-In)** in **Live Tenant Lab** to inspect sample Microsoft Graph responses, generate dynamic live-tenant tickets, and verify all 5 hands-on portal missions without credentials.

## Native iOS App (`ios/SysAdminSim.xcodeproj`)

The native SwiftUI + `WKWebView` wrapper embeds a local loopback HTTP server (`LocalWebServer.swift` on `127.0.0.1:8765`) so MSAL.js redirect URIs work seamlessly on-device.

After editing web files (`index.html`, `styles.css`, `app.js`), sync them into the iOS bundle before building in Xcode:

```bash
bash ios/sync_webapp.sh
```

## Modules & Features
1. **Readiness Dashboard** — Clickable progress cards (`localStorage` persisted), Light/Dark theme toggle, and custom inline SVG icons.
2. **Live Ticket Lab (11 Scenarios + Dynamic Live Tickets)** — Entra ID Error 53003 Conditional Access, Intune Stolen Corporate iPhone Wipe + Entra Revoke Sessions, M365 Service Health Outage Triage, Day-1 E5 Onboarding, Silent App Deployment Failures, MFA Phone Replacement, Non-Compliant Device Remediation, AI Workflow Escalations, MSP L2 Defender XDR / Purview DLP, Hybrid Entra Join + AVD FSLogix triage, PowerShell / Graph API audits, plus dynamic tickets generated from Microsoft Graph or Demo Sandbox data.
3. **Mock Interview Coach (13 Questions + 2-Min Timer)** — Keyword rubric scoring, coach hints, and personalized model answers.
4. **Curated Video Academy (8 Verified YouTube Tutorials)** — Embedded player + interview takeaways across Entra ID, Intune, and M365 Admin Center.
5. **Rapid-Fire Interview Cheat Sheet** — Wipe vs. Retire vs. Fresh Start, MFA vs. SSO vs. Conditional Access, Onboarding/Offboarding checklists, and AI workflow hygiene.
6. **Live Tenant Lab (Recruiter Demo Sandbox + MSAL.js Microsoft Graph)** — Zero-credential 1-click **Recruiter Demo Mode** alongside BYO Entra ID OAuth 2.0 (`User.Read`, `User.Read.All`, `Group.Read.All`, `Policy.Read.All`, `DeviceManagementManagedDevices.Read.All`, `AuditLog.Read.All`, `ServiceHealth.Read.All`).


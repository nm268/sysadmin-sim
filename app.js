// =========================================================
// SysAdmin & M365 Interview Simulator — Upgraded UI + Icons
// Tailored for Nigel Moore (Entra ID, Intune, M365, AI)
// =========================================================

// Cohesive Fluent-inspired SVG Icon System (Zero Emojis)
const ICONS = {
  dashboard: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>`,
  ticket: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h6M7 17h4"/></svg>`,
  mic: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/></svg>`,
  video: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  "cloud-link": `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 12v5m0 0-2-2m2 2 2-2"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5.5 3.4 9.7 8 11 4.6-1.3 8-5.5 8-11V5l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  devices: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="14" height="10" rx="1.5"/><path d="M6 18h6M9 14v4"/><rect x="16" y="8" width="6" height="12" rx="1.5"/></svg>`,
  cloud: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></svg>`,
  award: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="M8.5 13 7 22l5-3 5 3-1.5-9"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  terminal: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  "arrow-right": `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>`,
  external: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3h7v7m0-7L10 14"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  bulb: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z"/></svg>`,
  play: `<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`
};

function icon(name) {
  return ICONS[name] || "";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function hydrateIcons() {
  document.querySelectorAll("[data-icon]").forEach(el => {
    el.innerHTML = icon(el.dataset.icon);
  });
}

// =========================================================
// Theme Management (Light / Dark)
// =========================================================
const THEME_KEY = "nigel_sysadmin_sim_theme";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  const iconEl = document.getElementById("theme-icon");
  if (iconEl) {
    iconEl.innerHTML = theme === "dark" ? icon("sun") : icon("moon");
  }
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const preferred = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  applyTheme(saved || preferred);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

// =========================================================
// Curriculum & Simulation Data
// =========================================================
const TICKETS = [
  {
    id: "t1",
    code: "INC-1042",
    category: "Entra ID",
    portalUrl: "entra.microsoft.com / Monitoring & health / Sign-in logs",
    priority: "High",
    title: "Remote Employee Blocked While Traveling Abroad",
    reporter: "Sarah Jenkins (Account Executive)",
    summary: "Sarah is traveling internationally and says Microsoft 365 keeps showing 'Your sign-in was successful, but does not meet the criteria to access this resource' (Error 53003).",
    steps: [
      {
        q: "1. Which portal do you open FIRST to investigate Error 53003?",
        options: [
          "Microsoft Entra Admin Center -> Sign-in logs (check Conditional Access tab)",
          "Microsoft 365 Admin Center -> Billing -> Your products",
          "Microsoft Intune -> Apps -> App protection policies"
        ],
        answer: 0
      },
      {
        q: "2. Sign-in logs show the policy 'Block Unrecognized Countries' triggered. What is the safest remediation?",
        options: [
          "Disable the 'Block Unrecognized Countries' Conditional Access policy for the whole company",
          "Verify travel with her manager/HR, then add her to a temporary time-bound travel exclusion group (with MFA still required)",
          "Reset her password and tell her to use a public VPN"
        ],
        answer: 1
      }
    ],
    explanation: "Error 53003 always indicates a Conditional Access block. Checking Entra ID Sign-in logs -> Conditional Access tab shows the exact policy that fired. Never disable a tenant-wide security policy; verify travel authorization and use a scoped, time-bound exclusion group while keeping MFA enforced.",
    soundbite: "\"When a user reports Error 53003, I go straight to Entra ID Sign-in logs and inspect the Conditional Access tab to see which policy blocked them. If it's legitimate travel, I verify approval and apply a time-bound exclusion group while keeping MFA enforced so we maintain Zero Trust.\""
  },
  {
    id: "t2",
    code: "INC-1051",
    category: "Intune",
    portalUrl: "intune.microsoft.com / Devices / All devices / Remote actions",
    priority: "Critical",
    title: "Stolen Corporate iPhone — Immediate Data Protection",
    reporter: "Marcus Lee (Field Sales)",
    summary: "Marcus left his company-owned corporate iPhone in a rideshare 20 minutes ago. It has Outlook, Teams, and Salesforce synced with client data.",
    steps: [
      {
        q: "1. Which Microsoft Intune remote action should you execute on a stolen COMPANY-OWNED iPhone?",
        options: [
          "Retire (removes only company apps/data, leaves personal data)",
          "Wipe (factory resets the entire corporate device as soon as it checks in)",
          "Sync (forces a routine policy check-in)"
        ],
        answer: 1
      },
      {
        q: "2. What immediate companion action should you take in Microsoft Entra ID?",
        options: [
          "Revoke active sign-in sessions and require re-authentication / reset MFA tokens if needed",
          "Delete the user's entire Microsoft 365 account permanently",
          "Wait 24 hours to see if the rideshare driver returns the phone"
        ],
        answer: 0
      }
    ],
    explanation: "For a lost/stolen corporate-owned device, use Intune 'Wipe' (factory reset) rather than 'Retire' (which is for BYOD). Pairing that with Entra ID 'Revoke sessions' immediately cuts off active refresh tokens even before the phone checks back in.",
    soundbite: "\"On a stolen corporate phone, I immediately revoke active sessions in Entra ID to invalidate tokens and trigger a Remote Wipe in Microsoft Intune so the device factory-resets the moment it connects to Wi-Fi or cellular.\""
  },
  {
    id: "t3",
    code: "INC-1064",
    category: "M365 Admin",
    portalUrl: "admin.microsoft.com / Health / Service health",
    priority: "High",
    title: "Widespread Outlook & Teams Connection Failures",
    reporter: "14 Users Across East Coast",
    summary: "Multiple remote employees simultaneously report that Outlook Web and Teams messages are failing to send.",
    steps: [
      {
        q: "1. What is your VERY FIRST diagnostic check when multiple users report the same M365 issue?",
        options: [
          "Reinstall Office 365 on each user's laptop one by one",
          "Open Microsoft 365 Admin Center -> Health -> Service Health to check for active Microsoft advisories/incidents",
          "Flush DNS on your own workstation"
        ],
        answer: 1
      },
      {
        q: "2. Service Health confirms an active Exchange Online / Teams advisory (EX948210). What should you do next?",
        options: [
          "Post a proactive status update to affected users/ticket queue with the incident ID and monitor Service Health until resolved",
          "Start migrating mailboxes to a new tenant",
          "Close all 14 tickets without notifying the users"
        ],
        answer: 0
      }
    ],
    explanation: "Checking M365 Admin Center -> Service Health first saves hours of unnecessary local troubleshooting during a regional Microsoft outage. Proactive communication prevents duplicate tickets.",
    soundbite: "\"Whenever multiple users report Outlook or Teams issues at once, my first step is checking the Microsoft 365 Admin Center Service Health dashboard. If there's a known regional advisory, I communicate proactively with users and track the incident rather than wasting time reinstalling local apps.\""
  },
  {
    id: "t4",
    code: "INC-1070",
    category: "M365 Admin",
    portalUrl: "admin.microsoft.com / Users / Active users / Add a user",
    priority: "Medium",
    title: "Day-1 Onboarding: New Remote Analyst Needs Office 365 E5",
    reporter: "HR Onboarding Automation",
    summary: "New hire Jordan Rivera starts Monday at 9 AM EST. Needs an M365 account, Office 365 E5 license, Salesforce SSO access, and a Windows laptop auto-configured at sign-in.",
    steps: [
      {
        q: "1. Where do you create the account and assign the Office 365 E5 license?",
        options: [
          "Microsoft 365 Admin Center -> Users -> Active Users -> Add a user (assign E5 license & groups)",
          "Windows Control Panel -> User Accounts",
          "Microsoft Store for Business"
        ],
        answer: 0
      },
      {
        q: "2. How do you ensure Jordan gets Salesforce SSO and silent M365 app installation on their new laptop?",
        options: [
          "Email them a shared company Salesforce password and a ZIP file of installers",
          "Add Jordan to the Salesforce SSO Entra ID security group and ensure their device is enrolled in Intune / Windows Autopilot",
          "Give Jordan Global Administrator permissions so they can install everything themselves"
        ],
        answer: 1
      }
    ],
    explanation: "Group-based licensing/access in Entra ID + M365 Admin Center combined with Intune Autopilot delivers zero-touch Day-1 onboarding without violating least-privilege security.",
    soundbite: "\"For Day-1 onboarding, I provision the account and assign the E5 license in M365 Admin Center, add the user to role-based Entra ID security groups for SaaS SSO like Salesforce, and rely on Intune enrollment profiles to silently deploy M365 apps as soon as they sign in.\""
  },
  {
    id: "t5",
    code: "INC-1083",
    category: "Intune",
    portalUrl: "intune.microsoft.com / Apps / Windows / Device install status",
    priority: "Medium",
    title: "Silent App Deployment Failing on Managed Windows Laptops",
    reporter: "Operations Team",
    summary: "A required business app pushed via Microsoft Intune shows 'Failed' on 6 Windows 11 laptops while succeeding on 40 others.",
    steps: [
      {
        q: "1. Where in Intune do you inspect the exact failure reason for those 6 devices?",
        options: [
          "Intune Admin Center -> Apps -> select the app -> Device install status (review error code & detection rule)",
          "M365 Admin Center -> Billing -> Invoices",
          "Entra ID -> Enterprise Applications -> Single sign-on"
        ],
        answer: 0
      },
      {
        q: "2. Device install status shows the laptops haven't checked in for 5 days and one had a failed detection rule. Next step?",
        options: [
          "Trigger a remote Sync in Intune once online, verify the Win32 detection rule/prerequisites, and check IME logs if it persists",
          "Immediately Wipe all 6 laptops",
          "Tell users to download a random installer from Google"
        ],
        answer: 0
      }
    ],
    explanation: "Intune's Device install status reveals error codes (like 0x87D1041C detection failures). Checking check-in timestamps, triggering Sync, and inspecting Intune Management Extension (IME) logs pinpoints the issue cleanly.",
    soundbite: "\"When a silent Intune app deployment fails on a subset of devices, I check Apps -> Device install status for the error code, confirm device check-in/compliance state, trigger a sync, and inspect the detection rule or IME logs rather than blindly re-imaging.\""
  },
  {
    id: "t6",
    code: "INC-1091",
    category: "Entra ID",
    portalUrl: "entra.microsoft.com / Users / Authentication methods",
    priority: "High",
    title: "User Replaced Their Phone & Cannot Complete MFA",
    reporter: "David Kim (Customer Success)",
    summary: "David upgraded to a new iPhone and traded in his old one. He can't sign in to Outlook or ServiceNow because Microsoft Authenticator prompts go to his old phone.",
    steps: [
      {
        q: "1. Before resetting David's MFA methods, what MUST you do first?",
        options: [
          "Verify David's identity using an approved secondary verification method (e.g., manager callback / video ID check / HR verification)",
          "Immediately click 'Require re-register MFA' based on a chat message from an unknown number",
          "Disable MFA permanently on his account"
        ],
        answer: 0
      },
      {
        q: "2. Once verified, where do you reset his MFA in Microsoft Entra ID?",
        options: [
          "Entra Admin Center -> Users -> David Kim -> Authentication methods -> 'Require re-register multifactor authentication' (and issue a Temporary Access Pass if needed)",
          "Intune -> Devices -> Retire",
          "M365 Admin Center -> Service Health"
        ],
        answer: 0
      }
    ],
    explanation: "Social engineering attacks frequently target help desks for MFA resets. Always verify identity out-of-band first, then use Entra ID -> Authentication methods -> Require re-register MFA (or Temporary Access Pass).",
    soundbite: "\"MFA resets are a top social-engineering vector, so I always verify the user's identity out-of-band first. Then in Entra ID under Authentication Methods, I require re-registration of MFA—or issue a time-limited Temporary Access Pass—so they can enroll their new phone safely.\""
  },
  {
    id: "t7",
    code: "INC-1098",
    category: "Intune",
    portalUrl: "intune.microsoft.com / Devices / Windows / Device compliance",
    priority: "Medium",
    title: "Device Marked 'Non-Compliant' Blocking Email Access",
    reporter: "Elena Rostova (Finance)",
    summary: "Elena's corporate Windows laptop is blocked from Outlook by a Conditional Access policy requiring a compliant device.",
    steps: [
      {
        q: "1. Where do you check WHICH specific setting failed compliance?",
        options: [
          "Intune Admin Center -> Devices -> Windows -> Elena's laptop -> Device compliance (inspect the failed setting, e.g., BitLocker / OS version / Defender)",
          "M365 Admin Center -> Reports -> Usage",
          "Entra ID -> Company branding"
        ],
        answer: 0
      },
      {
        q: "2. You see 'Minimum OS version' failed because Windows Updates were paused. What is the fix?",
        options: [
          "Install the pending Windows security update, run a Company Portal / Intune Sync, and verify compliance turns green",
          "Exempt Finance from all device compliance policies",
          "Create a new Entra ID user account for Elena"
        ],
        answer: 0
      }
    ],
    explanation: "Intune's Device compliance blade shows the exact failing rule (BitLocker, OS version, Firewall, Defender). Fixing the root cause and syncing restores access without weakening Zero Trust.",
    soundbite: "\"When Conditional Access blocks a non-compliant laptop, I open the device's Compliance blade in Intune to pinpoint the exact failing rule—like an overdue OS patch or BitLocker—remediate it, and trigger a sync so Conditional Access automatically restores access.\""
  },
  {
    id: "t8",
    code: "INC-1105",
    category: "AI Workflow",
    portalUrl: "itsm.internal / Escalations / Tier-2-to-Tier-3 Handoff",
    priority: "Medium",
    title: "Escalating a Complex 20-Minute Ticket Using AI Workflow Skills",
    reporter: "Tier 2 Queue",
    summary: "You've troubleshot an intermittent SSO redirect loop on ServiceNow for 20 minutes and need to escalate to Tier 3 while creating a reusable KB doc.",
    steps: [
      {
        q: "1. Which data hygiene rule MUST you follow before using an AI assistant to structure your escalation notes?",
        options: [
          "Paste raw user passwords, session tokens, and full PII so the AI has complete context",
          "Sanitize/redact PII, passwords, and tenant secrets first, keeping only anonymized error codes, logs, and troubleshooting steps",
          "Skip documentation completely and just ping Tier 3 'it's broken'"
        ],
        answer: 1
      },
      {
        q: "2. What makes a reusable AI workflow skill valuable to an IT support team?",
        options: [
          "A standardized prompt/skill template that formats escalation handoffs (exact error, scope, steps tested, Entra sign-in correlation ID, next hypothesis) and generates consistent KB drafts",
          "Letting AI auto-close tickets without human verification",
          "Using random unverified commands directly in production"
        ],
        answer: 0
      }
    ],
    explanation: "Hiring managers LOVE candidates who combine AI workflow productivity with strict security hygiene (no PII/secrets leaked) and human-in-the-loop verification.",
    soundbite: "\"I use structured AI prompts and reusable workflow skills to turn sanitized troubleshooting notes into crisp Tier-3 escalations and KB articles—always redacting PII/secrets and verifying every technical step myself.\""
  },
  {
    id: "t9",
    code: "PALM-201",
    category: "Entra ID",
    portalUrl: "security.microsoft.com / Incidents & entra.microsoft.com / Sign-in logs",
    priority: "Critical",
    title: "Palmiq L2 MSP: Suspected BEC & Defender XDR / Purview DLP Alert",
    reporter: "Regulated Client SOC Escalation (CMMC / NIST)",
    summary: "Microsoft Defender XDR flagged anomalous impossible-travel logins followed by external mailbox forwarding and a Purview DLP alert on a client finance account.",
    steps: [
      {
        q: "1. What is your IMMEDIATE L2 containment sequence in Entra ID and Exchange Online?",
        options: [
          "Revoke all Entra ID refresh sessions, reset password, inspect Entra Sign-in logs, and check/remove malicious Exchange Inbox forwarding rules or rogue OAuth consents",
          "Wait 24 hours to see if the user reports anything wrong",
          "Delete the user's mailbox and disable Purview DLP"
        ],
        answer: 0
      },
      {
        q: "2. How do Microsoft Purview DLP and Sensitivity Labels prevent unauthorized CUI/PII exfiltration for NIST 800-171 & CMMC clients?",
        options: [
          "By allowing every user Global Administrator permissions by default",
          "By classifying/encrypting sensitive files with Sensitivity Labels and enforcing Purview DLP policies to block or audit external sharing across M365 & endpoints",
          "By turning off MFA for external guests"
        ],
        answer: 1
      }
    ],
    explanation: "In an MSP/SOC L2 escalation, BEC containment requires revoking refresh tokens, resetting credentials, checking Entra sign-in logs, and auditing Inbox rules. Purview DLP + Sensitivity Labels + least privilege keep NIST/CMMC environments protected.",
    soundbite: "\"On a Defender XDR BEC alert, I contain first—revoking Entra sessions, resetting credentials, auditing sign-in logs, and clearing malicious Inbox forwarding rules—while relying on Purview DLP and Sensitivity Labels to keep CUI/PII protected.\""
  },
  {
    id: "t10",
    code: "PALM-202",
    category: "Intune",
    portalUrl: "portal.azure.com / Azure Virtual Desktop & intune.microsoft.com",
    priority: "High",
    title: "Palmiq L2 MSP: Hybrid Entra Join Failure & AVD Session Host Triage",
    reporter: "Client Engineering Team (L1 Escalation)",
    summary: "A hybrid-joined Windows laptop is failing Conditional Access, and another remote user reports getting a temporary profile or sign-in failure on Azure Virtual Desktop (AVD).",
    steps: [
      {
        q: "1. Which command on the Windows laptop verifies Hybrid Entra Join state and Primary Refresh Token (PRT) health?",
        options: [
          "dsregcmd /status (check AzureAdJoined, DomainJoined, and AzureAdPrt) plus Intune Device compliance",
          "net user administrator /active:yes",
          "format c: /fs:ntfs"
        ],
        answer: 0
      },
      {
        q: "2. When an AVD user logs in and hits a blank temporary profile or connection failure, what do you inspect FIRST?",
        options: [
          "Check AVD Host Pool / Session Host health (ensure hosts aren't in Drain Mode or unavailable) and inspect FSLogix profile container storage/stale .VHDX locks",
          "Re-register the entire M365 tenant",
          "Uninstall Microsoft Teams from every client workstation"
        ],
        answer: 0
      }
    ],
    explanation: "dsregcmd /status quickly isolates Hybrid Entra Join and PRT issues alongside Intune compliance (BitLocker/OS patch). For AVD, most login and profile issues trace back to Session Host availability/Drain Mode or FSLogix profile container locks/capacity.",
    soundbite: "\"For hybrid Windows auth issues I start with dsregcmd /status and Intune compliance; for AVD profile issues I check Host Pool session health and Drain Mode, then verify FSLogix VHDX storage and stale locks.\""
  },
  {
    id: "t11",
    code: "PALM-203",
    category: "M365 Admin",
    portalUrl: "psa.msp.internal / Tickets & graph.microsoft.com / v1.0",
    priority: "Medium",
    title: "Palmiq L2 MSP: Multi-Tenant Graph API / PowerShell Audit & PSA Escalation",
    reporter: "Palmiq Service Delivery Lead",
    summary: "A client onboarding audit needs a quick inventory of unlicensed/blocked accounts and MFA status across 120 users, plus clean L2->L3 handoff documentation for an upstream Fortinet firewall issue.",
    steps: [
      {
        q: "1. What is the safest way to run a PowerShell / Microsoft Graph API audit (`Get-MgUser` / `/v1.0/users`) in an MSP environment?",
        options: [
          "Verify you are connected to the exact target client tenant ID, run read-only `GET` queries first, and validate target scope before any write changes",
          "Run bulk `Remove-MgUser` scripts across all partner tenants simultaneously",
          "Share your Partner Admin credentials in a plain-text ticket note"
        ],
        answer: 0
      },
      {
        q: "2. What makes an L2 PSA escalation note and SOP update genuinely useful to L3 / L5 engineers?",
        options: [
          "Only writing 'Escalating to L3, firewall broken'",
          "Meticulous PSA documentation: affected scope, root-cause hypothesis, exact diagnostic outputs (nslookup / Test-NetConnection / Entra correlation IDs), steps tested, and SOP updates",
          "Closing the ticket as Resolved without contacting the client"
        ],
        answer: 1
      }
    ],
    explanation: "MSP L2 engineers protect multi-tenant safety by verifying tenant context and using read-only Graph/PowerShell audits first, while thorough PSA documentation prevents L3/network engineers from repeating basic triage.",
    soundbite: "\"In a multi-tenant MSP, I always confirm tenant context and run read-only PowerShell or Graph API queries before modifying anything, and I document exact diagnostics and root-cause findings in the PSA so escalations move fast.\""
  }
];

const INTERVIEW_QUESTIONS = [
  {
    id: "q1",
    category: "Intro & Pitch",
    title: "Tell me about yourself and why you're applying for this remote IT / SysAdmin role.",
    prompt: "Deliver a tight 60–90 second pitch connecting your Stride K12 remote contractor work, M365/Entra/Intune stack, and AI workflow skills.",
    keywords: ["remote", "stride", "entra", "intune", "microsoft 365", "m365", "troubleshooting", "ai", "workflow"],
    hint: "Structure: Present (3+ yrs remote contractor at Stride K12 via Randstad supporting M365/Entra/Intune) -> Past (fast-paced customer & POS ops at Sam's/Walmart) -> Differentiator (AI prompt & skill-based workflow automation) -> Future (why this role).",
    modelAnswer: "I'm Nigel Moore, a remote technical and operations specialist with over three years of experience as a remote contractor supporting Stride K12 Inc. through Randstad Sourceright. My core focus is the Microsoft cloud stack—specifically Microsoft Entra ID for IAM, MFA, SSO, and Conditional Access; Microsoft Intune for MDM/MAM enrollment, compliance, app deployment, and remote wipes; and the Microsoft 365 Admin Center for user onboarding, E5 licensing, and Service Health monitoring. Earlier in my career at Walmart and Sam's Club, I built strong communication and troubleshooting habits under high-volume workloads. I also enjoy building reusable AI prompts and skill-based workflows to streamline ticket triage and documentation safely, and I'm excited to bring that remote reliability and M365/Intune skill set to your team."
  },
  {
    id: "q2",
    category: "Entra ID",
    title: "Explain the difference between MFA, SSO, and Conditional Access in Microsoft Entra ID.",
    prompt: "Define each clearly and give a concrete real-world example of how they work together.",
    keywords: ["mfa", "sso", "conditional access", "saas", "salesforce", "servicenow", "country", "compliant", "policy"],
    hint: "Tie each term to a real scenario: MFA = extra verification factor; SSO = one login for Salesforce/ServiceNow; Conditional Access = the Zero Trust 'If-Then' gatekeeper.",
    modelAnswer: "In Microsoft Entra ID, all three work together to secure user access. Single Sign-On (SSO) lets remote employees sign in once with their corporate Entra credentials to access third-party SaaS apps like Salesforce or ServiceNow—which reduces password fatigue and makes offboarding instant. Multi-Factor Authentication (MFA) adds a second verification layer beyond the password, like Microsoft Authenticator, to stop stolen-credential attacks. Conditional Access is the 'If-Then' Zero Trust engine that evaluates signals—like user location, risk, and Intune device compliance—and enforces controls, such as requiring MFA for all remote staff or blocking logins from unrecognized countries or non-compliant devices."
  },
  {
    id: "q3",
    category: "Intune",
    title: "What is the difference between Wipe and Retire in Microsoft Intune, and when do you use each?",
    prompt: "Walk through corporate-owned vs. BYOD scenarios.",
    keywords: ["wipe", "retire", "byod", "corporate", "factory", "personal", "lost", "stolen"],
    hint: "Wipe = full factory reset for lost/stolen corporate devices. Retire = removes only company data/apps on BYOD personal phones.",
    modelAnswer: "In Microsoft Intune, Wipe performs a full factory reset of the entire device—removing both corporate and personal data—so I use Wipe when a company-owned laptop or iPhone is lost, stolen, or being decommissioned. Retire, on the other hand, removes only managed corporate apps, policies, and company email/data while leaving the user's personal photos and apps untouched—making Retire the right choice for BYOD personal phones when an employee leaves or stops using their personal device for work."
  },
  {
    id: "q4",
    category: "M365 Admin",
    title: "Walk me through your Day-1 onboarding and same-day offboarding process in Microsoft 365.",
    prompt: "Cover licensing, security groups, MFA, sign-in blocking, and mailbox preservation.",
    keywords: ["license", "e5", "block", "revoke", "session", "shared mailbox", "group", "intune"],
    hint: "Onboarding: create user, assign E3/E5 license, security groups for SSO, MFA & Intune enrollment. Offboarding: block sign-in, revoke sessions, convert to shared mailbox, reclaim license.",
    modelAnswer: "For Day-1 onboarding, I create the account in the Microsoft 365 Admin Center, assign the appropriate license such as Office 365 E5, add the user to role-based Entra ID security groups so they automatically get SaaS SSO and Teams/SharePoint access, and ensure their laptop or phone enrolls smoothly in Intune for silent M365 app deployment. For offboarding, security comes first: I immediately block sign-in in Entra ID, revoke all active refresh sessions, reset the password, convert their mailbox to a Shared Mailbox so the manager keeps access while freeing up the paid license, remove group memberships, and trigger an Intune Wipe or Retire on their device."
  },
  {
    id: "q5",
    category: "Troubleshooting",
    title: "A remote user says 'Outlook won't connect.' Walk me through your troubleshooting steps.",
    prompt: "Show structured, calm Tier 1 -> Tier 2 diagnostic methodology.",
    keywords: ["service health", "scope", "single", "multiple", "owa", "web", "mfa", "internet", "sign-in"],
    hint: "Start with scope (one user or everyone? Check M365 Service Health!), then isolate client vs. account (test Outlook on the Web / OWA), check Entra sign-in logs & network.",
    modelAnswer: "First, I determine scope—is it just this user or multiple users? I check the Microsoft 365 Admin Center Service Health dashboard to rule out a known Exchange Online outage. Next, I isolate whether it's the local Outlook app or their account by having them test Outlook on the Web (OWA) and verifying internet connectivity. If OWA works, I focus on the local Outlook profile, cached credentials, or Office updates. If OWA also fails, I check Entra ID Sign-in logs to see if a Conditional Access policy, expired password, MFA prompt, or license issue is blocking authentication."
  },
  {
    id: "q6",
    category: "Troubleshooting",
    title: "What do you do if you've spent 20 minutes troubleshooting a ticket and still don't have a solution?",
    prompt: "Explain how you stay composed, avoid rabbit holes, and hand off cleanly.",
    keywords: ["logs", "kb", "escalate", "steps", "error", "screenshots", "scope", "communicate"],
    hint: "Hiring managers want to know you respect SLAs, document what you already tried, and don't escalate empty tickets.",
    modelAnswer: "At the 20-minute mark, I pause to step back so I don't tunnel-vision. I quickly double-check the basics—Service Health, recent policy changes, Entra sign-in logs, and our internal knowledge base. If I still don't have a clear path to resolution, I update the user on status and escalate to Tier 2/3 with a complete handoff note: the exact error message and screenshots, user/device details, whether the issue affects one or multiple users, every troubleshooting step I already tested, and relevant log IDs so the next engineer doesn't repeat my work."
  },
  {
    id: "q7",
    category: "AI & Workflow",
    title: "How do you use AI tools or automation in your IT support workflow?",
    prompt: "Showcase your strength in prompting AI with reusable skills while emphasizing security.",
    keywords: ["prompt", "skill", "workflow", "documentation", "kb", "sanitize", "pii", "verify"],
    hint: "Highlight building reusable AI skills/prompts for repetitive workflows, AND explicitly mention never sharing PII/passwords and always verifying outputs.",
    modelAnswer: "I'm very comfortable prompting AI and building reusable AI skills to streamline multi-step operational workflows—for example, standardizing ticket triage checklists, drafting clear knowledge-base articles after resolving a new issue, and formatting concise escalation handoffs. At the same time, I treat security as non-negotiable: I never paste passwords, tokens, or sensitive PII into public AI tools, and I always verify every technical step or script before running it in a live environment."
  },
  {
    id: "q8",
    category: "Behavioral",
    title: "How do you prioritize and stay organized when 15 tickets hit the queue at once?",
    prompt: "Explain impact vs. urgency triage and remote self-management.",
    keywords: ["urgency", "impact", "priority", "sla", "triage", "communicate", "notes"],
    hint: "Mention Impact x Urgency matrix (company-wide outage or security/stolen phone first, single password reset next, low-priority requests last).",
    modelAnswer: "I triage tickets by impact and urgency. Security incidents like a stolen phone or widespread issues affecting multiple users come first, followed by single-user work stoppages like MFA lockouts, and then standard requests like software installs or license changes. I log clear notes in the ticketing system as I work, send quick expectation-setting updates to waiting users, and batch similar quick wins so SLAs stay green without letting complex tickets fall through the cracks."
  },
  {
    id: "q9",
    category: "Intune",
    title: "How does automated zero-touch device enrollment work in Microsoft Intune?",
    prompt: "Explain what happens when a new remote employee opens a corporate Windows laptop or iPhone.",
    keywords: ["autopilot", "enrollment", "compliance", "apps", "silent", "sign in", "policies"],
    hint: "Mention Windows Autopilot / Apple Business Manager -> user signs in with Entra ID -> Intune automatically applies security policies, BitLocker/compliance, and silently deploys M365 apps.",
    modelAnswer: "With Windows Autopilot for Windows laptops and Automated Device Enrollment (via Apple Business Manager) for corporate iPhones, IT doesn't have to manually image every machine before shipping it to a remote employee. The device hardware ID is registered to our tenant, so as soon as the employee unboxes it, connects to Wi-Fi, and signs in with their Entra ID credentials, Intune automatically enrolls the device, enforces compliance and security policies, and silently installs Microsoft 365 and required business apps."
  },
  {
    id: "q10",
    category: "Behavioral",
    title: "Tell me about a time you dealt with a frustrated or non-technical user.",
    prompt: "Use the STAR method (Situation, Task, Action, Result) drawing on your Stride K12 or retail experience.",
    keywords: ["calm", "listen", "empathy", "plain", "jargon", "resolved", "follow up"],
    hint: "Empathy first, plain non-jargon language, step-by-step guidance, and confirming everything works before closing.",
    modelAnswer: "In both my remote K-12 contractor work and high-volume customer roles, I've worked with users who were stressed because a technical glitch was blocking their workday. My approach is always to stay calm, acknowledge their frustration first, and avoid heavy technical jargon. I walk them through one clear step at a time—using screen share when helpful—explain what caused the issue in plain English, confirm everything works end-to-end before wrapping up, and document the fix so they feel supported rather than rushed."
  },
  {
    id: "q11",
    category: "Entra ID",
    title: "Palmiq L2: How do you investigate a Defender XDR / BEC alert and support NIST or CMMC compliance in M365?",
    prompt: "Walk through immediate compromised-account containment, log review, and Microsoft Purview DLP / Sensitivity Labels.",
    keywords: ["revoke", "sign-in logs", "inbox rules", "mfa", "purview", "dlp", "least privilege", "nist", "cmmc"],
    hint: "Containment first: revoke refresh sessions, reset password, require MFA re-registration, check Entra sign-in logs and Exchange Inbox forwarding rules; then explain Purview DLP, Sensitivity Labels, and least-privilege controls for NIST/CMMC.",
    modelAnswer: "First I contain the incident in Entra ID by revoking all active refresh sessions, resetting the password, requiring MFA re-registration, and checking Entra sign-in logs for suspicious IPs or legacy auth. Next, in Defender XDR and Exchange Online I inspect and remove malicious Inbox forwarding rules and rogue OAuth app grants, then check sent items. To protect regulated NIST 800-171 and CMMC environments long term, I enforce least-privilege access, Conditional Access with MFA, and Microsoft Purview Sensitivity Labels plus DLP policies to stop sensitive CUI or PII from leaving the tenant."
  },
  {
    id: "q12",
    category: "Intune",
    title: "Palmiq L2: How would you troubleshoot Hybrid Entra Join, BitLocker, or an Azure Virtual Desktop (AVD) login issue?",
    prompt: "Cover dsregcmd /status, Intune compliance checks, and AVD host pool / FSLogix container triage.",
    keywords: ["dsregcmd", "hybrid", "intune", "bitlocker", "avd", "host pool", "fslogix", "compliance"],
    hint: "Mention dsregcmd /status (DomainJoined, AzureAdJoined, AzureAdPrt), Intune Device Compliance (BitLocker/OS version), and AVD Host Pool health, Drain Mode, and FSLogix VHDX profile locks.",
    modelAnswer: "For Hybrid Entra Join or workstation compliance issues, I run dsregcmd /status on the endpoint to confirm AzureAdJoined, DomainJoined, and AzureAdPrt are healthy, then inspect Intune Device Compliance to verify BitLocker escrow, Defender health, or OS patch level. On Azure Virtual Desktop (AVD), I check Entra sign-in logs and verify the Host Pool has healthy available session hosts not stuck in Drain Mode; if a user hits a temporary profile error, I inspect FSLogix VHDX profile container storage for capacity limits or stale session locks."
  },
  {
    id: "q13",
    category: "M365 Admin",
    title: "Palmiq L2: How do you handle escalated L2 MSP tickets, PSA documentation, and PowerShell/Graph API automation?",
    prompt: "Show multi-tenant discipline, root-cause analysis (RCA), SOP ownership, and safe scripting.",
    keywords: ["msp", "psa", "rca", "sop", "powershell", "graph", "escalate", "sla"],
    hint: "Discuss L1-to-L2 ownership, root-cause analysis, meticulous PSA notes and SOP updates, and verifying target tenant context with read-only PowerShell/Graph API checks first.",
    modelAnswer: "In an MSP L2 role, I own escalated tickets end-to-end by confirming scope and SLA urgency, reviewing logs to find the true root cause rather than just rebooting, and keeping meticulous PSA notes so L1 can solve repeat issues and L3 gets clean handoffs with correlation IDs and steps already tested. I also update internal SOPs after resolving recurring gaps. When auditing tenants with PowerShell or Microsoft Graph API—which I actively practice in my live Entra lab—I confirm exact customer tenant context first and run read-only queries before making scoped changes."
  }
];

const VIDEOS = [
  {
    id: "v1",
    ytId: "W8U1Ihi0l54",
    track: "Entra ID",
    title: "Microsoft Entra Conditional Access Made Easy: Complete Beginner Guide",
    desc: "Step-by-step walkthrough of Conditional Access named locations, authentication strengths, Report-only mode, and the What If testing tool.",
    takeaways: [
      "Always test new Conditional Access policies in Report-only mode first.",
      "Keep a break-glass emergency admin account excluded from CA policies.",
      "Use the 'What If' tool to simulate sign-ins before enforcing."
    ]
  },
  {
    id: "v2",
    ytId: "zmisKsvbtQY",
    track: "Entra ID",
    title: "Master Conditional Access in Entra ID: Assignments, Conditions & Controls",
    desc: "Learn how to move past Security Defaults, configure user/group assignments, read sign-in logs, and enforce MFA cleanly.",
    takeaways: [
      "Understand the 3 parts of Conditional Access: Assignments, Conditions, and Access Controls.",
      "Read Entra Sign-in logs -> Conditional Access tab to diagnose Error 53003.",
      "Block legacy authentication protocols to stop credential-stuffing attacks."
    ]
  },
  {
    id: "v3",
    ytId: "1lCTS4bt7qQ",
    track: "Intune",
    title: "Microsoft Intune Made Simple | The Complete Beginner's Guide (Andy Malone)",
    desc: "Comprehensive introduction to Microsoft Intune covering Entra ID integration, MDM enrollment, configuration profiles, compliance policies, and app deployment.",
    takeaways: [
      "Know how Entra ID (identity) and Intune (device state) connect for Zero Trust.",
      "Understand the difference between Compliance Policies (evaluate health) and Configuration Profiles (push settings).",
      "See how Intune manages Windows, iOS, macOS, and Android from one console."
    ]
  },
  {
    id: "v4",
    ytId: "atwcPj5DMgo",
    track: "Intune",
    title: "Mastering Microsoft Intune Made Easy For Beginners (Bearded365Guy)",
    desc: "Practical tenant walkthrough covering enrollment restrictions, security baselines, silent app deployment, and compliance monitoring.",
    takeaways: [
      "How enrollment restrictions prevent unauthorized personal devices from joining MDM.",
      "Deploying Microsoft 365 Apps and Win32 line-of-business packages silently.",
      "Monitoring Device Install Status to troubleshoot failed app pushes."
    ]
  },
  {
    id: "v5",
    ytId: "K22tyNWGiqM",
    track: "Intune",
    title: "How to Wipe & Remove a Windows Device from Microsoft Intune",
    desc: "Focused step-by-step demonstration of Intune Remote Wipe, Retire, and safely purging lost or retired endpoints.",
    takeaways: [
      "Wipe = factory reset for lost/stolen corporate devices; Retire = company data only for BYOD.",
      "Understand what happens if a device is offline when Wipe is triggered (queues until check-in).",
      "Always pair Wipe with revoking active sessions in Entra ID."
    ]
  },
  {
    id: "v6",
    ytId: "6eswu7J3Sxw",
    track: "M365 Admin",
    title: "Microsoft 365 Admin Center Full Course: Manage M365 Like a Pro",
    desc: "Complete tour of the M365 Admin Center: active users, groups, licensing, billing, Service Health, Message Center, and specialized admin portals.",
    takeaways: [
      "Navigate between M365 Admin Center, Entra, Intune, Exchange, and Teams portals.",
      "Check Health -> Service Health first during multi-user Outlook/Teams issues.",
      "Track subscriptions and unused licenses under Billing -> Licenses."
    ]
  },
  {
    id: "v7",
    ytId: "R08pFm00NTg",
    track: "M365 Admin",
    title: "M365 User Management Full Training: Onboarding, Offboarding & Licenses",
    desc: "End-to-end employee lifecycle training covering user creation, E3/E5 license assignment, sign-in blocking, shared mailbox conversion, and offboarding.",
    takeaways: [
      "Day-1 onboarding: create user -> assign license -> add security groups -> verify MFA.",
      "Offboarding best practice: block sign-in -> revoke sessions -> convert to Shared Mailbox -> reclaim license.",
      "Avoid deleting accounts immediately when mailbox retention is required."
    ]
  },
  {
    id: "v8",
    ytId: "RHUNZqhz0tA",
    track: "Interview Prep",
    title: "M365 Admin Center Interview Masterclass (Tier 1–3 Q&A)",
    desc: "Slide-driven technical interview Q&A covering real-world M365 troubleshooting, Entra ID governance, E3 vs. E5 licensing, and Service Health.",
    takeaways: [
      "Practice speaking concisely about E3 vs. E5 security and compliance differences.",
      "Explain Microsoft's Shared Responsibility Model in cloud administration.",
      "Frame every technical answer around security, user impact, and verification."
    ]
  }
];

// =========================================================
// State Persistence (localStorage)
// =========================================================
const STORAGE_KEY = "nigel_sysadmin_sim_v1";
const TENANT_CFG_KEY = "nigel_sysadmin_sim_tenant_cfg";
const FULL_SCOPES_GRANTED_KEY = "nigel_sysadmin_sim_full_scopes";
let state = loadState();
let activeTicketId = TICKETS[0].id;
let activeQuestionId = INTERVIEW_QUESTIONS[0].id;
let activeVideoId = VIDEOS[0].id;
let ticketFilter = "all";
let videoFilter = "all";
let ticketSelections = {};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        solvedTickets: parsed.solvedTickets || {},
        practicedQuestions: parsed.practicedQuestions || {},
        watchedVideos: parsed.watchedVideos || {},
        completedMissions: parsed.completedMissions || {}
      };
    }
  } catch (e) {}
  return { solvedTickets: {}, practicedQuestions: {}, watchedVideos: {}, completedMissions: {} };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateProgressUI();
}

// =========================================================
// Navigation & Progress
// =========================================================
function switchView(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add("active");
  const navBtn = document.querySelector(`.nav-btn[data-view="${viewName}"]`);
  if (navBtn) navBtn.classList.add("active");
  if (viewName === "videos") {
    loadVideoPlayer(activeVideoId, true);
  }
}

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.querySelectorAll("[data-jump]").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.jump));
});

document.getElementById("reset-progress-btn").addEventListener("click", () => {
  if (confirm("Reset all Ticket Lab, Mock Interview, Video, and Live Mission progress?")) {
    state = { solvedTickets: {}, practicedQuestions: {}, watchedVideos: {}, completedMissions: {} };
    ticketSelections = {};
    saveState();
    renderTicketList();
    renderTicketWorkspace();
    renderQuestionList();
    renderInterviewWorkspace();
    renderVideoGrid();
    loadVideoPlayer(activeVideoId);
    if (typeof renderMissionsGrid === "function") renderMissionsGrid();
  }
});

function updateProgressUI() {
  const tCount = TICKETS.filter(t => state.solvedTickets[t.id]).length;
  const qCount = Object.keys(state.practicedQuestions).length;
  const vCount = Object.keys(state.watchedVideos).length;
  const totalItems = TICKETS.length + INTERVIEW_QUESTIONS.length + VIDEOS.length;
  const doneItems = tCount + qCount + vCount;
  const pct = Math.round((doneItems / totalItems) * 100);

  document.getElementById("nav-ticket-count").textContent = `${tCount}/${TICKETS.length}`;
  document.getElementById("nav-interview-count").textContent = `${qCount}/${INTERVIEW_QUESTIONS.length}`;
  document.getElementById("nav-video-count").textContent = `${vCount}/${VIDEOS.length}`;

  const allFilterBtn = document.getElementById("ticket-filter-all");
  if (allFilterBtn) allFilterBtn.textContent = `All (${TICKETS.length})`;

  document.getElementById("kpi-tickets").textContent = `${tCount} / ${TICKETS.length}`;
  document.getElementById("kpi-interviews").textContent = `${qCount} / ${INTERVIEW_QUESTIONS.length}`;
  document.getElementById("kpi-videos").textContent = `${vCount} / ${VIDEOS.length}`;
  document.getElementById("kpi-readiness").textContent = `${pct}%`;

  document.getElementById("sidebar-readiness-pct").textContent = `${pct}%`;
  document.getElementById("sidebar-readiness-bar").style.width = `${pct}%`;

  let rank = "Status: Warming Up";
  if (pct >= 85) rank = "Status: Interview Ready";
  else if (pct >= 55) rank = "Status: Strong Contender";
  else if (pct >= 25) rank = "Status: Building Momentum";
  document.getElementById("kpi-rank").textContent = rank;

  const missionsDone = Object.keys(state.completedMissions || {}).length;
  const missionPill = document.getElementById("missions-verified-pill");
  if (missionPill) missionPill.textContent = `${missionsDone}/5 Verified`;
}

// =========================================================
// Ticket Lab
// =========================================================
document.querySelectorAll("#ticket-filters .chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#ticket-filters .chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    ticketFilter = chip.dataset.filter;
    renderTicketList();
  });
});

function tagClass(cat) {
  if (cat === "Entra ID") return "entra";
  if (cat === "Intune") return "intune";
  if (cat === "M365 Admin") return "m365";
  return "ai";
}

function renderTicketList() {
  const container = document.getElementById("ticket-list");
  const filtered = ticketFilter === "all" ? TICKETS : TICKETS.filter(t => t.category === ticketFilter);
  container.innerHTML = filtered.map(t => {
    const solved = !!state.solvedTickets[t.id];
    const liveBadge = t.isLive ? `<span class="live-badge">LIVE</span>` : "";
    return `
      <div class="list-item ${t.id === activeTicketId ? "active" : ""} ${solved ? "done" : ""}" data-tid="${t.id}">
        <div class="item-top">
          <span>${t.code} &middot; ${t.category} ${liveBadge}</span>
          <span class="status-badge ${solved ? "solved" : "open"}">${solved ? `${icon("check")} Solved` : t.priority}</span>
        </div>
        <div class="item-title">${t.title}</div>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".list-item").forEach(el => {
    el.addEventListener("click", () => {
      activeTicketId = el.dataset.tid;
      renderTicketList();
      renderTicketWorkspace();
    });
  });
}

function renderTicketWorkspace(submitted = false) {
  const t = TICKETS.find(x => x.id === activeTicketId) || TICKETS[0];
  const picks = ticketSelections[t.id] || {};
  const isSolved = !!state.solvedTickets[t.id];
  const showResults = submitted || isSolved;

  let allCorrect = true;
  const stepsHtml = t.steps.map((step, sIdx) => {
    const picked = picks[sIdx];
    if (picked !== step.answer) allCorrect = false;
    const optsHtml = step.options.map((opt, oIdx) => {
      let cls = "option-btn";
      if (showResults) {
        if (oIdx === step.answer) cls += " correct";
        else if (picked === oIdx && oIdx !== step.answer) cls += " wrong";
      } else if (picked === oIdx) {
        cls += " selected";
      }
      return `<button class="${cls}" data-step="${sIdx}" data-opt="${oIdx}">${opt}</button>`;
    }).join("");
    return `
      <div class="step-block">
        <h4>${step.q}</h4>
        <div class="option-grid">${optsHtml}</div>
      </div>
    `;
  }).join("");

  let feedbackHtml = "";
  if (showResults) {
    const pass = isSolved || allCorrect;
    feedbackHtml = `
      <div class="feedback-box ${pass ? "pass" : "fail"}">
        <div class="feedback-title">
          ${pass ? icon("check") : icon("alert")}
          <span>${pass ? "Ticket Resolved Correctly" : "Review the Highlighted Correct Steps"}</span>
        </div>
        <p style="margin:8px 0 0;">${t.explanation}</p>
        <div class="soundbite">
          <div class="feedback-title" style="margin-bottom:4px;">${icon("mic")} <span>Interview Soundbite (Say this on the call)</span></div>
          ${t.soundbite}
        </div>
      </div>
    `;
  }

  const ws = document.getElementById("ticket-workspace");
  ws.innerHTML = `
    <div class="portal-bar">
      <span class="portal-dot"></span>
      <span>${t.portalUrl}</span>
      ${t.isLive ? `<span class="live-badge" style="margin-left:auto;">LIVE TENANT</span>` : ""}
    </div>
    <div class="console-banner">
      <div class="console-meta">
        <span class="pillar-tag ${tagClass(t.category)}">${t.category}</span>
        <span><strong>Ticket:</strong> ${t.code}</span>
        <span><strong>Priority:</strong> ${t.priority}</span>
        <span><strong>Reporter:</strong> ${t.reporter}</span>
      </div>
      <h3 style="margin:4px 0 6px;">${t.title}</h3>
      <p style="margin:0;color:var(--text-secondary);font-size:13.5px;">${t.summary}</p>
    </div>
    ${stepsHtml}
    <div style="display:flex;gap:10px;align-items:center;">
      <button class="btn primary" id="submit-ticket-btn">Verify Resolution</button>
      <button class="btn secondary" id="next-ticket-btn"><span>Next Ticket</span> ${icon("arrow-right")}</button>
    </div>
    ${feedbackHtml}
  `;

  ws.querySelectorAll(".option-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!ticketSelections[t.id]) ticketSelections[t.id] = {};
      ticketSelections[t.id][Number(btn.dataset.step)] = Number(btn.dataset.opt);
      renderTicketWorkspace(false);
    });
  });

  document.getElementById("submit-ticket-btn").addEventListener("click", () => {
    const currentPicks = ticketSelections[t.id] || {};
    const ok = t.steps.every((s, idx) => currentPicks[idx] === s.answer);
    if (ok) {
      state.solvedTickets[t.id] = true;
      saveState();
      renderTicketList();
    }
    renderTicketWorkspace(true);
  });

  document.getElementById("next-ticket-btn").addEventListener("click", () => {
    const idx = TICKETS.findIndex(x => x.id === activeTicketId);
    activeTicketId = TICKETS[(idx + 1) % TICKETS.length].id;
    renderTicketList();
    renderTicketWorkspace(false);
  });
}

// =========================================================
// Mock Interview Coach & Timer
// =========================================================
let timerSec = 120;
let timerInterval = null;

function renderTimer() {
  const m = String(Math.floor(timerSec / 60)).padStart(2, "0");
  const s = String(timerSec % 60).padStart(2, "0");
  document.getElementById("timer-display").textContent = `${m}:${s}`;
}

document.getElementById("timer-toggle").addEventListener("click", () => {
  const btn = document.getElementById("timer-toggle");
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    btn.textContent = "Start";
  } else {
    btn.textContent = "Pause";
    timerInterval = setInterval(() => {
      if (timerSec > 0) {
        timerSec--;
        renderTimer();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        btn.textContent = "Done";
      }
    }, 1000);
  }
});

document.getElementById("timer-reset").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSec = 120;
  document.getElementById("timer-toggle").textContent = "Start";
  renderTimer();
});

function renderQuestionList() {
  const container = document.getElementById("question-list");
  container.innerHTML = INTERVIEW_QUESTIONS.map((q, idx) => {
    const done = !!state.practicedQuestions[q.id];
    return `
      <div class="list-item ${q.id === activeQuestionId ? "active" : ""} ${done ? "done" : ""}" data-qid="${q.id}">
        <div class="item-top">
          <span>Q${idx + 1} &middot; ${q.category}</span>
          <span class="status-badge ${done ? "solved" : "open"}">${done ? `${icon("check")} Practiced` : "Practice"}</span>
        </div>
        <div class="item-title">${q.title}</div>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".list-item").forEach(el => {
    el.addEventListener("click", () => {
      activeQuestionId = el.dataset.qid;
      renderQuestionList();
      renderInterviewWorkspace();
    });
  });
}

function renderInterviewWorkspace() {
  const q = INTERVIEW_QUESTIONS.find(x => x.id === activeQuestionId) || INTERVIEW_QUESTIONS[0];
  const savedAnswer = (state.practicedQuestions[q.id] && state.practicedQuestions[q.id].text) || "";
  const ws = document.getElementById("interview-workspace");

  ws.innerHTML = `
    <span class="pillar-tag ${tagClass(q.category)}">${q.category}</span>
    <h3 style="margin:10px 0 6px;font-size:18px;">${q.title}</h3>
    <p style="margin:0;color:var(--muted);font-size:13.5px;">${q.prompt}</p>

    <textarea class="answer-area" id="interview-input" placeholder="Type bullet points or speak your answer out loud while typing key phrases here...">${savedAnswer}</textarea>

    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <button class="btn primary" id="score-answer-btn">Score My Answer</button>
      <button class="btn secondary" id="toggle-hint-btn">${icon("bulb")} <span>Coach Hint</span></button>
      <button class="btn secondary" id="toggle-model-btn">${icon("sparkles")} <span>Model Answer</span></button>
      <button class="btn ghost" id="next-q-btn"><span>Next Question</span> ${icon("arrow-right")}</button>
    </div>

    <div id="hint-box" class="feedback-box" style="display:none;">
      <div class="feedback-title">${icon("bulb")} <span>Coach Hint</span></div>
      <p style="margin:6px 0 0;">${q.hint}</p>
    </div>

    <div id="rubric-box" class="feedback-box" style="display:none;"></div>

    <div id="model-box" class="soundbite" style="display:none;">
      <div class="feedback-title">${icon("sparkles")} <span>Tailored Model Answer (Personalized to Your Resume)</span></div>
      <p style="margin:6px 0 0;">${q.modelAnswer}</p>
    </div>
  `;

  document.getElementById("toggle-hint-btn").addEventListener("click", () => {
    const el = document.getElementById("hint-box");
    el.style.display = el.style.display === "none" ? "block" : "none";
  });

  document.getElementById("toggle-model-btn").addEventListener("click", () => {
    const el = document.getElementById("model-box");
    el.style.display = el.style.display === "none" ? "block" : "none";
  });

  document.getElementById("score-answer-btn").addEventListener("click", () => {
    const text = document.getElementById("interview-input").value.trim();
    const lower = text.toLowerCase();
    const hits = q.keywords.filter(k => lower.includes(k));
    const scorePct = Math.round((hits.length / q.keywords.length) * 100);
    const pills = q.keywords.map(k => `<span class="kw-pill ${lower.includes(k) ? "hit" : ""}">${k}</span>`).join("");

    const box = document.getElementById("rubric-box");
    box.style.display = "block";
    box.className = `feedback-box ${scorePct >= 50 ? "pass" : "fail"}`;
    box.innerHTML = `
      <div class="feedback-title">${scorePct >= 50 ? icon("check") : icon("alert")} <span>Hiring Rubric Coverage: ${hits.length} / ${q.keywords.length} key concepts (${scorePct}%)</span></div>
      <p style="margin:6px 0 4px;">${scorePct >= 50 ? "Strong coverage — you hit solid technical & interview signals." : "Good start — weave in a few more highlighted concepts below, or compare with the Model Answer."}</p>
      <div class="keyword-pills">${pills}</div>
    `;

    state.practicedQuestions[q.id] = { text, scorePct };
    saveState();
    renderQuestionList();
  });

  document.getElementById("next-q-btn").addEventListener("click", () => {
    const idx = INTERVIEW_QUESTIONS.findIndex(x => x.id === activeQuestionId);
    activeQuestionId = INTERVIEW_QUESTIONS[(idx + 1) % INTERVIEW_QUESTIONS.length].id;
    renderQuestionList();
    renderInterviewWorkspace();
  });
}

// =========================================================
// Video Curriculum
// =========================================================
document.querySelectorAll("#video-filters .chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#video-filters .chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    videoFilter = chip.dataset.vfilter;
    renderVideoGrid();
  });
});

function loadVideoPlayer(vid, forceIframe = false) {
  activeVideoId = vid;
  const v = VIDEOS.find(x => x.id === vid) || VIDEOS[0];
  const videoView = document.getElementById("view-videos");
  const iframe = document.getElementById("yt-iframe");
  if (iframe && (forceIframe || (videoView && videoView.classList.contains("active")))) {
    const targetSrc = `https://www.youtube.com/embed/${v.ytId}`;
    if (iframe.getAttribute("src") !== targetSrc) {
      iframe.src = targetSrc;
    }
  }
  const trackEl = document.getElementById("active-video-track");
  trackEl.textContent = v.track;
  trackEl.className = `pillar-tag ${tagClass(v.track)}`;
  document.getElementById("active-video-ext").href = `https://www.youtube.com/watch?v=${v.ytId}`;
  document.getElementById("active-video-title").textContent = v.title;
  document.getElementById("active-video-desc").textContent = v.desc;
  document.getElementById("active-video-takeaways").innerHTML = v.takeaways.map(t => `<li>${t}</li>`).join("");

  const watched = !!state.watchedVideos[v.id];
  const btn = document.getElementById("toggle-watched-btn");
  btn.innerHTML = watched ? `${icon("check")} <span>Watched (Click to Undo)</span>` : `${icon("check")} <span>Mark as Watched</span>`;
  btn.className = watched ? "btn secondary" : "btn primary";
  renderVideoGrid();
}

document.getElementById("toggle-watched-btn").addEventListener("click", () => {
  if (state.watchedVideos[activeVideoId]) {
    delete state.watchedVideos[activeVideoId];
  } else {
    state.watchedVideos[activeVideoId] = true;
  }
  saveState();
  loadVideoPlayer(activeVideoId);
});

function renderVideoGrid() {
  const container = document.getElementById("video-grid");
  const filtered = videoFilter === "all" ? VIDEOS : VIDEOS.filter(v => v.track === videoFilter);
  container.innerHTML = filtered.map(v => {
    const watched = !!state.watchedVideos[v.id];
    return `
      <div class="video-card ${v.id === activeVideoId ? "active" : ""} ${watched ? "watched" : ""}" data-vid="${v.id}">
        <div class="item-top">
          <span class="pillar-tag ${tagClass(v.track)}">${v.track}</span>
          <span class="status-badge ${watched ? "solved" : "open"}">${watched ? `${icon("check")} Watched` : `${icon("play")} Play`}</span>
        </div>
        <h4>${v.title}</h4>
        <p>${v.desc}</p>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".video-card").forEach(card => {
    card.addEventListener("click", () => loadVideoPlayer(card.dataset.vid));
  });
}

// =========================================================
// Live Tenant Lab (MSAL.js + Microsoft Graph API)
// =========================================================
const BASE_SCOPES = ["User.Read", "User.Read.All"];
const FULL_GRAPH_SCOPES = [
  "User.Read",
  "User.Read.All",
  "Group.Read.All",
  "Policy.Read.All",
  "DeviceManagementManagedDevices.Read.All",
  "AuditLog.Read.All",
  "ServiceHealth.Read.All"
];

const LIVE_MISSIONS = [
  {
    id: "m1",
    category: "M365 Admin",
    title: "Day-1 User Onboarding",
    portal: "admin.microsoft.com / Users / Active users",
    desc: "Create at least one active non-admin test user (e.g., Jordan Rivera) and assign an M365 license in your practice tenant.",
    endpoint: "GET /v1.0/users?$top=50&$select=displayName,userPrincipalName,accountEnabled,assignedLicenses",
    requiredScopes: ["User.Read", "User.Read.All"]
  },
  {
    id: "m2",
    category: "Entra ID",
    title: "Same-Day Offboarding Block",
    portal: "entra.microsoft.com / Users / All users",
    desc: "Block sign-in (`accountEnabled: false`) on a test user account in Entra ID to simulate immediate employee offboarding.",
    endpoint: "GET /v1.0/users?$filter=accountEnabled eq false",
    requiredScopes: ["User.Read", "User.Read.All"]
  },
  {
    id: "m3",
    category: "Entra ID",
    title: "Security Group Access Control",
    portal: "entra.microsoft.com / Groups / All groups",
    desc: "Create a custom Entra ID Security Group (e.g., SG-Salesforce-SSO or SG-M365-Pilot) for role-based SaaS or license assignment.",
    endpoint: "GET /v1.0/groups?$filter=securityEnabled eq true",
    requiredScopes: ["Group.Read.All"]
  },
  {
    id: "m4",
    category: "Entra ID",
    title: "Zero Trust Conditional Access",
    portal: "entra.microsoft.com / Protection / Conditional Access",
    desc: "Configure at least one Conditional Access policy in Report-Only or Enabled mode (e.g., require MFA for remote logins).",
    endpoint: "GET /v1.0/identity/conditionalAccess/policies",
    requiredScopes: ["Policy.Read.All"]
  },
  {
    id: "m5",
    category: "M365 Admin",
    title: "Live Service Health & Sign-In Triage",
    portal: "admin.microsoft.com / Health / Service health",
    desc: "Inspect live Microsoft 365 Service Health overviews and recent Entra ID sign-in logs for advisories or Error 53003/50126 events.",
    endpoint: "GET /v1.0/admin/serviceAnnouncement/healthOverviews & auditLogs/signIns",
    requiredScopes: ["ServiceHealth.Read.All", "AuditLog.Read.All"]
  }
];

let msalInstance = null;
let msalConfigKeyLoaded = "";
let activeAccount = null;
let isDemoMode = false;
let missionFeedback = {}; // { [id]: { status: "pass"|"warn"|"fail", message: string } }
let liveSnapshot = {
  me: null,
  org: null,
  users: null,
  groups: null,
  devices: null,
  caPolicies: null,
  health: null,
  signIns: null
};

const DEMO_TENANT_DATA = {
  account: {
    name: "Nigel Moore (Sandbox Admin)",
    username: "nmoore@northwindcloud.onmicrosoft.com"
  },
  me: {
    displayName: "Nigel Moore",
    userPrincipalName: "nmoore@northwindcloud.onmicrosoft.com",
    jobTitle: "Remote Systems Administrator"
  },
  org: {
    value: [
      {
        displayName: "Northwind Cloud Logistics (Sandbox Demo)",
        id: "00000000-demo-4000-8000-000000000001",
        verifiedDomains: [{ name: "northwindcloud.onmicrosoft.com", isDefault: true }]
      }
    ]
  },
  users: {
    value: [
      { id: "u1", displayName: "Nigel Moore", userPrincipalName: "nmoore@northwindcloud.onmicrosoft.com", accountEnabled: true, assignedLicenses: [{ skuId: "c7df2760-2c81-4ef7-b578-5b5392b571df" }] },
      { id: "u2", displayName: "Sarah Jenkins", userPrincipalName: "sjenkins@northwindcloud.onmicrosoft.com", accountEnabled: true, assignedLicenses: [{ skuId: "c7df2760-2c81-4ef7-b578-5b5392b571df" }] },
      { id: "u3", displayName: "Marcus Lee", userPrincipalName: "mlee@northwindcloud.onmicrosoft.com", accountEnabled: true, assignedLicenses: [{ skuId: "05e9a617-0261-4cee-bb44-138d3ef5d965" }] },
      { id: "u4", displayName: "Elena Rostova", userPrincipalName: "erostova@northwindcloud.onmicrosoft.com", accountEnabled: true, assignedLicenses: [{ skuId: "c7df2760-2c81-4ef7-b578-5b5392b571df" }] },
      { id: "u5", displayName: "David Kim", userPrincipalName: "dkim@northwindcloud.onmicrosoft.com", accountEnabled: true, assignedLicenses: [{ skuId: "05e9a617-0261-4cee-bb44-138d3ef5d965" }] },
      { id: "u6", displayName: "Priya Patel", userPrincipalName: "ppatel@northwindcloud.onmicrosoft.com", accountEnabled: true, assignedLicenses: [{ skuId: "c7df2760-2c81-4ef7-b578-5b5392b571df" }] },
      { id: "u7", displayName: "Jordan Rivera (Offboarded)", userPrincipalName: "jrivera@northwindcloud.onmicrosoft.com", accountEnabled: false, assignedLicenses: [] },
      { id: "u8", displayName: "Temp Contractor", userPrincipalName: "tcontractor@northwindcloud.onmicrosoft.com", accountEnabled: true, assignedLicenses: [] }
    ]
  },
  groups: {
    value: [
      { id: "g1", displayName: "SG-Salesforce-SSO", description: "Entra SAML SSO access for remote Sales users" },
      { id: "g2", displayName: "SG-M365-E5-Users", description: "Dynamic license assignment group for Office 365 E5" },
      { id: "g3", displayName: "SG-Intune-Autopilot-Pilot", description: "Windows Autopilot zero-touch deployment ring" },
      { id: "g4", displayName: "SG-Travel-MFA-Exclusion", description: "Time-bound travel exception group (MFA still required)" }
    ]
  },
  devices: {
    value: [
      { id: "d1", deviceName: "NWL-WIN-014", operatingSystem: "Windows", complianceState: "compliant", userPrincipalName: "sjenkins@northwindcloud.onmicrosoft.com" },
      { id: "d2", deviceName: "NWL-IOS-089", operatingSystem: "iOS", complianceState: "compliant", userPrincipalName: "mlee@northwindcloud.onmicrosoft.com" },
      { id: "d3", deviceName: "NWL-FIN-042", operatingSystem: "Windows", complianceState: "noncompliant", userPrincipalName: "erostova@northwindcloud.onmicrosoft.com" },
      { id: "d4", deviceName: "NWL-MAC-019", operatingSystem: "macOS", complianceState: "compliant", userPrincipalName: "dkim@northwindcloud.onmicrosoft.com" },
      { id: "d5", deviceName: "NWL-WIN-031", operatingSystem: "Windows", complianceState: "compliant", userPrincipalName: "ppatel@northwindcloud.onmicrosoft.com" }
    ]
  },
  caPolicies: {
    value: [
      { id: "ca1", displayName: "CA-01 Require MFA for All Remote Users", state: "enabled" },
      { id: "ca2", displayName: "CA-02 Require Compliant Device for M365", state: "enabled" },
      { id: "ca3", displayName: "CA-03 Block Legacy Authentication Protocols", state: "enabledForReportingButNotEnforced" }
    ]
  },
  health: {
    value: [
      { service: "Exchange Online", status: "serviceDegradation" },
      { service: "Microsoft Teams", status: "serviceOperational" },
      { service: "SharePoint Online", status: "serviceOperational" },
      { service: "Microsoft Entra ID", status: "serviceOperational" }
    ]
  },
  signIns: {
    value: [
      { userDisplayName: "Sarah Jenkins", userPrincipalName: "sjenkins@northwindcloud.onmicrosoft.com", appDisplayName: "Salesforce", status: { errorCode: 53003, failureReason: "Blocked by Conditional Access policy CA-02" }, createdDateTime: "2026-12-12T15:10:00Z" },
      { userDisplayName: "Elena Rostova", userPrincipalName: "erostova@northwindcloud.onmicrosoft.com", appDisplayName: "Office 365 Exchange Online", status: { errorCode: 50126, failureReason: "Invalid username or password" }, createdDateTime: "2026-12-12T14:52:00Z" },
      { userDisplayName: "Marcus Lee", userPrincipalName: "mlee@northwindcloud.onmicrosoft.com", appDisplayName: "Microsoft Intune", status: { errorCode: 0, failureReason: "" }, createdDateTime: "2026-12-12T14:30:00Z" },
      { userDisplayName: "Nigel Moore", userPrincipalName: "nmoore@northwindcloud.onmicrosoft.com", appDisplayName: "Microsoft Graph Explorer", status: { errorCode: 0, failureReason: "" }, createdDateTime: "2026-12-12T14:05:00Z" }
    ]
  }
};

function normalizeGuidInput(raw) {
  let val = String(raw || "").trim().replace(/^["'{]+|["'}]+$/g, "");
  val = val.replace(/^https?:\/\/login\.microsoftonline\.com\//i, "");
  val = val.split(/[/?#]/)[0].trim();
  return val;
}

function getSavedTenantConfig() {
  try {
    return JSON.parse(localStorage.getItem(TENANT_CFG_KEY) || "{}");
  } catch (e) {
    return {};
  }
}

function saveTenantConfigValues(tenantId, clientId) {
  const clean = {
    tenantId: normalizeGuidInput(tenantId),
    clientId: normalizeGuidInput(clientId)
  };
  localStorage.setItem(TENANT_CFG_KEY, JSON.stringify(clean));
  return clean;
}

function hydrateConfigFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlTenant = normalizeGuidInput(params.get("tenantId") || "");
    const urlClient = normalizeGuidInput(params.get("clientId") || "");
    if (!urlTenant && !urlClient) return false;
    const existing = getSavedTenantConfig();
    saveTenantConfigValues(urlTenant || existing.tenantId || "", urlClient || existing.clientId || "");
    window.history.replaceState({}, "", window.location.pathname);
    return true;
  } catch (e) {
    return false;
  }
}

function showTenantBanner(type, htmlMsg) {
  const banner = document.getElementById("tenant-auth-banner");
  if (!banner) return;
  if (!htmlMsg) {
    banner.style.display = "none";
    banner.innerHTML = "";
    return;
  }
  const iconName = type === "pass" ? "check" : type === "fail" || type === "warn" ? "alert" : "cloud-link";
  banner.className = `tenant-banner ${type}`;
  banner.style.display = "flex";
  banner.innerHTML = `
    <div class="tenant-banner-body">
      <span class="inline-icon">${icon(iconName)}</span>
      <div>${htmlMsg}</div>
    </div>
    <button class="btn small ghost" id="dismiss-tenant-banner">Dismiss</button>
  `;
  const dismissBtn = document.getElementById("dismiss-tenant-banner");
  if (dismissBtn) dismissBtn.addEventListener("click", () => showTenantBanner("", ""));
}

function setTenantConnectionStatus(mode, text) {
  const pill = document.getElementById("tenant-status-pill");
  const txt = document.getElementById("tenant-status-text");
  if (!pill || !txt) return;
  pill.className = `tenant-status-pill ${mode}`;
  txt.textContent = text;

  const isConnected = mode === "connected";
  const demoBtn = document.getElementById("demo-tenant-btn");
  const loginPopupBtn = document.getElementById("msal-login-popup");
  const loginRedirectBtn = document.getElementById("msal-login-redirect");
  const consentAllBtn = document.getElementById("msal-consent-all");
  const refreshBtn = document.getElementById("graph-refresh");
  const logoutBtn = document.getElementById("msal-logout");
  const genBtn = document.getElementById("generate-live-tickets-btn");

  if (demoBtn) demoBtn.style.display = isConnected ? "none" : "inline-flex";
  if (loginPopupBtn) loginPopupBtn.style.display = isConnected ? "none" : "inline-flex";
  if (loginRedirectBtn) loginRedirectBtn.style.display = isConnected ? "none" : "inline-flex";
  if (consentAllBtn) consentAllBtn.style.display = isConnected && !isDemoMode ? "inline-flex" : "none";
  if (refreshBtn) refreshBtn.style.display = isConnected ? "inline-flex" : "none";
  if (logoutBtn) {
    logoutBtn.style.display = isConnected ? "inline-flex" : "none";
    logoutBtn.textContent = isDemoMode ? "Exit Demo Mode" : "Sign Out";
  }
  if (genBtn) genBtn.disabled = !isConnected;
}

async function ensureMsalInstance() {
  if (!window.msal || !window.msal.PublicClientApplication) {
    throw new Error("MSAL library failed to load from vendor/msal-browser.min.js.");
  }
  const tInput = document.getElementById("cfg-tenant-id");
  const cInput = document.getElementById("cfg-client-id");
  const saved = getSavedTenantConfig();
  const tenantId = normalizeGuidInput((tInput && tInput.value) || saved.tenantId || "");
  const clientId = normalizeGuidInput((cInput && cInput.value) || saved.clientId || "");

  if (tInput && tenantId) tInput.value = tenantId;
  if (cInput && clientId) cInput.value = clientId;

  if (!tenantId || !clientId) {
    throw new Error("Enter and save both your Directory (tenant) ID and Application (client) ID in Practice Tenant Config first.");
  }

  saveTenantConfigValues(tenantId, clientId);
  const key = `${tenantId}|${clientId}`;
  if (msalInstance && msalConfigKeyLoaded === key) return msalInstance;

  const cleanPath = (window.location.pathname || "/").replace(/index\.html$/i, "");
  const effectiveRedirectUri = cleanPath === "/"
    ? window.location.origin
    : `${window.location.origin}${cleanPath.endsWith("/") ? cleanPath : cleanPath + "/"}`;

  msalInstance = new window.msal.PublicClientApplication({
    auth: {
      clientId,
      authority: `https://login.microsoftonline.com/${tenantId}`,
      redirectUri: effectiveRedirectUri
    },
    cache: {
      cacheLocation: "localStorage",
      storeAuthStateInCookie: false
    }
  });
  if (typeof msalInstance.initialize === "function") {
    await msalInstance.initialize();
  }
  msalConfigKeyLoaded = key;
  return msalInstance;
}

async function acquireGraphToken(scopes = BASE_SCOPES, interactiveFallback = false) {
  const pca = await ensureMsalInstance();
  const account = activeAccount || (pca.getAllAccounts()[0] || null);
  if (!account) throw new Error("Not signed in to a practice tenant.");
  activeAccount = account;
  pca.setActiveAccount(account);

  try {
    const res = await pca.acquireTokenSilent({ scopes, account });
    return res.accessToken;
  } catch (err) {
    if (interactiveFallback) {
      const res = await pca.acquireTokenPopup({ scopes, account });
      return res.accessToken;
    }
    throw err;
  }
}

async function safeGraphGet(path, scopes = BASE_SCOPES, preloadedToken = null) {
  let token = preloadedToken;
  if (!token) {
    try {
      token = await acquireGraphToken(scopes, false);
    } catch (tokenErr) {
      // Try falling back to base user scope if full scope failed silent consent
      if (scopes !== BASE_SCOPES) {
        try {
          token = await acquireGraphToken(BASE_SCOPES, false);
        } catch (baseErr) {
          return { ok: false, status: 401, scopeWarn: true, error: tokenErr.message || "Consent or interactive sign-in needed for this scope." };
        }
      } else {
        return { ok: false, status: 401, scopeWarn: true, error: tokenErr.message || "Token acquisition failed." };
      }
    }
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);
  try {
    const resp = await fetch(`https://graph.microsoft.com/v1.0${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal
    });
    const text = await resp.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) {}
    if (!resp.ok) {
      const msg = (data && data.error && data.error.message) || `HTTP ${resp.status}`;
      const isPermOrLicense = resp.status === 403 || resp.status === 404 || resp.status === 400;
      return { ok: false, status: resp.status, scopeWarn: isPermOrLicense, error: msg, data };
    }
    return { ok: true, status: resp.status, data };
  } catch (netErr) {
    const errMsg = netErr.name === "AbortError"
      ? "Microsoft Graph request timed out after 8s."
      : (netErr.message || "Network error calling Microsoft Graph.");
    return { ok: false, status: 0, scopeWarn: false, error: errMsg };
  } finally {
    clearTimeout(timeoutId);
  }
}

function renderTenantSnapshot() {
  const orgVal = document.getElementById("snap-org-val");
  const orgSub = document.getElementById("snap-org-sub");
  const usersVal = document.getElementById("snap-users-val");
  const usersSub = document.getElementById("snap-users-sub");
  const devVal = document.getElementById("snap-devices-val");
  const devSub = document.getElementById("snap-devices-sub");
  const polVal = document.getElementById("snap-policy-val");
  const polSub = document.getElementById("snap-policy-sub");

  if (!activeAccount) {
    orgVal.textContent = "Not Connected";
    orgSub.textContent = "Sign in with your practice tenant admin";
    usersVal.innerHTML = "&mdash;";
    usersSub.textContent = "Active / blocked / licensed breakdown";
    devVal.innerHTML = "&mdash;";
    devSub.textContent = "Total & compliance status";
    polVal.innerHTML = "&mdash;";
    polSub.textContent = "Conditional Access & M365 Service Health";
    return;
  }

  const meData = liveSnapshot.me && liveSnapshot.me.ok ? liveSnapshot.me.data : null;
  const orgArr = liveSnapshot.org && liveSnapshot.org.ok ? (liveSnapshot.org.data.value || []) : [];
  const orgName = (orgArr[0] && orgArr[0].displayName) || "Microsoft Entra Tenant";
  orgVal.textContent = orgName;
  orgSub.textContent = meData ? `${meData.displayName} (${meData.userPrincipalName})` : activeAccount.username;

  if (liveSnapshot.users && liveSnapshot.users.ok) {
    const users = liveSnapshot.users.data.value || [];
    const active = users.filter(u => u.accountEnabled !== false).length;
    const blocked = users.filter(u => u.accountEnabled === false).length;
    const licensed = users.filter(u => Array.isArray(u.assignedLicenses) && u.assignedLicenses.length > 0).length;
    usersVal.textContent = `${users.length} Users`;
    usersSub.textContent = `${active} active · ${blocked} blocked · ${licensed} licensed`;
  } else {
    usersVal.textContent = "Limited";
    usersSub.textContent = (liveSnapshot.users && liveSnapshot.users.error) || "Grant User.Read.All consent";
  }

  if (liveSnapshot.devices && liveSnapshot.devices.ok) {
    const devs = liveSnapshot.devices.data.value || [];
    const compliant = devs.filter(d => d.complianceState === "compliant").length;
    const nonCompliant = devs.filter(d => d.complianceState === "noncompliant").length;
    devVal.textContent = `${devs.length} Devices`;
    devSub.textContent = devs.length ? `${compliant} compliant · ${nonCompliant} non-compliant` : "0 enrolled Intune devices yet";
  } else {
    devVal.textContent = "Scope / Intune";
    devSub.textContent = "Requires Intune license + DeviceManagementManagedDevices.Read.All";
  }

  const caOk = liveSnapshot.caPolicies && liveSnapshot.caPolicies.ok;
  const healthOk = liveSnapshot.health && liveSnapshot.health.ok;
  const caList = caOk ? (liveSnapshot.caPolicies.data.value || []) : [];
  const healthList = healthOk ? (liveSnapshot.health.data.value || []) : [];
  const degraded = healthList.filter(h => h.status && h.status !== "serviceOperational").length;

  if (caOk || healthOk) {
    polVal.textContent = caOk ? `${caList.length} CA Policies` : `${healthList.length} Services`;
    polSub.textContent = `${caOk ? `${caList.length} CA` : "CA needs Entra P1"} · ${healthOk ? (degraded ? `${degraded} advisories` : `${healthList.length} services healthy`) : "Health scope needed"}`;
  } else {
    polVal.textContent = "Optional Scopes";
    polSub.textContent = "Requires Entra P1 / Policy.Read.All & ServiceHealth.Read.All";
  }
}

function activateDemoTenant() {
  isDemoMode = true;
  activeAccount = { ...DEMO_TENANT_DATA.account };
  missionFeedback = {};
  liveSnapshot = {
    me: { ok: true, status: 200, data: DEMO_TENANT_DATA.me },
    org: { ok: true, status: 200, data: DEMO_TENANT_DATA.org },
    users: { ok: true, status: 200, data: DEMO_TENANT_DATA.users },
    groups: { ok: true, status: 200, data: DEMO_TENANT_DATA.groups },
    devices: { ok: true, status: 200, data: DEMO_TENANT_DATA.devices },
    caPolicies: { ok: true, status: 200, data: DEMO_TENANT_DATA.caPolicies },
    health: { ok: true, status: 200, data: DEMO_TENANT_DATA.health },
    signIns: { ok: true, status: 200, data: DEMO_TENANT_DATA.signIns }
  };

  setTenantConnectionStatus("connected", "Demo Sandbox (Northwind Cloud)");
  renderTenantSnapshot();
  renderMissionsGrid();

  showTenantBanner(
    "pass",
    "<strong>Recruiter Demo Sandbox Active (Zero Credentials Used):</strong> Loaded simulated Microsoft Graph responses for <strong>Northwind Cloud Logistics</strong>. Click <strong>Generate Live Tickets</strong> below or test any <strong>Verify Against My Tenant</strong> mission card."
  );

  const statusNote = document.getElementById("live-tickets-status");
  if (statusNote) {
    statusNote.textContent = "Demo sandbox active (Northwind Cloud Logistics). Click Generate Live Tickets to inject realistic Entra ID, Intune, and M365 scenarios into your Live Ticket Lab.";
  }
}

async function loadTenantData(initialToken = null) {
  if (!activeAccount) return;
  if (isDemoMode) {
    activateDemoTenant();
    return;
  }
  setTenantConnectionStatus("connecting", "Syncing Microsoft Graph...");

  let sharedToken = typeof initialToken === "string" && initialToken ? initialToken : null;
  if (!sharedToken) {
    const hasFullGrant = localStorage.getItem(FULL_SCOPES_GRANTED_KEY) === "1";
    if (hasFullGrant) {
      try {
        sharedToken = await acquireGraphToken(FULL_GRAPH_SCOPES, false);
      } catch (fullErr) {
        localStorage.removeItem(FULL_SCOPES_GRANTED_KEY);
      }
    }
    if (!sharedToken) {
      try {
        sharedToken = await acquireGraphToken(BASE_SCOPES, false);
      } catch (baseErr) {
        sharedToken = null;
      }
    }
  }

  const [me, org, users, groups, devices, caPolicies, health, signIns] = await Promise.all([
    safeGraphGet("/me?$select=displayName,userPrincipalName,jobTitle", ["User.Read"], sharedToken),
    safeGraphGet("/organization?$select=displayName,id,verifiedDomains", ["User.Read", "User.Read.All"], sharedToken),
    safeGraphGet("/users?$top=50&$select=id,displayName,userPrincipalName,accountEnabled,assignedLicenses,userType", ["User.Read.All"], sharedToken),
    safeGraphGet("/groups?$filter=securityEnabled eq true&$top=50&$select=id,displayName,description", ["Group.Read.All"], sharedToken),
    safeGraphGet("/deviceManagement/managedDevices?$top=50&$select=id,deviceName,operatingSystem,complianceState,userPrincipalName", ["DeviceManagementManagedDevices.Read.All"], sharedToken),
    safeGraphGet("/identity/conditionalAccess/policies?$top=50&$select=id,displayName,state", ["Policy.Read.All"], sharedToken),
    safeGraphGet("/admin/serviceAnnouncement/healthOverviews?$select=service,status", ["ServiceHealth.Read.All"], sharedToken),
    safeGraphGet("/auditLogs/signIns?$top=10&$select=userDisplayName,userPrincipalName,appDisplayName,status,createdDateTime", ["AuditLog.Read.All"], sharedToken)
  ]);

  liveSnapshot = { me, org, users, groups, devices, caPolicies, health, signIns };

  const orgName = org.ok && org.data.value && org.data.value[0] ? org.data.value[0].displayName : activeAccount.username;
  setTenantConnectionStatus("connected", `Connected to ${orgName}`);
  renderTenantSnapshot();
  renderMissionsGrid();

  const statusNote = document.getElementById("live-tickets-status");
  if (statusNote) {
    statusNote.textContent = `Connected to ${orgName}. Click Generate Live Tickets to inject real-tenant scenarios directly into your Live Ticket Lab.`;
  }
}

async function preflightValidateTenant(tenantId, clientId) {
  let resp;
  try {
    resp = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/v2.0/.well-known/openid-configuration`);
  } catch (netErr) {
    throw new Error("Could not reach login.microsoftonline.com from this browser tab. If you are inside Antigravity's browser panel, click 'Copy Chrome Link' below and open it in Google Chrome.");
  }

  if (!resp.ok) {
    try {
      const swapCheck = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(clientId)}/v2.0/.well-known/openid-configuration`);
      if (swapCheck.ok) {
        throw new Error("Your Directory (tenant) ID and Application (client) ID are swapped! Click 'Swap IDs' below, then Sign In again.");
      }
    } catch (innerErr) {
      if (String(innerErr.message || "").includes("swapped")) throw innerErr;
    }
    throw new Error(`Tenant ID '${tenantId}' was not recognized by Microsoft Entra ID (HTTP ${resp.status}). Make sure Box 1 has your Directory (tenant) ID and Box 2 has your Application (client) ID from Entra Admin Center -> Overview.`);
  }
}

function clearStaleMsalInteractionLock() {
  [window.sessionStorage, window.localStorage].forEach(store => {
    try {
      const toRemove = [];
      for (let i = 0; i < store.length; i++) {
        const k = store.key(i);
        if (k && (k.includes("interaction.status") || k.includes("request.params") || k.includes("msal.interaction"))) {
          toRemove.push(k);
        }
      }
      toRemove.forEach(k => store.removeItem(k));
    } catch (e) {}
  });
}

function clearAllMsalCache() {
  [window.sessionStorage, window.localStorage].forEach(store => {
    try {
      const toRemove = [];
      for (let i = 0; i < store.length; i++) {
        const k = store.key(i);
        if (k && k !== STORAGE_KEY && k !== TENANT_CFG_KEY && k !== THEME_KEY && (k.startsWith("msal.") || k.includes("login.windows.net") || k.includes("login.microsoftonline.com") || k.includes("accesstoken") || k.includes("idtoken") || k.includes("refreshtoken"))) {
          toRemove.push(k);
        }
      }
      toRemove.forEach(k => store.removeItem(k));
    } catch (e) {}
  });
  try {
    localStorage.removeItem(FULL_SCOPES_GRANTED_KEY);
  } catch (e) {}
  msalInstance = null;
  msalConfigKeyLoaded = "";
  activeAccount = null;
}

async function handleSignIn(useRedirect = false) {
  showTenantBanner("", "");
  isDemoMode = false;
  const tInput = document.getElementById("cfg-tenant-id");
  const cInput = document.getElementById("cfg-client-id");
  const saved = getSavedTenantConfig();
  const tenantId = normalizeGuidInput((tInput && tInput.value) || saved.tenantId || "");
  const clientId = normalizeGuidInput((cInput && cInput.value) || saved.clientId || "");

  try {
    if (tInput && tenantId) tInput.value = tenantId;
    if (cInput && clientId) cInput.value = clientId;
    if (!tenantId || !clientId) {
      throw new Error("Enter and save both your Directory (tenant) ID and Application (client) ID in Practice Tenant Config first.");
    }

    clearStaleMsalInteractionLock();
    const pca = await ensureMsalInstance();
    setTenantConnectionStatus("connecting", "Signing in...");
    if (useRedirect) {
      await pca.loginRedirect({ scopes: BASE_SCOPES, prompt: "select_account" });
      return;
    }
    const response = await pca.loginPopup({ scopes: BASE_SCOPES, prompt: "select_account" });
    if (response && response.account) {
      activeAccount = response.account;
      pca.setActiveAccount(activeAccount);
      showTenantBanner("pass", `Signed in as <strong>${escapeHtml(activeAccount.username)}</strong>. Live tenant telemetry loaded below.`);
      await loadTenantData(response.accessToken);
    }
  } catch (err) {
    setTenantConnectionStatus("disconnected", "Disconnected");
    let finalMsg = err.message || "Sign-in failed.";
    if (/endpoints_resolution_error|invalid_tenant|authority/i.test(`${err.errorCode || ""} ${finalMsg}`)) {
      try {
        await preflightValidateTenant(tenantId, clientId);
      } catch (preErr) {
        finalMsg = preErr.message || finalMsg;
      }
    }
    showTenantBanner("fail", `<strong>Sign-In Issue:</strong> ${escapeHtml(finalMsg)}. Tip: If your popup was blocked or your Microsoft session is in Google Chrome, click <strong>Copy Chrome Link</strong> below and open it in Chrome.`);
  }
}

async function grantAllGraphScopes() {
  if (!activeAccount) return;
  showTenantBanner("", "");
  try {
    const pca = await ensureMsalInstance();
    setTenantConnectionStatus("connecting", "Requesting full Graph scopes...");
    let tokenResp = null;
    try {
      tokenResp = await pca.acquireTokenPopup({ scopes: FULL_GRAPH_SCOPES, account: activeAccount });
    } catch (popupErr) {
      if (/popup|block|window/i.test(String(popupErr.message || popupErr.errorCode || ""))) {
        await pca.acquireTokenRedirect({ scopes: FULL_GRAPH_SCOPES, account: activeAccount });
        return;
      }
      throw popupErr;
    }
    try {
      localStorage.setItem(FULL_SCOPES_GRANTED_KEY, "1");
    } catch (e) {}
    showTenantBanner("pass", "Additional Microsoft Graph scopes granted! Refreshing tenant telemetry...");
    await loadTenantData(tokenResp && tokenResp.accessToken);
  } catch (err) {
    setTenantConnectionStatus("connected", activeAccount.username);
    showTenantBanner("warn", `Could not grant all optional scopes (${escapeHtml(err.message || "Canceled")}). Core Users &amp; Tenant details remain connected.`);
  }
}

async function handleSignOut() {
  const wasDemo = isDemoMode;
  isDemoMode = false;
  clearAllMsalCache();
  liveSnapshot = { me: null, org: null, users: null, groups: null, devices: null, caPolicies: null, health: null, signIns: null };
  missionFeedback = {};
  setTenantConnectionStatus("disconnected", "Disconnected");
  renderTenantSnapshot();
  renderMissionsGrid();
  showTenantBanner("info", wasDemo
    ? "Exited Demo Sandbox mode. Click <strong>Try Demo Tenant (No Sign-In)</strong> anytime or sign in with your own Entra ID tenant."
    : "Signed out of SysAdmin Sim and cleared local auth tokens.");
}

function renderMissionsGrid() {
  const container = document.getElementById("live-missions-grid");
  if (!container) return;

  container.innerHTML = LIVE_MISSIONS.map(m => {
    const passed = !!(state.completedMissions && state.completedMissions[m.id]);
    const fb = missionFeedback[m.id];
    const cardState = fb ? (fb.status === "pass" ? "passed" : fb.status === "warn" ? "scope-warn" : "") : (passed ? "passed" : "");
    const badgeClass = passed || (fb && fb.status === "pass") ? "solved" : "open";
    const badgeLabel = passed || (fb && fb.status === "pass") ? `${icon("check")} Verified` : "Pending";
    const fbHtml = fb
      ? `<div class="mission-result ${fb.status}">${fb.message}</div>`
      : passed
      ? `<div class="mission-result pass">Previously verified against your practice tenant.</div>`
      : "";

    return `
      <div class="mission-card ${cardState}">
        <div class="mission-head">
          <span class="pillar-tag ${tagClass(m.category)}">${m.category}</span>
          <span class="status-badge ${badgeClass}">${badgeLabel}</span>
        </div>
        <h4>${m.title}</h4>
        <p class="mission-desc">${m.desc}</p>
        <div class="mission-endpoint">${escapeHtml(m.endpoint)}</div>
        ${fbHtml}
        <button class="btn small ${activeAccount ? "primary" : "secondary"}" data-verify-mission="${m.id}" ${activeAccount ? "" : "disabled"}>
          <span>${isDemoMode ? "Run Demo Verification" : "Verify Against My Tenant"}</span>
        </button>
      </div>
    `;
  }).join("");

  container.querySelectorAll("[data-verify-mission]").forEach(btn => {
    btn.addEventListener("click", () => verifyMission(btn.dataset.verifyMission));
  });
}

async function verifyMission(missionId) {
  if (!activeAccount) {
    showTenantBanner("warn", "Click <strong>Try Demo Tenant (No Sign-In)</strong> or sign in with Microsoft Entra ID before verifying missions.");
    return;
  }

  missionFeedback[missionId] = { status: "warn", message: isDemoMode ? "Querying Demo Graph Sandbox..." : "Querying Microsoft Graph..." };
  renderMissionsGrid();

  const fetchOrDemo = async (snapKey, path, scopes) => {
    if (isDemoMode) {
      return liveSnapshot[snapKey] || { ok: false, status: 404, error: "Demo data unavailable" };
    }
    return safeGraphGet(path, scopes);
  };

  if (missionId === "m1") {
    const res = await fetchOrDemo("users", "/users?$top=50&$select=id,displayName,userPrincipalName,accountEnabled,assignedLicenses", ["User.Read.All"]);
    if (!res.ok) {
      missionFeedback[missionId] = { status: res.scopeWarn ? "warn" : "fail", message: `Scope/Query notice: ${escapeHtml(res.error)}` };
    } else {
      const users = res.data.value || [];
      const myUpn = (activeAccount.username || "").toLowerCase();
      const nonSelfLicensed = users.filter(u => (u.userPrincipalName || "").toLowerCase() !== myUpn && u.accountEnabled !== false && Array.isArray(u.assignedLicenses) && u.assignedLicenses.length > 0);
      const anyOtherActive = users.filter(u => (u.userPrincipalName || "").toLowerCase() !== myUpn && u.accountEnabled !== false);
      if (nonSelfLicensed.length > 0) {
        state.completedMissions.m1 = true;
        saveState();
        const names = nonSelfLicensed.slice(0, 3).map(u => escapeHtml(u.displayName)).join(", ");
        missionFeedback[missionId] = { status: "pass", message: `Verified! Found ${nonSelfLicensed.length} active licensed user(s): ${names}.` };
      } else if (anyOtherActive.length > 0) {
        missionFeedback[missionId] = { status: "warn", message: `Found ${anyOtherActive.length} active test user(s) (${escapeHtml(anyOtherActive[0].displayName)}), but none have an assigned M365 license yet.` };
      } else {
        missionFeedback[missionId] = { status: "fail", message: "Only your signed-in admin account was found. Create a second test user in M365 Admin Center and assign a license." };
      }
    }
  } else if (missionId === "m2") {
    const res = await fetchOrDemo("users", "/users?$top=50&$select=id,displayName,userPrincipalName,accountEnabled", ["User.Read.All"]);
    if (!res.ok) {
      missionFeedback[missionId] = { status: res.scopeWarn ? "warn" : "fail", message: `Scope/Query notice: ${escapeHtml(res.error)}` };
    } else {
      const blocked = (res.data.value || []).filter(u => u.accountEnabled === false);
      if (blocked.length > 0) {
        state.completedMissions.m2 = true;
        saveState();
        const names = blocked.slice(0, 3).map(u => escapeHtml(u.displayName)).join(", ");
        missionFeedback[missionId] = { status: "pass", message: `Verified! Found ${blocked.length} sign-in blocked user(s): ${names}.` };
      } else {
        missionFeedback[missionId] = { status: "fail", message: "No sign-in blocked users found yet. Block sign-in on a test user in Entra ID -> Users and re-verify." };
      }
    }
  } else if (missionId === "m3") {
    const res = await fetchOrDemo("groups", "/groups?$filter=securityEnabled eq true&$top=50&$select=id,displayName", ["Group.Read.All"]);
    if (!res.ok) {
      missionFeedback[missionId] = { status: res.scopeWarn ? "warn" : "fail", message: `Requires Group.Read.All — click Grant Additional Graph Scopes above if not yet consented (${escapeHtml(res.error)}).` };
    } else {
      const groups = res.data.value || [];
      if (groups.length > 0) {
        state.completedMissions.m3 = true;
        saveState();
        const names = groups.slice(0, 3).map(g => escapeHtml(g.displayName)).join(", ");
        missionFeedback[missionId] = { status: "pass", message: `Verified! Found ${groups.length} security group(s): ${names}.` };
      } else {
        missionFeedback[missionId] = { status: "fail", message: "No security groups found yet. Create a security group in Entra ID -> Groups." };
      }
    }
  } else if (missionId === "m4") {
    const res = await fetchOrDemo("caPolicies", "/identity/conditionalAccess/policies?$top=50&$select=id,displayName,state", ["Policy.Read.All"]);
    if (!res.ok) {
      missionFeedback[missionId] = { status: "warn", message: `Conditional Access query unavailable — click Grant Additional Graph Scopes above or verify Entra ID P1/P2 trial (${escapeHtml(res.error)}).` };
    } else {
      const policies = res.data.value || [];
      const activeOrReport = policies.filter(p => p.state === "enabled" || p.state === "enabledForReportingButNotEnforced");
      if (activeOrReport.length > 0) {
        state.completedMissions.m4 = true;
        saveState();
        const names = activeOrReport.slice(0, 2).map(p => `${escapeHtml(p.displayName)} (${escapeHtml(p.state)})`).join(", ");
        missionFeedback[missionId] = { status: "pass", message: `Verified! Found ${activeOrReport.length} active/report-only CA policy: ${names}.` };
      } else {
        missionFeedback[missionId] = { status: "fail", message: "0 enabled or report-only Conditional Access policies found. Create one in Report-Only mode first." };
      }
    }
  } else if (missionId === "m5") {
    const [hRes, sRes] = await Promise.all([
      fetchOrDemo("health", "/admin/serviceAnnouncement/healthOverviews?$select=service,status", ["ServiceHealth.Read.All"]),
      fetchOrDemo("signIns", "/auditLogs/signIns?$top=10&$select=userDisplayName,status,appDisplayName", ["AuditLog.Read.All"])
    ]);
    if (!hRes.ok && !sRes.ok) {
      missionFeedback[missionId] = { status: "warn", message: `Needs ServiceHealth.Read.All or AuditLog.Read.All — click Grant Additional Graph Scopes above (${escapeHtml(hRes.error || sRes.error)}).` };
    } else {
      state.completedMissions.m5 = true;
      saveState();
      const hCount = hRes.ok ? (hRes.data.value || []).length : 0;
      const sList = sRes.ok ? (sRes.data.value || []) : [];
      const errSignIns = sList.filter(s => s.status && s.status.errorCode && s.status.errorCode !== 0);
      missionFeedback[missionId] = {
        status: "pass",
        message: `Verified! Inspected ${hCount} M365 services & ${sList.length} recent sign-in logs (${errSignIns.length} non-zero error events).`
      };
    }
  }

  renderMissionsGrid();
}

function generateLiveTickets() {
  if (!activeAccount) return;

  // Remove any previously injected live tickets
  for (let i = TICKETS.length - 1; i >= 0; i--) {
    if (TICKETS[i].isLive) TICKETS.splice(i, 1);
  }

  const users = liveSnapshot.users && liveSnapshot.users.ok ? (liveSnapshot.users.data.value || []) : [];
  const devices = liveSnapshot.devices && liveSnapshot.devices.ok ? (liveSnapshot.devices.data.value || []) : [];
  const caList = liveSnapshot.caPolicies && liveSnapshot.caPolicies.ok ? (liveSnapshot.caPolicies.data.value || []) : [];
  const healthList = liveSnapshot.health && liveSnapshot.health.ok ? (liveSnapshot.health.data.value || []) : [];
  const signIns = liveSnapshot.signIns && liveSnapshot.signIns.ok ? (liveSnapshot.signIns.data.value || []) : [];

  const targetUser = users.find(u => (u.userPrincipalName || "").toLowerCase() !== (activeAccount.username || "").toLowerCase()) || users[0];
  const userName = targetUser ? targetUser.displayName : (activeAccount.name || "Practice User");
  const userUpn = targetUser ? targetUser.userPrincipalName : activeAccount.username;
  const blockedUser = users.find(u => u.accountEnabled === false);
  const failedSignIn = signIns.find(s => s.status && s.status.errorCode && s.status.errorCode !== 0);
  const targetDevice = devices.find(d => d.complianceState === "noncompliant") || devices[0];
  const targetCa = caList[0];
  const degradedSvc = healthList.find(h => h.status && h.status !== "serviceOperational");

  const generated = [];

  // 1. Live Entra ID ticket from real user / sign-in / CA policy
  generated.push({
    id: "live-entra-1",
    isLive: true,
    code: "LIVE-ENTRA",
    category: "Entra ID",
    portalUrl: `entra.microsoft.com / Users / ${escapeHtml(userUpn)}`,
    priority: "High",
    title: failedSignIn
      ? `Sign-In Error ${failedSignIn.status.errorCode} for ${escapeHtml(failedSignIn.userDisplayName || userName)}`
      : `MFA & Conditional Access Review for ${escapeHtml(userName)}`,
    reporter: `${escapeHtml(userName)} (${escapeHtml(userUpn)})`,
    summary: failedSignIn
      ? `Live sign-in audit log shows error code ${failedSignIn.status.errorCode} (${escapeHtml(failedSignIn.status.failureReason || "sign-in blocked")}) on ${escapeHtml(failedSignIn.appDisplayName || "Microsoft 365")}.`
      : `Real-tenant audit check: ${escapeHtml(userName)} in your practice tenant needs MFA verification${targetCa ? ` under policy "${escapeHtml(targetCa.displayName)}" (${escapeHtml(targetCa.state)})` : ""} before accessing remote SaaS resources.`,
    steps: [
      {
        q: `1. Where do you check authentication details and policy hits for ${escapeHtml(userUpn)}?`,
        options: [
          "Microsoft Entra Admin Center -> Users -> Sign-in logs & Authentication methods",
          "Microsoft 365 Admin Center -> Billing -> Payment methods",
          "Local Windows Device Manager"
        ],
        answer: 0
      },
      {
        q: "2. How should you validate a new Conditional Access rule before locking out remote staff?",
        options: [
          "Enable it immediately on All Users including your emergency Global Admin",
          "Deploy in Report-only mode and test with the Entra ID 'What If' tool first",
          "Disable MFA tenant-wide"
        ],
        answer: 1
      }
    ],
    explanation: `Live tenant scenario built from ${escapeHtml(userUpn)}. Inspecting Entra ID Sign-in logs and testing CA rules in Report-only mode protects remote access without causing tenant-wide lockouts.`,
    soundbite: `"In my practice tenant, I validate Conditional Access changes in Report-only mode with the What If tool and verify individual blocks in Entra Sign-in logs before enforcing across all users."`
  });

  // 2. Live Intune ticket from real device (or realistic practice prompt if 0 devices enrolled yet)
  generated.push({
    id: "live-intune-1",
    isLive: true,
    code: "LIVE-INTUNE",
    category: "Intune",
    portalUrl: targetDevice ? `intune.microsoft.com / Devices / ${escapeHtml(targetDevice.deviceName)}` : "intune.microsoft.com / Devices / Enrollment",
    priority: targetDevice && targetDevice.complianceState === "noncompliant" ? "Critical" : "Medium",
    title: targetDevice
      ? `Endpoint ${targetDevice.complianceState === "noncompliant" ? "Compliance Remediation" : "Security Action"}: ${escapeHtml(targetDevice.deviceName)}`
      : `Enroll & Protect Corporate Endpoint for ${escapeHtml(userName)}`,
    reporter: targetDevice ? `${escapeHtml(targetDevice.userPrincipalName || userUpn)} (${escapeHtml(targetDevice.operatingSystem || "Managed OS")})` : `${escapeHtml(userName)} (${escapeHtml(userUpn)})`,
    summary: targetDevice
      ? `Live Intune inventory reports device "${escapeHtml(targetDevice.deviceName)}" (${escapeHtml(targetDevice.operatingSystem || "Endpoint")}) currently in state "${escapeHtml(targetDevice.complianceState || "unknown")}".`
      : `Your live tenant currently shows 0 enrolled Intune devices. ${escapeHtml(userName)} received a corporate Windows laptop that needs zero-touch enrollment and compliance enforcement.`,
    steps: [
      {
        q: targetDevice
          ? `1. If "${escapeHtml(targetDevice.deviceName)}" is company-owned and reported lost, which Intune remote action factory-resets it?`
          : "1. Which Intune capability automatically configures a corporate Windows laptop as soon as the user signs in?",
        options: targetDevice
          ? [
              "Retire (company data only)",
              "Wipe (full factory reset) + Revoke active Entra sessions",
              "Rename device"
            ]
          : [
              "Windows Autopilot automated enrollment + Entra ID sign-in",
              "Manual USB formatting by the employee",
              "Sharing one local administrator password"
            ],
        answer: targetDevice ? 1 : 0
      },
      {
        q: "2. Where do you verify which specific compliance rule (BitLocker, OS patch, Defender) passed or failed?",
        options: [
          "Intune Admin Center -> Devices -> Select device -> Device compliance",
          "Exchange Admin Center -> Mail flow",
          "Microsoft Teams -> Calling policies"
        ],
        answer: 0
      }
    ],
    explanation: `Real-tenant endpoint practice for ${targetDevice ? escapeHtml(targetDevice.deviceName) : escapeHtml(userUpn)}: Intune's Device compliance blade shows the exact failing control, while Wipe vs. Retire separates lost corporate hardware from BYOD.`,
    soundbite: `"Using Microsoft Intune, I distinguish corporate Wipe from BYOD Retire immediately on lost-device tickets and verify exact BitLocker or OS version failures right inside the device's Compliance blade."`
  });

  // 3. Live M365 Admin ticket from real Service Health & user count
  generated.push({
    id: "live-m365-1",
    isLive: true,
    code: "LIVE-M365",
    category: "M365 Admin",
    portalUrl: "admin.microsoft.com / Health / Service health & Active users",
    priority: degradedSvc ? "High" : "Medium",
    title: degradedSvc
      ? `Live Advisory Alert: ${escapeHtml(degradedSvc.service)} (${escapeHtml(degradedSvc.status)})`
      : `M365 Service Health & License Audit (${users.length || 1} Tenant Users)`,
    reporter: "M365 Admin Center Live Feed",
    summary: degradedSvc
      ? `Microsoft Graph Service Health currently flags ${escapeHtml(degradedSvc.service)} as "${escapeHtml(degradedSvc.status)}".`
      : `Live tenant check across ${users.length || 1} Entra user(s)${blockedUser ? ` including blocked account ${escapeHtml(blockedUser.displayName)}` : ""}. Verify license reclamation and Service Health triage.`,
    steps: [
      {
        q: "1. When an employee leaves and you block sign-in in Entra ID, how do you preserve emails while freeing up their paid E3/E5 license?",
        options: [
          "Convert the user mailbox to a Shared Mailbox in M365 Admin Center, then unassign the paid license",
          "Delete the user immediately and empty the Recycle Bin",
          "Keep paying for the E5 license forever"
        ],
        answer: 0
      },
      {
        q: "2. Before troubleshooting individual Outlook/Teams clients during a spike in tickets, what dashboard do you check first?",
        options: [
          "Microsoft 365 Admin Center -> Health -> Service health",
          "Windows Registry Editor",
          "SharePoint Site Storage Metrics"
        ],
        answer: 0
      }
    ],
    explanation: "Converting departed user mailboxes to Shared Mailboxes retains historical mail cleanly while reclaiming E3/E5 licenses, and checking Service Health avoids wasted local troubleshooting.",
    soundbite: `"During offboarding in M365 Admin Center, I block sign-in, revoke sessions, convert the mailbox to a Shared Mailbox so managers keep access, and reclaim the paid license immediately."`
  });

  TICKETS.unshift(...generated);
  activeTicketId = generated[0].id;
  saveState();
  renderTicketList();
  renderTicketWorkspace(false);

  const liveBanner = document.getElementById("live-tickets-banner");
  if (liveBanner) {
    liveBanner.style.display = "flex";
    liveBanner.innerHTML = `
      <div class="tenant-banner-body">
        <span class="inline-icon">${icon("sparkles")}</span>
        <span><strong>${generated.length} Live Tenant Tickets</strong> generated from your connected practice environment are marked with <strong>LIVE</strong> below.</span>
      </div>
    `;
  }

  const jumpBtn = document.getElementById("jump-live-tickets-btn");
  if (jumpBtn) jumpBtn.style.display = "inline-flex";
  const genStatus = document.getElementById("live-tickets-status");
  if (genStatus) {
    genStatus.textContent = `Injected ${generated.length} live-tenant tickets into your Live Ticket Lab! Click Open Live Ticket Lab to start triaging.`;
  }
}

async function initTenantLab() {
  const fromUrl = hydrateConfigFromUrl();
  const tInput = document.getElementById("cfg-tenant-id");
  const cInput = document.getElementById("cfg-client-id");
  const statusEl = document.getElementById("tenant-cfg-status");
  const saved = getSavedTenantConfig();

  if (saved.tenantId) tInput.value = saved.tenantId;
  if (saved.clientId) cInput.value = saved.clientId;

  document.getElementById("save-tenant-cfg").addEventListener("click", () => {
    const clean = saveTenantConfigValues(tInput.value, cInput.value);
    tInput.value = clean.tenantId;
    cInput.value = clean.clientId;
    msalConfigKeyLoaded = "";
    statusEl.textContent = "Saved locally — ready to sign in with Microsoft.";
    setTimeout(() => { statusEl.textContent = ""; }, 4000);
  });

  document.getElementById("swap-tenant-ids").addEventListener("click", () => {
    const oldTenant = tInput.value;
    const oldClient = cInput.value;
    const clean = saveTenantConfigValues(oldClient, oldTenant);
    tInput.value = clean.tenantId;
    cInput.value = clean.clientId;
    msalConfigKeyLoaded = "";
    statusEl.textContent = "Swapped IDs and saved — click Sign In with Microsoft.";
    setTimeout(() => { statusEl.textContent = ""; }, 5000);
  });

  document.getElementById("copy-chrome-link").addEventListener("click", async () => {
    const clean = saveTenantConfigValues(tInput.value, cInput.value);
    const params = new URLSearchParams();
    if (clean.tenantId) params.set("tenantId", clean.tenantId);
    if (clean.clientId) params.set("clientId", clean.clientId);
    const url = `${window.location.origin}${window.location.pathname}${params.toString() ? "?" + params.toString() : ""}`;
    try {
      await navigator.clipboard.writeText(url);
      statusEl.textContent = "Copied Chrome link! Paste it into Google Chrome.";
    } catch (e) {
      window.prompt("Copy this link and paste it into Google Chrome:", url);
      statusEl.textContent = "Link ready to paste in Google Chrome.";
    }
    setTimeout(() => { statusEl.textContent = ""; }, 5000);
  });

  const demoBtn = document.getElementById("demo-tenant-btn");
  if (demoBtn) demoBtn.addEventListener("click", activateDemoTenant);
  const dashDemoBtn = document.getElementById("dashboard-demo-btn");
  if (dashDemoBtn) {
    dashDemoBtn.addEventListener("click", () => {
      switchView("tenant");
      activateDemoTenant();
    });
  }

  document.getElementById("msal-login-popup").addEventListener("click", () => handleSignIn(false));
  document.getElementById("msal-login-redirect").addEventListener("click", () => handleSignIn(true));
  document.getElementById("msal-consent-all").addEventListener("click", grantAllGraphScopes);
  document.getElementById("msal-clear-cache").addEventListener("click", () => {
    isDemoMode = false;
    clearAllMsalCache();
    liveSnapshot = { me: null, org: null, users: null, groups: null, devices: null, caPolicies: null, health: null, signIns: null };
    setTenantConnectionStatus("disconnected", "Disconnected");
    renderTenantSnapshot();
    renderMissionsGrid();
    showTenantBanner("info", "Cleared stale Microsoft auth locks and MSAL cache. Click <strong>Try Demo Tenant (No Sign-In)</strong> or <strong>Sign In with Microsoft (Redirect)</strong>.");
  });
  document.getElementById("msal-logout").addEventListener("click", handleSignOut);
  document.getElementById("graph-refresh").addEventListener("click", () => loadTenantData());
  document.getElementById("generate-live-tickets-btn").addEventListener("click", generateLiveTickets);

  renderTenantSnapshot();
  renderMissionsGrid();

  if (fromUrl) {
    switchView("tenant");
    showTenantBanner("info", "Loaded your Tenant ID &amp; Client ID from the Chrome link! Click <strong>Sign In with Microsoft (Redirect)</strong> above to connect.");
  }

  // Pre-warm MSAL & handle redirect auth callback or restore existing signed-in session
  const currentCfg = getSavedTenantConfig();
  if (currentCfg.tenantId && currentCfg.clientId && window.msal) {
    try {
      const pca = await ensureMsalInstance();
      const redirectResp = await pca.handleRedirectPromise();
      if (redirectResp && redirectResp.account) {
        activeAccount = redirectResp.account;
        pca.setActiveAccount(activeAccount);
        if (Array.isArray(redirectResp.scopes) && (redirectResp.scopes.includes("Group.Read.All") || redirectResp.scopes.includes("Policy.Read.All"))) {
          try {
            localStorage.setItem(FULL_SCOPES_GRANTED_KEY, "1");
          } catch (e) {}
        }
        switchView("tenant");
        showTenantBanner("pass", `Signed in via redirect as <strong>${escapeHtml(activeAccount.username)}</strong>.`);
        await loadTenantData(redirectResp.accessToken);
        return;
      }
      const existingAccounts = pca.getAllAccounts();
      if (existingAccounts && existingAccounts.length > 0) {
        activeAccount = existingAccounts[0];
        pca.setActiveAccount(activeAccount);
        await loadTenantData();
      }
    } catch (e) {
      clearStaleMsalInteractionLock();
      switchView("tenant");
      setTenantConnectionStatus("disconnected", "Disconnected");
      showTenantBanner("fail", `<strong>Microsoft Auth Error:</strong> ${escapeHtml(e.message || "Redirect sign-in failed.")}. Click <strong>Clear Auth Lock</strong> and try <strong>Sign In with Microsoft (Redirect)</strong> (or use <strong>Google Chrome</strong> via <strong>Copy Chrome Link</strong>).`);
    }
  }
}

// =========================================================
// Init
// =========================================================
if (!window.__IS_MSAL_POPUP_CALLBACK__) {
  hydrateIcons();
  initTheme();
  updateProgressUI();
  renderTicketList();
  renderTicketWorkspace(false);
  renderQuestionList();
  renderInterviewWorkspace();
  loadVideoPlayer(activeVideoId, false);
  renderTimer();
  initTenantLab();
}

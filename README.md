# GRC-SAM v2.0 — Governance, Risk, and Compliance Framework for Software Asset Management

**National Forensic Sciences University (NFSU), Gandhinagar — School of Management Studies**  
**Author:** Jenil Dalal (`250104002006`) · **Supervisor:** Dr. Siddharth Dabhade

GRC-SAM is a standalone, zero-dependency Software Asset Management (SAM) and Cyber Governance platform aligned with **ISO/IEC 19770-1:2017**, **NIST SP 800-53 Rev. 5 (CM-8, CM-10)**, **CIS Controls v8 (Safeguard 2.1, 2.2)**, and the **India DPDP Act 2023 (Section 8)**.

---

## What's New in v2.0 (Full Roadmap Implementation)

1. **Modernized UI/UX Design System**:
   - Built with **Geist** & **Geist Mono**, flat dark surfaces (`#000000` / `#181818` / `#1F1F1F`), Phosphor Icons, `cubic-bezier(0.22, 1, 0.36, 1)` motion, `IntersectionObserver` scroll reveals, and a responsive landing overview + RBAC console.
2. **Interactive Title Normalization Sandbox (Phase 1 / Obj 1)**:
   - Test raw Windows registry strings through the 4-stage deterministic normalization pipeline (Token Sanitization → Publisher Disambiguation → Version Consolidation → Canonical SKU Mapping) and ingest them live.
3. **NVD & CVE Vulnerability Correlation Feed (Phase 2A)**:
   - Correlates normalized software titles against CVSS v3.1 advisories (`CVE-2023-4911`, `CVE-2024-4367`, `CVE-2024-21626`, `CVE-2024-38077`) alongside the interactive 5-factor composite risk calculator (`0–100`).
4. **Automated Closed-Loop Remediation & Quarantine (Phase 2B)**:
   - Generates tailored PowerShell (`.ps1`) containment scripts for prohibited Shadow IT or license over-deployments, supports downloadable `.ps1` export, and simulates remote host VLAN quarantine.
5. **Cryptographic SHA-256 Audit Chaining & Integrity Verifier (Phase 3A)**:
   - Uses the browser **Web Crypto API (`crypto.subtle.digest('SHA-256')`)** to chain every governance event to the previous block's hash, with one-click **Chain Integrity Verification** and **Tamper Simulation**.
6. **Multi-Standard Compliance Dossiers & JSON Evidence Export (Phase 3A)**:
   - Five printable/PDF dossiers (Inventory, License Compliance, Violations, 30/60/90-Day Expiry, Internal Audit Summary) plus downloadable JSON cryptographic evidence bundles.

---

## Quick Start

### Option 1: Direct Browser Launch
Double-click `launch_prototype.bat` or open `index.html` directly in Chrome or Edge.

### Option 2: Local PowerShell Backend (`http://localhost:5500`)
```powershell
powershell -ExecutionPolicy Bypass -File .\server.ps1
```
Then navigate to `http://localhost:5500/`.

### Option 3: Deploy to Vercel (Cloud)
1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new) with **Framework Preset: Other** (zero build command required).
3. Vercel automatically serves the static frontend and `api/health.js` serverless endpoint, while persisting workspace changes in browser `localStorage`.

---

## Repository Structure

- `index.html` — Landing overview, RBAC authentication, and 9-module GRC-SAM workspace
- `style.css` — Design system tokens, typography scale, dark surfaces, and print styles
- `app.js` — Normalization engine, CVE correlation, Web Crypto SHA-256 chaining, and dossier generator
- `server.ps1` — Zero-dependency local HTTP server & REST API (`/api/health`, `/api/state`, `/api/scan`, `/api/remediate`)
- `collect_telemetry.ps1` — Read-only Windows Registry software inventory collector
- `api/health.js` & `vercel.json` — Vercel serverless health endpoint and security headers
- `PROJECT_REPORT.md` — Full academic minor project report

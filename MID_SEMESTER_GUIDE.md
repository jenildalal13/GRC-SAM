# National Forensic Sciences University (NFSU) - Gandhinagar
## School of Management Studies (SMS)
### Minor Project: GRC-SAM (Governance, Risk & Compliance - Software Asset Management)

- **Student:** Jenil Dalal (Enrollment: 250104002006)
- **Project Guide:** Dr. Siddharth Dabhade
- **Evaluation Stage:** Mid-Semester Review (50% Scope Milestone)

---

## 1. Project Overview & Mid-Semester Scope Strategy

In academic minor project evaluations, presenting 100% finished features at the mid-semester mark raises credibility concerns from the evaluation committee ("What is left for the second half of the semester?"). 

Therefore, the project is structured into **Phase 1 (50% Mid-Semester Deliverables)** and **Phase 2 & 3 (50% Final Semester Future Enhancements)** following ISO/IEC 19770-1 IT Asset Management guidelines.

```
┌────────────────────────────────────────────────────────┐
│             GRC-SAM PROJECT TIMELINE (20 WEEKS)        │
├────────────────────────────┬───────────────────────────┤
│    WEEKS 1 – 10 (MID-SEM)  │   WEEKS 11 – 20 (FINAL)   │
│   50% BASELINE DELIVERED   │  50% FUTURE ENHANCEMENTS  │
├────────────────────────────┼───────────────────────────┤
│ • Multi-Host Discovery     │ • Dynamic Risk Engine     │
│ • Catalog Normalization    │ • Automated Remediation   │
│ • Entitlement Balances     │ • SHA-256 Tamper Audit    │
│ • Digital Requisition     │ • 5 Regulatory Dossiers   │
│ • Role-Based Access (JWT)  │ • Enterprise Connectors   │
└────────────────────────────┴───────────────────────────┘
```

---

## 2. 50% Mid-Semester Deliverables (What You Showcase Now)

These 5 core modules are **active, working, and demonstratable** in the prototype:

| Module | What Has Been Built (Mid-Sem 50%) | Academic / Practical Value |
| :--- | :--- | :--- |
| **1. Secure Access & RBAC** | Lightweight tokenized authentication with role segregation (Admin, Auditor, Department User). | Enforces separation of duties required by corporate IT governance policies. |
| **2. Software Discovery & Normalization** | Raw endpoint telemetry (e.g. `Adobe Acrobat DC 21.0.32`) is ingested and unified into canonical titles (`Adobe Acrobat Pro DC`) across multiple departments (Engineering, Finance, HR, Operations). | Solves the primary industry problem of fragmented spreadsheets and unstandardized asset names. |
| **3. Entitlement & License Tracking** | Contract pool repository tracking purchased seats vs deployed count, deficit calculations (e.g., Jira deficit of -3 licenses), and 30/60/90-day renewal warnings. | Prevents non-compliance fines, vendor audit penalties, and unexpected software expirations. |
| **4. Digital Requisition Portal** | Employee self-service software request form with required business justification, department routing, and simulated approval states. | Replaces untracked email chains and unauthorized employee downloads. |
| **5. Executive Mid-Sem KPI Dashboard** | High-level compliance indicators, normalization coverage gauge (94%), departmental breakdown, and active endpoint telemetry. | Delivers single-pane-of-glass executive visibility to management and auditors. |

---

## 3. 50% Future Enhancements (What You Pitch for Final Review)

These advanced features represent your **planned work for the final semester**:

### 1. Dynamic Multi-Factor Risk Calculation Engine (Slide 7)
- **Current State:** Mathematical formula designed:
  $$\text{Risk Score (0–100)} = \text{Policy Severity} + \text{License Risk} + \text{Host Criticality} + \text{Shadow IT Status} + \text{Exposure Time}$$
- **Final Semester Enhancement:** Live real-time scoring daemon that dynamically correlates with CVE vulnerability feeds (NVD) and department financial sensitivity.

### 2. Closed-Loop Automated Remediation & Quarantine (Slide 6 & 7)
- **Current State:** Infraction detection table identifying unauthorized software (e.g., uTorrent on Finance-PC-01).
- **Final Semester Enhancement:** Autonomous endpoint remediation scripts that automatically uninstalls prohibited software, revokes credentials, and opens automated tickets in ServiceNow or Jira.

### 3. Cryptographic Tamper-Evident Immutable Audit Log (Slide 5 & 6)
- **Current State:** In-memory structured activity log recording actor, action, timestamp, and verification finding.
- **Final Semester Enhancement:** Implementation of chained SHA-256 cryptographic hashes (blockchain-style proof-of-audit) ensuring compliance records cannot be modified or repudiated by administrators.

### 4. Five Regulatory-Ready PDF Audit Dossiers (Slide 8)
- **Current State:** Report schema and modal previewer structured around ISO/IEC 19770-1 requirements.
- **Final Semester Enhancement:** Automated, one-click PDF generation engine producing downloadable regulatory dossiers for vendor audits and statutory compliance in seconds.

### 5. Enterprise Infrastructure Connectors
- **Final Semester Enhancement:** Integration with Microsoft Entra ID (Azure AD), Microsoft Intune / SCCM, and cloud SaaS discovery telemetry.

---

## 4. 5-Minute Mid-Semester Presentation Script

### Step 1: Introduction (1 Minute)
> *"Respected guide Dr. Siddharth Dabhade and members of the evaluation committee, good morning. My name is Jenil Dalal, and my minor project is **GRC-SAM: Governance, Risk, and Compliance Software Asset Management**.*
>
> *Today, enterprise software management is broken: organizations rely on fragmented Excel sheets, lose track of license renewals, face massive vendor audit penalties, and suffer from unapproved Shadow IT. My project establishes a unified digital platform adhering to the **ISO/IEC 19770-1** standard.*
>
> *For this Mid-Semester Evaluation, I am presenting **Phase 1: the 50% foundational baseline**, focusing on centralized discovery, catalog normalization, license balance tracking, and approval workflows."*

### Step 2: Live Prototype Walkthrough (2.5 Minutes)
1. **Show the Scope Switcher:**
   - *"As you can see at the top header, the platform is set to **🎓 Mid-Sem (50% Scope)** mode, highlighting our completed deliverables."*
2. **Tab 1 - Discovery & Software Catalog:**
   - *"First, our Discovery Engine unifies raw endpoint titles into clean, normalized canonical software records across Finance, Engineering, and HR."*
3. **Tab 2 - License & Entitlements:**
   - *"Next, we manage license contract balances. You can see our system instantly flags an over-deployment deficit on Atlassian Jira (-3 seats), while alerting management to upcoming 30/60/90-day contract renewals."*
4. **Tab 3 - Procurement Portal:**
   - *"Third, rather than employees downloading software through informal emails, they submit structured digital requests with business justifications through our approval portal."*
5. **Tab 4 - Scope Matrix & Roadmap:**
   - *"Finally, our Scope Matrix clearly demarcates our 50% mid-sem achievements and details our planned Phase 2 modules."*

### Step 3: Future Enhancements & Conclusion (1.5 Minutes)
> *"For our Final Semester submission, our roadmap focuses on the remaining 50% advanced automation:*
> *1. Dynamic 5-factor mathematical risk scoring.*
> *2. Automated endpoint quarantine and closed-loop remediation.*
> *3. Tamper-evident cryptographic SHA-256 audit chaining.*
> *4. Instant export of 5 ISO/IEC 19770-1 audit PDF dossiers.*
>
> *Thank you, and I look forward to your questions and valuable suggestions."*

---

## 5. Top 5 Expected Professor Viva Questions & Answers

#### Q1: "Why is Software Asset Management categorized under Governance, Risk, and Compliance (GRC)?"
> **Answer:** *"SAM is traditionally treated as a routine IT inventory task. However, unauthorized software creates cybersecurity vulnerabilities (Risk), over-deployment leads to multimillion-dollar vendor lawsuits (Compliance), and lack of oversight violates corporate accountability standards like ISO/IEC 19770-1 (Governance). Integrating SAM into a GRC framework ensures continuous audit readiness and executive risk mitigation."*

#### Q2: "What is Software Normalization, and why is it critical in your 50% scope?"
> **Answer:** *"Different machines report the same program with different raw titles—for example, `Adobe Acrobat Pro 2021`, `Acrobat_DC_x64`, or `Adobe Acrobat 21.0.32`. If left un-normalized, an organization cannot accurately map software against license contracts. Our normalization engine reconciles raw telemetry into a single canonical catalog record."*

#### Q3: "What happens if a user installs an unapproved application right now?"
> **Answer:** *"In our Phase 1 prototype, the system detects the unapproved installation and flags it as a policy exception on the dashboard and license view. In our Phase 2 final scope, we are implementing automated quarantine scripts to isolate the application or revoke execution permissions automatically."*

#### Q4: "How will your tamper-evident audit trail work in the final submission?"
> **Answer:** *"Every configuration change, login, and policy violation will be recorded with a SHA-256 cryptographic hash that includes the hash of the preceding record. This creates an immutable chain where any retroactive alteration invalidates the cryptographic proof, meeting strict forensic and statutory audit requirements."*

#### Q5: "What methodology or standard does your project follow?"
> **Answer:** *"The project architecture is directly mapped to **ISO/IEC 19770-1:2017** (Information technology — IT asset management systems) and Microsoft SAM guidance, structured across three iterative development phases."*

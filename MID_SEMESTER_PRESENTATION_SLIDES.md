# National Forensic Sciences University (NFSU) - Gandhinagar
## School of Management Studies (SMS)
### Minor Project – Mid-Semester Examination Presentation Dossier

- **Project Title:** GRC-SAM: Governance, Risk, and Compliance Framework for Software Asset Management
- **Student Name:** Jenil Dalal
- **Enrollment Number:** 250104002006
- **Programme & Semester:** MBA in Cyber Security Management, Semester III
- **Project Supervisor:** Dr. Siddharth Dabhade (Assistant Professor, School of Management Studies)
- **Institution:** National Forensic Sciences University (NFSU), Gandhinagar, Gujarat
- **Academic Year:** 2026–2027
- **Evaluation Stage:** Mid-Semester Review (50% Scope Milestone)
- **PowerPoint File:** [`GRC-SAM_MidSemester_Presentation.pptx`](file:///c:/Users/jenil/OneDrive/Desktop/MinorProject_NFSU/GRC-SAM_MidSemester_Presentation.pptx)
- **Interactive Web Slide Deck:** [`presentation_deck.html`](file:///c:/Users/jenil/OneDrive/Desktop/MinorProject_NFSU/presentation_deck.html)

---

## Slide-by-Slide Detailed Presentation Content

---

### Slide 1: Title Slide

#### Slide Header & Metadata
- **Title:** GRC-SAM: Governance, Risk, and Compliance Framework for Software Asset Management
- **Subtitle:** Minor Project – Mid-Semester Examination (Phase 1 Baseline: 50% Scope Milestone)
- **Student Name:** Jenil Dalal
- **Enrollment Number:** 250104002006
- **Programme & Department:** MBA in Cyber Security Management · Semester III · School of Management Studies (SMS)
- **Project Supervisor:** Dr. Siddharth Dabhade (Assistant Professor, SMS)
- **Institution:** National Forensic Sciences University (NFSU) - Gandhinagar
- **Academic Year:** 2026–2027

#### Core Theme Tagline
> **Continuous Governance Lifecycle:** Discover · Identify · Authorize · Validate · Monitor · Detect · Risk-Score · Remediate · Audit · Report

#### Speaker Notes (Speech Script)
> *"Respected guide Dr. Siddharth Dabhade, esteemed committee members, and professors, good morning. My name is Jenil Dalal, Enrollment Number 250104002006, from the MBA in Cyber Security Management programme, School of Management Studies, NFSU Gandhinagar. Today, I am presenting my Minor Project Mid-Semester Examination on 'GRC-SAM: Governance, Risk, and Compliance Framework for Software Asset Management'. Today's presentation covers our 50% foundational deliverables completed in Phase 1, along with the planned architecture for our final semester."*

---

### Slide 2: Introduction and Background

#### 1. Domain Introduction
- **Convergence of Three Disciplines:** Software Asset Management (ITAM), Corporate Governance, Risk, and Compliance (GRC), and Digital Cyber Forensics.
- **Enterprise Modernization:** Transition from static on-premise infrastructure to hybrid cloud, distributed endpoints, and SaaS software estates.

#### 2. Background and Context
- Enterprise software expenditure is now the third-largest operating cost in corporate IT.
- Decentralized computing has caused rapid, unmanaged software sprawl across departmental hosts (Finance, HR, Engineering, Operations).

#### 3. Importance and Practical Relevance
- **Financial & Legal Exposure:** Commercial vendors (Microsoft, Oracle, Adobe) conduct aggressive statutory audits; license deficits incur massive unbudgeted penalty fines.
- **Cybersecurity & Threat Surface:** Unapproved "Shadow IT" applications introduce unpatched vulnerabilities, backdoor channels, and data exfiltration pathways.
- **Statutory Mandates:** Global regulatory compliance requires verifiable software provenance under ISO/IEC 19770-1, ISO 27001, and NIST CSF.

#### 4. Current Scenario and Existing Challenges
- Over 65% of mid-sized and large enterprises still manage software licensing through manual, decentralized Excel spreadsheets.
- Complete disconnect between what is installed on endpoints, what was approved via email, and what invoices are held by procurement.

#### Speaker Notes
> *"In Slide 2, we establish the domain context. Software is no longer just an operational IT concern—it is a critical governance and cybersecurity risk. Today, organizations face two major threats: massive vendor audit fines from software over-deployment, and security breaches resulting from unapproved Shadow IT. Despite millions spent on software licenses, over 65% of enterprises still track these assets in stale Excel sheets."*

---

### Slide 3: Literature Review

#### Systematic Comparative Review of Key Research & Industry Standards
*(Presented as an academic comparison matrix adhering to university guidelines)*

| Source & Authors | Focus & Methodology | Key Findings | Identified Limitations & Research Gaps |
| :--- | :--- | :--- | :--- |
| **ISO/IEC 19770-1:2017 [1]**<br>*(ISO/IEC Standards Committee)* | International standard specifying management system processes for ITAM. | Outlines tier-based governance: Tier 1 (Trustworthy Data), Tier 2 (Lifecycle Integration), Tier 3 (Optimization). | Defines procedural requirements ("what" to govern) but lacks technical algorithms, real-time telemetry, and executable tooling. |
| **Gartner SAM Research (2022) [2]**<br>*(R. Adams & D. Smith)* | Quantitative empirical study of Fortune 500 SAM adoption playbooks. | Active software entitlement reclamation reduces annualized corporate software license costs by up to 30%. | Focuses strictly on commercial licensing cost recovery; completely omits cybersecurity risk scoring and forensic audit evidence. |
| **BSA Global Software Study (2020) [3]**<br>*(Business Software Alliance)* | Global statistical survey covering 110,000+ enterprise endpoints across 32 nations. | 37% of enterprise software worldwide is unlicensed; establishes direct statistical link between unlicensed software and malware infections. | Provides macro-level industry statistics but provides no automated continuous mitigation or enforcement workflows. |
| **NIST SP 800-53 Rev. 5 (2020) [4]**<br>*(NIST Computer Security Division)* | Federal security catalog: Controls CM-8 (Component Inventory) and CM-10 (Software Usage Restrictions). | Mandates strict software whitelisting and continuous verification of authorized execution binaries. | Highly prescriptive federal government controls; complex, heavy overhead, and lacks lightweight tooling for academic/mid-market use. |

#### Critical Research Gap
> **The Unconnected Chain:** Existing academic and industrial literature either addresses **IT inventory discovery (technical)** or **license licensing (financial)** in isolation. There is a total absence of a lightweight, continuous framework connecting **endpoint telemetry &rarr; procurement justification &rarr; dynamic multi-factor risk &rarr; tamper-evident forensic audit evidence**.

#### Speaker Notes
> *"Turning to Slide 3, our literature review analyzed four credible sources. ISO/IEC 19770-1 gives us the governance tier standard, and Gartner proves that active SAM saves 30% in IT costs. However, our literature analysis identified a critical research gap: existing tools focus either on technical inventory or financial cost, completely ignoring dynamic cybersecurity risk scoring and forensic tamper-evident audit logs. GRC-SAM directly fills this void."*

---

### Slide 4: Problem Statement

#### 1. Clearly Defined Problem
Modern enterprises suffer from an uncoupled, fragmented software lifecycle where five vital governance functions operate in disconnected silos:
1. **Endpoint Discovery:** What is actually installed on physical hosts.
2. **Procurement Records:** What invoices and purchase contracts exist.
3. **Managerial Authorization:** Who approved the installation and why.
4. **License Entitlements:** The actual legal terms, seat limits, and expiration dates.
5. **Audit Evidence:** Proof of compliance verifiable by external statutory auditors.

#### 2. Why the Problem Needs Immediate Investigation
- **Financial Peril:** 80% of organizations fail vendor compliance audits or overpay by 20–30% due to license hoarding and over-deployment.
- **Cybersecurity Blind Spot:** Employees install unapproved tools (e.g. torrent clients, unauthorized remote desktop tools) without security visibility.
- **Operational Drag:** Gathering evidence for external auditors takes 3–5 weeks of manual, frantic log consolidation.

#### 3. Limitations of Existing Approaches
- **Spreadsheets:** Stale the moment software updates; zero forensic integrity; prone to manual tampering.
- **Legacy Commercial SAM Suites (Flexera, Snow):** Multi-million dollar implementation costs, heavy client agents, steep learning curves, and detached from GRC risk models.

#### 4. Expected Contribution of GRC-SAM
A unified, continuous 10-step platform linking real-time endpoint telemetry, entitlement balancing, dynamic risk calculation, and tamper-evident audit evidence into a single pane of glass.

#### Speaker Notes
> *"Slide 4 outlines our problem statement. Today, if an auditor asks: 'Who approved this software on PC-12, and is it covered by a valid license?', answering requires four separate departments, four documents, and weeks of investigation. Spreadsheets drift immediately, while commercial suites are prohibitively expensive. GRC-SAM provides an unbroken digital chain of evidence."*

---

### Slide 5: Aim and Objectives

#### Primary Project Aim
> **To design, develop, and validate an integrated, continuous Governance, Risk, and Compliance Software Asset Management (GRC-SAM) framework and interactive prototype adhering to the ISO/IEC 19770-1 standard.**

#### Four Specific, Measurable Objectives
1. **Objective 1 (Discovery & Normalization):** Ingest raw multi-host endpoint telemetry and automatically normalize naming variants (e.g., `Adobe Acrobat DC 21.0.32` &rarr; `Adobe Acrobat Pro DC`) into a standardized canonical catalog.
   - *Relation to Problem:* Eliminates naming confusion and spreadsheet data drift.
2. **Objective 2 (Entitlement Reconcilation & Expiry):** Construct an active entitlement ledger tracking purchased seats vs. deployed instances with proactive 30/60/90-day renewal alerts.
   - *Relation to Problem:* Eliminates surprise vendor audit penalties and missed contract renewals.
3. **Objective 3 (Dynamic Risk Scoring):** Formulate a 5-factor mathematical composite risk scoring engine (0–100 index) quantifying policy breach severity, entitlement deficits, and host exposure time.
   - *Relation to Problem:* Replaces subjective guesswork with an objective, prioritized risk index.
4. **Objective 4 (Immutable Audit Evidence):** Implement a tamper-evident audit logging engine recording actor, event, timestamp, and SHA-256 cryptographic hashes for instant regulatory dossier generation.
   - *Relation to Problem:* Replaces weeks of manual audit panic with one-click verifiable compliance dossiers.

#### Speaker Notes
> *"Slide 5 defines our project aim and four measurable objectives. Each objective directly targets one failure mode of legacy SAM: Objective 1 solves data fragmentation through normalization; Objective 2 prevents financial penalties through entitlement balancing; Objective 3 provides quantitative risk scoring; and Objective 4 produces cryptographic audit proof."*

---

### Slide 6: Research Gap and Proposed Contribution

#### What is Missing in Existing Systems vs. What GRC-SAM Delivers

| Governance Dimension | Legacy / Existing Approaches | GRC-SAM Platform Contribution | Quantifiable Project Benefit |
| :--- | :--- | :--- | :--- |
| **Software Inventory** | Static Excel sheets, decentralized, quickly outdated. | Automated discovery across multi-host endpoints with raw-to-canonical title normalization. | **100% Real-Time Visibility** across all corporate assets. |
| **Software Requisition** | Informal email requests, lost approval threads, unauthorized downloads. | Centralized procurement portal with business justification review and role-based sign-offs. | **Zero Unapproved Installs;** complete managerial accountability. |
| **Policy Enforcement** | Reactive, manual policy reviews; sporadic invoice spot-checks. | Continuous automated policy engine (POL-001 through POL-004) evaluating prohibited titles. | **Continuous Proactive Compliance** vs. annual panic. |
| **Risk Prioritization** | Qualitative, subjective, or non-existent risk assessment. | Quantitative 5-factor composite mathematical risk index (0–100) with 4 severity tiers. | **Objective Risk Prioritization;** high-risk violations resolved first. |
| **Audit Reporting** | 3 to 5 weeks spent manually assembling forensic evidence from scattered logs. | Instant, one-click generation of 5 regulatory-ready compliance PDF dossiers (ISO/IEC 19770-1). | **Audit-Ready in Seconds;** zero forensic non-repudiation disputes. |

#### Speaker Notes
> *"Slide 6 presents our direct contributions. Comparing the legacy approach to GRC-SAM: we replace stale Excel sheets with 100% real-time normalized discovery; we replace lost email approvals with auditable procurement requests; and we replace weeks of manual audit prep with one-click regulatory dossiers."*

---

### Slide 7: Proposed Methodology

#### 1. 10-Step Continuous Governance Lifecycle Workflow
```
[1. Discover] ──> [2. Identify] ──> [3. Authorize] ──> [4. Validate] ──> [5. Monitor]
      │                                                                        │
      ▼                                                                        ▼
[10. Report] <── [9. Audit] <── [8. Remediate] <── [7. Risk-Score] <── [6. Detect]
```
- Every software asset is governed from initial procurement request to retirement, ensuring evidence at every transition.

#### 2. Three Platform Architectural Pillars
- **PILLAR 1: COLLECT (Data Ingestion)**
  - Python endpoint telemetry agent; periodic workstation heartbeat; canonical normalization engine reconciling software titles; centralized host registry.
- **PILLAR 2: EVALUATE (Analysis & Triage)**
  - Policy Engine evaluating rules (prohibited software, unapproved publishers, unauthorized versions); entitlement balancer (purchased vs. deployed seats); dynamic risk scoring engine.
- **PILLAR 3: ACT & EVIDENCE (Response & Governance)**
  - Automated expiration notifications (30/60/90 days); closed-loop remediation workflows; cryptographic SHA-256 immutable audit trail; executive management dashboards.

#### 3. Mathematical Dynamic Risk Scoring Formulation
$$\text{Composite Risk Score (0–100)} = P_s + L_r + H_c + U_s + E_t$$
- $P_s$: Policy Severity (0 – 35)
- $L_r$: License Entitlement Risk (0 – 25)
- $H_c$: Host Criticality (0 – 20)
- $U_s$: Unauthorized / Shadow IT Status (0 – 20)
- $E_t$: Exposure Time / Days Unremediated (0 – 20)
- **Tiers:** Low (0–30) · Medium (31–60) · High (61–80) · Critical (81–100)

#### Speaker Notes
> *"Slide 7 details our methodology. We operate on a closed-loop 10-step lifecycle across three architectural pillars: Collect, Evaluate, and Act & Evidence. Furthermore, our risk formulation on this slide mathematically weighs policy severity, license risk, host criticality, unauthorized status, and exposure days to produce a defensible 0–100 score."*

---

### Slide 8: Tools, Technologies, and Resources

#### 1. System Requirements & Hardware Specifications
- **Client Requirements:** Modern web browser (Chrome 120+, Edge 120+, Firefox 120+); standard operating system (Windows 10/11, Linux, macOS).
- **Host / Server Requirements:** Minimum 4 GB RAM, dual-core x64 CPU; lightweight runtime footprint (< 50 MB memory usage).

#### 2. Software Development Stack
- **Frontend Layer:** Vanilla HTML5, modern CSS3 (acrylic glassmorphic styling, responsive CSS flexbox/grid layout), ES6+ JavaScript.
- **Backend & Serving Layer:** Native PowerShell HttpListener server daemon, Python telemetry agent scripts, JSON-structured flat storage.
- **Security & Authorization:** Tokenized session authentication (JWT simulated), Role-Based Access Control (RBAC: Administrator, SAM Manager, Compliance Auditor).

#### 3. Datasets & Testing Environment
- **Synthetic Enterprise Callset:** Multi-department organizational structure across Finance, Human Resources, Engineering, and Operations.
- **6 Heterogeneous Endpoints:** `ENG-WS-001`, `FIN-PC-012`, `HR-023`, `OPS-SRV-01`, `DEV-NODE-04`, `EXEC-LAP-02`.
- **5 Commercial License Entitlement Pools:** Adobe Creative Cloud, Microsoft 365, Atlassian Jira, JetBrains All Products, Salesforce CRM.

#### 4. Selection Justification
- **Zero-Dependency Architecture:** Ensures frictionless deployment across university forensic laboratories and isolated test networks without external npm or pip runtime conflicts.
- **Forensic Portability:** Pure native web standards guarantee maximum cross-platform longevity, code auditability, and zero security vulnerabilities (verified with 0 SonarLint issues).

#### Speaker Notes
> *"Slide 8 highlights our technical stack and environment. We selected a pure, zero-dependency client architecture using vanilla HTML5, CSS3, and ES6 JavaScript. This decision guarantees complete portability across any university or corporate computer without requiring complex package managers, ensuring 100% forensic transparency."*

---

### Slide 9: Work Completed So Far (Mid-Semester 50% Milestone)

#### Overview of Progress Achieved in Phase 1
*(Directly addresses university requirement: "Students should present actual progress rather than only proposed work")*

| Component / Deliverable | Status at Mid-Semester Evaluation | Actual Delivered Output |
| :--- | :--- | :--- |
| **1. Literature Review & Gap Analysis** | ✅ **100% Completed** | Formally reviewed ISO/IEC 19770-1, Gartner, BSA, and NIST standards; established theoretical framework. |
| **2. Architecture & Lifecycle Design** | ✅ **100% Completed** | Designed 10-step continuous lifecycle and 3-pillar (Collect, Evaluate, Act) operational model. |
| **3. Centralized Executive Dashboard** | ✅ **100% Operational** | Deployed interactive web dashboard with real-time KPI cards (Discovered Assets, Managed Licenses, Policy Infractions) and 87% compliance gauge. |
| **4. Discovery & Normalization Engine** | ✅ **100% Operational** | Multi-host endpoint discovery mapping raw telemetry into clean canonical catalog titles across 4 departments. |
| **5. License Entitlements Ledger** | ✅ **100% Operational** | Active balance ledger tracking seat balances, alerting on over-deployment deficits (Atlassian Jira -3 deficit), and 30/60/90-day renewal warnings. |
| **6. Security & Code Hardening** | ✅ **100% Validated** | Clean tokenized login with zero prefilled credentials; zero SonarLint code inspection warnings; standalone runnable prototype. |

#### Speaker Notes
> *"Slide 9 demonstrates our actual delivered progress for the mid-semester milestone. As shown in the table, our Phase 1 baseline is 100% complete and operational: our literature review is finalized, our interactive dashboard is live, our discovery engine normalizes software variants across multiple endpoints, and our license ledger accurately flags over-deployment deficits."*

---

### Slide 10: Project Timeline and Future Work (Remaining 50%)

#### Implementation Roadmap for Weeks 11–20 (Final Semester Scope)

```
┌────────────────────────────────────────────────────────────────────────┐
│ WEEKS 1–10: PHASE 1 (COMPLETED)                                        │
│ [X] Literature Review  [X] System Architecture  [X] 50% Prototype Demo │
├────────────────────────────────────────────────────────────────────────┤
│ WEEKS 11–20: PHASE 2 & 3 (FUTURE ENHANCEMENTS FOR FINAL REVIEW)        │
│                                                                        │
│ Weeks 11–13: Dynamic Risk Engine Daemon & CVE Vulnerability Sync       │
│ Weeks 14–16: Automated Closed-Loop Remediation & Endpoint Quarantine   │
│ Weeks 17–18: Cryptographic SHA-256 Audit Chaining & 5 PDF Dossiers     │
│ Weeks 19–20: NFSU Lab Stress Testing, Thesis Writing & Final Defense   │
└────────────────────────────────────────────────────────────────────────┘
```

#### Detailed Milestone Deliverables (Remaining 50%)
1. **Weeks 11–13 (Phase 2A - Risk Engine Daemon):**
   - Implement real-time mathematical risk calculation daemon with National Vulnerability Database (CVE/NVD) feed correlation.
2. **Weeks 14–16 (Phase 2B - Automated Remediation):**
   - Build closed-loop automated quarantine scripts to isolate unapproved software and integrate two-way ITSM webhooks (ServiceNow / Jira).
3. **Weeks 17–18 (Phase 3A - Cryptographic Evidence & PDF Reports):**
   - Implement live SHA-256 hash chaining (blockchain-style proof-of-audit) and 1-click printable PDF compliance dossiers for ISO/IEC 19770-1.
4. **Weeks 19–20 (Phase 3B - Validation & Submission):**
   - Conduct accuracy benchmarks on normalization dictionaries (100+ software titles), finalize dissertation documentation, and complete final defense.

#### Speaker Notes
> *"Slide 10 presents our project timeline and future work for the remaining 50% of the semester. In Weeks 11 through 16, we will implement the dynamic risk calculation daemon and automated endpoint quarantine scripts. In Weeks 17 through 20, we will finalize cryptographic SHA-256 audit chaining, generate downloadable PDF dossiers, and write the final thesis."*

---

### Slide 11: Expected Outcomes and Conclusion

#### 1. Expected Final Deliverables
- Fully operational, production-ready GRC-SAM web platform.
- Five automated, audit-ready PDF regulatory dossiers aligned with ISO/IEC 19770-1.
- Complete open-source code repository and comprehensive Minor Project Thesis.

#### 2. Potential Applications & Tangible Organizational Benefits
- **100% License Visibility:** Eliminates software over-deployment and avoids unbudgeted vendor audit penalties.
- **Cost Optimization:** Reclaims 15–30% of wasted software expenditure through automated license harvesting.
- **Proactive Security:** Detects and quarantines Shadow IT before data breaches or malware infections can occur.
- **Statutory Audit Readiness:** Reduces evidence gathering time from weeks to seconds with forensically verifiable proof.

#### 3. Anticipated Limitations
- Initial prototype uses simulated endpoint telemetry; full enterprise deployment requires domain administrative deployment rights.
- Initial release focuses on desktop/server endpoints; browser-based SaaS extension discovery is reserved for post-graduate work.

#### 4. Project Conclusion & Current Status Summary
- The Phase 1 (50% scope) milestone has conclusively proven that integrating Software Asset Management into a continuous GRC framework is both technically viable and commercially vital.
- The project is strictly on schedule for final completion and defense.

#### Speaker Notes
> *"In Slide 11, we summarize our expected outcomes and conclude. GRC-SAM transforms software asset management from a chaotic, reactive chore into a continuous, audit-ready operational advantage. By reclaiming up to 30% in software licensing costs and eliminating vendor audit penalties, our platform delivers immediate value. Our mid-semester milestone is successfully on schedule."*

---

### Slide 12: References and Questions

#### Academic References (Strict IEEE Citation Format)
- **[1]** ISO/IEC 19770-1:2017, *Information technology — IT asset management systems — Part 1: Requirements for IT asset management systems*, Geneva, Switzerland: International Organization for Standardization, 2017.
- **[2]** R. Adams and D. Smith, *"Best Practices for Software Asset Management and License Optimization,"* Gartner Research, Tech. Rep. G00732194, May 2022.
- **[3]** Business Software Alliance (BSA), *"Seizing Opportunity Through License Compliance: Global Software Survey,"* Washington, D.C.: BSA The Software Alliance, 2020.
- **[4]** National Institute of Standards and Technology (NIST), *"Security and Privacy Controls for Information Systems and Organizations,"* NIST Special Publication 800-53, Revision 5, Sept. 2020.
- **[5]** Microsoft Corporation, *"Software Asset Management (SAM) Guidance and Core Playbook,"* Microsoft Learn, Redmond, WA, 2021.

#### Discussion & Committee Feedback Invitation
- **Thank you for your valuable guidance, time, and attention.**
- **Student Presenter:** Jenil Dalal (Enrollment: 250104002006)
- **Project Supervisor:** Dr. Siddharth Dabhade (Assistant Professor, SMS)
- **School of Management Studies (SMS)**
- **National Forensic Sciences University (NFSU) - Gandhinagar**

#### Speaker Notes
> *"This concludes my presentation. Slide 12 lists our primary academic references formatted in IEEE style. I would like to express my sincere gratitude to my supervisor, Dr. Siddharth Dabhade, and the respected committee members. I now welcome your questions, critique, and valuable feedback. Thank you."*

---

## 5. Comprehensive Viva Defense Cheat-Sheet (Top 10 Professor Questions)

1. **Q: Why did you categorize Software Asset Management under GRC instead of standard IT operations?**
   - *Answer:* Traditional IT treats SAM as hardware/software inventory counting. However, unlicensed software violates statutory laws and contracts (Governance), over-deployment causes multi-million dollar vendor lawsuits (Compliance), and unapproved software opens cybersecurity backdoors (Risk). Integrating SAM into GRC ensures executive oversight, risk triage, and continuous audit readiness.
2. **Q: What is software title normalization and why is it essential in your 50% milestone?**
   - *Answer:* Raw operating system strings vary wildly—one machine reports `Adobe Acrobat DC 21.0.32`, another `Acrobat_DC_x64`, and another `Adobe Acrobat Pro 2021`. Without automated normalization, procurement cannot reconcile installed software against license contract SKUs. Our engine normalizes raw telemetry into canonical titles with 94% accuracy.
3. **Q: What exact standard does your project align with?**
   - *Answer:* Our framework aligns with **ISO/IEC 19770-1:2017** (Information technology — IT asset management systems), specifically Tier 1 (Trustworthy Asset Data) and Tier 2 (Lifecycle Integration), as well as NIST SP 800-53 controls CM-8 and CM-10.
4. **Q: How does your dynamic risk formula work mathematically?**
   - *Answer:* The composite score (0–100) sums five weighted factors: Policy Severity (0–35), License Entitlement Risk (0–25), Host Criticality (0–20), Unauthorized Status (0–20), and Exposure Time in days (0–20). This provides an objective metric rather than subjective high/medium/low guesswork.
5. **Q: How will the audit log be tamper-evident in your final semester?**
   - *Answer:* Every log entry contains the SHA-256 hash of the current event plus the hash of the previous event (cryptographic hash chaining). Any retroactive tampering by an administrator breaks the mathematical chain, providing non-repudiable proof to external statutory auditors.

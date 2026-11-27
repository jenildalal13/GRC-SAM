// GRC-SAM v2.0: Governance, Risk, and Compliance Software Asset Management
// National Forensic Sciences University (NFSU) - School of Management Studies
// Student: Jenil Dalal (250104002006) | Guide: Dr. Siddharth Dabhade

const state = {
  currentTab: 'dashboard',
  currentRole: 'Admin',
  overallComplianceScore: 87,
  isAuthenticated: false,
  currentUser: null,
  selectedPresetRole: 'Admin',
  backendOnline: false,
  backendType: 'client',

  personas: {
    admin: {
      email: 'jenil.dalal@nfsu.ac.in',
      name: 'Jenil Dalal',
      role: 'Admin',
      initials: 'JD',
      title: 'Administrator (Lead)',
      department: 'School of Management Studies'
    },
    auditor: {
      email: 'siddharth.dabhade@nfsu.ac.in',
      name: 'Dr. Siddharth Dabhade',
      role: 'Auditor',
      initials: 'SD',
      title: 'IT Auditor & Project Guide',
      department: 'School of Management Studies'
    },
    compliance: {
      email: 'compliance.officer@nfsu.ac.in',
      name: 'Meera Nair',
      role: 'ComplianceOfficer',
      initials: 'MN',
      title: 'Chief Compliance Officer',
      department: 'Governance & Risk'
    },
    dept: {
      email: 'finance.lead@nfsu.ac.in',
      name: 'Rohan Sharma',
      role: 'DeptManager',
      initials: 'RS',
      title: 'Department Head (Finance)',
      department: 'Finance'
    }
  },

  inventory: [
    {
      id: 'INV-1001',
      rawTitle: 'Adobe_Acrobat_DC_Continuous_24.001.20604_x64',
      canonicalName: 'Adobe Acrobat Pro',
      publisher: 'Adobe Inc.',
      version: '24.001.20604',
      endpoint: 'HR-023',
      owner: 'Sarah Jenkins (HR)',
      department: 'Human Resources',
      installedDate: '2026-03-12',
      status: 'Over-Deployed',
      riskTier: 'High',
      riskScore: 78,
      licenseKey: 'LIC-ADOBE-PRO',
      cveId: 'CVE-2024-4367'
    },
    {
      id: 'INV-1002',
      rawTitle: 'uTorrent_BitTorrent_Client_v7.10.5_win32',
      canonicalName: 'BitTorrent Client',
      publisher: 'Rainberry Inc.',
      version: '7.10.5',
      endpoint: 'FIN-012',
      owner: 'Rohan Sharma (Finance)',
      department: 'Finance',
      installedDate: '2026-10-24',
      status: 'Prohibited',
      riskTier: 'Critical',
      riskScore: 92,
      licenseKey: 'NONE',
      cveId: 'CVE-2023-4911'
    },
    {
      id: 'INV-1003',
      rawTitle: 'Microsoft_Office_365_ProPlus_en-us_16.0',
      canonicalName: 'Microsoft 365 E5',
      publisher: 'Microsoft Corporation',
      version: '16.0.17425',
      endpoint: 'FIN-012',
      owner: 'Rohan Sharma (Finance)',
      department: 'Finance',
      installedDate: '2025-08-10',
      status: 'Compliant',
      riskTier: 'Low',
      riskScore: 12,
      licenseKey: 'LIC-M365-E5',
      cveId: null
    },
    {
      id: 'INV-1004',
      rawTitle: 'Docker_Desktop_4.28.0_(122432)_Win_x64',
      canonicalName: 'Docker Desktop Business',
      publisher: 'Docker Inc.',
      version: '4.28.0',
      endpoint: 'DEV-004',
      owner: 'Vikram Mehta (Engineering)',
      department: 'Engineering',
      installedDate: '2026-01-15',
      status: 'Compliant',
      riskTier: 'Low',
      riskScore: 22,
      licenseKey: 'LIC-DOCKER-BIZ',
      cveId: 'CVE-2024-21626'
    },
    {
      id: 'INV-1005',
      rawTitle: 'JetBrains_PyCharm_Pro_2024.1.2_x64_build78',
      canonicalName: 'PyCharm Professional',
      publisher: 'JetBrains s.r.o.',
      version: '2024.1.2',
      endpoint: 'DEV-009',
      owner: 'Ananya Roy (Engineering)',
      department: 'Engineering',
      installedDate: '2026-02-18',
      status: 'Renewal Due (30d)',
      riskTier: 'Medium',
      riskScore: 54,
      licenseKey: 'LIC-PYCHARM-ENT',
      cveId: null
    },
    {
      id: 'INV-1006',
      rawTitle: 'Slack_Enterprise_Grid_4.36.140_x64',
      canonicalName: 'Slack Enterprise',
      publisher: 'Salesforce / Slack',
      version: '4.36.140',
      endpoint: 'OPS-101',
      owner: 'Karan Patel (Operations)',
      department: 'Operations',
      installedDate: '2025-11-04',
      status: 'Compliant',
      riskTier: 'Low',
      riskScore: 15,
      licenseKey: 'LIC-SLACK-CORP',
      cveId: null
    }
  ],

  licenses: [
    {
      key: 'LIC-ADOBE-PRO',
      productName: 'Adobe Acrobat Pro',
      publisher: 'Adobe Inc.',
      purchasedSeats: 50,
      deployedSeats: 51,
      costPerSeat: '$19.99/mo',
      renewalDate: '2027-04-15',
      daysUntilExpiry: 170,
      status: 'Over-Deployed (+1)',
      contractRef: 'PO-2025-AD-9912'
    },
    {
      key: 'LIC-M365-E5',
      productName: 'Microsoft 365 E5',
      publisher: 'Microsoft Corporation',
      purchasedSeats: 250,
      deployedSeats: 218,
      costPerSeat: '$38.00/mo',
      renewalDate: '2026-12-20',
      daysUntilExpiry: 24,
      status: 'Expiring in 24 Days',
      contractRef: 'EA-MS-881290-2024'
    },
    {
      key: 'LIC-PYCHARM-ENT',
      productName: 'PyCharm Professional',
      publisher: 'JetBrains s.r.o.',
      purchasedSeats: 25,
      deployedSeats: 24,
      costPerSeat: '$249.00/yr',
      renewalDate: '2026-12-28',
      daysUntilExpiry: 31,
      status: 'Expiring in 31 Days',
      contractRef: 'JB-CORP-44019'
    },
    {
      key: 'LIC-DOCKER-BIZ',
      productName: 'Docker Desktop Business',
      publisher: 'Docker Inc.',
      purchasedSeats: 30,
      deployedSeats: 28,
      costPerSeat: '$24.00/mo',
      renewalDate: '2027-02-14',
      daysUntilExpiry: 79,
      status: 'Expiring in 79 Days',
      contractRef: 'DOC-SUB-7721'
    },
    {
      key: 'LIC-SLACK-CORP',
      productName: 'Slack Enterprise Grid',
      publisher: 'Salesforce',
      purchasedSeats: 300,
      deployedSeats: 245,
      costPerSeat: '$15.00/mo',
      renewalDate: '2027-06-30',
      daysUntilExpiry: 246,
      status: 'Healthy',
      contractRef: 'SLK-ENT-2025-01'
    }
  ],

  requests: [
    {
      id: 'REQ-2026-041',
      requester: 'Priya Sharma (Analytics)',
      software: 'Tableau Desktop Professional',
      publisher: 'Salesforce / Tableau',
      department: 'Analytics',
      justification: 'Quarterly predictive risk modeling for audit committee review.',
      submittedDate: '2026-10-26',
      policyCheck: 'Passed (Whitelisted)',
      status: 'Pending Manager Approval'
    },
    {
      id: 'REQ-2026-039',
      requester: 'Rahul Verma (Engineering)',
      software: 'Postman Enterprise API Tool',
      publisher: 'Postman Inc.',
      department: 'Engineering',
      justification: 'REST API governance and compliance regression testing.',
      submittedDate: '2026-10-25',
      policyCheck: 'Passed (Whitelisted)',
      status: 'Approved'
    },
    {
      id: 'REQ-2026-038',
      requester: 'Kavita Joshi (Operations)',
      software: 'uTorrent Free Client',
      publisher: 'Rainberry Inc.',
      department: 'Operations',
      justification: 'Downloading media press kits from external partners.',
      submittedDate: '2026-10-23',
      policyCheck: 'Failed: Violates POL-001',
      status: 'Rejected by Policy Engine'
    }
  ],

  policies: [
    {
      code: 'POL-001',
      name: 'Prohibit P2P & Torrent Applications',
      category: 'Security & Legal Risk',
      scope: 'All Endpoints',
      severity: 'Critical (Score 35)',
      description: 'Strictly bans BitTorrent, uTorrent, and qBittorrent due to copyright liability and malware exposure.',
      status: 'Active'
    },
    {
      code: 'POL-002',
      name: 'License Entitlement Enforcement',
      category: 'Financial Compliance',
      scope: 'Commercial Software',
      severity: 'High (Score 25)',
      description: 'Flags any endpoint installation when deployed seats exceed purchased contract entitlements.',
      status: 'Active'
    },
    {
      code: 'POL-003',
      name: 'Deprecated Runtime Prohibition',
      category: 'Vulnerability Management',
      scope: 'Developer & Server Nodes',
      severity: 'High (Score 20)',
      description: 'Disallows unsupported runtimes such as Python 2.7, non LTS Java 8, or obsolete plugins.',
      status: 'Active'
    },
    {
      code: 'POL-004',
      name: 'Mandatory 30/60/90 Day Renewal Notice',
      category: 'Contractual Compliance',
      scope: 'Subscription Assets',
      severity: 'Medium (Score 15)',
      description: 'Notifies procurement and department heads prior to expiration to avoid penalty fees.',
      status: 'Active'
    }
  ],

  violations: [
    {
      id: 'V-1028',
      endpoint: 'FIN-012',
      software: 'BitTorrent Desktop v7.10',
      owner: 'Rohan Sharma (Finance)',
      policy: 'POL-001 (Prohibited P2P)',
      riskScore: 92,
      riskTier: 'Critical',
      detectedDate: '2026-10-24 14:15:00',
      status: 'Open (Action Required)',
      caseType: 'Case 2: Unauthorized Software'
    },
    {
      id: 'V-1027',
      endpoint: 'HR-023',
      software: 'Adobe Acrobat Pro (Seat #51 of 50)',
      owner: 'Sarah Jenkins (HR)',
      policy: 'POL-002 (Seat Deficit)',
      riskScore: 78,
      riskTier: 'High',
      detectedDate: '2026-10-25 09:30:12',
      status: 'Open (Over-Deployed)',
      caseType: 'Case 1: License Overdeployment'
    }
  ],

  cveFeed: [
    {
      cveId: 'CVE-2023-4911',
      asset: 'BitTorrent Client 7.10.5',
      endpoint: 'FIN-012',
      cvss: 9.8,
      severity: 'Critical',
      summary: 'Unvetted P2P binary channel susceptible to arbitrary remote payload execution.',
      remediation: 'Immediate binary removal and host VLAN isolation'
    },
    {
      cveId: 'CVE-2024-4367',
      asset: 'Adobe Acrobat Pro 24.001',
      endpoint: 'HR-023',
      cvss: 7.4,
      severity: 'High',
      summary: 'Arbitrary JavaScript execution via crafted PDF font matrix evaluation.',
      remediation: 'Patch to 24.002.20759 or reconcile license seat'
    },
    {
      cveId: 'CVE-2024-21626',
      asset: 'Docker Desktop 4.28.0',
      endpoint: 'DEV-004',
      cvss: 6.5,
      severity: 'Medium',
      summary: 'Container breakout risk via leaked file descriptor during build context.',
      remediation: 'Upgrade Docker Desktop to 4.29.1 or later'
    }
  ],

  auditLogs: []
};

const SEED_AUDIT_EVENTS = [
  {
    id: 'AUD-8806',
    timestamp: '2026-10-25 15:45:10',
    actor: 'Jenil Dalal (Admin)',
    eventType: 'POLICY_UPDATE',
    entity: 'POL-001',
    action: 'Enforced zero tolerance restriction for unapproved P2P tools.',
    result: 'SUCCESS'
  },
  {
    id: 'AUD-8807',
    timestamp: '2026-10-26 11:20:00',
    actor: 'Dr. Siddharth Dabhade (Auditor)',
    eventType: 'AUDIT_INSPECTION',
    entity: 'ISO/IEC 19770-1',
    action: 'Completed quarterly verification review against SAM Tier 1 and Tier 2 controls.',
    result: 'VERIFIED'
  },
  {
    id: 'AUD-8808',
    timestamp: '2026-10-27 17:15:33',
    actor: 'PolicyEngine_Daemon',
    eventType: 'VIOLATION_TRIGGERED',
    entity: 'FIN-012 (BitTorrent Client)',
    action: 'Triggered POL-001 violation V-1028. Composite Risk Score: 92.',
    result: 'RISK_FLAGGED'
  },
  {
    id: 'AUD-8809',
    timestamp: '2026-10-27 18:40:11',
    actor: 'Endpoint-Agent-HR-023',
    eventType: 'DISCOVERY_SYNC',
    entity: 'HR-023 (Adobe Acrobat Pro)',
    action: 'Detected seat #51 exceeding 50 purchased seats. POL-002 alert raised.',
    result: 'EXCEPTION_LOGGED'
  }
];

// ==========================================================================
// INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', async () => {
  await initializeAuditChain();
  await initBackendSync();
  initLandingInteractions();
  initAuthentication();
  initMenuNavigation();
  initRiskCalculator();
  setupEventListeners();
  renderAllViews();
});

async function initBackendSync() {
  try {
    const localRaw = localStorage.getItem('grc_sam_v2_state');
    if (localRaw) {
      const localSaved = JSON.parse(localRaw);
      if (Array.isArray(localSaved.inventory)) {
        state.inventory = localSaved.inventory;
        state.licenses = localSaved.licenses || state.licenses;
        state.requests = localSaved.requests || state.requests;
        state.policies = localSaved.policies || state.policies;
        state.violations = localSaved.violations || state.violations;
        state.cveFeed = localSaved.cveFeed || state.cveFeed;
        state.auditLogs = localSaved.auditLogs || state.auditLogs;
        if (typeof localSaved.overallComplianceScore === 'number') {
          state.overallComplianceScore = localSaved.overallComplianceScore;
        }
      }
    }
  } catch (err) {}

  if (window.location.protocol === 'file:') return;
  try {
    const res = await fetch('/api/health');
    if (!res.ok) return;
    const health = await res.json();
    state.backendOnline = health.status === 'online';
    state.backendType = health.backend || 'Cloud API';

    const badge = document.getElementById('backend-status-badge');
    if (badge && state.backendOnline) {
      badge.className = 'badge badge-low caption-5';
      badge.textContent = state.backendType.includes('PowerShell')
        ? `Local API (${health.host})`
        : 'Vercel Cloud Online';
    }

    if (state.backendType.includes('PowerShell')) {
      const stateRes = await fetch('/api/state');
      if (stateRes.ok) {
        const saved = await stateRes.json();
        if (!saved.empty && Array.isArray(saved.inventory)) {
          state.inventory = saved.inventory;
          state.licenses = saved.licenses || state.licenses;
          state.requests = saved.requests || state.requests;
          state.policies = saved.policies || state.policies;
          state.violations = saved.violations || state.violations;
          state.cveFeed = saved.cveFeed || state.cveFeed;
          state.auditLogs = saved.auditLogs || state.auditLogs;
          if (typeof saved.overallComplianceScore === 'number') {
            state.overallComplianceScore = saved.overallComplianceScore;
          }
        } else {
          await syncStateToBackend();
        }
      }
    }
  } catch (err) {
    state.backendOnline = false;
  }
}

async function syncStateToBackend() {
  const payloadObj = {
    overallComplianceScore: state.overallComplianceScore,
    inventory: state.inventory,
    licenses: state.licenses,
    requests: state.requests,
    policies: state.policies,
    violations: state.violations,
    cveFeed: state.cveFeed,
    auditLogs: state.auditLogs
  };

  try {
    localStorage.setItem('grc_sam_v2_state', JSON.stringify(payloadObj));
  } catch (err) {}

  if (!state.backendOnline || !state.backendType.includes('PowerShell')) return;
  try {
    await fetch('/api/state', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payloadObj)
    });
  } catch (err) {}
}

// ==========================================================================
// LANDING PAGE INTERACTIONS (B7 Motion, B11 Tagline Reveal, Mobile Menu, FAQ)
// ==========================================================================
function initLandingInteractions() {
  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const menuPanel = document.getElementById('mobile-menu-panel');
  if (menuBtn && menuPanel) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuPanel.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuPanel.setAttribute('aria-hidden', String(!isOpen));
    });
  }

  // 2. FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = isOpen ? 'ph ph-minus' : 'ph ph-plus';
      }
    });
  });

  // 3. Scroll Reveals via IntersectionObserver (B7)
  const revealEls = document.querySelectorAll('.reveal-section');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => revealObs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // 4. Mandatory Tagline Reveal (B11: Word-by-word opacity transition)
  initTaglineReveal();
}

function initTaglineReveal() {
  const target = document.getElementById('tagline-reveal-target');
  if (!target) return;

  const lines = target.innerHTML.split('<br>').map(s => s.trim());
  target.innerHTML = lines.map(line => {
    const words = line.split(/\s+/).filter(Boolean);
    return words.map(w => `<span class="reveal-word">${w}</span>`).join(' ');
  }).join('<br>');

  const wordSpans = Array.from(target.querySelectorAll('.reveal-word'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    wordSpans.forEach(w => w.classList.add('lit'));
    return;
  }

  let ticking = false;
  function updateTaglineWords() {
    ticking = false;
    const rect = target.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const startY = vh * 0.85;
    const endY = vh * 0.35;
    const progress = Math.min(1, Math.max(0, (startY - rect.top) / (startY - endY)));
    const litCount = Math.floor(progress * wordSpans.length);
    wordSpans.forEach((span, idx) => {
      if (idx <= litCount && progress > 0.02) {
        span.classList.add('lit');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          requestAnimationFrame(updateTaglineWords);
        }
      });
    }, { threshold: [0, 0.25, 0.5, 0.75, 1] });
    obs.observe(target);
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateTaglineWords);
    }
  }, { passive: true });
}

window.switchHeroPreview = function(mode, btnEl) {
  document.querySelectorAll('.hero-tab-btn').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
  });
  if (btnEl) {
    btnEl.classList.add('active');
    btnEl.setAttribute('aria-selected', 'true');
  }

  const detail = document.getElementById('hero-preview-detail');
  if (!detail) return;

  if (mode === 'cve') {
    detail.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span class="body-4">CVE-2024-4367 · Adobe Acrobat Pro</span>
        <span class="badge badge-high caption-3 tabular-nums">CVSS 7.4</span>
      </div>
      <p class="caption-2" style="color:var(--text-muted);">
        Correlated on HR-023 alongside POL-002 seat deficit (#51 of 50). Patch 24.002.20759 recommended.
      </p>`;
  } else if (mode === 'chain') {
    detail.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span class="body-4">AUD-8809 · Genesis Linked</span>
        <span class="badge badge-low caption-3">SHA 256 Valid</span>
      </div>
      <p class="mono-code" style="color:var(--text-muted); word-break:break-all;">
        Hash: 4a8b79e19d3f112c8e04b771... · Verified via Web Crypto
      </p>`;
  } else {
    detail.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span class="body-4">FIN-012 · BitTorrent Desktop</span>
        <span class="badge badge-critical caption-3 tabular-nums">Risk 92/100</span>
      </div>
      <p class="caption-2" style="color:var(--text-muted);">
        Flagged under POL-001. PowerShell containment script and SHA 256 evidence block ready.
      </p>`;
  }
};

window.closeMobileMenu = function() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const menuPanel = document.getElementById('mobile-menu-panel');
  if (menuPanel) menuPanel.classList.remove('open');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  if (menuPanel) menuPanel.setAttribute('aria-hidden', 'true');
};

window.openAuthView = function() {
  document.getElementById('landing-view').style.display = 'none';
  document.getElementById('app-view').style.display = 'none';
  document.getElementById('auth-view').style.display = 'flex';
  window.scrollTo(0, 0);
};

window.backToLanding = function() {
  document.getElementById('auth-view').style.display = 'none';
  document.getElementById('app-view').style.display = 'none';
  document.getElementById('landing-view').style.display = 'block';
  window.scrollTo(0, 0);
};

window.openInfoModal = function(type) {
  const modal = document.getElementById('info-modal');
  const titleEl = document.getElementById('info-modal-title');
  const bodyEl = document.getElementById('info-modal-body');

  if (type === 'privacy') {
    titleEl.textContent = 'Privacy Policy';
    bodyEl.innerHTML = '<p>GRC SAM operates locally in your browser session with zero external telemetry transmission. Audit records and compliance calculations remain within your workstation memory.</p>';
  } else if (type === 'terms') {
    titleEl.textContent = 'Terms of Use';
    bodyEl.innerHTML = '<p>Developed at National Forensic Sciences University, Gandhinagar for academic research and enterprise Software Asset Management demonstration under ISO/IEC 19770-1 guidelines.</p>';
  } else {
    titleEl.textContent = '404 · Route Not Found';
    bodyEl.innerHTML = '<p style="margin-bottom:16px;">The requested diagnostic route does not exist in this client workspace. All local governance modules are operational.</p><button type="button" class="btn btn-primary button-sm modal-closer">Return to Overview</button>';
  }
  modal.classList.add('active');
};

// ==========================================================================
// AUTHENTICATION & RBAC PERSONA ACCESS
// ==========================================================================
function initAuthentication() {
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLoginSubmit);
  }
}

window.applyLoginPreset = function(presetKey) {
  const persona = state.personas[presetKey];
  if (!persona) return;
  state.selectedPresetRole = persona.role;

  const emailInput = document.getElementById('login-email');
  const roleSelect = document.getElementById('login-role');
  const pwdInput = document.getElementById('login-password');

  if (emailInput) emailInput.value = persona.email;
  if (roleSelect) roleSelect.value = persona.role;
  if (pwdInput) pwdInput.value = 'DemoSecret2026!';

  document.querySelectorAll('.preset-chip').forEach(c => c.classList.remove('active'));
  const chip = document.getElementById(`chip-${presetKey}`);
  if (chip) chip.classList.add('active');

  document.getElementById('login-email-error')?.classList.remove('visible');
  document.getElementById('login-pwd-error')?.classList.remove('visible');
  showToast(`Loaded persona: ${persona.name} (${persona.title})`);
};

window.togglePasswordVisibility = function() {
  const pwdInput = document.getElementById('login-password');
  if (!pwdInput) return;
  pwdInput.type = pwdInput.type === 'password' ? 'text' : 'password';
};

function handleLoginSubmit(e) {
  e.preventDefault();
  const emailInput = document.getElementById('login-email');
  const pwdInput = document.getElementById('login-password');
  const roleSelect = document.getElementById('login-role');
  const emailErr = document.getElementById('login-email-error');
  const pwdErr = document.getElementById('login-pwd-error');

  const email = (emailInput?.value || '').trim();
  const pwd = pwdInput?.value || '';
  const role = roleSelect?.value || 'Admin';

  let valid = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailErr?.classList.add('visible');
    valid = false;
  } else {
    emailErr?.classList.remove('visible');
  }

  if (pwd.length < 4) {
    pwdErr?.classList.add('visible');
    valid = false;
  } else {
    pwdErr?.classList.remove('visible');
  }

  if (!valid) return;

  const submitBtn = document.getElementById('login-submit-btn');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Verifying Session...</span>';
  }

  setTimeout(async () => {
    let user = Object.values(state.personas).find(p => p.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      user = {
        name: email.split('@')[0],
        email,
        role,
        initials: email.substring(0, 2).toUpperCase(),
        title: `${role} Operator`,
        department: 'Enterprise Operations'
      };
    } else {
      user = { ...user, role };
    }

    state.currentUser = user;
    state.currentRole = role;
    state.isAuthenticated = true;

    await recordAuditEntry(
      `${user.name} (${user.role})`,
      'AUTH_JWT_LOGIN',
      `Session-${Math.floor(1000 + Math.random() * 9000)}`,
      `Authenticated with RBAC role ${user.role}.`,
      'AUTHENTICATED'
    );

    document.getElementById('auth-view').style.display = 'none';
    document.getElementById('app-view').style.display = 'flex';
    document.getElementById('user-avatar-text').textContent = user.initials;
    document.getElementById('user-name-display').textContent = user.name;
    document.getElementById('user-role-display').textContent = user.title;

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>Authenticate Session</span><i class="ph ph-sign-in" aria-hidden="true"></i>';
    }

    renderAllViews();
    showToast(`Signed in as ${user.name}`);
  }, 450);
}

window.handleSignOut = async function() {
  if (state.currentUser) {
    await recordAuditEntry(
      `${state.currentUser.name} (${state.currentUser.role})`,
      'AUTH_LOGOUT',
      'SessionToken',
      'User signed out. Session invalidated.',
      'TERMINATED'
    );
  }
  state.isAuthenticated = false;
  state.currentUser = null;
  document.getElementById('app-view').style.display = 'none';
  document.getElementById('auth-view').style.display = 'flex';
  showToast('Signed out securely.');
};

// ==========================================================================
// NAVIGATION & RENDER ORCHESTRATION
// ==========================================================================
function initMenuNavigation() {
  document.querySelectorAll('.app-nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.getAttribute('data-tab'));
    });
  });
}

window.switchTab = function(tabId) {
  state.currentTab = tabId;
  document.querySelectorAll('.app-nav-item').forEach(btn => {
    const isMatch = btn.getAttribute('data-tab') === tabId;
    btn.classList.toggle('active', isMatch);
    if (isMatch) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  document.querySelectorAll('.tab-pane').forEach(pane => {
    pane.classList.toggle('active', pane.id === `tab-${tabId}`);
  });

  if (tabId === 'inventory') renderInventoryTable();
  if (tabId === 'licenses') renderLicenseTable();
  if (tabId === 'requests') renderRequestsTable();
  if (tabId === 'policies') renderPoliciesTable();
  if (tabId === 'violations') renderViolationsTable();
  if (tabId === 'risk-calc') renderCveTable();
  if (tabId === 'audit') renderAuditLogsTable();
};

function renderAllViews() {
  renderDashboardMetrics();
  renderInventoryTable();
  renderLicenseTable();
  renderRequestsTable();
  renderPoliciesTable();
  renderViolationsTable();
  renderCveTable();
  renderAuditLogsTable();
  updateRiskCalculator();
  syncStateToBackend();
}

// ==========================================================================
// 1. DASHBOARD METRICS & DYNAMIC ACTIVE CASES
// ==========================================================================
function renderDashboardMetrics() {
  const openViolations = state.violations.filter(v => v.status.includes('Open'));
  const upcomingRenewals = state.licenses.filter(l => l.daysUntilExpiry <= 90).length;

  setText('kpi-total-assets', state.inventory.length);
  setText('kpi-active-licenses', state.licenses.length);
  setText('kpi-violations', openViolations.length);
  setText('kpi-renewals', upcomingRenewals);
  setText('kpi-compliance-score', `${state.overallComplianceScore}%`);
  setText('gauge-val', `${state.overallComplianceScore}%`);

  const gaugeFill = document.querySelector('.gauge-fill');
  if (gaugeFill) {
    gaugeFill.style.strokeDashoffset = 440 - (440 * (state.overallComplianceScore / 100));
  }

  const badge = document.getElementById('nav-violation-badge');
  if (badge) {
    badge.textContent = openViolations.length;
    badge.style.display = openViolations.length > 0 ? 'inline-block' : 'none';
  }

  const casesBox = document.getElementById('dashboard-active-cases');
  if (!casesBox) return;

  if (openViolations.length === 0) {
    casesBox.innerHTML = `
      <div class="empty-state" style="padding:32px 16px;">
        <i class="ph ph-check-circle" style="font-size:32px; color:var(--status-success);" aria-hidden="true"></i>
        <div class="title-3" style="color:var(--text-primary);">All active incidents resolved</div>
        <p class="caption-2">Zero open policy violations or entitlement deficits remain across monitored hosts.</p>
      </div>
    `;
    return;
  }

  casesBox.innerHTML = openViolations.map(v => {
    const isCase1 = v.id === 'V-1027';
    return `
      <div class="case-card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
          <div>
            <div class="title-3">${v.caseType}: ${v.software}</div>
            <div class="caption-2" style="color:var(--text-muted);">
              Host: <span class="mono-code">${v.endpoint}</span> · Rule: <span class="mono-code">${v.policy}</span>
            </div>
          </div>
          <span class="badge ${v.riskTier === 'Critical' ? 'badge-critical' : 'badge-high'} caption-3 tabular-nums">
            Risk ${v.riskScore}/100 (${v.riskTier})
          </span>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          ${isCase1 ? `
            <button type="button" class="btn btn-primary button-sm" onclick="resolveOverDeployment('procure')">Procure +1 Seat</button>
            <button type="button" class="btn btn-secondary button-sm" onclick="resolveOverDeployment('deauthorize')">Revoke from HR-023</button>
          ` : `
            <button type="button" class="btn btn-danger button-sm" onclick="openRemediationModal('${v.id}')">Execute Closed Loop Remediation</button>
            <button type="button" class="btn btn-secondary button-sm" onclick="switchTab('risk-calc')">Inspect CVE &amp; Risk</button>
          `}
        </div>
      </div>
    `;
  }).join('');

  renderDashboardAnalytics();
}

function renderDashboardAnalytics() {
  // 1. Departmental Exposure Breakdown
  const deptBox = document.getElementById('dash-dept-breakdown');
  if (deptBox) {
    const depts = {};
    state.inventory.forEach(item => {
      if (!depts[item.department]) depts[item.department] = { total: 0, flagged: 0 };
      depts[item.department].total += 1;
      if (item.riskTier === 'High' || item.riskTier === 'Critical') depts[item.department].flagged += 1;
    });
    deptBox.innerHTML = Object.entries(depts).map(([name, counts]) => {
      const pct = Math.round((counts.total / Math.max(1, state.inventory.length)) * 100);
      const fillClass = counts.flagged > 0 ? 'danger' : 'success';
      return `
        <div class="meter-row">
          <div style="display:flex; justify-content:space-between;" class="caption-2">
            <span>${name}</span>
            <span class="mono-code tabular-nums">${counts.total} assets (${counts.flagged} flagged)</span>
          </div>
          <div class="meter-track"><div class="meter-fill ${fillClass}" style="width:${pct}%;"></div></div>
        </div>
      `;
    }).join('');
  }

  // 2. License Seat Utilization Bars
  const licBox = document.getElementById('dash-license-bars');
  if (licBox) {
    licBox.innerHTML = state.licenses.map(lic => {
      const pct = Math.min(100, Math.round((lic.deployedSeats / Math.max(1, lic.purchasedSeats)) * 100));
      const over = lic.deployedSeats > lic.purchasedSeats;
      const fillClass = over ? 'danger' : pct >= 90 ? 'warning' : 'success';
      return `
        <div class="meter-row">
          <div style="display:flex; justify-content:space-between;" class="caption-2">
            <span>${lic.productName}</span>
            <span class="mono-code tabular-nums">${lic.deployedSeats}/${lic.purchasedSeats}</span>
          </div>
          <div class="meter-track"><div class="meter-fill ${fillClass}" style="width:${pct}%;"></div></div>
        </div>
      `;
    }).join('');
  }

  // 3. Recent Cryptographic Audit Blocks
  const audBox = document.getElementById('dash-recent-audit');
  if (audBox) {
    audBox.innerHTML = state.auditLogs.slice(0, 3).map(log => `
      <div class="case-card" style="padding:12px; margin-bottom:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="mono-code" style="color:var(--accent-sky);">${log.id} · ${log.eventType}</span>
          <span class="badge badge-low caption-5">${log.result}</span>
        </div>
        <div class="caption-4" style="color:var(--text-secondary);">${log.entity}</div>
        <div class="mono-code" style="color:var(--text-dim);">${log.hash.substring(0, 24)}...</div>
      </div>
    `).join('');
  }
}

// ==========================================================================
// 2. TITLE NORMALIZATION SANDBOX & INVENTORY (Objective 1)
// ==========================================================================
function normalizeRawTitle(raw) {
  // Stage 1: Token Sanitization
  const sanitized = raw
    .replace(/[_-]+/g, ' ')
    .replace(/\b(x86|x64|64-bit|32-bit|win32|win64|setup\.exe|continuous|en-us|build\d+)\b/gi, '')
    .replace(/\(.*?\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Stage 2 & 3: Publisher Disambiguation & Version Consolidation
  const lower = sanitized.toLowerCase();
  let canonical = sanitized;
  let publisher = 'Independent Vendor';
  let policyFlag = 'Compliant (Whitelisted)';
  let status = 'Compliant';
  let riskTier = 'Low';
  let riskScore = 14;

  if (lower.includes('adobe') && lower.includes('acrobat')) {
    canonical = lower.includes('reader') ? 'Adobe Acrobat Reader' : 'Adobe Acrobat Pro';
    publisher = 'Adobe Inc.';
  } else if (lower.includes('torrent')) {
    canonical = 'BitTorrent Client';
    publisher = 'Rainberry Inc.';
    policyFlag = 'Violates POL-001 (Prohibited P2P)';
    status = 'Prohibited';
    riskTier = 'Critical';
    riskScore = 92;
  } else if (lower.includes('office') || lower.includes('365')) {
    canonical = 'Microsoft 365 E5';
    publisher = 'Microsoft Corporation';
  } else if (lower.includes('docker')) {
    canonical = 'Docker Desktop Business';
    publisher = 'Docker Inc.';
  } else if (lower.includes('pycharm')) {
    canonical = 'PyCharm Professional';
    publisher = 'JetBrains s.r.o.';
  } else if (lower.includes('python 2.7')) {
    canonical = 'Python 2.7 Legacy Runtime';
    publisher = 'Python Software Foundation';
    policyFlag = 'Violates POL-003 (Deprecated Runtime)';
    status = 'Deprecated';
    riskTier = 'High';
    riskScore = 72;
  }

  return { raw, sanitized, canonical, publisher, policyFlag, status, riskTier, riskScore };
}

window.runNormalizationSandbox = async function(ingest) {
  const input = document.getElementById('norm-raw-input');
  const outBox = document.getElementById('norm-sandbox-output');
  const raw = (input?.value || '').trim();
  if (!raw) {
    showToast('Enter a raw OS software string to test normalization.');
    return;
  }

  const res = normalizeRawTitle(raw);
  if (outBox) {
    outBox.style.display = 'block';
    outBox.textContent =
      `[1] Raw Input          : ${res.raw}\n` +
      `[2] Token Sanitized    : ${res.sanitized}\n` +
      `[3] Canonical Catalog  : ${res.canonical} (${res.publisher})\n` +
      `[4] Policy Evaluation  : ${res.policyFlag} | Risk ${res.riskScore}/100`;
  }

  if (ingest) {
    const newId = `INV-${Math.floor(1007 + Math.random() * 90)}`;
    state.inventory.unshift({
      id: newId,
      rawTitle: res.raw,
      canonicalName: res.canonical,
      publisher: res.publisher,
      version: 'Detected',
      endpoint: 'LAB-WS-05',
      owner: state.currentUser ? state.currentUser.name : 'Lab Analyst',
      department: 'Engineering',
      installedDate: new Date().toISOString().split('T')[0],
      status: res.status,
      riskTier: res.riskTier,
      riskScore: res.riskScore,
      licenseKey: 'UNMAPPED',
      cveId: null
    });

    await recordAuditEntry(
      'Normalization_Engine',
      'TELEMETRY_INGESTION',
      `${newId} (${res.canonical})`,
      `Normalized "${res.raw}" to "${res.canonical}". Policy check: ${res.policyFlag}.`,
      res.riskTier === 'Critical' ? 'RISK_FLAGGED' : 'SUCCESS'
    );
    renderAllViews();
    showToast(`Ingested ${res.canonical} into asset catalog.`);
  }
};

function renderInventoryTable(filterTerm = '', deptFilter = 'all') {
  const tbody = document.getElementById('inventory-table-body');
  const emptyBox = document.getElementById('inventory-empty');
  if (!tbody) return;

  const filtered = state.inventory.filter(item => {
    const q = filterTerm.toLowerCase();
    const matchesSearch = item.canonicalName.toLowerCase().includes(q) ||
                          item.rawTitle.toLowerCase().includes(q) ||
                          item.endpoint.toLowerCase().includes(q) ||
                          item.owner.toLowerCase().includes(q);
    const matchesDept = deptFilter === 'all' || item.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    if (emptyBox) emptyBox.style.display = 'flex';
    return;
  }
  if (emptyBox) emptyBox.style.display = 'none';

  tbody.innerHTML = filtered.map(item => {
    let badgeClass = 'badge-low';
    if (item.riskTier === 'Medium') badgeClass = 'badge-med';
    if (item.riskTier === 'High') badgeClass = 'badge-high';
    if (item.riskTier === 'Critical') badgeClass = 'badge-critical';

    const cveBadge = item.cveId
      ? `<span class="badge badge-danger badge-high mono-code">${item.cveId}</span>`
      : `<span class="caption-4" style="color:var(--text-dim);">No CVE</span>`;

    return `
      <tr>
        <td class="mono-code">${item.id}</td>
        <td>
          <div class="body-4" style="color:var(--accent-sky);">${item.canonicalName}</div>
          <div class="mono-code" style="color:var(--text-dim);">${item.rawTitle}</div>
        </td>
        <td class="body-6">${item.publisher}</td>
        <td class="mono-code">${item.version}</td>
        <td><span class="badge badge-info mono-code">${item.endpoint}</span></td>
        <td class="body-6">${item.owner}</td>
        <td>${cveBadge}</td>
        <td><span class="badge ${badgeClass} caption-3">${item.status}</span></td>
        <td>
          <button type="button" class="btn btn-secondary button-xsm" onclick="inspectAsset('${item.id}')">Inspect</button>
        </td>
      </tr>
    `;
  }).join('');
}

// ==========================================================================
// 3. LICENSES & ENTITLEMENTS
// ==========================================================================
function renderLicenseTable() {
  const tbody = document.getElementById('license-table-body');
  if (!tbody) return;

  tbody.innerHTML = state.licenses.map(lic => {
    const isOver = lic.deployedSeats > lic.purchasedSeats;
    const balance = lic.purchasedSeats - lic.deployedSeats;
    let balanceBadge = `<span class="badge badge-low caption-3">+${balance} Available</span>`;
    if (isOver) balanceBadge = `<span class="badge badge-critical caption-3">${balance} Deficit</span>`;
    else if (balance === 0) balanceBadge = `<span class="badge badge-med caption-3">Balanced (0)</span>`;

    let expiryBadge = `<span class="badge badge-low caption-3">${lic.daysUntilExpiry}d remaining</span>`;
    if (lic.daysUntilExpiry <= 30) expiryBadge = `<span class="badge badge-critical caption-3">${lic.daysUntilExpiry}d (Critical)</span>`;
    else if (lic.daysUntilExpiry <= 90) expiryBadge = `<span class="badge badge-med caption-3">${lic.daysUntilExpiry}d (Upcoming)</span>`;

    return `
      <tr>
        <td class="mono-code">${lic.key}</td>
        <td>
          <div class="body-4">${lic.productName}</div>
          <div class="caption-4" style="color:var(--text-muted);">${lic.publisher}</div>
        </td>
        <td class="body-5">${lic.purchasedSeats} seats</td>
        <td class="body-5" style="color:${isOver ? 'var(--status-danger)' : 'var(--accent-sky)'};">${lic.deployedSeats} seats</td>
        <td>${balanceBadge}</td>
        <td><div class="mono-code">${lic.renewalDate}</div>${expiryBadge}</td>
        <td class="mono-code">${lic.costPerSeat}</td>
        <td>
          ${isOver
            ? `<button type="button" class="btn btn-primary button-xsm" onclick="resolveOverDeployment('procure')">Procure +1 Seat</button>`
            : `<button type="button" class="btn btn-secondary button-xsm" onclick="showToast('Contract ${lic.contractRef} verified.')">Verify PO</button>`
          }
        </td>
      </tr>
    `;
  }).join('');
}

// ==========================================================================
// 4. PROCUREMENT & APPROVAL WORKFLOW
// ==========================================================================
function renderRequestsTable() {
  const tbody = document.getElementById('requests-table-body');
  if (!tbody) return;

  tbody.innerHTML = state.requests.map(req => {
    let statusBadge = 'badge-med';
    if (req.status.includes('Approved')) statusBadge = 'badge-low';
    if (req.status.includes('Rejected')) statusBadge = 'badge-high';

    return `
      <tr>
        <td class="mono-code">${req.id}</td>
        <td><div class="body-5">${req.requester}</div><div class="caption-4" style="color:var(--text-muted);">${req.department}</div></td>
        <td><div class="body-4">${req.software}</div><div class="caption-4" style="color:var(--text-muted);">${req.publisher}</div></td>
        <td class="caption-2" style="max-width:260px;">${req.justification}</td>
        <td class="caption-3" style="color:${req.policyCheck.includes('Failed') ? 'var(--status-danger)' : 'var(--status-success)'};">${req.policyCheck}</td>
        <td><span class="badge ${statusBadge} caption-3">${req.status}</span></td>
        <td>
          ${req.status.includes('Pending') ? `
            <div style="display:flex; gap:4px;">
              <button type="button" class="btn btn-success button-xsm" onclick="actionRequest('${req.id}', 'Approve')">Approve</button>
              <button type="button" class="btn btn-danger button-xsm" onclick="actionRequest('${req.id}', 'Reject')">Reject</button>
            </div>
          ` : `<span class="caption-4" style="color:var(--text-dim);">Processed</span>`}
        </td>
      </tr>
    `;
  }).join('');
}

window.actionRequest = async function(reqId, decision) {
  const req = state.requests.find(r => r.id === reqId);
  if (!req) return;
  req.status = decision === 'Approve' ? 'Approved by Manager' : 'Rejected by Manager';

  await recordAuditEntry(
    state.currentUser ? state.currentUser.name : 'Manager',
    'REQUEST_DECISION',
    `${req.id} (${req.software})`,
    `Procurement request ${decision.toLowerCase()}d for ${req.requester}.`,
    decision === 'Approve' ? 'APPROVED' : 'REJECTED'
  );

  renderRequestsTable();
  showToast(`Request ${req.id} ${decision.toLowerCase()}d.`);
};

// ==========================================================================
// 5. POLICY ENGINE
// ==========================================================================
function renderPoliciesTable() {
  const container = document.getElementById('policies-cards-container');
  if (!container) return;

  container.innerHTML = state.policies.map(pol => `
    <article class="surface-card">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="badge badge-info mono-code">${pol.code}</span>
          <h3 class="title-3">${pol.name}</h3>
        </div>
        <span class="badge ${pol.severity.includes('Critical') ? 'badge-critical' : 'badge-high'} caption-3">${pol.severity}</span>
      </div>
      <p class="body-6" style="color:var(--text-secondary);">${pol.description}</p>
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:auto; padding-top:8px; border-top:1px solid var(--border-subtle);">
        <span class="caption-4" style="color:var(--text-muted);">${pol.category} · ${pol.scope}</span>
        <button type="button" class="btn btn-ghost button-xsm" onclick="togglePolicyStatus('${pol.code}')">
          <span style="color:${pol.status === 'Active' ? 'var(--status-success)' : 'var(--status-warning)'};">● ${pol.status}</span>
        </button>
      </div>
    </article>
  `).join('');
}

window.togglePolicyStatus = async function(code) {
  const pol = state.policies.find(p => p.code === code);
  if (!pol) return;
  pol.status = pol.status === 'Active' ? 'Paused' : 'Active';
  await recordAuditEntry(
    state.currentUser ? state.currentUser.name : 'Admin',
    'POLICY_TOGGLE',
    code,
    `Policy ${code} state changed to ${pol.status}.`,
    'UPDATED'
  );
  renderPoliciesTable();
  showToast(`Policy ${code} is now ${pol.status}.`);
};

// ==========================================================================
// 6. SHADOW IT & CLOSED-LOOP REMEDIATION (Phase 2B)
// ==========================================================================
function renderViolationsTable() {
  const tbody = document.getElementById('violations-table-body');
  if (!tbody) return;

  tbody.innerHTML = state.violations.map(v => {
    const tierBadge = v.riskTier === 'Critical' ? 'badge-critical' : 'badge-high';
    const isOpen = v.status.includes('Open');
    return `
      <tr>
        <td class="mono-code">${v.id}</td>
        <td><span class="badge badge-info mono-code">${v.endpoint}</span></td>
        <td class="body-4">${v.software}</td>
        <td class="body-6">${v.owner}</td>
        <td class="mono-code" style="color:var(--accent-sky);">${v.policy}</td>
        <td class="mono-code" style="color:var(--status-critical);">${v.riskScore}/100</td>
        <td><span class="badge ${tierBadge} caption-3">${v.riskTier}</span></td>
        <td><span class="badge ${isOpen ? 'badge-critical' : 'badge-low'} caption-3">${v.status}</span></td>
        <td>
          ${isOpen
            ? `<button type="button" class="btn btn-danger button-xsm" onclick="openRemediationModal('${v.id}')">Remediate</button>`
            : `<span class="caption-3" style="color:var(--status-success);">Closed</span>`
          }
        </td>
      </tr>
    `;
  }).join('');
}

window.openRemediationModal = function(violationId) {
  const v = state.violations.find(item => item.id === violationId);
  if (!v) return;
  const modal = document.getElementById('remediation-modal');
  const body = document.getElementById('remediation-modal-body');

  const psScript = buildRemediationPs1(v);

  body.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:16px;">
      <div class="case-card" style="margin-bottom:0;">
        <div class="title-3">${v.id} · ${v.software} on ${v.endpoint}</div>
        <div class="caption-2" style="color:var(--text-muted);">Owner: ${v.owner} · Breached: ${v.policy} · Risk: ${v.riskScore}/100</div>
      </div>

      <div>
        <div class="caption-3" style="color:var(--text-muted); margin-bottom:8px;">GENERATED POWERSHELL CONTAINMENT SCRIPT</div>
        <pre class="code-box">${escapeHtml(psScript)}</pre>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:flex-end;">
        <button type="button" class="btn btn-secondary button-sm" onclick="downloadPs1Script('${v.id}')">
          <i class="ph ph-download-simple" aria-hidden="true"></i>
          <span>Download .ps1 Script</span>
        </button>
        ${v.id === 'V-1027' ? `
          <button type="button" class="btn btn-primary button-sm" onclick="resolveOverDeployment('procure'); closeAllModals();">Procure +1 Seat</button>
        ` : `
          <button type="button" class="btn btn-danger button-sm" onclick="executeRemoteRemediation('${v.id}', 'quarantine')">Isolate Host &amp; Uninstall</button>
        `}
      </div>
    </div>
  `;
  modal.classList.add('active');
};

function buildRemediationPs1(v) {
  if (v.id === 'V-1027') {
    return `# GRC-SAM Automated License Reclamation (${v.endpoint})\n` +
           `$App = Get-Package -Name "*Adobe Acrobat*" -ErrorAction SilentlyContinue\n` +
           `if ($App) { Uninstall-Package -Name $App.Name -Force }\n` +
           `Write-Output "GRC-SAM: Reclaimed seat #51 from ${v.endpoint}"`;
  }
  return `# GRC-SAM Closed Loop Containment Script (${v.endpoint})\n` +
         `Stop-Process -Name "*BitTorrent*" -Force -ErrorAction SilentlyContinue\n` +
         `Get-AppxPackage *BitTorrent* | Remove-AppxPackage -ErrorAction SilentlyContinue\n` +
         `New-NetFirewallRule -DisplayName "GRC-SAM-Quarantine-${v.endpoint}" -Direction Outbound -Action Block\n` +
         `Write-Output "GRC-SAM: Quarantined ${v.endpoint} and removed ${v.software}"`;
}

window.downloadPs1Script = function(violationId) {
  const v = state.violations.find(item => item.id === violationId);
  if (!v) return;
  const blob = new Blob([buildRemediationPs1(v)], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `remediate_${v.endpoint}_${v.id}.ps1`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`Downloaded remediate_${v.endpoint}_${v.id}.ps1`);
};

window.executeRemoteRemediation = async function(violationId) {
  const v = state.violations.find(item => item.id === violationId);
  if (!v) return;
  v.status = 'Resolved (Quarantined & Removed)';

  const asset = state.inventory.find(i => i.endpoint === v.endpoint && i.status === 'Prohibited');
  if (asset) {
    asset.status = 'Remediated / Quarantined';
    asset.riskTier = 'Low';
    asset.riskScore = 0;
  }

  state.overallComplianceScore = Math.min(100, state.overallComplianceScore + 6);

  if (state.backendOnline) {
    try {
      await fetch('/api/remediate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ violationId: v.id, script: buildRemediationPs1(v) })
      });
    } catch (err) {}
  }

  await recordAuditEntry(
    state.currentUser ? state.currentUser.name : 'SecOps_Daemon',
    'CLOSED_LOOP_REMEDIATION',
    `${v.endpoint} (${v.software})`,
    `Executed remote silent uninstallation and outbound VLAN quarantine on ${v.endpoint}. Closed ${v.id}.`,
    'RESOLVED'
  );

  closeAllModals();
  renderAllViews();
  showToast(`Violation ${v.id} remediated and logged to SHA 256 chain.`);
};

window.resolveOverDeployment = async function(actionType) {
  const adobeLic = state.licenses.find(l => l.key === 'LIC-ADOBE-PRO');
  const hrAsset = state.inventory.find(i => i.endpoint === 'HR-023');
  const viol = state.violations.find(v => v.id === 'V-1027');

  if (actionType === 'procure') {
    if (adobeLic) {
      adobeLic.purchasedSeats += 1;
      adobeLic.status = 'Healthy (51/51)';
    }
    if (hrAsset) {
      hrAsset.status = 'Compliant (Covered)';
      hrAsset.riskTier = 'Low';
      hrAsset.riskScore = 15;
    }
    if (viol) viol.status = 'Resolved (Seat Procured)';
    state.overallComplianceScore = Math.min(100, state.overallComplianceScore + 4);

    await recordAuditEntry(
      state.currentUser ? state.currentUser.name : 'Procurement_Admin',
      'LICENSE_PROCURED',
      'LIC-ADOBE-PRO',
      'Procured +1 Adobe Acrobat Pro seat ($19.99/mo). Balance restored to 51/51.',
      'RESOLVED'
    );
    showToast('Procured +1 Adobe seat. HR-023 is now compliant.');
  } else {
    if (adobeLic) {
      adobeLic.deployedSeats -= 1;
      adobeLic.status = 'Healthy (50/50)';
    }
    if (hrAsset) {
      hrAsset.status = 'Deauthorized';
      hrAsset.riskTier = 'Low';
      hrAsset.riskScore = 5;
    }
    if (viol) viol.status = 'Resolved (Seat Revoked)';
    state.overallComplianceScore = Math.min(100, state.overallComplianceScore + 4);

    await recordAuditEntry(
      state.currentUser ? state.currentUser.name : 'IT_Support',
      'UNINSTALL_REVOCATION',
      'HR-023 (Adobe Acrobat Pro)',
      'Revoked seat #51 from HR-023. Deployed seats reduced to 50/50.',
      'RESOLVED'
    );
    showToast('Revoked seat #51 from HR-023.');
  }
  renderAllViews();
};

// ==========================================================================
// 7. CVE CORRELATION & DYNAMIC RISK CALCULATOR (Phase 2A)
// ==========================================================================
function renderCveTable() {
  const tbody = document.getElementById('cve-table-body');
  if (!tbody) return;

  tbody.innerHTML = state.cveFeed.map(c => {
    const badge = c.severity === 'Critical' ? 'badge-critical' : c.severity === 'High' ? 'badge-high' : 'badge-med';
    return `
      <tr>
        <td class="mono-code" style="color:var(--accent-sky);">${c.cveId}</td>
        <td class="body-4">${c.asset}</td>
        <td><span class="badge badge-info mono-code">${c.endpoint}</span></td>
        <td><span class="badge ${badge} mono-code">${c.cvss} (${c.severity})</span></td>
        <td class="caption-2">${c.summary}</td>
        <td class="caption-2" style="color:var(--text-secondary);">${c.remediation}</td>
      </tr>
    `;
  }).join('');
}

window.syncCveFeed = function() {
  const skel = document.getElementById('cve-skeleton');
  const wrap = document.getElementById('cve-table-wrap');
  const btn = document.getElementById('sync-cve-btn');

  if (skel) skel.style.display = 'flex';
  if (wrap) wrap.style.display = 'none';
  if (btn) btn.disabled = true;

  setTimeout(async () => {
    if (!state.cveFeed.some(c => c.cveId === 'CVE-2024-38077')) {
      state.cveFeed.unshift({
        cveId: 'CVE-2024-38077',
        asset: 'Microsoft 365 E5 16.0',
        endpoint: 'FIN-012',
        cvss: 8.1,
        severity: 'High',
        summary: 'Remote code execution advisory in legacy licensing service component.',
        remediation: 'Apply Monthly Enterprise Channel cumulative patch'
      });
    }

    await recordAuditEntry(
      'NVD_Sync_Daemon',
      'CVE_FEED_SYNC',
      'NVD API v2.0',
      `Synchronized ${state.cveFeed.length} active CVE advisories against normalized software catalog.`,
      'SYNCED'
    );

    if (skel) skel.style.display = 'none';
    if (wrap) wrap.style.display = 'block';
    if (btn) btn.disabled = false;
    renderCveTable();
    showToast('NVD CVE feed synchronized and correlated.');
  }, 750);
};

function initRiskCalculator() {
  ['calc-policy-sev', 'calc-lic-risk', 'calc-criticality', 'calc-unauth', 'calc-exposure'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', updateRiskCalculator);
  });
}

function updateRiskCalculator() {
  const ps = parseInt(document.getElementById('calc-policy-sev')?.value || 25, 10);
  const lr = parseInt(document.getElementById('calc-lic-risk')?.value || 20, 10);
  const hc = parseInt(document.getElementById('calc-criticality')?.value || 15, 10);
  const us = parseInt(document.getElementById('calc-unauth')?.value || 20, 10);
  const et = parseInt(document.getElementById('calc-exposure')?.value || 12, 10);

  setText('val-policy-sev', ps);
  setText('val-lic-risk', lr);
  setText('val-criticality', hc);
  setText('val-unauth', us);
  setText('val-exposure', et);

  const total = Math.min(100, ps + lr + hc + us + et);
  setText('calc-total-score', `${total} / 100`);

  const badge = document.getElementById('calc-tier-badge');
  if (!badge) return;
  if (total <= 30) {
    badge.className = 'badge badge-low title-4';
    badge.textContent = 'LOW RISK TIER (0 to 30)';
  } else if (total <= 60) {
    badge.className = 'badge badge-med title-4';
    badge.textContent = 'MEDIUM RISK TIER (31 to 60)';
  } else if (total <= 80) {
    badge.className = 'badge badge-high title-4';
    badge.textContent = 'HIGH RISK TIER (61 to 80)';
  } else {
    badge.className = 'badge badge-critical title-4';
    badge.textContent = 'CRITICAL RISK TIER (81 to 100)';
  }
}

// ==========================================================================
// 8. REAL CRYPTOGRAPHIC SHA-256 AUDIT CHAINING (Phase 3A)
// ==========================================================================
async function computeSha256(message) {
  if (window.crypto && window.crypto.subtle) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgBuffer);
    return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  // Deterministic fallback if opened on restricted non-secure context
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < message.length; i++) {
    const ch = message.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  const part1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const part2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `${part1}${part2}${part1}${part2}${part1}${part2}${part1}${part2}`;
}

async function initializeAuditChain() {
  state.auditLogs = [];
  let prevHash = '0'.repeat(64);
  for (const seed of SEED_AUDIT_EVENTS) {
    const payload = `${prevHash}|${seed.id}|${seed.timestamp}|${seed.actor}|${seed.eventType}|${seed.entity}|${seed.action}|${seed.result}`;
    const hash = await computeSha256(payload);
    state.auditLogs.unshift({ ...seed, prevHash, hash });
    prevHash = hash;
  }
}

async function recordAuditEntry(actor, eventType, entity, action, result) {
  const prevHash = state.auditLogs.length > 0 ? state.auditLogs[0].hash : '0'.repeat(64);
  const id = `AUD-${8810 + state.auditLogs.length}`;
  const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
  const payload = `${prevHash}|${id}|${timestamp}|${actor}|${eventType}|${entity}|${action}|${result}`;
  const hash = await computeSha256(payload);

  state.auditLogs.unshift({ id, timestamp, actor, eventType, entity, action, result, prevHash, hash });
  renderAuditLogsTable();
}

function renderAuditLogsTable() {
  const tbody = document.getElementById('audit-table-body');
  if (!tbody) return;

  tbody.innerHTML = state.auditLogs.map(log => `
    <tr>
      <td class="mono-code" style="color:var(--text-muted);">${log.timestamp}</td>
      <td class="mono-code">${log.id}</td>
      <td><span class="badge badge-info mono-code">${log.eventType}</span></td>
      <td class="body-6">${log.actor}</td>
      <td class="mono-code">${log.entity}</td>
      <td class="caption-2" style="max-width:280px;">${log.action}</td>
      <td class="mono-code" title="${log.hash}">${log.hash.substring(0, 16)}...</td>
      <td><span class="badge badge-low caption-3">${log.result}</span></td>
    </tr>
  `).join('');
}

window.verifyAuditChain = async function() {
  const banner = document.getElementById('chain-verification-banner');
  if (!banner) return;

  // Chronological order (oldest first)
  const chronological = [...state.auditLogs].reverse();
  let expectedPrev = '0'.repeat(64);
  let brokenId = null;

  for (const entry of chronological) {
    const payload = `${expectedPrev}|${entry.id}|${entry.timestamp}|${entry.actor}|${entry.eventType}|${entry.entity}|${entry.action}|${entry.result}`;
    const recomputed = await computeSha256(payload);
    if (entry.prevHash !== expectedPrev || entry.hash !== recomputed) {
      brokenId = entry.id;
      break;
    }
    expectedPrev = entry.hash;
  }

  banner.style.display = 'flex';
  if (!brokenId) {
    banner.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div class="body-4" style="color:var(--status-success);">
          Cryptographic Chain Verified: ${chronological.length} of ${chronological.length} blocks passed SHA 256 linkage validation.
        </div>
        <span class="badge badge-low caption-3">0 Tampered Blocks</span>
      </div>
    `;
    showToast(`Chain verified: all ${chronological.length} SHA 256 blocks valid.`);
  } else {
    banner.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div class="body-4" style="color:var(--status-critical);">
          Integrity Alert: Hash mismatch detected at block ${brokenId}. Evidence chain was altered.
        </div>
        <button type="button" class="btn btn-secondary button-xsm" onclick="restoreValidChain()">Restore Valid Chain</button>
      </div>
    `;
    showToast(`Tampering detected at block ${brokenId}.`);
  }
};

window.simulateTamperTest = async function() {
  if (state.auditLogs.length < 2) return;
  const target = state.auditLogs[1];
  target.action = `${target.action} [TAMPERED_TEST]`;
  renderAuditLogsTable();
  await verifyAuditChain();
};

window.restoreValidChain = async function() {
  await initializeAuditChain();
  renderAuditLogsTable();
  await verifyAuditChain();
  showToast('Restored valid genesis-to-head SHA 256 chain.');
};

// ==========================================================================
// 9. ENDPOINT SCAN & AUDIT DOSSIERS
// ==========================================================================
window.triggerEndpointScan = async function() {
  if (state.backendOnline && state.backendType.includes('PowerShell')) {
    showToast('Querying live Windows Registry via PowerShell backend...');
    try {
      const res = await fetch('/api/scan', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        const batch = (data.assets || []).slice(0, 5);
        batch.forEach((entry, idx) => {
          const norm = normalizeRawTitle(entry.rawTitle);
          state.inventory.unshift({
            id: `INV-${3000 + idx + state.inventory.length}`,
            rawTitle: norm.raw,
            canonicalName: norm.canonical,
            publisher: entry.publisher || norm.publisher,
            version: entry.version || 'Detected',
            endpoint: entry.endpoint || data.host,
            owner: entry.owner || 'Local Host',
            department: entry.department || 'Operations',
            installedDate: entry.installedDate,
            status: norm.status,
            riskTier: norm.riskTier,
            riskScore: norm.riskScore,
            licenseKey: 'HOST-SCAN',
            cveId: null
          });
        });
        await recordAuditEntry(
          `Backend-Scanner-${data.host}`,
          'LIVE_REGISTRY_SCAN',
          `${data.host} (${data.totalFound} total found)`,
          `Scanned live Windows Registry via /api/scan and normalized ${batch.length} new entries.`,
          'SUCCESS'
        );
        renderAllViews();
        showToast(`Live scan complete: ingested ${batch.length} of ${data.totalFound} apps from ${data.host}.`);
        return;
      }
    } catch (err) {
      // Fallback to simulation
    }
  }

  showToast('Scanning endpoints and normalizing registry strings...');
  setTimeout(async () => {
    const res = normalizeRawTitle('Adobe_Reader_DC_64-bit_Continuous_24.002');
    const newAsset = {
      id: `INV-${Math.floor(1007 + Math.random() * 80)}`,
      rawTitle: res.raw,
      canonicalName: res.canonical,
      publisher: res.publisher,
      version: '24.002.20759',
      endpoint: 'DEV-018',
      owner: 'Nehal Joshi (Engineering)',
      department: 'Engineering',
      installedDate: new Date().toISOString().split('T')[0],
      status: res.status,
      riskTier: res.riskTier,
      riskScore: res.riskScore,
      licenseKey: 'FREE-CANONICAL',
      cveId: null
    };
    state.inventory.unshift(newAsset);
    await recordAuditEntry(
      'Endpoint-Agent-DEV-018',
      'TELEMETRY_INGESTION',
      `DEV-018 (${res.canonical})`,
      `Normalized "${res.raw}" into "${res.canonical}".`,
      'SUCCESS'
    );
    renderAllViews();
    showToast(`Scan complete: added ${res.canonical} on DEV-018.`);
  }, 650);
};

window.generateReport = function(reportType) {
  const modal = document.getElementById('report-modal');
  const titleEl = document.getElementById('report-modal-title');
  const bodyEl = document.getElementById('report-modal-body');
  const timestamp = new Date().toLocaleString();

  let reportTitle = '';
  let reportHtml = '';

  if (reportType === 'inventory') {
    reportTitle = '1. Normalized Software Inventory Dossier';
    reportHtml = `
      <p class="caption-2" style="color:var(--text-muted); margin-bottom:12px;">ISO/IEC 19770-1 Tier 1 · NIST CM-8 · Generated ${timestamp}</p>
      <div class="table-wrap"><table class="data-table">
        <thead><tr><th>ID</th><th>Canonical Title</th><th>Version</th><th>Endpoint</th><th>Status</th></tr></thead>
        <tbody>${state.inventory.map(i => `<tr><td class="mono-code">${i.id}</td><td>${i.canonicalName}</td><td class="mono-code">${i.version}</td><td>${i.endpoint}</td><td>${i.status}</td></tr>`).join('')}</tbody>
      </table></div>`;
  } else if (reportType === 'compliance') {
    reportTitle = '2. License Entitlement Compliance Dossier';
    reportHtml = `
      <p class="caption-2" style="color:var(--text-muted); margin-bottom:12px;">Compliance Index: ${state.overallComplianceScore}% · Generated ${timestamp}</p>
      <div class="table-wrap"><table class="data-table">
        <thead><tr><th>Key</th><th>Product</th><th>Purchased</th><th>Deployed</th><th>Balance</th><th>Status</th></tr></thead>
        <tbody>${state.licenses.map(l => `<tr><td class="mono-code">${l.key}</td><td>${l.productName}</td><td>${l.purchasedSeats}</td><td>${l.deployedSeats}</td><td>${l.purchasedSeats - l.deployedSeats}</td><td>${l.status}</td></tr>`).join('')}</tbody>
      </table></div>`;
  } else if (reportType === 'violations') {
    reportTitle = '3. Policy Violations & Shadow IT Dossier';
    reportHtml = `
      <p class="caption-2" style="color:var(--text-muted); margin-bottom:12px;">CIS Controls v8 Safeguard 2.2 · Generated ${timestamp}</p>
      <div class="table-wrap"><table class="data-table">
        <thead><tr><th>ID</th><th>Endpoint</th><th>Software</th><th>Policy</th><th>Risk</th><th>Status</th></tr></thead>
        <tbody>${state.violations.map(v => `<tr><td class="mono-code">${v.id}</td><td>${v.endpoint}</td><td>${v.software}</td><td>${v.policy}</td><td>${v.riskScore}/100</td><td>${v.status}</td></tr>`).join('')}</tbody>
      </table></div>`;
  } else if (reportType === 'expiry') {
    reportTitle = '4. 30 / 60 / 90 Day License Expiry Schedule';
    reportHtml = `
      <p class="caption-2" style="color:var(--text-muted); margin-bottom:12px;">POL-004 Renewal Forecast · Generated ${timestamp}</p>
      <div class="table-wrap"><table class="data-table">
        <thead><tr><th>Product</th><th>Contract Ref</th><th>Seats</th><th>Expiry Date</th><th>Days Left</th></tr></thead>
        <tbody>${state.licenses.map(l => `<tr><td>${l.productName}</td><td class="mono-code">${l.contractRef}</td><td>${l.purchasedSeats}</td><td class="mono-code">${l.renewalDate}</td><td>${l.daysUntilExpiry}d</td></tr>`).join('')}</tbody>
      </table></div>`;
  } else {
    reportTitle = '5. Multi Standard Internal Audit Summary';
    reportHtml = `
      <div class="case-card">
        <div class="title-3">National Forensic Sciences University · School of Management Studies</div>
        <div class="caption-2" style="color:var(--text-muted);">Author: Jenil Dalal · Supervisor: Dr. Siddharth Dabhade · Timestamp: ${timestamp}</div>
      </div>
      <div class="grid-2" style="margin-bottom:16px;">
        <div class="kpi-card">
          <div class="caption-3" style="color:var(--text-muted);">COMPLIANCE INDEX</div>
          <div class="heading-4" style="color:var(--status-success);">${state.overallComplianceScore}% Audit Ready</div>
        </div>
        <div class="kpi-card">
          <div class="caption-3" style="color:var(--text-muted);">SHA 256 EVIDENCE BLOCKS</div>
          <div class="heading-4" style="color:var(--accent-sky);">${state.auditLogs.length} Chained Records</div>
        </div>
      </div>
      <p class="body-6" style="color:var(--text-secondary);">
        Controls verified against ISO/IEC 19770-1:2017, NIST SP 800-53 (CM-8, CM-10), CIS Controls v8 (Safeguard 2.1, 2.2), and India DPDP Act 2023 Section 8.
      </p>`;
  }

  titleEl.textContent = reportTitle;
  bodyEl.innerHTML = reportHtml;
  modal.classList.add('active');
};

window.exportJsonEvidenceBundle = function() {
  const bundle = {
    generatedAt: new Date().toISOString(),
    complianceScore: state.overallComplianceScore,
    standards: ['ISO/IEC 19770-1:2017', 'NIST SP 800-53 Rev. 5', 'CIS Controls v8', 'DPDP Act 2023'],
    inventory: state.inventory,
    licenses: state.licenses,
    violations: state.violations,
    cveFeed: state.cveFeed,
    auditChain: state.auditLogs
  };
  const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `grc_sam_evidence_bundle_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Exported JSON cryptographic evidence bundle.');
};

// ==========================================================================
// MODALS, FORMS, HELPERS
// ==========================================================================
function setupEventListeners() {
  const searchInput = document.getElementById('inventory-search');
  const deptFilter = document.getElementById('inventory-dept-filter');
  searchInput?.addEventListener('input', e => renderInventoryTable(e.target.value, deptFilter?.value || 'all'));
  deptFilter?.addEventListener('change', e => renderInventoryTable(searchInput?.value || '', e.target.value));

  document.querySelectorAll('.modal-closer').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeMobileMenu();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      if (state.isAuthenticated) {
        e.preventDefault();
        openCommandPalette();
      }
    }
  });

  document.getElementById('cmd-search-input')?.addEventListener('input', e => {
    renderCommandPaletteItems(e.target.value);
  });

  const reqForm = document.getElementById('new-request-form');
  reqForm?.addEventListener('submit', async e => {
    e.preventDefault();
    const swName = document.getElementById('req-sw-name').value.trim();
    const swPub = document.getElementById('req-sw-publisher').value.trim();
    const reqDept = document.getElementById('req-sw-dept').value;
    const reqJust = document.getElementById('req-sw-just').value.trim();
    const errEl = document.getElementById('req-form-error');

    if (!swName || !swPub || !reqJust) {
      errEl?.classList.add('visible');
      return;
    }
    errEl?.classList.remove('visible');

    let policyCheck = 'Passed (Whitelisted)';
    let status = 'Pending Manager Approval';
    if (swName.toLowerCase().includes('torrent') || swName.toLowerCase().includes('p2p')) {
      policyCheck = 'Failed: Violates POL-001';
      status = 'Rejected by Policy Engine';
    }

    const newReq = {
      id: `REQ-2026-${Math.floor(100 + Math.random() * 899)}`,
      requester: state.currentUser ? state.currentUser.name : 'Operator',
      software: swName,
      publisher: swPub,
      department: reqDept,
      justification: reqJust,
      submittedDate: new Date().toISOString().split('T')[0],
      policyCheck,
      status
    };

    state.requests.unshift(newReq);
    await recordAuditEntry(
      newReq.requester,
      'REQUEST_SUBMITTED',
      `${newReq.id} (${swName})`,
      `Submitted software request. Screening: ${policyCheck}.`,
      'LOGGED'
    );

    closeAllModals();
    reqForm.reset();
    renderRequestsTable();
    switchTab('requests');
    showToast(`Request ${newReq.id} submitted.`);
  });
}

window.openNewRequestModal = function() {
  document.getElementById('request-modal')?.classList.add('active');
};

window.closeAllModals = function() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
};

window.printReport = function() {
  window.print();
};

// ==========================================================================
// 10. ASSET FORENSIC INSPECTOR, TELEMETRY IMPORTER & COMMAND PALETTE
// ==========================================================================
window.inspectAsset = function(assetId) {
  const item = state.inventory.find(a => a.id === assetId);
  if (!item) return;

  const modal = document.getElementById('asset-inspect-modal');
  const titleEl = document.getElementById('asset-inspect-title');
  const bodyEl = document.getElementById('asset-inspect-body');
  if (!modal || !bodyEl) return;

  titleEl.textContent = `Asset Forensic Dossier · ${item.id}`;
  const cve = state.cveFeed.find(c => c.cveId === item.cveId);
  const regPath = `HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${item.canonicalName.replace(/\s+/g, '')}`;

  bodyEl.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:16px;">
      <div class="grid-2">
        <div class="kpi-card">
          <div class="caption-3" style="color:var(--text-muted);">CANONICAL TITLE</div>
          <div class="title-2" style="color:var(--accent-sky);">${item.canonicalName}</div>
          <div class="caption-4" style="color:var(--text-muted);">${item.publisher} · v${item.version}</div>
        </div>
        <div class="kpi-card">
          <div class="caption-3" style="color:var(--text-muted);">COMPOSITE RISK INDEX</div>
          <div class="title-2 tabular-nums">${item.riskScore} / 100 (${item.riskTier})</div>
          <div class="caption-4" style="color:var(--text-muted);">License Binding: <span class="mono-code">${item.licenseKey}</span></div>
        </div>
      </div>

      <div>
        <div class="caption-3" style="color:var(--text-muted); margin-bottom:6px;">ENDPOINT REGISTRY TELEMETRY TRACE</div>
        <pre class="code-box">Host       : ${item.endpoint} (${item.department})
Owner      : ${item.owner}
Registry   : ${regPath}
Raw String : ${item.rawTitle}
Installed  : ${item.installedDate}</pre>
      </div>

      ${cve ? `
        <div class="case-card" style="margin-bottom:0;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="mono-code" style="color:var(--status-danger);">${cve.cveId} · CVSS ${cve.cvss}</span>
            <span class="badge badge-high caption-3">${cve.severity}</span>
          </div>
          <p class="caption-2" style="color:var(--text-secondary);">${cve.summary}</p>
          <p class="caption-4" style="color:var(--text-muted);">Recommendation: ${cve.remediation}</p>
        </div>
      ` : ''}

      <div style="display:flex; justify-content:flex-end; gap:8px;">
        <button type="button" class="btn btn-secondary button-sm modal-closer" onclick="closeAllModals()">Close</button>
        ${item.status === 'Prohibited' ? `
          <button type="button" class="btn btn-danger button-sm" onclick="closeAllModals(); switchTab('violations');">Open Remediation</button>
        ` : ''}
      </div>
    </div>
  `;
  modal.classList.add('active');
};

window.handleTelemetryImport = function(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async e => {
    try {
      const parsed = JSON.parse(e.target.result);
      const list = Array.isArray(parsed) ? parsed : (parsed.assets || []);
      if (list.length === 0) {
        showToast('No asset records found in telemetry JSON.');
        return;
      }

      let added = 0;
      list.slice(0, 25).forEach((entry, idx) => {
        const res = normalizeRawTitle(entry.rawTitle || entry.DisplayName || 'Unknown_App');
        state.inventory.unshift({
          id: `INV-${2000 + idx + state.inventory.length}`,
          rawTitle: res.raw,
          canonicalName: res.canonical,
          publisher: entry.publisher || res.publisher,
          version: entry.version || 'Detected',
          endpoint: entry.endpoint || parsed.host || 'LOCAL-HOST',
          owner: entry.owner || 'Imported Telemetry',
          department: entry.department || 'Operations',
          installedDate: entry.installedDate || new Date().toISOString().split('T')[0],
          status: res.status,
          riskTier: res.riskTier,
          riskScore: res.riskScore,
          licenseKey: 'IMPORTED',
          cveId: null
        });
        added += 1;
      });

      await recordAuditEntry(
        state.currentUser ? state.currentUser.name : 'Telemetry_Importer',
        'BULK_TELEMETRY_IMPORT',
        file.name,
        `Imported and normalized ${added} endpoint registry records from ${file.name}.`,
        'INGESTED'
      );
      renderAllViews();
      showToast(`Imported and normalized ${added} software records from ${file.name}.`);
    } catch (err) {
      showToast('Invalid telemetry JSON format. Use output from collect_telemetry.ps1.');
    }
    event.target.value = '';
  };
  reader.readAsText(file);
};

const COMMAND_ITEMS = [
  { label: 'Go to Executive Dashboard', hint: 'Module', action: () => switchTab('dashboard') },
  { label: 'Go to Discovery & Normalization', hint: 'Module', action: () => switchTab('inventory') },
  { label: 'Go to Licenses & Entitlements', hint: 'Module', action: () => switchTab('licenses') },
  { label: 'Go to Procurement & Approvals', hint: 'Module', action: () => switchTab('requests') },
  { label: 'Go to Policy Engine', hint: 'Module', action: () => switchTab('policies') },
  { label: 'Go to Shadow IT & Remediation', hint: 'Module', action: () => switchTab('violations') },
  { label: 'Go to CVE & Risk Engine', hint: 'Module', action: () => switchTab('risk-calc') },
  { label: 'Go to Immutable Audit Log', hint: 'Module', action: () => switchTab('audit') },
  { label: 'Go to Audit Dossiers', hint: 'Module', action: () => switchTab('reports') },
  { label: 'Run Endpoint Discovery Scan', hint: 'Action', action: () => triggerEndpointScan() },
  { label: 'Sync NVD / CVE Vulnerability Feed', hint: 'Action', action: () => { switchTab('risk-calc'); syncCveFeed(); } },
  { label: 'Verify SHA 256 Audit Chain Integrity', hint: 'Action', action: () => { switchTab('audit'); verifyAuditChain(); } },
  { label: 'Export JSON Evidence Bundle', hint: 'Export', action: () => exportJsonEvidenceBundle() },
  { label: 'Reset Demo Workspace Data', hint: 'Reset', action: () => resetDemoState() }
];

window.resetDemoState = function() {
  try { localStorage.removeItem('grc_sam_v2_state'); } catch (err) {}
  window.location.reload();
};

window.openCommandPalette = function() {
  const modal = document.getElementById('cmd-palette-modal');
  const input = document.getElementById('cmd-search-input');
  if (!modal) return;
  modal.classList.add('active');
  if (input) {
    input.value = '';
    setTimeout(() => input.focus(), 50);
  }
  renderCommandPaletteItems('');
};

function renderCommandPaletteItems(query) {
  const listEl = document.getElementById('cmd-palette-list');
  if (!listEl) return;
  const q = query.trim().toLowerCase();
  const matches = COMMAND_ITEMS.filter(c => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));

  listEl.innerHTML = matches.map((c, idx) => `
    <button type="button" class="cmd-item body-5" onclick="runCommandByIndex(${COMMAND_ITEMS.indexOf(c)})">
      <span>${c.label}</span>
      <span class="kbd-hint">${c.hint}</span>
    </button>
  `).join('');
}

window.runCommandByIndex = function(idx) {
  const cmd = COMMAND_ITEMS[idx];
  closeAllModals();
  if (cmd) cmd.action();
};

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const msgEl = document.getElementById('toast-msg');
  if (!toast || !msgEl) return;
  msgEl.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3600);
}

window.__tnOldCanvasDisabled = true;
// 1. Dark & White Theme Switcher
const htmlRoot = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");

function applyTheme(theme) {
  htmlRoot.setAttribute("data-theme", theme);
  localStorage.setItem("threatnexa-theme", theme);
  if (themeLabel) {
    themeLabel.textContent = theme === "dark" ? "White Mode" : "Dark Mode";
  }
}

const savedTheme = localStorage.getItem("threatnexa-theme") || "dark";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = htmlRoot.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

// 2. Subtle Animated Security Node Network in Hero Background
const canvas = document.getElementById("networkCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function initParticles() {
    particles = [];
    const count = Math.min(36, Math.floor(canvas.width / 35));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1.2
      });
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = htmlRoot.getAttribute("data-theme") === "dark";
    const dotColor = isDark ? "rgba(56, 189, 248, 0.42)" : "rgba(2, 132, 199, 0.28)";
    const lineColor = isDark ? "rgba(56, 189, 248, 0.11)" : "rgba(2, 132, 199, 0.08)";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    if (window.__tnOldCanvasDisabled && this !== window) {} // animateCanvas);
  }

  resizeCanvas();
  initParticles();
  animateCanvas();
  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
  });
}

// 3. Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// 4. Smooth Hero Headline Phrase Rotation
const rotatingPhrase = document.getElementById("rotatingPhrase");
const phrases = [
  "stop attacks early.",
  "secure every device.",
  "close hidden gaps.",
  "monitor 24/7."
];
let phraseIndex = 0;

if (rotatingPhrase) {
  setInterval(() => {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    rotatingPhrase.classList.remove("phrase-animate");
    void rotatingPhrase.offsetWidth;
    rotatingPhrase.textContent = phrases[phraseIndex];
    rotatingPhrase.classList.add("phrase-animate");
  }, 3400);
}

// 5. Scroll Reveal Animation Observer
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// 6. Interactive Attack Simulator
const testAlertBtn = document.getElementById("testAlertBtn");
const scFeed = document.getElementById("scFeed");
const blockedCounter = document.getElementById("blockedCounter");
const postureScore = document.getElementById("postureScore");
const gaugeRing = document.getElementById("gaugeRing");

const demoAlerts = [
  {
    rowCls: "crit",
    iconCls: "red",
    tagCls: "red",
    tag: "BLOCKED",
    title: "Suspicious Remote Access Blocked",
    desc: "External IP attempt to reach <span>Finance Server</span> stopped automatically."
  },
  {
    rowCls: "warn",
    iconCls: "amber",
    tagCls: "amber",
    tag: "FIX READY",
    title: "Outdated App Flagged on Office PC",
    desc: "<span>Marketing Laptop #02</span> needs a critical security patch."
  },
  {
    rowCls: "crit",
    iconCls: "red",
    tagCls: "red",
    tag: "ISOLATED",
    title: "Malicious File Quarantined",
    desc: "Harmful download on <span>Reception PC</span> blocked before execution."
  }
];

let demoIdx = 0;
let blockedTotal = 14;

if (testAlertBtn && scFeed) {
  testAlertBtn.addEventListener("click", () => {
    const item = demoAlerts[demoIdx % demoAlerts.length];
    demoIdx++;
    blockedTotal++;

    if (blockedCounter) {
      blockedCounter.textContent = `${blockedTotal} Blocked Today`;
    }

    if (postureScore && gaugeRing) {
      postureScore.textContent = "99%";
      gaugeRing.style.strokeDashoffset = "3";
    }

    const row = document.createElement("div");
    row.className = `feed-row ${item.rowCls} slide-in`;
    row.innerHTML = `
      <div class="fr-icon ${item.iconCls}">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      </div>
      <div class="fr-body">
        <div class="fr-top">
          <strong>${item.title}</strong>
          <span class="fr-time">Just now</span>
        </div>
        <p>${item.desc}</p>
      </div>
      <span class="fr-tag ${item.tagCls}">${item.tag}</span>
    `;

    scFeed.prepend(row);
    if (scFeed.children.length > 3) {
      scFeed.removeChild(scFeed.lastElementChild);
    }
  });
}

// 7. Custom Coverage Selector
const checkboxes = document.querySelectorAll("#serviceOptions input[type='checkbox']");
const chosenList = document.getElementById("chosenList");
const sendScopeBtn = document.getElementById("sendScopeBtn");
const userMessage = document.getElementById("userMessage");

function refreshSelectedServices() {
  if (!chosenList) return;
  const selected = Array.from(checkboxes)
    .filter((cb) => cb.checked)
    .map((cb) => cb.value);

  chosenList.innerHTML =
    selected.length > 0
      ? selected.map((s) => `<li>${s}</li>`).join("")
      : `<li>General Security Consultation</li>`;
  return selected;
}

checkboxes.forEach((cb) => cb.addEventListener("change", refreshSelectedServices));
refreshSelectedServices();

if (sendScopeBtn && userMessage) {
  sendScopeBtn.addEventListener("click", () => {
    const selected = refreshSelectedServices();
    if (selected && selected.length > 0) {
      userMessage.value = `I am interested in:\n- ${selected.join("\n- ")}\n\nMore details about our systems: `;
    }
  });
}

// 8. Working Consultation Form Submission (Web3Forms API)
const meetingForm = document.getElementById("meetingForm");
const formMsg = document.getElementById("formMsg");
const submitBtn = document.getElementById("submitBtn");

if (meetingForm && formMsg) {
  meetingForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("userName").value.trim();
    const org = document.getElementById("companyName").value.trim();
    const email = document.getElementById("userEmail").value.trim();

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending Request...";
    }

    try {
      const formData = new FormData(meetingForm);
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await res.json();

      if (data.success) {
        formMsg.style.color = "#4ade80";
        formMsg.textContent = `Thank you, ${name}! Your consultation request for ${org} has been sent. We will reply to ${email} shortly.`;
        meetingForm.reset();
        refreshSelectedServices();
      } else {
        formMsg.style.color = "#f87171";
        formMsg.textContent = "Something went wrong sending your request. Please email contact@threatnexa.com directly.";
      }
    } catch (err) {
      formMsg.style.color = "#f87171";
      formMsg.textContent = "Network error. Please check your connection or email contact@threatnexa.com.";
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Request Meeting";
      }
    }
  });
}

// 9. AI Chatbox (No Suggestion Buttons, Clean ASCII Formatting)
(() => {
  const LEVEL_1_ANSWER = [
    "Level 1 - Core Hygiene & Endpoint Visibility:",
    "- Price: Rs. 149 / endpoint / month (or Rs. 1,499 / endpoint / year, ~15% off).",
    "- Minimum: 5 endpoints.",
    "- Included: Port hygiene, system health (CPU/RAM/disk), malware process watch, USB/removable media watch, role-based dashboards (Boss, Manager, Employee), and login/attendance tracking."
  ].join("\n");

  const LEVEL_2_ANSWER = [
    "Level 2 - Active Threat & Persistence Watch:",
    "- Price: Rs. 249 / endpoint / month (or Rs. 2,499 / endpoint / year, ~15% off).",
    "- Minimum: 5 endpoints.",
    "- Included: Everything in Level 1 + Windows brute-force login detection (Event ID 4625), startup persistence registry watch, remediation approvals, and manager-level team triage."
  ].join("\n");

  const LEVEL_3_ANSWER = [
    "Level 3 - Full Integrity & Forensic Guard:",
    "- Price: Rs. 349 / endpoint / month (or Rs. 3,499 / endpoint / year, ~15% off).",
    "- Minimum: 5 endpoints.",
    "- Included: Everything in Level 2 + SHA-256 Configuration File Integrity Monitoring (FIM), forensic audit logs, process termination controls, and strict policy guard rules."
  ].join("\n");

  const SUPPORT_ANSWER = [
    "ThreatNexa Managed Support (Optional Co-Managed Monitoring):",
    "- Price: + Rs. 199 / endpoint / month (min. 10 endpoints or Rs. 1,999/mo base) or + Rs. 1,999 / endpoint / year.",
    "- How it works: ThreatNexa monitors alongside your team with full alert permissions (view, acknowledge, and resolve alerts).",
    "- Strict privacy boundaries: ThreatNexa uses only System Number and Employee ID -- we cannot view company data, cannot view employee personal profiles, and cannot remove employees."
  ].join("\n");

  const COST_ANSWER = [
    "ThreatNexa Plans & Pricing (Per Endpoint):",
    "",
    "1. Level 1 (Core Hygiene & Visibility): Rs. 149/mo or Rs. 1,499/yr",
    "2. Level 2 (Active Threat & Persistence): Rs. 249/mo or Rs. 2,499/yr",
    "3. Level 3 (Full Integrity & Forensic Guard): Rs. 349/mo or Rs. 3,499/yr",
    "4. ThreatNexa Managed Support Add-On: + Rs. 199/mo (min. 10 endpoints) or + Rs. 1,999/yr",
    "",
    "Volume Discounts:",
    "- 1-25 endpoints: Standard rate (5-endpoint min for Levels 1-3)",
    "- 26-100 endpoints: 10% off",
    "- 100+ endpoints: 20% off + custom onboarding/SLA"
  ].join("\n");

  const PAYMENT_ANSWER = [
    "Payment & Billing Methods:",
    "- No Upfront Payment Wall: You do not pay on the landing page. Once you confirm your endpoint count and level (Level 1, 2, 3, or Managed Support), we send a formal invoice and activation link.",
    "- Accepted Methods: Business UPI, NEFT / RTGS / IMPS bank transfer, Corporate Credit/Debit Cards, and NetBanking.",
    "- Billing Cycles: Monthly or Annual (annual billing includes ~15% off and a GST-compliant tax invoice)."
  ].join("\n");

  const ROLES_ANSWER = [
    "Role-Based Access in ThreatNexa:",
    "- Boss / Executive: Full command, approvals, and visibility.",
    "- Manager / Team Lead: Team triage and assigned endpoint visibility.",
    "- Employee: Limited personal endpoint/profile view.",
    "- ThreatNexa Managed Support: Full alert triage (view, acknowledge, resolve) by System Number & Employee ID only -- no company data, personal data, or employee removal."
  ].join("\n");

  function answerAnyCustomerQuestion(rawQuestion) {
    const q = (rawQuestion || "").trim();
    if (!q) {
      return "Ask about Level 1, Level 2, Level 3, costs/pricing, roles, or ThreatNexa Managed Support.";
    }
    const lower = q.toLowerCase();

    const asksL1 = /(level\s*1|\bl1\b)/.test(lower);
    const asksL2 = /(level\s*2|\bl2\b)/.test(lower);
    const asksL3 = /(level\s*3|\bl3\b)/.test(lower);
    const asksCost = /(cost|costs|price|pricing|fee|fees|charge|charges|plan|plans|budget|how much|quote|discount|tier|tiers)/.test(lower);
    const asksSupport = /(support|monitor|monitoring|soc|manage|managed|co-manage|co-managed|acknowledge|resolve|triage|system number|employee id|company data|personal data|remove employee)/.test(lower);
    const asksRoles = /(role|roles|boss|manager|employee|permission|permissions|access)/.test(lower);
    const asksSetup = /(install|setup|set up|deploy|start|begin|onboard|onboarding|how does it work|work|demo|trial|test)/.test(lower);
    const asksContact = /(contact|email|mail|meeting|consultation|call|reach|support request)/.test(lower);
    const asksPayment = /(payment|pay|billing|bill|invoice|upi|neft|rtgs|imps|bank|card|netbanking|gst|refund|subscription)/.test(lower);

    const parts = [];
    if (asksL1) parts.push(LEVEL_1_ANSWER);
    if (asksL2) parts.push(LEVEL_2_ANSWER);
    if (asksL3) parts.push(LEVEL_3_ANSWER);
    if (asksCost && !asksL1 && !asksL2 && !asksL3) parts.push(COST_ANSWER);
    if (asksSupport) parts.push(SUPPORT_ANSWER);
    if (asksPayment) parts.push(PAYMENT_ANSWER);
    if (asksRoles && !asksSupport) parts.push(ROLES_ANSWER);
    if (asksSetup) {
      parts.push("Getting Started: Test the live alert simulator on this page, pick your services in the coverage selector, or submit the consultation form -- no upfront payment screen blocks exploration.");
    }
    if (asksContact) {
      parts.push("Contact ThreatNexa: Submit the consultation form on this page or email contact@threatnexa.in for tailored walkthroughs and quotes.");
    }

    if (parts.length > 0) {
      return parts.join("\n\n");
    }

    return [
      `Regarding "${q}": ThreatNexa provides 3 endpoint security levels (Rs. 149, Rs. 249, and Rs. 349/endpoint/month) plus optional ThreatNexa Managed Support (+ Rs. 199/endpoint/month).`,
      "Ask about 'cost', 'Level 1', 'Level 2', 'Level 3', 'Managed Support', or 'roles' for full details."
    ].join(" ");
  }

  const style = document.createElement("style");
  style.textContent = `
    #tnAiBtn {
      position: fixed;
      right: 20px;
      bottom: 20px;
      z-index: 9998;
      padding: 11px 16px;
      border-radius: 999px;
      border: 1px solid rgba(56, 189, 248, 0.45);
      background: #0284c7;
      color: #ffffff;
      font: 600 13.5px/1.2 "Segoe UI", system-ui, sans-serif;
      cursor: pointer;
      box-shadow: 0 10px 26px rgba(2, 132, 199, 0.35);
    }
    html[data-theme="light"] #tnAiBtn {
      background: #0369a1;
      border-color: rgba(3, 105, 161, 0.35);
      box-shadow: 0 10px 24px rgba(3, 105, 161, 0.22);
    }
    #tnAiBox {
      display: none;
      position: fixed;
      right: 20px;
      bottom: 72px;
      z-index: 9998;
      width: 350px;
      max-width: calc(100vw - 32px);
      border-radius: 12px;
      overflow: hidden;
      background: #0f172a;
      color: #f1f5f9;
      border: 1px solid #334155;
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.42);
      font: 13.5px/1.45 "Segoe UI", system-ui, sans-serif;
    }
    html[data-theme="light"] #tnAiBox {
      background: #ffffff;
      color: #0f172a;
      border-color: #cbd5e1;
      box-shadow: 0 18px 40px rgba(15, 23, 42, 0.16);
    }
    #tnAiBox.open {
      display: flex;
      flex-direction: column;
    }
    #tnAiHead {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 11px 14px;
      background: #1e293b;
      color: #f8fafc;
      font-weight: 600;
    }
    html[data-theme="light"] #tnAiHead {
      background: #f1f5f9;
      color: #0f172a;
      border-bottom: 1px solid #e2e8f0;
    }
    #tnAiClose {
      background: transparent;
      border: none;
      color: inherit;
      font-size: 18px;
      line-height: 1;
      cursor: pointer;
      padding: 2px 6px;
    }
    #tnAiLog {
      height: 240px;
      overflow-y: auto;
      padding: 12px 14px;
      white-space: pre-line;
    }
    #tnAiForm {
      display: flex;
      gap: 6px;
      padding: 8px;
      border-top: 1px solid rgba(148, 163, 184, 0.22);
    }
    #tnAiInput {
      flex: 1;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid rgba(148, 163, 184, 0.35);
      background: transparent;
      color: inherit;
      font-size: 13px;
      outline: none;
    }
    #tnAiSend {
      padding: 8px 12px;
      border-radius: 8px;
      border: none;
      background: #0284c7;
      color: #ffffff;
      font-weight: 600;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  if (window.__tnAiMounted) { return; }
window.__tnAiMounted = true;
document.querySelectorAll("#tnAiBtn").forEach(function (el, idx) { if (idx > 0) el.remove(); });
document.querySelectorAll("#tnAiBox").forEach(function (el, idx) { if (idx > 0) el.remove(); });
  const btn = document.createElement("button");
  btn.id = "tnAiBtn";
  btn.type = "button";
  btn.textContent = "Ask ThreatNexa";

  const box = document.createElement("div");
  box.id = "tnAiBox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "ThreatNexa AI Assistant");
  box.innerHTML = `
    <div id="tnAiHead">
      <span>ThreatNexa AI Assistant</span>
      <button id="tnAiClose" type="button" aria-label="Close chat">?</button>
    </div>
    <div id="tnAiLog">Assistant: Hi! Type any question about ThreatNexa monitoring, costs, roles, or ThreatNexa managed support.</div>
    <form id="tnAiForm">
      <input id="tnAiInput" type="text" placeholder="Type your question..." autocomplete="off" />
      <button id="tnAiSend" type="submit">Send</button>
    </form>
  `;

  document.body.appendChild(btn);
  document.body.appendChild(box);

  const log = box.querySelector("#tnAiLog");
  const input = box.querySelector("#tnAiInput");
  const closeBtn = box.querySelector("#tnAiClose");
  const form = box.querySelector("#tnAiForm");

  function ask(rawText) {
    const text = (rawText || "").trim();
    if (!text) return;
    const reply = answerAnyCustomerQuestion(text);
    log.textContent += `\n\nYou: ${text}\nAssistant: ${reply}`;
    log.scrollTop = log.scrollHeight;
  }

  btn.addEventListener("click", () => {
    box.classList.toggle("open");
    if (box.classList.contains("open") && input) {
      input.focus();
    }
  });

  closeBtn.addEventListener("click", () => {
    box.classList.remove("open");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = "";
    ask(val);
  });
})();



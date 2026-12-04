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
    requestAnimationFrame(animateCanvas);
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

// 9. AI Chatbox (No Suggestion Buttons, Answers Any Customer Question)
(() => {
  // Replace with exact tier/add-on rates whenever finalized
  const COST_ANSWER = [
      "Pricing details are shared clearly whenever you ask about costs or plans (no upfront payment wall is shown on the landing page).",
      "? Level 1 (Core Hygiene & Endpoint Visibility): ?149 / endpoint / month or ?1,499 / endpoint / year.",
      "? Level 2 (Active Threat & Persistence Watch): ?249 / endpoint / month or ?2,499 / endpoint / year.",
      "? Level 3 (Full Integrity & Forensic Guard): ?349 / endpoint / month or ?3,499 / endpoint / year.",
      "? ThreatNexa Managed Support Add-On: + ?199 / endpoint / month (min. 10 endpoints or ?1,999/mo base) or + ?1,999 / endpoint / year ? full alert triage (view, acknowledge, resolve) restricted strictly to System Number and Employee ID only (no company data, personal profiles, or employee removal).",
      "? Volume Discounts: 1?25 endpoints at standard rate (5-endpoint min for Levels 1?3; 10-endpoint min for Managed Support), 26?100 endpoints get 10% off, and 100+ endpoints get 20% off with custom onboarding/SLA."
    ].join("\n");

  const SUPPORT_ANSWER = [
      "Yes ? if you ask ThreatNexa to monitor for you, we provide maximum monitoring and alert permissions (viewing, acknowledging, and resolving alerts at full operational depth).\nStrict privacy & safety restrictions:\n? Allowed: Maximum monitoring and alert actions (view, acknowledge, resolve) using only System Number or Employee ID.\n? Blocked: Cannot view company data, cannot view employee personal data, and cannot remove employees."
    ].join("\n");

  const ROLES_ANSWER = [
    "ThreatNexa supports role-based visibility so each user sees only what fits their responsibility:",
    "? Boss / Executive: Full command and visibility.",
    "? Manager / Team Lead: Team and directory visibility.",
    "? Employee: Limited personal/profile scope (no team directory clutter).",
    "? ThreatNexa Managed Support (optional): Alert triage (view, acknowledge, resolve) by System Number or Employee ID only?no employee management, company details, or employee profiles."
  ].join("\n");

  function answerAnyCustomerQuestion(rawQuestion) {
    const q = (rawQuestion || "").trim();
    if (!q) {
      return "Ask any question about ThreatNexa?such as costs/pricing, ThreatNexa managed support monitoring, roles, setup, security coverage, or how to contact us.";
    }
    const lower = q.toLowerCase();

    const asksCost = /(cost|costs|price|pricing|fee|fees|charge|charges|plan|plans|budget|how much|quote|tier|tiers|level 1|level 2|level 3|l1|l2|l3)/.test(lower);
    const asksSupport = /(support|monitor|monitoring|soc|manage|managed|co-manage|co-managed|acknowledge|resolve|triage|system number|employee id|company details|employee profile|profiles)/.test(lower);
    const asksRoles = /(role|roles|boss|manager|employee|permission|permissions|access)/.test(lower);
    const asksSetup = /(install|setup|set up|deploy|start|begin|onboard|onboarding|how does it work|work|demo|trial|test)/.test(lower);
    const asksContact = /(contact|email|mail|meeting|consultation|call|reach|support request)/.test(lower);

    const parts = [];
    if (asksSupport) parts.push(SUPPORT_ANSWER);
    if (asksCost) parts.push(COST_ANSWER);
    if (asksRoles && !asksSupport) parts.push(ROLES_ANSWER);
    if (asksSetup) {
      parts.push("You can test the live alert simulation right on the page, pick services in the coverage selector, or request a consultation using the form?no upfront payment screen blocks exploration.");
    }
    if (asksContact) {
      parts.push("You can submit the consultation form on this page or reach ThreatNexa at contact@threatnexa.com for tailored walkthroughs and quotes.");
    }

    if (parts.length > 0) {
      return parts.join("\n\n");
    }

    return [
      `Regarding "${q}": ThreatNexa helps organizations monitor endpoints, catch suspicious activity early, and handle alerts through role-based access or optional ThreatNexa Managed Support.`,
      "If you want details on costs/plans, ThreatNexa support restrictions (System Number / Employee ID only, alert view/acknowledge/resolve without employee/company/profile access), roles, or getting started, just ask."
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

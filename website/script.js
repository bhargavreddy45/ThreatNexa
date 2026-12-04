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

// 9. AI Chatbox & Managed Support Info Assistant
(() => {
  const MANAGED_SUPPORT_RULES = {
    canViewAlerts: true,
    canAcknowledgeAlerts: true,
    canResolveAlerts: true,
    canAddEmployees: false,
    canViewCompanyDetails: false,
    canViewEmployeeProfiles: false,
    allowedIdentifiersOnly: ["System Number", "Employee ID"]
  };

  // Update these strings with your exact pricing numbers whenever finalized
  const PRICING_DETAILS = [
    "Pricing details are shared clearly whenever you ask about plans or costs (no upfront payment wall is shown on the landing page).",
    "• Base Plans (Level 1 / Level 2 / Level 3): Customized based on endpoint count and policy/audit depth.",
    "• ThreatNexa Managed Support Add-on: Optional monitoring where ThreatNexa handles alert viewing, acknowledgement, and resolution like the Boss role, while strictly restricted to System Number and Employee ID only."
  ].join("\n");

  const MANAGED_SUPPORT_DETAILS = [
    "Yes — if you want ThreatNexa to monitor for you, our support team can view alerts, acknowledge them, and resolve them just like the Boss view.",
    "Strict privacy & access boundaries for ThreatNexa Support:",
    "• Allowed: Viewing alerts, acknowledging alerts, and resolving alerts using only System Number or Employee ID.",
    "• Blocked: Cannot add or manage employees, cannot view company-sensitive details, and cannot open employee profiles."
  ].join("\n");

  function generateAssistantReply(rawQuestion) {
    const q = (rawQuestion || "").trim().toLowerCase();
    if (!q) {
      return "Ask me anything about ThreatNexa monitoring, costs/pricing, or how ThreatNexa Managed Support works.";
    }

    const asksCost = /(cost|costs|price|pricing|fee|fees|charge|charges|plan|plans|budget|how much|quote)/.test(q);
    const asksSupport = /(support|monitor|monitoring|soc|manage|managed|boss|employee|profile|company|system number|employee id|acknowledge|resolve)/.test(q);

    if (asksCost && asksSupport) {
      return `${MANAGED_SUPPORT_DETAILS}\n\n${PRICING_DETAILS}`;
    }
    if (asksCost) {
      return PRICING_DETAILS;
    }
    if (asksSupport) {
      return MANAGED_SUPPORT_DETAILS;
    }

    return [
      "ThreatNexa helps teams monitor endpoints and respond to alerts early with role-based access (Boss, Manager, Employee) plus optional ThreatNexa Managed Support.",
      "Ask about costs/pricing, ThreatNexa support permissions, or how to request a consultation."
    ].join(" ");
  }

  function prefillsSupportInForm() {
    if (userMessage) {
      const prefix = "Interested in ThreatNexa Managed Support (alert viewing, acknowledgement & resolution by System Number / Employee ID only).\n\n";
      if (!userMessage.value.includes("ThreatNexa Managed Support")) {
        userMessage.value = prefix + userMessage.value;
      }
      userMessage.scrollIntoView({ behavior: "smooth", block: "center" });
      userMessage.focus();
    }
  }

  const chatStyle = document.createElement("style");
  chatStyle.textContent = `
    #tnChatFab {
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
    html[data-theme="light"] #tnChatFab {
      background: #0369a1;
      border-color: rgba(3, 105, 161, 0.35);
      box-shadow: 0 10px 24px rgba(3, 105, 161, 0.22);
    }
    #tnChatDrawer {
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
    html[data-theme="light"] #tnChatDrawer {
      background: #ffffff;
      color: #0f172a;
      border-color: #cbd5e1;
      box-shadow: 0 18px 40px rgba(15, 23, 42, 0.16);
    }
    #tnChatDrawer.open {
      display: flex;
      flex-direction: column;
    }
    #tnChatHeader {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 11px 14px;
      background: #1e293b;
      color: #f8fafc;
      font-weight: 600;
    }
    html[data-theme="light"] #tnChatHeader {
      background: #f1f5f9;
      color: #0f172a;
      border-bottom: 1px solid #e2e8f0;
    }
    #tnChatClose {
      background: transparent;
      border: none;
      color: inherit;
      font-size: 18px;
      line-height: 1;
      cursor: pointer;
      padding: 2px 6px;
    }
    #tnChatQuick {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      padding: 8px 12px;
      border-bottom: 1px solid rgba(148, 163, 184, 0.2);
    }
    .tn-chip {
      font-size: 11.5px;
      padding: 4px 8px;
      border-radius: 999px;
      border: 1px solid rgba(56, 189, 248, 0.35);
      background: rgba(56, 189, 248, 0.12);
      color: inherit;
      cursor: pointer;
    }
    #tnChatMessages {
      height: 230px;
      overflow-y: auto;
      padding: 12px 14px;
      white-space: pre-line;
    }
    #tnChatFooter {
      display: flex;
      gap: 6px;
      padding: 8px;
      border-top: 1px solid rgba(148, 163, 184, 0.22);
    }
    #tnChatInput {
      flex: 1;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid rgba(148, 163, 184, 0.35);
      background: transparent;
      color: inherit;
      font-size: 13px;
      outline: none;
    }
    #tnChatSend {
      padding: 8px 12px;
      border-radius: 8px;
      border: none;
      background: #0284c7;
      color: #ffffff;
      font-weight: 600;
      cursor: pointer;
    }
  `;
  document.head.appendChild(chatStyle);

  const fab = document.createElement("button");
  fab.id = "tnChatFab";
  fab.type = "button";
  fab.textContent = "Ask ThreatNexa";

  const drawer = document.createElement("div");
  drawer.id = "tnChatDrawer";
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-label", "ThreatNexa AI Assistant");
  drawer.innerHTML = `
    <div id="tnChatHeader">
      <span>ThreatNexa AI Assistant</span>
      <button id="tnChatClose" type="button" aria-label="Close chat">×</button>
    </div>
    <div id="tnChatQuick">
      <button type="button" class="tn-chip" data-q="What are the costs and plans?">Costs &amp; Plans</button>
      <button type="button" class="tn-chip" data-q="How does ThreatNexa managed support work for alerts and restrictions?">Managed Support</button>
      <button type="button" class="tn-chip" data-action="request-support">Request Support</button>
    </div>
    <div id="tnChatMessages">Assistant: Hi! Ask any question about ThreatNexa monitoring, costs/pricing, or having ThreatNexa manage alerts for your team.</div>
    <form id="tnChatFooter">
      <input id="tnChatInput" type="text" placeholder="Ask about costs, monitoring, or support..." autocomplete="off" />
      <button id="tnChatSend" type="submit">Send</button>
    </form>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(drawer);

  const messagesEl = drawer.querySelector("#tnChatMessages");
  const inputEl = drawer.querySelector("#tnChatInput");
  const closeEl = drawer.querySelector("#tnChatClose");
  const formEl = drawer.querySelector("#tnChatFooter");

  function appendTurn(questionText) {
    const trimmed = (questionText || "").trim();
    if (!trimmed) return;
    const answer = generateAssistantReply(trimmed);
    messagesEl.textContent += `\n\nYou: ${trimmed}\nAssistant: ${answer}`;
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  fab.addEventListener("click", () => {
    drawer.classList.toggle("open");
    if (drawer.classList.contains("open") && inputEl) {
      inputEl.focus();
    }
  });

  closeEl.addEventListener("click", () => {
    drawer.classList.remove("open");
  });

  drawer.querySelectorAll(".tn-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chip.dataset.action === "request-support") {
        drawer.classList.remove("open");
        prefillsSupportInForm();
        return;
      }
      appendTurn(chip.dataset.q);
    });
  });

  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = inputEl.value;
    inputEl.value = "";
    appendTurn(val);
  });

  window.ThreatNexaAssistant = {
    MANAGED_SUPPORT_RULES,
    generateAssistantReply
  };
})();
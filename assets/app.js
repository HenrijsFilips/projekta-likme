/* ============================================================
   PROJEKTA LIKME — refined prototype logic
   ============================================================ */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

/* ---------- State ---------- */
const state = {
  lang: localStorage.getItem("pl_lang") || "lv",
  theme: localStorage.getItem("pl_theme") || "hud",
  anim: localStorage.getItem("pl_anim") || "full",
  difficulty: "medium",
  currentRound: 1,
  totalRounds: REQUIREMENTS.length,
  budget: 45000,
  spent: 0,
  satisfaction: 72,
  prevSatisfaction: 72,
  xp: 8840,
  selectedMoSCoW: null,
  budgetAllocated: 11000,
  history: []
};

/* ---------- i18n helpers ---------- */
function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.lv[key] || key;
}
function fmtNum(n) {
  const sep = state.lang === "en" ? "," : " ";
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}
function fmtMoney(n) { return "$" + fmtNum(n); }

/* ---------- Render i18n strings ---------- */
function applyI18n() {
  document.documentElement.lang = state.lang;
  $$("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (el.dataset.i18nHtml === "true") el.innerHTML = val;
    else el.textContent = val;
  });
  $$("[data-i18n-attr]").forEach(el => {
    const [attr, key] = el.dataset.i18nAttr.split(":");
    el.setAttribute(attr, t(key));
  });
  // Re-render dynamic content
  loadRequirement(state.currentRound - 1, true);
  updateHUD();
  updateLeaderboardYou();
}

/* ---------- Theme / anim ---------- */
function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.documentElement.setAttribute("data-anim", state.anim);
  $$(".tweaks-seg [data-tweak='theme']").forEach(b =>
    b.classList.toggle("sel", b.dataset.value === state.theme));
  $$(".tweaks-seg [data-tweak='anim']").forEach(b =>
    b.classList.toggle("sel", b.dataset.value === state.anim));
  $$(".tweaks-seg [data-tweak='lang']").forEach(b =>
    b.classList.toggle("sel", b.dataset.value === state.lang));
  localStorage.setItem("pl_theme", state.theme);
  localStorage.setItem("pl_anim", state.anim);
  localStorage.setItem("pl_lang", state.lang);
}

/* ---------- Navigation ---------- */
function closeMobileMenu() {
  const overlay = $("#mob-nav-overlay");
  const btn = $("#mob-menu-btn");
  if (overlay) { overlay.classList.add("hidden"); overlay.setAttribute("aria-hidden", "true"); }
  if (btn) { btn.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
  document.body.style.overflow = "";
}

function showScreen(id) {
  $$(".screen").forEach(s => s.classList.remove("active"));
  const screen = $("#" + id);
  if (screen) screen.classList.add("active");
  const topbar = $("#topbar"), fab = $("#help-fab"), tweaksHandle = $("#tweaks-handle");
  if (id === "screen-start") {
    topbar.classList.add("hidden");
    fab.classList.add("hidden");
    if (tweaksHandle) tweaksHandle.classList.add("hidden");
  } else {
    topbar.classList.remove("hidden");
    fab.classList.remove("hidden");
    if (tweaksHandle) tweaksHandle.classList.remove("hidden");
  }
  $$(".nav-btn, .mob-nav-btn").forEach(b => b.classList.remove("active"));
  $$(`[data-nav="${id}"]`).forEach(b => {
    if (b.classList.contains("nav-btn") || b.classList.contains("mob-nav-btn")) b.classList.add("active");
  });
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Mobile menu open/close */
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = $("#mob-menu-btn");
  const overlay = $("#mob-nav-overlay");
  const closeBtn = $("#mob-nav-close");

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      const isOpen = !overlay.classList.contains("hidden");
      if (isOpen) {
        closeMobileMenu();
      } else {
        overlay.classList.remove("hidden");
        overlay.setAttribute("aria-hidden", "false");
        menuBtn.classList.add("open");
        menuBtn.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
      }
    });
  }
  if (closeBtn) closeBtn.addEventListener("click", closeMobileMenu);
  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeMobileMenu();
    });
  }
});

document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-nav]");
  if (target) {
    const screenId = target.dataset.nav;
    if (screenId === "screen-requirement") loadRequirement(state.currentRound - 1);
    if (screenId === "screen-overview" && target.id === "btn-restart-flow") resetGame();
    showScreen(screenId);
  }
});

/* ---------- Requirement loader ---------- */
function loadRequirement(idx, keepSelection = false) {
  const req = REQUIREMENTS[idx];
  if (!req) return;
  const L = req[state.lang] || req.lv;
  $("#round-num").textContent = idx + 1;
  $("#round-total").textContent = state.totalRounds;
  $("#req-id").textContent = state.lang === "en" ? "REQ " + (idx + 1) : "PRASĪBA " + (idx + 1);
  $("#req-title").textContent = L.title;
  $("#req-desc").textContent = L.desc;

  // Risk tag
  const riskEl = $("#req-risk");
  riskEl.textContent = t("risk_" + req.risk);
  const tag = $("#req-risk-tag");
  tag.classList.remove("high","medium","low");
  tag.classList.add(req.risk);

  // Meta values
  $("#meta-want").textContent = t("want_" + req.want);
  $("#meta-want").className = "meta-val " + (req.want === "critical" ? "critical" : (req.want === "high" ? "high" : ""));
  $("#meta-complexity").textContent = t("complexity_" + req.complexity);
  $("#req-cost").textContent = req.cost;

  // Slider
  const slider = $("#budget-slider");
  if (!keepSelection) {
    slider.value = req.suggestedBudget || 5000;
    state.budgetAllocated = parseInt(slider.value, 10);
    state.selectedMoSCoW = null;
    $$(".moscow").forEach(m => m.classList.remove("selected"));
  }
  // Update suggest hint
  $("#budget-suggest").textContent = (state.lang === "en" ? "Suggest: " : "Ieteikums: ") + fmtMoney(req.suggestedBudget);

  // Round progress
  renderRoundProgress();
  updateBudgetDisplay();
}

function renderRoundProgress() {
  const wrap = $("#round-progress-dots");
  const prevDoneCount = wrap.querySelectorAll(".rp-dot.done").length;
  wrap.innerHTML = "";
  const justDoneIdx = state.currentRound - 2; // the one that completed since last render
  for (let i = 0; i < state.totalRounds; i++) {
    const dot = document.createElement("div");
    dot.className = "rp-dot";
    if (i < state.currentRound - 1) {
      dot.classList.add("done");
      if (i === justDoneIdx && i >= prevDoneCount) dot.classList.add("just-done");
    } else if (i === state.currentRound - 1) {
      dot.classList.add("current");
    }
    wrap.appendChild(dot);
  }
}

/* ---------- MoSCoW ---------- */
$$(".moscow").forEach(btn => {
  btn.addEventListener("click", (ev) => {
    $$(".moscow").forEach(m => m.classList.remove("selected"));
    btn.classList.add("selected");
    state.selectedMoSCoW = btn.dataset.moscow;
    spawnRipple(btn, ev);
    if (state.anim !== "off") {
      btn.style.animation = "none"; void btn.offsetWidth;
      btn.style.animation = "";
    }
  });
});

function spawnRipple(host, ev) {
  if (state.anim === "off") return;
  const r = host.getBoundingClientRect();
  const rip = document.createElement("span");
  rip.className = "ripple";
  const x = ev && ev.clientX ? ev.clientX - r.left : r.width / 2;
  const y = ev && ev.clientY ? ev.clientY - r.top  : r.height / 2;
  rip.style.left = x + "px"; rip.style.top = y + "px";
  rip.style.width = rip.style.height = Math.max(r.width, r.height) / 4 + "px";
  host.appendChild(rip);
  setTimeout(() => rip.remove(), 800);
}

/* ---------- Budget slider ---------- */
const budgetSlider = $("#budget-slider");
budgetSlider.addEventListener("input", (e) => {
  state.budgetAllocated = parseInt(e.target.value, 10);
  updateBudgetDisplay();
});
$("#budget-suggest").addEventListener("click", () => {
  const req = REQUIREMENTS[state.currentRound - 1];
  budgetSlider.value = req.suggestedBudget;
  state.budgetAllocated = req.suggestedBudget;
  updateBudgetDisplay();
});

function updateBudgetDisplay() {
  const allocated = state.budgetAllocated;
  const remaining = state.budget - state.spent - allocated;
  $("#budget-allocated").textContent = fmtMoney(allocated);
  $("#budget-max-display").textContent = "/ " + fmtMoney(state.budget - state.spent);
  const pct = Math.min(100, ((state.spent + allocated) / state.budget) * 100);
  const fill = $("#budget-bar-fill");
  fill.style.width = pct + "%";
  fill.classList.remove("warning", "danger");
  const warn = $("#budget-warning");
  if (remaining < 0) {
    fill.classList.add("danger");
    warn.textContent = "⚠ " + t("rq_over") + " " + fmtMoney(Math.abs(remaining));
  } else if (pct > 80) {
    fill.classList.add("warning");
    warn.textContent = "⚠ " + t("rq_near_limit");
  } else {
    warn.textContent = "";
  }
  renderBudgetSegments();
}

function renderBudgetSegments() {
  const wrap = $("#budget-segments");
  wrap.innerHTML = "";
  for (let i = 0; i < state.totalRounds; i++) {
    const seg = document.createElement("div");
    seg.className = "seg";
    if (i < state.currentRound - 1) seg.classList.add("spent");
    else if (i === state.currentRound - 1) seg.classList.add("current");
    wrap.appendChild(seg);
  }
}

/* ---------- HUD ---------- */
const HUD_LAST = {};
function setHud(id, newText) {
  const el = $(id);
  if (!el) return;
  if (HUD_LAST[id] !== undefined && HUD_LAST[id] !== newText && state.anim !== "off") {
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
    const chip = el.closest(".hud-chip");
    if (chip) {
      chip.classList.remove("flash");
      void chip.offsetWidth;
      chip.classList.add("flash");
    }
  }
  el.textContent = newText;
  HUD_LAST[id] = newText;
}
function updateHUD() {
  setHud("#hud-budget", fmtMoney(state.budget - state.spent));
  setHud("#hud-satisfaction", state.satisfaction + "%");
  setHud("#hud-round", state.currentRound + " / " + state.totalRounds);
  setHud("#hud-xp", fmtNum(state.xp));
  // Mirror values in mobile drawer
  const mobBudget = $("#mob-hud-budget");
  const mobSat = $("#mob-hud-satisfaction");
  const mobRound = $("#mob-hud-round");
  const mobXp = $("#mob-hud-xp");
  if (mobBudget) mobBudget.textContent = fmtMoney(state.budget - state.spent);
  if (mobSat) mobSat.textContent = state.satisfaction + "%";
  if (mobRound) mobRound.textContent = state.currentRound + " / " + state.totalRounds;
  if (mobXp) mobXp.textContent = fmtNum(state.xp);
}

/* ---------- Confirm round ---------- */
$("#btn-confirm").addEventListener("click", () => {
  if (!state.selectedMoSCoW) {
    showInlineWarning(t("rq_select_first"));
    return;
  }
  const idx = state.currentRound - 1;
  const req = REQUIREMENTS[idx];
  const delta = req.delta[state.selectedMoSCoW];
  const fb = (req[state.lang] || req.lv).feedback[state.selectedMoSCoW];
  state.prevSatisfaction = state.satisfaction;
  state.satisfaction = Math.max(0, Math.min(100, state.satisfaction + delta));
  state.spent += state.budgetAllocated;
  state.xp += Math.max(0, delta * 50 + 200);
  const correct = state.selectedMoSCoW === req.correctMoSCoW;

  state.history.push({
    round: state.currentRound, requirement: req.id,
    moscow: state.selectedMoSCoW, correct,
    budget: state.budgetAllocated, delta
  });

  // Fill result screen
  $("#result-round").textContent = state.currentRound;
  $("#result-total").textContent = state.totalRounds;
  animateRing(state.prevSatisfaction, state.satisfaction);
  const deltaTxt = (delta >= 0 ? "+" : "") + delta + "% " + t("res_delta_prev");
  $("#ring-delta").textContent = deltaTxt;

  const mustCorrect = state.history.filter(h => h.correct).length;
  const mustTotal = state.history.length;
  $("#rt-must").textContent = mustCorrect + " / " + mustTotal;
  $("#rt-budget").textContent = fmtMoney(Math.max(0, state.budget - state.spent));
  $("#rt-quote").textContent = fb;

  const badge = $("#result-correct-badge");
  badge.classList.remove("correct", "wrong");
  badge.classList.add(correct ? "correct" : "wrong");
  badge.textContent = correct ? "✓ " + t("res_correct") : "✗ " + t("res_wrong");

  const btnNext = $("#btn-next-req");
  if (state.currentRound >= state.totalRounds) {
    btnNext.textContent = "→ " + t("res_finish");
    btnNext.dataset.nav = "screen-finish";
    prepareFinishScreen();
  } else {
    btnNext.textContent = "→ " + t("res_next");
    btnNext.dataset.nav = "screen-requirement";
  }

  updateHUD();
  showScreen("screen-result");
});

function showInlineWarning(msg) {
  const warn = $("#budget-warning");
  const orig = warn.textContent;
  warn.textContent = "⚠ " + msg;
  warn.style.color = "var(--alert)";
  setTimeout(() => { warn.textContent = orig; }, 2400);
}

function animateRing(from, to) {
  const ring = $("#ring");
  const val = $("#ring-pct");
  const dur = state.anim === "off" ? 0 : (state.anim === "subtle" ? 500 : 1100);
  const start = performance.now();
  ring.classList.remove("celebrate");
  function step(now) {
    const t = Math.min(1, (now - start) / Math.max(1, dur));
    const eased = 1 - Math.pow(1 - t, 3);
    const cur = Math.round(from + (to - from) * eased);
    val.textContent = cur + "%";
    ring.style.background = `conic-gradient(var(--primary) 0% ${cur}%, oklch(from var(--text) l c h / 0.10) ${cur}% 100%)`;
    if (t < 1) requestAnimationFrame(step);
    else if (state.anim !== "off") {
      ring.classList.add("celebrate");
      if (to > from && state.anim === "full") spawnSparkles(ring, 14);
    }
  }
  if (dur === 0) {
    val.textContent = to + "%";
    ring.style.background = `conic-gradient(var(--primary) 0% ${to}%, oklch(from var(--text) l c h / 0.10) ${to}% 100%)`;
  } else requestAnimationFrame(step);
}

function spawnSparkles(host, n) {
  const r = host.getBoundingClientRect();
  const parent = host.parentElement;
  if (!parent) return;
  const pr = parent.getBoundingClientRect();
  const cx = (r.left - pr.left) + r.width / 2;
  const cy = (r.top  - pr.top)  + r.height / 2;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.className = "spark";
    s.style.left = cx + "px";
    s.style.top  = cy + "px";
    const ang = (Math.PI * 2 * i) / n + Math.random() * 0.4;
    const dist = 80 + Math.random() * 60;
    s.style.setProperty("--sx", Math.cos(ang) * dist + "px");
    s.style.setProperty("--sy", Math.sin(ang) * dist + "px");
    s.style.animationDelay = (Math.random() * 0.15) + "s";
    parent.appendChild(s);
    setTimeout(() => s.remove(), 1400);
  }
}

/* ---------- Next round / finish ---------- */
$("#btn-next-req").addEventListener("click", () => {
  if (state.currentRound < state.totalRounds) {
    state.currentRound++;
    loadRequirement(state.currentRound - 1);
  }
});

function prepareFinishScreen() {
  setTimeout(() => { const card = $("#screen-finish .finish-card"); if (card) confetti(card); }, 500);

  const correct = state.history.filter(h => h.correct).length;
  $("#fin-reqs").textContent = correct + " / " + state.totalRounds;
  $("#fin-sat").textContent = state.satisfaction + "%";
  $("#fin-budget").textContent = fmtMoney(Math.max(0, state.budget - state.spent));
  $("#fin-xp").textContent = fmtNum(state.xp);
  // star rank
  const stars = state.satisfaction >= 85 ? 5 : state.satisfaction >= 70 ? 4 : state.satisfaction >= 55 ? 3 : state.satisfaction >= 40 ? 2 : 1;
  $("#fin-stars").textContent = "★".repeat(stars) + "☆".repeat(5 - stars);
  const rank = stars === 5 ? "S" : stars === 4 ? "A+" : stars === 3 ? "B" : stars === 2 ? "C" : "D";
  $("#fin-rank").textContent = rank;
}

/* ---------- Reset ---------- */
function resetGame() {
  state.currentRound = 1;
  state.spent = 0;
  state.satisfaction = 72;
  state.prevSatisfaction = 72;
  state.xp = 8840;
  state.selectedMoSCoW = null;
  state.budgetAllocated = 11000;
  state.history = [];
  loadRequirement(0);
  updateHUD();
}

/* ---------- Settings: toggles, chips, difficulty ---------- */
$$("[data-toggle]").forEach(t => t.addEventListener("click", () => t.classList.toggle("on")));
$$(".chips").forEach(group => {
  group.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      group.querySelectorAll(".chip").forEach(c => c.classList.remove("sel"));
      chip.classList.add("sel");
    });
  });
});
$$(".diff").forEach(d => {
  d.addEventListener("click", () => {
    $$(".diff").forEach(x => x.classList.remove("sel"));
    d.classList.add("sel");
    state.difficulty = d.dataset.diff;
  });
});

/* ---------- Tweaks panel ---------- */
const tweaksPanel = $("#tweaks-panel");
const tweaksHandle = $("#tweaks-handle");
const tweaksClose = $("#tweaks-close");

if (tweaksHandle) {
  tweaksHandle.addEventListener("click", () => {
    tweaksPanel.classList.remove("hidden");
    tweaksHandle.classList.add("hidden");
  });
}
if (tweaksClose) {
  tweaksClose.addEventListener("click", () => {
    tweaksPanel.classList.add("hidden");
    tweaksHandle.classList.remove("hidden");
  });
}

if (tweaksPanel) {
  tweaksPanel.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tweak]");
    if (!btn) return;
    const tweak = btn.dataset.tweak;
    const value = btn.dataset.value;
    if (tweak === "theme") {
      state.theme = value;
    } else if (tweak === "anim") {
      state.anim = value;
    } else if (tweak === "lang") {
      state.lang = value;
      applyI18n();
      const langSelect = $("#lang-select");
      if (langSelect) langSelect.value = value;
    }
    applyTheme();
  });
}
/* button ripple pulse on all .btn clicks */
document.addEventListener("click", (ev) => {
  const b = ev.target.closest(".btn");
  if (!b || state.anim === "off") return;
  const r = b.getBoundingClientRect();
  const p = document.createElement("span");
  p.className = "pulse";
  p.style.left = (ev.clientX - r.left) + "px";
  p.style.top  = (ev.clientY - r.top)  + "px";
  p.style.width = p.style.height = Math.max(r.width, r.height) + "px";
  b.appendChild(p);
  setTimeout(() => p.remove(), 700);
});

$("#btn-save-settings").addEventListener("click", () => {
  const toast = $("#settings-toast");
  toast.classList.remove("hidden");
  toast.textContent = "✓ " + t("set_saved");
  setTimeout(() => toast.classList.add("hidden"), 2000);
});

/* Settings language select */
$("#lang-select").addEventListener("change", (e) => {
  state.lang = e.target.value;
  applyI18n();
  applyTheme();
});

/* ---------- Cursor-aware glow on cards (HUD only) ---------- */
document.addEventListener("pointermove", (e) => {
  if (state.theme !== "hud" || state.anim === "off") return;
  const c = e.target.closest(".card, .moscow, .stat-tile, .result-tile, .finish-tile");
  if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
  c.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
});

/* ---------- Confetti on finish ---------- */
function confetti(host) {
  if (state.anim === "off") return;
  const colors = ["var(--primary)", "var(--secondary)", "var(--gold)", "var(--warning)"];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement("span");
    p.className = "confetti";
    p.style.background = colors[i % colors.length];
    p.style.left = (50 + (Math.random() - 0.5) * 30) + "%";
    p.style.setProperty("--cx", ((Math.random() - 0.5) * 400) + "px");
    p.style.setProperty("--cy", (300 + Math.random() * 200) + "px");
    p.style.setProperty("--cr", (Math.random() * 720 - 360) + "deg");
    p.style.animationDelay = (Math.random() * 0.3) + "s";
    host.appendChild(p);
    setTimeout(() => p.remove(), 2200);
  }
}

/* ---------- Leaderboard "you" row reflects current state ---------- */
function updateLeaderboardYou() {
  const row = $("#lb-you");
  if (!row) return;
  row.querySelector(".lb-name").textContent = t("lb_you");
  row.querySelector(".lb-sat").textContent = state.satisfaction + "%";
  row.querySelector(".lb-xp").textContent = fmtNum(state.xp);
}

/* ---------- Keyboard ---------- */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const active = $(".screen.active")?.id;
    if (active === "screen-requirement" || active === "screen-result") showScreen("screen-overview");
    else if (active && active !== "screen-start") showScreen("screen-start");
  }
  if (e.key === "Enter" && $("#screen-requirement").classList.contains("active")) {
    $("#btn-confirm").click();
  }
});

/* ---------- Init ---------- */
applyTheme();
applyI18n();
showScreen("screen-start");
updateHUD();
loadRequirement(0);

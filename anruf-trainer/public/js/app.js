// Hauptlogik der App: Anmeldung, Firmenauswahl, Gespräch, Auswertung.

import { DEFAULT_PROFILES, DIFFICULTIES } from "./profiles.js";
import { ApiError, apiJson, clearPassword, getPassword, setPassword, streamFeedback } from "./api.js";
import { $, OUTCOME_TEXT, esc, formatTime, initials, renderFeedback } from "./ui.js";

// ---------- Zustand ----------
const state = {
  difficulty: localStorage.getItem("anruf-trainer.difficulty") || "mittel",
  profile: null,
  messages: [], // { role: "assistant" | "user", content }
  outcome: null,
  ended: false,
  busy: false,
  startedAt: 0,
  timer: null,
};

const allProfiles = () => [...DEFAULT_PROFILES];

// ---------- Ansichten ----------
function show(view) {
  document.querySelectorAll("[data-view]").forEach((el) => (el.hidden = el.dataset.view !== view));
  $("#topbar").hidden = view === "login";
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === view));
  window.scrollTo(0, 0);
}

function route() {
  if (!getPassword()) return show("login");
  if (state.ended === false && state.profile && location.hash === "#/anruf") return show("call");
  renderHome();
  show("home");
}

window.addEventListener("hashchange", () => {
  if (location.hash === "#/anruf" || location.hash === "#/auswertung") return;
  if (state.profile && !state.ended && state.messages.length > 0) stopCall();
  route();
});

window.addEventListener("auth-failed", () => {
  clearPassword();
  stopCall();
  show("login");
  showLoginError("Das Passwort stimmt nicht (mehr). Bitte neu anmelden.");
});

// ---------- Anmeldung ----------
function showLoginError(message) {
  const box = $("#login-error");
  box.textContent = message;
  box.hidden = !message;
}

$("#login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const password = $("#login-password").value;
  setPassword(password);
  showLoginError("");
  try {
    await apiJson("/api/login", {});
    $("#login-password").value = "";
    location.hash = "#/";
    route();
  } catch (error) {
    clearPassword();
    showLoginError(error.status === 401 ? "Falsches Passwort." : error.message);
  }
});

$("#logout-btn").addEventListener("click", () => {
  clearPassword();
  stopCall();
  show("login");
});

// ---------- Startseite ----------
function renderHome() {
  $("#difficulty").innerHTML = Object.entries(DIFFICULTIES)
    .map(
      ([key, d]) => `
      <button type="button" data-level="${key}" class="${key === state.difficulty ? "selected" : ""}">
        <strong>${esc(d.label)}</strong><span>${esc(d.hint)}</span>
      </button>`,
    )
    .join("");

  $("#profile-grid").innerHTML = allProfiles()
    .map(
      (p) => `
      <article class="card profile-card">
        <div class="head">
          <div class="avatar">${esc(initials(p.name))}</div>
          <div>
            <h3 style="margin:0">${esc(p.name)}</h3>
            <div class="meta">${esc(p.branche)} · ${esc(p.ort)}</div>
          </div>
        </div>
        <div class="problem"><b>Website:</b> ${esc(p.problem)}</div>
        <div class="problem muted"><b>Inhaber:</b> ${esc(p.charakter)}</div>
        <div class="actions">
          <button class="btn btn-primary" type="button" data-call="${esc(p.id)}">Anrufen</button>
        </div>
      </article>`,
    )
    .join("");
}

$("#difficulty").addEventListener("click", (event) => {
  const button = event.target.closest("[data-level]");
  if (!button) return;
  state.difficulty = button.dataset.level;
  localStorage.setItem("anruf-trainer.difficulty", state.difficulty);
  renderHome();
});

$("#profile-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-call]");
  if (!button) return;
  const profile = allProfiles().find((p) => p.id === button.dataset.call);
  if (profile) startCall(profile);
});

// ---------- Gespräch ----------
function profileForApi(p) {
  const { name, branche, ort, ansprechpartner, problem, charakter } = p;
  return { name, branche, ort, ansprechpartner, problem, charakter };
}

function setStatus(text) {
  $("#call-status").textContent = text;
}

function renderChat({ typing = false, note = "" } = {}) {
  const log = $("#chat-log");
  let html = `<div class="bubble system">📞 Du rufst bei ${esc(state.profile.name)} an …</div>`;
  html += state.messages
    .map(
      (m) =>
        `<div class="bubble ${m.role === "user" ? "me" : "owner"}"><span class="who">${
          m.role === "user" ? "Du" : "Inhaber"
        }</span>${esc(m.content)}</div>`,
    )
    .join("");
  if (typing) html += `<div class="bubble owner typing" aria-label="Inhaber antwortet"><span></span><span></span><span></span></div>`;
  if (note) html += note;
  log.innerHTML = html;
  log.scrollTop = log.scrollHeight;
}

function updateInputs() {
  const locked = state.busy || state.ended;
  $("#chat-input").disabled = locked;
  $("#send-btn").disabled = locked;
}

function startCall(profile) {
  stopCall();
  Object.assign(state, { profile, messages: [], outcome: null, ended: false, busy: false });
  $("#call-avatar").textContent = initials(profile.name);
  $("#call-name").textContent = profile.name;
  $("#call-meta").textContent = `${profile.ort} · ${profile.ansprechpartner}`;
  const badge = $("#call-difficulty");
  badge.className = `badge ${state.difficulty}`;
  badge.textContent = DIFFICULTIES[state.difficulty].label;
  $("#outcome-slot").innerHTML = "";
  $("#hangup-btn").textContent = "Auflegen & auswerten";
  location.hash = "#/anruf";
  show("call");

  state.startedAt = Date.now();
  $("#call-timer").textContent = "00:00";
  state.timer = setInterval(() => {
    $("#call-timer").textContent = formatTime((Date.now() - state.startedAt) / 1000);
  }, 500);

  setStatus("Es klingelt …");
  renderChat();
  requestReply();
}

function stopCall() {
  clearInterval(state.timer);
  state.timer = null;
}

async function requestReply() {
  state.busy = true;
  updateInputs();
  renderChat({ typing: true });
  try {
    const data = await apiJson("/api/chat", {
      profile: profileForApi(state.profile),
      difficulty: state.difficulty,
      messages: state.messages,
    });
    if (!state.profile) return;
    state.messages.push({ role: "assistant", content: data.reply });
    state.busy = false;
    renderChat();
    setStatus("Im Gespräch");
    if (data.outcome) endByOwner(data.outcome);
  } catch (error) {
    state.busy = false;
    if (error instanceof ApiError && error.status === 401) return;
    renderChat({
      note: `<div class="bubble system">⚠️ ${esc(error.message)}<br><button class="btn small" type="button" data-retry>Nochmal versuchen</button></div>`,
    });
    setStatus("Verbindungsproblem");
  } finally {
    updateInputs();
    if (!state.busy && !state.ended) $("#chat-input").focus();
  }
}

$("#chat-log").addEventListener("click", (event) => {
  if (event.target.closest("[data-retry]")) requestReply();
});

function sendUserText(text) {
  const content = text.trim();
  if (!content || state.busy || state.ended) return;
  state.messages.push({ role: "user", content });
  renderChat();
  requestReply();
}

$("#chat-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#chat-input");
  sendUserText(input.value);
  input.value = "";
});

// Der Inhaber hat das Gespräch beendet (aufgelegt, Termin, Entwurf, Angebot).
function endByOwner(outcome) {
  state.ended = true;
  state.outcome = outcome;
  stopCall();
  const info = OUTCOME_TEXT[outcome] || { text: "Gespräch beendet.", kind: "neutral" };
  setStatus("Gespräch beendet");
  $("#outcome-slot").innerHTML = `
    <div class="outcome-banner ${info.kind}">
      <span>${esc(info.text)}</span>
      <button class="btn btn-primary" type="button" data-feedback>Zur Auswertung</button>
    </div>`;
  $("#hangup-btn").textContent = "Zur Auswertung";
  updateInputs();
}

$("#outcome-slot").addEventListener("click", (event) => {
  if (event.target.closest("[data-feedback]")) showFeedback();
});

$("#hangup-btn").addEventListener("click", () => {
  if (!state.messages.some((m) => m.role === "user")) {
    alert("Sag erst etwas, bevor du auflegst. Sonst gibt es nichts auszuwerten.");
    return;
  }
  state.ended = true;
  stopCall();
  showFeedback();
});

$("#cancel-btn").addEventListener("click", () => {
  if (state.messages.some((m) => m.role === "user") && !confirm("Gespräch ohne Auswertung abbrechen?")) return;
  state.ended = true;
  stopCall();
  location.hash = "#/";
});

// ---------- Auswertung ----------
async function showFeedback() {
  const root = $("#feedback-root");
  const call = {
    profile: state.profile,
    difficulty: state.difficulty,
    messages: [...state.messages],
    outcome: state.outcome,
    duration: Math.round((Date.now() - state.startedAt) / 1000),
  };
  location.hash = "#/auswertung";
  show("feedback");
  root.innerHTML = `
    <div class="card loading">
      <div class="spinner"></div>
      <div><strong>Dein Trainer wertet das Gespräch aus …</strong><div class="small" id="fb-progress">Das dauert ein paar Sekunden.</div></div>
    </div>`;

  try {
    const feedback = await streamFeedback(
      {
        profile: profileForApi(call.profile),
        difficulty: call.difficulty,
        messages: call.messages,
        outcome: call.outcome,
      },
      (chars) => {
        const el = $("#fb-progress");
        if (el) el.textContent = `Schreibt … (${chars} Zeichen)`;
      },
    );
    const entry = { ...call, feedback, date: new Date().toISOString() };
    root.innerHTML = renderFeedback(feedback, entry);
    root.dataset.profileId = call.profile.id;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return;
    root.innerHTML = `
      <div class="card">
        <h2>Auswertung fehlgeschlagen</h2>
        <div class="error-box">${esc(error.message)}</div>
        <button class="btn btn-primary" type="button" data-action="feedback-retry">Nochmal versuchen</button>
        <a class="btn" href="#/">Zur Startseite</a>
      </div>`;
    root._retry = () => {
      state.profile = call.profile;
      state.difficulty = call.difficulty;
      state.messages = call.messages;
      state.outcome = call.outcome;
      showFeedback();
    };
  }
}

$("#feedback-root").addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]")?.dataset.action;
  const root = $("#feedback-root");
  if (action === "feedback-retry") root._retry?.();
  if (action === "retry") {
    const profile = allProfiles().find((p) => p.id === root.dataset.profileId);
    if (profile) startCall(profile);
  }
});

// ---------- Start ----------
if (!location.hash) location.hash = "#/";
route();

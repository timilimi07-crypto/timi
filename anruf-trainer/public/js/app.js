// Hauptlogik der App: Anmeldung, Firmenauswahl, Gespräch, Auswertung.

import { DEFAULT_PROFILES, DIFFICULTIES } from "./profiles.js";
import { ApiError, apiJson, clearPassword, getPassword, setPassword, streamFeedback } from "./api.js";
import { $, OUTCOME_TEXT, esc, formatTime, initials, renderFeedback } from "./ui.js";
import { Listener, canListen, canSpeak, germanVoices, onVoicesReady, pickVoice, ring, speak, stopSpeaking } from "./speech.js";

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
  callId: 0, // zählt Anrufe, damit alte Antworten einen neuen Anruf nicht stören
  speaking: false,
  interim: "", // was die Spracherkennung gerade hört
};

const settings = {
  autoListen: localStorage.getItem("anruf-trainer.autoListen") !== "0",
  voiceOn: localStorage.getItem("anruf-trainer.voiceOn") !== "0",
  voiceName: localStorage.getItem("anruf-trainer.voiceName") || "",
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
  if (state.profile && !state.ended) {
    state.ended = true;
    state.callId++;
  }
  stopCall();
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
  if (state.interim) html += `<div class="bubble me interim"><span class="who">Du (spricht …)</span>${esc(state.interim)}</div>`;
  if (typing) html += `<div class="bubble owner typing" aria-label="Inhaber antwortet"><span></span><span></span><span></span></div>`;
  if (note) html += note;
  log.innerHTML = html;
  log.scrollTop = log.scrollHeight;
}

function updateInputs() {
  const locked = state.busy || state.ended;
  $("#chat-input").disabled = locked;
  $("#send-btn").disabled = locked;
  updateMic();
}

// ----- Spracheingabe -----
const MIC_ERRORS = {
  "not-allowed": "Mikrofon ist blockiert. Klick oben in der Adresszeile auf das Schloss und erlaube das Mikrofon.",
  "service-not-allowed": "Mikrofon ist blockiert. Erlaube den Zugriff in den Browser-Einstellungen.",
  "audio-capture": "Kein Mikrofon gefunden. Ist eins angeschlossen?",
  "no-speech": "Nichts gehört. Klick aufs Mikrofon und sprich.",
  network: "Die Spracherkennung braucht Internet. Bitte Verbindung prüfen oder tippen.",
};
let micError = "";

const listener = new Listener({
  onInterim: (text) => {
    state.interim = text;
    if (state.profile) renderChat();
  },
  onFinal: (text) => {
    state.interim = "";
    sendUserText(text);
  },
  onState: () => updateMic(),
  onError: (error) => {
    micError = MIC_ERRORS[error] || `Spracherkennung: ${error}`;
    updateMic();
  },
});

function updateMic() {
  const btn = $("#mic-btn");
  const hint = $("#mic-hint");
  btn.classList.toggle("listening", listener.active);
  $("#call-avatar").classList.toggle("speaking", state.speaking);
  if (!canListen) {
    btn.disabled = true;
    hint.textContent = "Spracheingabe gibt es nur in Google Chrome. Du kannst unten tippen.";
    return;
  }
  if (state.ended) {
    btn.disabled = true;
    hint.textContent = "Gespräch beendet.";
  } else if (listener.active) {
    btn.disabled = false;
    hint.textContent = "Ich höre zu … Wenn du eine kurze Pause machst, wird abgeschickt.";
  } else if (state.speaking) {
    btn.disabled = false;
    hint.textContent = "Der Inhaber spricht. Klick, um ihn zu unterbrechen.";
  } else if (state.busy) {
    btn.disabled = true;
    hint.textContent = "Der Inhaber überlegt …";
  } else {
    btn.disabled = false;
    hint.textContent = micError || "Klick aufs Mikrofon und sprich.";
  }
}

$("#mic-btn").addEventListener("click", () => {
  micError = "";
  if (listener.active) {
    listener.stop(); // sofort abschicken
  } else if (state.speaking) {
    stopSpeaking();
    state.speaking = false;
    listener.start();
  } else if (!state.busy && !state.ended) {
    listener.start();
  }
  updateMic();
});

// ----- Sprachausgabe -----
function fillVoiceSelect() {
  const select = $("#voice-select");
  const voices = germanVoices();
  if (!canSpeak || voices.length === 0) {
    select.hidden = true;
    return;
  }
  select.hidden = false;
  select.innerHTML =
    `<option value="">Stimme: automatisch</option>` +
    voices.map((v) => `<option value="${esc(v.name)}">${esc(v.name)}</option>`).join("");
  select.value = voices.some((v) => v.name === settings.voiceName) ? settings.voiceName : "";
}
onVoicesReady(fillVoiceSelect);

$("#voice-select").addEventListener("change", (event) => {
  settings.voiceName = event.target.value;
  localStorage.setItem("anruf-trainer.voiceName", settings.voiceName);
});
$("#auto-listen").checked = settings.autoListen;
$("#auto-listen").addEventListener("change", (event) => {
  settings.autoListen = event.target.checked;
  localStorage.setItem("anruf-trainer.autoListen", settings.autoListen ? "1" : "0");
});
$("#voice-on").checked = settings.voiceOn;
$("#voice-on").addEventListener("change", (event) => {
  settings.voiceOn = event.target.checked;
  localStorage.setItem("anruf-trainer.voiceOn", settings.voiceOn ? "1" : "0");
  if (!settings.voiceOn) stopSpeaking();
});

// Inhaber spricht die Antwort. Danach (falls eingeschaltet) wieder zuhören.
async function sayAndListen(text, callId) {
  if (settings.voiceOn && canSpeak) {
    state.speaking = true;
    updateMic();
    const { voice, pitch } = pickVoice(state.profile.stimme, settings.voiceName);
    await speak(text, { voice, pitch });
    if (callId !== state.callId) return;
    state.speaking = false;
    updateMic();
  }
  if (callId === state.callId && settings.autoListen && !state.ended && !state.busy && !listener.active) {
    listener.start();
  }
}

// ----- Ablauf des Anrufs -----
function startCall(profile) {
  stopCall();
  const callId = ++state.callId;
  Object.assign(state, { profile, messages: [], outcome: null, ended: false, busy: false, interim: "" });
  micError = "";
  $("#call-avatar").textContent = initials(profile.name);
  $("#call-name").textContent = profile.name;
  $("#call-meta").textContent = [profile.ort, profile.ansprechpartner].filter(Boolean).join(" · ");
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
  // Freizeichen abspielen, während die KI schon die Begrüßung vorbereitet.
  const ringing = ring(2, () => callId !== state.callId);
  requestReply({ waitFor: ringing });
}

function stopTimer() {
  clearInterval(state.timer);
  state.timer = null;
}

function stopCall() {
  stopTimer();
  listener.abort();
  stopSpeaking();
  state.speaking = false;
  state.interim = "";
}

async function requestReply({ waitFor = null } = {}) {
  const callId = state.callId;
  state.busy = true;
  updateInputs();
  renderChat({ typing: !waitFor });
  try {
    const data = await apiJson("/api/chat", {
      profile: profileForApi(state.profile),
      difficulty: state.difficulty,
      messages: state.messages,
    });
    if (waitFor) await waitFor;
    if (callId !== state.callId) return;
    state.messages.push({ role: "assistant", content: data.reply });
    state.busy = false;
    renderChat();
    setStatus("Im Gespräch");
    if (data.outcome) endByOwner(data.outcome);
    updateInputs();
    if (!settings.voiceOn && !state.ended) $("#chat-input").focus();
    sayAndListen(data.reply, callId);
  } catch (error) {
    if (callId !== state.callId) return;
    state.busy = false;
    updateInputs();
    if (error instanceof ApiError && error.status === 401) return;
    renderChat({
      note: `<div class="bubble system">⚠️ ${esc(error.message)}<br><button class="btn small" type="button" data-retry>Nochmal versuchen</button></div>`,
    });
    setStatus("Verbindungsproblem");
  }
}

$("#chat-log").addEventListener("click", (event) => {
  if (event.target.closest("[data-retry]")) requestReply();
});

function sendUserText(text) {
  const content = text.trim();
  if (!content || state.busy || state.ended) return;
  if (listener.active) listener.abort();
  stopSpeaking();
  state.speaking = false;
  state.interim = "";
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
  stopTimer();
  listener.abort();
  const info = OUTCOME_TEXT[outcome] || { text: "Gespräch beendet.", kind: "neutral" };
  setStatus("Gespräch beendet");
  $("#outcome-slot").innerHTML = `
    <div class="outcome-banner ${info.kind}">
      <span>${esc(info.text)}</span>
      <button class="btn btn-primary" type="button" data-feedback>Zur Auswertung</button>
    </div>`;
  $("#hangup-btn").textContent = "Zur Auswertung";
}

$("#outcome-slot").addEventListener("click", (event) => {
  if (event.target.closest("[data-feedback]")) {
    stopCall();
    showFeedback();
  }
});

$("#hangup-btn").addEventListener("click", () => {
  if (!state.messages.some((m) => m.role === "user")) {
    alert("Sag erst etwas, bevor du auflegst. Sonst gibt es nichts auszuwerten.");
    return;
  }
  state.ended = true;
  state.callId++;
  stopCall();
  showFeedback();
});

$("#cancel-btn").addEventListener("click", () => {
  if (state.messages.some((m) => m.role === "user") && !confirm("Gespräch ohne Auswertung abbrechen?")) return;
  state.ended = true;
  state.callId++;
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

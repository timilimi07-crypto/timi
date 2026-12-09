// Hauptlogik der App: Anmeldung, Firmenauswahl, Gespräch, Auswertung.

import { DEFAULT_PROFILES, DIFFICULTIES } from "./profiles.js";
import { ApiError, apiJson, clearPassword, fetchSpeech, getPassword, setPassword, streamFeedback } from "./api.js";
import { $, OUTCOME_TEXT, esc, formatTime, initials, renderFeedback, scoreClass } from "./ui.js";
import { addHistoryEntry, clearHistory, deleteCustomProfile, deleteHistoryEntry, loadCustomProfiles, loadHistory, saveCustomProfile } from "./storage.js";
import { Listener, canListen, canSpeak, germanVoices, onVoicesReady, pickVoice, playAudio, ring, speak, stopSpeaking } from "./speech.js";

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
  voiceName: localStorage.getItem("anruf-trainer.voiceName") || "", // leer = echte Stimme
  phone: localStorage.getItem("anruf-trainer.phone") !== "0", // Telefonklang
};

const allProfiles = () => [...DEFAULT_PROFILES, ...loadCustomProfiles().map((p) => ({ ...p, custom: true }))];

// ---------- Ansichten ----------
function show(view) {
  document.querySelectorAll("[data-view]").forEach((el) => (el.hidden = el.dataset.view !== view));
  $("#topbar").hidden = view === "login";
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === view));
  window.scrollTo(0, 0);
}

function route() {
  if (!getPassword()) return show("login");
  const hash = location.hash;
  if (state.ended === false && state.profile && hash === "#/anruf") return show("call");
  if (hash.startsWith("#/verlauf/")) {
    const entry = loadHistory().find((e) => e.id === hash.slice("#/verlauf/".length));
    if (entry) return showHistoryEntry(entry);
  }
  if (hash.startsWith("#/verlauf")) {
    renderHistory();
    return show("history");
  }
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
        ${p.custom ? `<div class="custom-tag">Eigenes Profil</div>` : ""}
        <div class="problem"><b>Website:</b> ${esc(p.problem)}</div>
        <div class="problem muted"><b>Inhaber:</b> ${esc(p.charakter)}</div>
        <div class="actions">
          <button class="btn btn-primary" type="button" data-call="${esc(p.id)}">Anrufen</button>
          ${
            p.custom
              ? `<button class="btn btn-ghost small" type="button" data-edit="${esc(p.id)}">Bearbeiten</button>
                 <button class="btn btn-ghost small" type="button" data-delete="${esc(p.id)}">Löschen</button>`
              : ""
          }
        </div>
      </article>`,
    )
    .join("") +
    `<button class="card add-card" type="button" data-add>
      <div><div class="plus">+</div><strong>Eigene Firma anlegen</strong><div class="small">Name, Branche, Ort, Website-Problem, Charakter</div></div>
    </button>`;
}

$("#difficulty").addEventListener("click", (event) => {
  const button = event.target.closest("[data-level]");
  if (!button) return;
  state.difficulty = button.dataset.level;
  localStorage.setItem("anruf-trainer.difficulty", state.difficulty);
  renderHome();
});

$("#profile-grid").addEventListener("click", (event) => {
  const call = event.target.closest("[data-call]");
  const edit = event.target.closest("[data-edit]");
  const del = event.target.closest("[data-delete]");
  if (call) {
    const profile = allProfiles().find((p) => p.id === call.dataset.call);
    if (profile) startCall(profile);
  } else if (edit) {
    openProfileDialog(allProfiles().find((p) => p.id === edit.dataset.edit));
  } else if (del) {
    const profile = allProfiles().find((p) => p.id === del.dataset.delete);
    if (profile && confirm(`Profil „${profile.name}“ löschen?`)) {
      deleteCustomProfile(profile.id);
      renderHome();
    }
  } else if (event.target.closest("[data-add]")) {
    openProfileDialog(null);
  }
});

// ---------- Eigene Profile ----------
const PROFILE_FIELDS = ["id", "name", "branche", "ort", "ansprechpartner", "problem", "charakter", "stimme"];

function openProfileDialog(profile) {
  const form = $("#profile-form");
  form.reset();
  $("#profile-dialog-title").textContent = profile ? "Firma bearbeiten" : "Eigene Firma anlegen";
  for (const field of PROFILE_FIELDS) {
    form.elements[field].value = profile?.[field] ?? (field === "stimme" ? "m" : "");
  }
  $("#profile-dialog").showModal();
}

$("#profile-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const profile = {};
  for (const field of PROFILE_FIELDS) profile[field] = form.elements[field].value.trim();
  if (!profile.id) delete profile.id;
  saveCustomProfile(profile);
  $("#profile-dialog").close();
  renderHome();
});

$("#profile-cancel").addEventListener("click", () => $("#profile-dialog").close());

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
    interruptSpeech();
    listener.start();
  } else if (!state.busy && !state.ended) {
    listener.start();
  }
  updateMic();
});

// ----- Sprachausgabe -----
// Echte Stimme (ElevenLabs): null = noch unbekannt, true = klappt, false = nicht verfügbar
let realVoiceAvailable = null;
let voiceNote = "";

function updateVoiceNote() {
  const note = $("#voice-note");
  note.textContent = voiceNote;
  note.hidden = !voiceNote;
}

function fillVoiceSelect() {
  const select = $("#voice-select");
  const voices = canSpeak ? germanVoices() : [];
  const realLabel =
    realVoiceAvailable === false ? "Echte Stimme (nicht verfügbar)" : "Stimme: echt (ElevenLabs)";
  select.innerHTML =
    `<option value="">${realLabel}</option>` +
    (voices.length
      ? `<optgroup label="Browser-Stimmen (roboterhaft)">${voices
          .map((v) => `<option value="${esc(v.name)}">${esc(v.name)}</option>`)
          .join("")}</optgroup>`
      : "");
  select.value = voices.some((v) => v.name === settings.voiceName) ? settings.voiceName : "";
}
fillVoiceSelect();
onVoicesReady(fillVoiceSelect);

$("#voice-select").addEventListener("change", (event) => {
  settings.voiceName = event.target.value;
  localStorage.setItem("anruf-trainer.voiceName", settings.voiceName);
  if (!settings.voiceName) {
    realVoiceAvailable = null; // nochmal probieren
    voiceNote = "";
    updateVoiceNote();
  }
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
  if (!settings.voiceOn) interruptSpeech();
});
$("#phone-sound").checked = settings.phone;
$("#phone-sound").addEventListener("change", (event) => {
  settings.phone = event.target.checked;
  localStorage.setItem("anruf-trainer.phone", settings.phone ? "1" : "0");
});

const useRealVoice = () => settings.voiceOn && !settings.voiceName && realVoiceAvailable !== false;

// Holt die echte Stimme schon, bevor sie gebraucht wird (z. B. während es klingelt).
function startSpeechFetch(text) {
  const controller = new AbortController();
  const gender = state.profile.stimme === "w" ? "w" : "m";
  const promise = fetchSpeech(text, gender, controller.signal);
  promise.catch(() => {}); // Fehler werden später behandelt
  return { promise, controller };
}

let pendingSpeech = null;

// Bricht die laufende Sprachausgabe ab (auch eine, die noch geladen wird).
function interruptSpeech() {
  pendingSpeech?.controller.abort();
  pendingSpeech = null;
  stopSpeaking();
  state.speaking = false;
}

// Spricht mit der echten Stimme. Gibt false zurück, wenn die Browser-Stimme einspringen soll.
async function speakReal(pending, callId) {
  pendingSpeech = pending;
  try {
    const audio = await pending.promise;
    if (callId !== state.callId || !state.speaking) return true;
    realVoiceAvailable = true;
    await playAudio(audio, { phone: settings.phone });
    return true;
  } catch (error) {
    if (error?.name === "AbortError" || callId !== state.callId || !state.speaking) return true;
    if (error instanceof ApiError && error.status === 401) return true;
    if (["not_configured", "quota", "blocked", "key", "voice"].includes(error.code)) {
      realVoiceAvailable = false;
      fillVoiceSelect();
    }
    voiceNote =
      error.code === "not_configured"
        ? "Es ist keine echte Stimme eingerichtet, deshalb spricht die Browser-Stimme. Wie du ElevenLabs einrichtest, steht in der README."
        : error.message;
    updateVoiceNote();
    return false;
  } finally {
    if (pendingSpeech === pending) pendingSpeech = null;
  }
}

// Inhaber spricht die Antwort. Danach (falls eingeschaltet) wieder zuhören.
async function sayAndListen(text, callId, pending = null) {
  if (settings.voiceOn) {
    state.speaking = true;
    updateMic();
    let done = false;
    if (useRealVoice()) done = await speakReal(pending || startSpeechFetch(text), callId);
    else pending?.controller.abort();
    if (callId !== state.callId) return;
    if (!done && state.speaking && canSpeak) {
      const { voice, pitch } = pickVoice(state.profile.stimme, settings.voiceName);
      await speak(text, { voice, pitch });
      if (callId !== state.callId) return;
    }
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
  interruptSpeech();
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
    // Echte Stimme schon laden, während es noch klingelt.
    const pending = useRealVoice() ? startSpeechFetch(data.reply) : null;
    if (waitFor) await waitFor;
    if (callId !== state.callId) {
      pending?.controller.abort();
      return;
    }
    state.messages.push({ role: "assistant", content: data.reply });
    state.busy = false;
    renderChat();
    setStatus("Im Gespräch");
    if (data.outcome) endByOwner(data.outcome);
    updateInputs();
    if (!settings.voiceOn && !state.ended) $("#chat-input").focus();
    sayAndListen(data.reply, callId, pending);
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
  interruptSpeech();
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
    const entry = addHistoryEntry({ ...call, feedback, date: new Date().toISOString() });
    root.innerHTML = renderFeedback(feedback, entry);
    root._entry = entry;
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
  if (action === "retry" && root._entry) {
    // Aktuelle Fassung des Profils nehmen, falls es inzwischen bearbeitet wurde.
    const entry = root._entry;
    const profile = allProfiles().find((p) => p.id === entry.profile.id) || entry.profile;
    state.difficulty = entry.difficulty;
    localStorage.setItem("anruf-trainer.difficulty", state.difficulty);
    startCall(profile);
  }
  if (action === "delete-entry" && root._entry && confirm("Dieses Gespräch aus dem Verlauf löschen?")) {
    deleteHistoryEntry(root._entry.id);
    location.hash = "#/verlauf";
  }
});

// ---------- Verlauf ----------
function showHistoryEntry(entry) {
  const root = $("#feedback-root");
  root.innerHTML =
    renderFeedback(entry.feedback, entry) +
    `<p class="no-print" style="margin-top:1rem"><a href="#/verlauf">← Zurück zum Verlauf</a> ·
      <button class="btn btn-ghost small" type="button" data-action="delete-entry">Aus Verlauf löschen</button></p>`;
  root._entry = entry;
  show("feedback");
}

// Kleines Liniendiagramm der Noten (älteste links, neueste rechts).
function notesChart(entries) {
  const notes = entries.slice(0, 30).reverse().map((e) => Number(e.feedback?.note) || 0);
  if (notes.length < 2) return "";
  const w = 800, h = 180, pad = 28;
  const x = (i) => pad + (i * (w - 2 * pad)) / (notes.length - 1);
  const y = (n) => h - pad - ((n - 1) * (h - 2 * pad)) / 9;
  const points = notes.map((n, i) => `${x(i).toFixed(1)},${y(n).toFixed(1)}`).join(" ");
  const grid = [1, 4, 7, 10]
    .map((n) => `<line x1="${pad}" x2="${w - pad}" y1="${y(n)}" y2="${y(n)}" stroke="#e3e6eb"/><text x="4" y="${y(n) + 4}" font-size="11" fill="#5d6573">${n}</text>`)
    .join("");
  const dots = notes
    .map((n, i) => `<circle cx="${x(i)}" cy="${y(n)}" r="4.5" fill="${n >= 7 ? "#16794a" : n >= 4 ? "#d98a00" : "#c4321f"}"/>`)
    .join("");
  return `<div class="card" style="margin-bottom:1.25rem">
      <h3>Noten der letzten ${notes.length} Gespräche</h3>
      <svg class="chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="Verlauf der Noten">
        ${grid}<polyline points="${points}" fill="none" stroke="#2459e0" stroke-width="2.5"/>${dots}
      </svg>
    </div>`;
}

function renderHistory() {
  const entries = loadHistory();
  const root = $("#history-root");
  if (entries.length === 0) {
    root.innerHTML = `<div class="card empty"><h2>Noch keine Gespräche</h2><p>Nach deinem ersten Übungsanruf siehst du hier deine Noten.</p><a class="btn btn-primary" href="#/">Jetzt üben</a></div>`;
    return;
  }
  const avg = (list) => (list.reduce((sum, e) => sum + (Number(e.feedback?.note) || 0), 0) / list.length).toFixed(1);
  const reached = entries.filter((e) => e.feedback?.ziel_erreicht).length;
  root.innerHTML = `
    <div class="stats">
      <div class="card stat"><div class="num">${entries.length}</div><div class="label">Übungsgespräche</div></div>
      <div class="card stat"><div class="num">${avg(entries.slice(0, 5))}</div><div class="label">Durchschnittsnote (letzte 5)</div></div>
      <div class="card stat"><div class="num">${Math.round((reached / entries.length) * 100)} %</div><div class="label">Ziel erreicht (Termin / Entwurf)</div></div>
    </div>
    ${notesChart(entries)}
    <div class="history-list">
      ${entries
        .map((e) => {
          const note = Number(e.feedback?.note) || 0;
          return `<button class="history-item" type="button" data-entry="${esc(e.id)}">
            <span class="mini-score ${scoreClass(note)}" style="background:${note >= 7 ? "var(--good)" : note >= 4 ? "#d98a00" : "var(--bad)"}">${note}</span>
            <span><strong>${esc(e.profile?.name)}</strong><br><span class="small muted">${esc(
              new Date(e.date).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" }),
            )} · ${formatTime(e.duration || 0)} Min.</span></span>
            <span class="badge ${esc(e.difficulty)}">${esc(e.difficulty)}</span>
            <span class="small ${e.feedback?.ziel_erreicht ? "" : "muted"}">${e.feedback?.ziel_erreicht ? "✓ " : ""}${esc(e.feedback?.ergebnis)}</span>
          </button>`;
        })
        .join("")}
    </div>
    <p style="margin-top:1.5rem"><button class="btn btn-ghost small" type="button" data-clear>Ganzen Verlauf löschen</button></p>`;
}

$("#history-root").addEventListener("click", (event) => {
  const item = event.target.closest("[data-entry]");
  if (item) location.hash = `#/verlauf/${item.dataset.entry}`;
  if (event.target.closest("[data-clear]") && confirm("Wirklich alle gespeicherten Gespräche löschen?")) {
    clearHistory();
    renderHistory();
  }
});

// ---------- Start ----------
if (!location.hash) location.hash = "#/";
route();

// Hauptlogik der App: Anmeldung, Firmenauswahl, Gespräch, Auswertung.

import { DEFAULT_PROFILES, DIFFICULTIES, RANDOM_WEIGHTS, SITUATIONS } from "./profiles.js";
import { ApiError, apiJson, clearPassword, fetchSpeech, getPassword, setPassword, streamFeedback, transcribe } from "./api.js";
import {
  $,
  CUT_OFF,
  HANDOVER,
  OUTCOME_TEXT,
  VISIT_TYPES,
  bubblesHtml,
  esc,
  firstSpeaker,
  formatTime,
  initials,
  isVisit,
  renderFeedback,
  scoreClass,
  situationName,
  spokenText,
  toBubbles,
} from "./ui.js";
import { addHistoryEntry, clearHistory, deleteCustomProfile, deleteHistoryEntry, loadCustomProfiles, loadHistory, saveCustomProfile } from "./storage.js";
import {
  Listener,
  Recorder,
  beep,
  canListen,
  canRecord,
  canSpeak,
  countWords,
  doorbell,
  germanVoices,
  isApple,
  isTouchDevice,
  onVoicesReady,
  pickVoice,
  playAudio,
  ring,
  speak,
  stopSpeaking,
} from "./speech.js";

// Nach so vielen Wörtern am Stück fällt dir der Inhaber ins Wort.
const CUT_WORDS = { leicht: 90, mittel: 65, schwer: 45 };
// So schnell spricht man ungefähr (Wörter pro Sekunde). Für das Unterbrechen bei der Aufnahme am Tablet.
const WORDS_PER_SECOND = 2.3;
// Auf dem Anrufbeantworter darf man länger nachdenken, bevor die Aufnahme endet.
const VOICEMAIL_SILENCE_MS = 4000;

// ---------- Zustand ----------
const state = {
  mode: localStorage.getItem("anruf-trainer.mode") === "vorort" ? "vorort" : "telefon", // Telefon oder Vor Ort
  persona: null, // Vor Ort: die ausgedachte Person (bleibt bis zur Auswertung verdeckt)
  difficulty: localStorage.getItem("anruf-trainer.difficulty") || "mittel",
  situation: localStorage.getItem("anruf-trainer.situation") || "zufall",
  profile: null,
  scenario: null, // { typ, seed, vorgeschichte } dieses Anrufs
  surprise: false, // Situation wurde ausgewürfelt
  cast: null, // wer mit welcher Stimme spricht (kommt vom Server)
  backstage: [], // Laune, Hauptbedenken … (für die Auswertung)
  speaker: { key: "inhaber", label: "Inhaber" }, // wer gerade am anderen Ende ist
  recording: false, // Anrufbeantworter nimmt auf
  hangupAfter: false, // nach der Nachricht direkt auswerten
  cutPending: false, // du wirst gerade unterbrochen
  pendingAct: "", // Vor Ort: Handlung, die nach der laufenden Aufnahme mitgeschickt wird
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
  // Spracherkennung: "auto" (Tablet: ElevenLabs, Computer: Chrome), "browser" oder "server"
  stt: localStorage.getItem("anruf-trainer.stt") || "auto",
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
  document.querySelectorAll("[data-mode]").forEach((b) => {
    b.classList.toggle("selected", b.dataset.mode === state.mode);
    b.setAttribute("aria-selected", String(b.dataset.mode === state.mode));
  });
  $("#home-telefon").hidden = state.mode !== "telefon";
  $("#home-vorort").hidden = state.mode !== "vorort";
  $("#difficulty").innerHTML = Object.entries(DIFFICULTIES)
    .map(
      ([key, d]) => `
      <button type="button" data-level="${key}" class="${key === state.difficulty ? "selected" : ""}">
        <strong>${esc(d.label)}</strong><span>${esc(d.hint)}</span>
      </button>`,
    )
    .join("");

  $("#situation").innerHTML = Object.entries(SITUATIONS)
    .map(
      ([key, d]) => `
      <button type="button" data-situation="${key}" class="${key === state.situation ? "selected" : ""}">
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
        ${p.verdeckt ? `<div class="custom-tag secret-tag">Mit verdeckten Infos: Frag gut nach!</div>` : ""}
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

$("#mode-switch").addEventListener("click", (event) => {
  const button = event.target.closest("[data-mode]");
  if (!button) return;
  state.mode = button.dataset.mode;
  localStorage.setItem("anruf-trainer.mode", state.mode);
  renderHome();
});

$("#visit-start").addEventListener("click", () => startVisit());

$("#difficulty").addEventListener("click", (event) => {
  const button = event.target.closest("[data-level]");
  if (!button) return;
  state.difficulty = button.dataset.level;
  localStorage.setItem("anruf-trainer.difficulty", state.difficulty);
  renderHome();
});

$("#situation").addEventListener("click", (event) => {
  const button = event.target.closest("[data-situation]");
  if (!button) return;
  state.situation = button.dataset.situation;
  localStorage.setItem("anruf-trainer.situation", state.situation);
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
const PROFILE_FIELDS = [
  "id",
  "name",
  "branche",
  "ort",
  "ansprechpartner",
  "problem",
  "charakter",
  "stimme",
  "begruessung",
  "fakten",
  "verdeckt",
  "einwaende",
  "reaktion",
  "ziel",
];
const EXTRA_FIELDS = ["begruessung", "fakten", "verdeckt", "einwaende", "reaktion", "ziel"];

function openProfileDialog(profile) {
  const form = $("#profile-form");
  form.reset();
  $("#profile-dialog-title").textContent = profile ? "Firma bearbeiten" : "Eigene Firma anlegen";
  for (const field of PROFILE_FIELDS) {
    form.elements[field].value = profile?.[field] ?? (field === "stimme" ? "m" : "");
  }
  // Erweiterte Felder aufklappen, wenn schon etwas drinsteht.
  $("#profile-extra").open = EXTRA_FIELDS.some((field) => profile?.[field]);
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
  const { name, branche, ort, ansprechpartner, problem, charakter, stimme } = p;
  const extra = Object.fromEntries(EXTRA_FIELDS.filter((field) => p[field]).map((field) => [field, p[field]]));
  return { name, branche, ort, ansprechpartner, problem, charakter, stimme, ...extra };
}

function setStatus(text) {
  $("#call-status").textContent = text;
}

function renderChat({ typing = false, note = "" } = {}) {
  const log = $("#chat-log");
  let html = isVisit(state.scenario)
    ? `<div class="bubble system">🚪 Du gehst mit deinem Tablet in einen Laden in Rostock …</div>`
    : `<div class="bubble system">📞 Du rufst bei ${esc(state.profile.name)} an …</div>`;
  html += bubblesHtml(toBubbles(state.messages, state.scenario, state.cast));
  if (state.recording) html += `<div class="bubble system">🔴 Piep. Die Aufnahme läuft.</div>`;
  if (state.interim) html += `<div class="bubble me interim"><span class="who">Du (spricht …)</span>${esc(state.interim)}</div>`;
  if (typing) html += `<div class="bubble owner typing" aria-label="Antwort kommt"><span></span><span></span><span></span></div>`;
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
  "not-allowed": isApple
    ? "Mikrofon ist blockiert. In Safari oben links auf „aA“ tippen, dann Website-Einstellungen > Mikrofon > Erlauben. Danach die Seite neu laden."
    : isTouchDevice
      ? "Mikrofon ist blockiert. Erlaube das Mikrofon für diese Seite in den Browser-Einstellungen und lade die Seite neu."
      : "Mikrofon ist blockiert. Klick oben in der Adresszeile auf das Schloss und erlaube das Mikrofon.",
  "service-not-allowed": "Mikrofon ist blockiert. Erlaube den Zugriff in den Browser-Einstellungen.",
  "audio-capture": "Kein Mikrofon gefunden. Ist eins angeschlossen?",
  "no-speech": "Nichts gehört. Klick aufs Mikrofon und sprich.",
  network: "Die Spracherkennung braucht Internet. Bitte Verbindung prüfen oder tippen.",
};
let micError = "";

// Server-Spracherkennung geht nicht (kein Key, kein Guthaben …): dann die des Browsers nehmen.
let sttBroken = false;

// Tablet/Handy: Aufnahme + ElevenLabs. Computer mit Chrome: Chrome erkennt selbst.
function useServerStt() {
  if (!canRecord) return false;
  if (!canListen) return true;
  if (sttBroken) return false;
  if (settings.stt === "server") return true;
  if (settings.stt === "browser") return false;
  return isTouchDevice;
}

const handlers = {
  onInterim: (text) => {
    state.interim = text;
    if (state.profile) renderChat();
    // Zu lange am Stück geredet: Der Inhaber fällt dir ins Wort.
    if (!state.recording && !state.cutPending && listener.active && countWords(text) > CUT_WORDS[currentDifficulty()]) {
      state.cutPending = true;
      listener.stop();
    }
  },
  onFinal: (text) => {
    state.interim = "";
    const cut = state.cutPending;
    state.cutPending = false;
    // Vor Ort: Knopf (z. B. „Tablet zeigen“) während der Aufnahme gedrückt.
    const act = state.pendingAct;
    state.pendingAct = "";
    sendUserText([text, act].filter(Boolean).join(" "), { cut });
  },
  onState: (active) => {
    if (active) state.cutPending = false;
    updateMic();
    // Auflegen während der Aufnahme, aber nichts gesagt.
    if (!active && state.hangupAfter) {
      setTimeout(() => {
        if (!state.hangupAfter) return;
        state.hangupAfter = false;
        alert("Du hast noch nichts aufs Band gesprochen.");
      }, 0);
    }
  },
  onError: (error) => {
    if (typeof error === "string") {
      micError = MIC_ERRORS[error] || `Spracherkennung: ${error}`;
    } else {
      micError = error?.message || "Spracherkennung fehlgeschlagen.";
      // Dauerhaftes Problem mit ElevenLabs: auf die Erkennung des Browsers umschalten, falls es eine gibt.
      if (["not_configured", "key", "quota", "blocked"].includes(error?.code)) {
        if (canListen) {
          sttBroken = true;
          micError += " Ich nehme jetzt die Spracherkennung des Browsers.";
        } else {
          micError += " Bis dahin bitte tippen.";
        }
      }
    }
    updateMic();
  },
};

const browserListener = new Listener(handlers);
const recorder = new Recorder({
  ...handlers,
  transcribe,
  onChange: () => updateMic(),
  // Zu lange am Stück geredet: Der Inhaber fällt dir ins Wort.
  onLong: () => {
    if (state.recording || state.cutPending) return;
    state.cutPending = true;
    recorder.stop();
  },
});

// Ein gemeinsamer Zugang zu beiden Arten der Spracherkennung.
const listener = {
  get active() {
    return browserListener.active || recorder.active;
  },
  get transcribing() {
    return recorder.transcribing;
  },
  get server() {
    return recorder.active;
  },
  start(options) {
    if (useServerStt()) recorder.start(options);
    else browserListener.start(options);
  },
  stop() {
    browserListener.stop();
    recorder.stop();
  },
  abort() {
    browserListener.abort();
    recorder.abort();
  },
};

function updateMic() {
  const btn = $("#mic-btn");
  const hint = $("#mic-hint");
  btn.classList.toggle("listening", listener.active);
  $("#call-avatar").classList.toggle("speaking", state.speaking);
  if (!canListen && !canRecord) {
    btn.disabled = true;
    hint.textContent = "Spracheingabe geht in diesem Browser nicht. Du kannst unten tippen.";
    return;
  }
  const who =
    state.speaker.key !== "inhaber" || isVisit(state.scenario)
      ? state.speaker.label
      : state.speaker.label === "Inhaberin"
        ? "Die Inhaberin"
        : "Der Inhaber";
  if (state.ended) {
    btn.disabled = true;
    hint.textContent = "Gespräch beendet.";
  } else if (listener.transcribing) {
    btn.disabled = true;
    hint.textContent = "Einen Moment, ich verstehe dich gleich …";
  } else if (listener.active && state.recording) {
    btn.disabled = false;
    hint.textContent = "Aufnahme läuft … Sprich deine Nachricht. Klick aufs Mikrofon, wenn du fertig bist.";
  } else if (listener.active) {
    btn.disabled = false;
    hint.textContent = listener.server
      ? "Ich höre zu … Wenn du kurz still bist, wird abgeschickt. Oder tipp aufs Mikrofon."
      : "Ich höre zu … Wenn du eine kurze Pause machst, wird abgeschickt.";
  } else if (state.speaking) {
    btn.disabled = false;
    hint.textContent =
      state.speaker.key === "band" ? "Die Ansage läuft …" : `${who} spricht. Klick, um zu unterbrechen.`;
  } else if (state.busy) {
    btn.disabled = true;
    hint.textContent =
      state.messages.length === 0
        ? isVisit(state.scenario)
          ? "Du gehst rein …"
          : "Es klingelt …"
        : `${who} überlegt …`;
  } else if (state.recording) {
    btn.disabled = false;
    hint.textContent = micError || "Klick aufs Mikrofon und sprich deine Nachricht aufs Band.";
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
    listen();
  } else if (!state.busy && !state.ended) {
    listen();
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
// Auf kleinen Bildschirmen (Tablet hochkant) die Einstellungen zuklappen, damit der Chat Platz hat.
if (matchMedia("(max-width: 860px)").matches) $("#call-settings").open = false;
$("#stt-select").value = settings.stt;
$("#stt-select").hidden = !(canListen && canRecord); // nur wenn es wirklich eine Wahl gibt
$("#stt-select").addEventListener("change", (event) => {
  settings.stt = event.target.value;
  localStorage.setItem("anruf-trainer.stt", settings.stt);
  sttBroken = false;
  listener.abort();
  if (useServerStt()) prepareMic();
  else recorder.release();
  updateMic();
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
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Holt die echte Stimme schon, bevor sie gebraucht wird (z. B. während es klingelt).
// voice: "m", "w" oder die zweiten Stimmen "m2", "w2".
function startSpeechFetch(text, voice) {
  const controller = new AbortController();
  const promise = fetchSpeech(text, voice, controller.signal);
  promise.catch(() => {}); // Fehler werden später behandelt
  return { promise, controller };
}

const pendingSpeech = new Set();

// Bricht die laufende Sprachausgabe ab (auch eine, die noch geladen wird).
function interruptSpeech() {
  for (const pending of pendingSpeech) pending.controller.abort();
  pendingSpeech.clear();
  stopSpeaking();
  state.speaking = false;
}

// Spricht mit der echten Stimme. Gibt false zurück, wenn die Browser-Stimme einspringen soll.
async function speakReal(pending, callId) {
  pendingSpeech.add(pending);
  try {
    const audio = await pending.promise;
    if (callId !== state.callId || !state.speaking) return true;
    realVoiceAvailable = true;
    await playAudio(audio, { phone: settings.phone && !isVisit(state.scenario) });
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
    pendingSpeech.delete(pending);
  }
}

// Mit welcher Stimme spricht wer?
function voiceFor(speakerKey) {
  if (speakerKey === "vorzimmer") return state.cast?.vorzimmer?.voice || "w";
  return state.cast?.inhaber?.voice || (state.profile.stimme === "w" ? "w" : "m");
}

// Zerlegt eine Antwort in Teile mit Sprecher. Beim Durchstellen sind es zwei.
function replyParts(reply) {
  const parts = [];
  reply.split(HANDOVER).forEach((text, i) => {
    if (i > 0) state.speaker = { key: "inhaber", label: state.cast?.inhaber?.label || "Inhaber" };
    if (text.trim()) parts.push({ text: text.trim(), voice: voiceFor(state.speaker.key) });
  });
  return parts;
}

function updateCallStatus() {
  if (state.ended) return;
  if (state.recording) return setStatus("Aufnahme läuft");
  const { key, label } = state.speaker;
  if (isVisit(state.scenario)) return setStatus("Im Laden");
  setStatus(key === "vorzimmer" ? `Am Telefon: ${label}` : key === "band" ? "Anrufbeantworter" : `Im Gespräch mit ${label === "Inhaberin" ? "der Inhaberin" : "dem Inhaber"}`);
}

// Zuhören starten (auf dem Anrufbeantworter mit längerer Pause).
function listen() {
  if (state.recording) return listener.start({ silenceMs: VOICEMAIL_SILENCE_MS });
  listener.start({ maxSpeechMs: (CUT_WORDS[currentDifficulty()] / WORDS_PER_SECOND) * 1000 });
}

// Am Tablet: Mikrofon schon beim Klick auf „Anrufen“ freigeben lassen (Safari will das so).
function prepareMic() {
  if (!useServerStt()) return;
  recorder.prepare().catch((error) => {
    micError = MIC_ERRORS[error?.name === "NotAllowedError" ? "not-allowed" : "audio-capture"];
    updateMic();
  });
}

// Die Gegenseite spricht ihre Antwort. Danach (falls eingeschaltet) wieder zuhören.
async function sayAndListen(parts, callId, pendings = []) {
  if (settings.voiceOn) {
    state.speaking = true;
    updateMic();
    for (let i = 0; i < parts.length; i++) {
      if (i > 0) {
        setStatus("Wird durchgestellt …");
        await wait(1200);
        if (callId !== state.callId) return;
        updateCallStatus();
      }
      if (callId !== state.callId || !state.speaking) break;
      const part = parts[i];
      let done = false;
      if (useRealVoice()) done = await speakReal(pendings[i] || startSpeechFetch(part.text, part.voice), callId);
      if (callId !== state.callId) return;
      if (!done && state.speaking && canSpeak) {
        const { voice, pitch } = pickVoice(part.voice[0], settings.voiceName);
        // Zweite Stimme im Browser: etwas andere Tonhöhe, damit man sie unterscheidet.
        await speak(part.text, { voice, pitch: part.voice.length > 1 ? pitch * 1.15 : pitch });
        if (callId !== state.callId) return;
      }
    }
    state.speaking = false;
    updateMic();
  }
  for (const pending of pendings) pending?.controller.abort(); // nicht mehr gebrauchte Stimmen
  if (callId !== state.callId || state.ended) return;
  // Anrufbeantworter: nach der Ansage kommt der Piepton.
  if (state.scenario.typ === "anrufbeantworter" && !state.messages.some((m) => m.role === "user")) {
    startRecording(callId);
    return;
  }
  if (settings.autoListen && !state.busy && !listener.active) listen();
}

async function startRecording(callId) {
  await beep();
  if (callId !== state.callId || state.ended) return;
  state.recording = true;
  updateCallStatus();
  $("#hangup-btn").textContent = "Nachricht beenden & auswerten";
  renderChat();
  updateMic();
  if (settings.autoListen && canListen) listen();
  else $("#chat-input").focus();
}

// ----- Ablauf des Anrufs -----

// Würfelt eine Situation aus (Gewichte in profiles.js).
function randomSituation() {
  const entries = Object.entries(RANDOM_WEIGHTS);
  let r = Math.random() * entries.reduce((sum, [, w]) => sum + w, 0);
  for (const [key, weight] of entries) {
    r -= weight;
    if (r < 0) return key;
  }
  return "direkt";
}

// options.typ: Situation ("zufall" = auswürfeln). Ohne Angabe gilt die Auswahl auf der Startseite.
// options.vorgeschichte: was beim ersten Anruf passiert ist (für den zweiten Anruf).
function startCall(profile, { typ = "", vorgeschichte = "" } = {}) {
  stopCall();
  const callId = ++state.callId;
  const wanted = typ || state.situation;
  const chosen = wanted === "zufall" || !SITUATIONS[wanted] ? randomSituation() : wanted;
  const scenario = { typ: chosen, seed: Math.floor(Math.random() * 2 ** 31), vorgeschichte };
  Object.assign(state, {
    profile,
    scenario,
    surprise: wanted === "zufall",
    cast: null,
    backstage: [],
    speaker: firstSpeaker(scenario, null),
    messages: [],
    outcome: null,
    ended: false,
    busy: false,
    interim: "",
    recording: false,
    hangupAfter: false,
    cutPending: false,
  });
  micError = "";
  state.persona = null;
  setCallMode(false);
  $("#call-avatar").textContent = initials(profile.name);
  $("#call-name").textContent = profile.name;
  $("#call-meta").textContent = [profile.ort, profile.ansprechpartner].filter(Boolean).join(" · ");
  const badge = $("#call-difficulty");
  badge.className = `badge ${state.difficulty}`;
  badge.textContent = DIFFICULTIES[state.difficulty].label;
  $("#call-situation").textContent = state.surprise ? "Situation: Überraschung" : situationName(scenario);
  $("#outcome-slot").innerHTML = "";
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
  // Beim Anrufbeantworter klingelt es länger, sonst mal kürzer, mal länger.
  const rings = chosen === "anrufbeantworter" ? 5 : 1 + Math.floor(Math.random() * 3);
  const ringing = ring(rings, () => callId !== state.callId);
  prepareMic();
  requestReply({ waitFor: ringing });
}

// Schwierigkeit fürs Unterbrechen und den Verlauf (Vor Ort: hängt am verdeckten Typ).
function currentDifficulty() {
  if (!isVisit(state.scenario)) return state.difficulty;
  return VISIT_TYPES[state.persona?.typ]?.difficulty || "mittel";
}

// Passt die Gesprächsansicht an den Modus an.
function setCallMode(visit) {
  $("#quick-actions").hidden = !visit;
  $("#phone-sound-toggle").hidden = visit;
  $("#voice-on-label").textContent = visit ? "Person spricht laut" : "Inhaber spricht laut";
  $("#chat-tip").textContent = visit
    ? "Handlungen in Klammern, z. B. (zeigt das Tablet). Mit STOPP beenden."
    : "Tipp: erst vorstellen, dann ein konkretes Problem nennen.";
  $("#hangup-btn").textContent = visit ? "STOPP & auswerten" : "Auflegen & auswerten";
}

// Vor Ort im Laden. persona/seed: gleichen Laden nochmal (sonst denkt sich die KI einen neuen aus).
function startVisit(persona = null, seed = null) {
  stopCall();
  const callId = ++state.callId;
  const scenario = { typ: "vorort", seed: seed ?? Math.floor(Math.random() * 2 ** 31), vorgeschichte: "" };
  Object.assign(state, {
    mode: "vorort",
    persona,
    profile: { id: "vorort", name: persona?.laden || "Ein Laden in Rostock", stimme: persona?.geschlecht || "m" },
    scenario,
    surprise: false,
    cast: null,
    backstage: [],
    speaker: { key: "inhaber", label: "Person" },
    messages: [],
    outcome: null,
    ended: false,
    busy: false,
    interim: "",
    recording: false,
    hangupAfter: false,
    cutPending: false,
  });
  micError = "";
  setCallMode(true);
  showVisitHeader();
  $("#outcome-slot").innerHTML = "";
  location.hash = "#/anruf";
  show("call");

  state.startedAt = Date.now();
  $("#call-timer").textContent = "00:00";
  state.timer = setInterval(() => {
    $("#call-timer").textContent = formatTime((Date.now() - state.startedAt) / 1000);
  }, 500);

  setStatus("Du gehst rein …");
  renderChat();
  // Türglöckchen, während die KI sich den Laden ausdenkt.
  const entering = doorbell();
  prepareMic();
  requestReply({ waitFor: entering });
  return callId;
}

// Was man beim Reingehen sieht: das Ladenschild, aber nicht, wer da steht.
function showVisitHeader() {
  const p = state.persona;
  $("#call-avatar").textContent = "?";
  $("#call-name").textContent = p?.laden || "Ein Laden in Rostock";
  $("#call-meta").textContent = p ? `${p.geschaeft} · Rostock-${p.stadtteil}` : "";
  const badge = $("#call-difficulty");
  badge.className = "badge";
  badge.textContent = "Vor Ort";
  $("#call-situation").textContent = "Typ: verdeckt";
}

// Daten der Person vom Server übernehmen.
function takePersona(persona, cast) {
  state.persona = persona;
  const label = persona.geschlecht === "w" ? "Sie" : "Er";
  state.cast = { inhaber: { label, voice: cast?.inhaber?.voice || persona.geschlecht } };
  state.speaker = { key: "inhaber", label };
  Object.assign(state.profile, { name: persona.laden, stimme: persona.geschlecht });
  showVisitHeader();
}

function stopTimer() {
  clearInterval(state.timer);
  state.timer = null;
}

function stopCall() {
  stopTimer();
  listener.abort();
  recorder.release();
  interruptSpeech();
  state.interim = "";
}

async function requestReply({ waitFor = null } = {}) {
  const callId = state.callId;
  state.busy = true;
  updateInputs();
  renderChat({ typing: !waitFor });
  try {
    const visit = isVisit(state.scenario);
    const data = await apiJson(
      "/api/chat",
      visit
        ? { modus: "vorort", scenario: { seed: state.scenario.seed }, persona: state.persona, messages: state.messages }
        : {
            profile: profileForApi(state.profile),
            difficulty: state.difficulty,
            scenario: state.scenario,
            messages: state.messages,
          },
    );
    if (callId !== state.callId) return;
    if (visit) {
      if (data.persona) takePersona(data.persona, data.cast);
    } else {
      if (data.cast) state.cast = data.cast;
      if (data.backstage) state.backstage = data.backstage;
      if (state.messages.length === 0) state.speaker = firstSpeaker(state.scenario, state.cast);
    }
    // Vor Ort: Die Szene am Anfang wird nicht vorgelesen, Handlungen in Klammern auch nicht.
    const parts = visit ? (state.messages.length === 0 ? [] : replyParts(spokenText(data.reply))) : replyParts(data.reply);
    // Echte Stimme schon laden, während es noch klingelt.
    const pendings = useRealVoice() ? parts.map((part) => startSpeechFetch(part.text, part.voice)) : [];
    if (waitFor) await waitFor;
    if (callId !== state.callId) {
      for (const pending of pendings) pending.controller.abort();
      return;
    }
    state.messages.push({ role: "assistant", content: data.reply });
    state.busy = false;
    renderChat();
    updateCallStatus();
    if (data.outcome) endByOwner(data.outcome);
    updateInputs();
    if (!settings.voiceOn && !state.ended) $("#chat-input").focus();
    sayAndListen(parts, callId, pendings);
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

// cut: Du wurdest unterbrochen, weil du zu lange am Stück geredet hast.
function sendUserText(text, { cut = false } = {}) {
  const content = text.trim();
  if (!content || state.ended) return;
  // Vor Ort: „STOPP“ beendet das Rollenspiel und startet die Auswertung.
  if (isVisit(state.scenario) && /^\W*stopp?\W*$/i.test(content)) {
    finishAndEvaluate();
    return;
  }
  if (state.busy) return;
  if (listener.active) listener.abort();
  interruptSpeech();
  state.interim = "";
  state.messages.push({ role: "user", content: cut ? `${content} ${CUT_OFF}` : content });
  // Anrufbeantworter: Nach deiner Nachricht ist der Anruf vorbei.
  if (state.recording) {
    state.recording = false;
    renderChat();
    endByOwner("nachricht");
    if (state.hangupAfter) {
      state.hangupAfter = false;
      stopCall();
      showFeedback();
    }
    return;
  }
  renderChat();
  requestReply();
}

$("#chat-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#chat-input");
  sendUserText(input.value);
  input.value = "";
});

// Das Gespräch ist von der anderen Seite aus vorbei (aufgelegt, Termin, Entwurf …)
// oder deine Nachricht auf dem Anrufbeantworter ist fertig.
function endByOwner(outcome) {
  state.ended = true;
  state.recording = false;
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

// Gespräch von dir aus beenden und auswerten (Auflegen bzw. STOPP).
function finishAndEvaluate() {
  if (!state.messages.some((m) => m.role === "user")) {
    listener.abort();
    alert(
      isVisit(state.scenario)
        ? "Sag erst etwas im Laden, bevor du STOPP sagst. Sonst gibt es nichts auszuwerten."
        : "Sag erst etwas, bevor du auflegst. Sonst gibt es nichts auszuwerten.",
    );
    return;
  }
  state.ended = true;
  state.callId++;
  stopCall();
  showFeedback();
}

$("#hangup-btn").addEventListener("click", () => {
  // Während der Aufnahme: erst das Gesagte abschicken, dann auswerten.
  if (state.recording && listener.active) {
    state.hangupAfter = true;
    listener.stop();
    return;
  }
  finishAndEvaluate();
});

// Vor Ort: Handlungen per Knopf (zusammen mit dem, was im Eingabefeld steht).
$("#quick-actions").addEventListener("click", (event) => {
  const act = event.target.closest("[data-act]")?.dataset.act;
  if (!act || state.ended) return;
  if (act === "STOPP") return finishAndEvaluate();
  if (state.busy || listener.transcribing) return;
  const input = $("#chat-input");
  // Tablet: Du sprichst gerade. Erst den Satz erkennen lassen, dann die Handlung dazu.
  if (listener.server) {
    state.pendingAct = [input.value.trim(), act].filter(Boolean).join(" ");
    input.value = "";
    listener.stop();
    return;
  }
  const said = [input.value.trim(), state.interim.trim()].filter(Boolean).join(" ");
  input.value = "";
  sendUserText(said ? `${said} ${act}` : act);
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
  const visit = isVisit(state.scenario);
  const call = {
    mode: visit ? "vorort" : "telefon",
    persona: state.persona,
    profile: state.profile,
    difficulty: currentDifficulty(),
    scenario: state.scenario,
    surprise: state.surprise,
    cast: state.cast,
    backstage: state.backstage,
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
      visit
        ? {
            modus: "vorort",
            scenario: { seed: call.scenario.seed },
            persona: call.persona,
            messages: call.messages,
            outcome: call.outcome,
          }
        : {
            profile: profileForApi(call.profile),
            difficulty: call.difficulty,
            scenario: call.scenario,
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
      const { mode, ...rest } = call;
      Object.assign(state, rest, { difficulty: visit ? state.difficulty : call.difficulty });
      showFeedback();
    };
  }
}

$("#feedback-root").addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]")?.dataset.action;
  const root = $("#feedback-root");
  if (action === "feedback-retry") root._retry?.();
  if (action === "new-visit") startVisit();
  if (action === "retry" && root._entry && isVisit(root._entry.scenario)) {
    // Gleicher Laden, gleiche Person, neues Gespräch.
    const entry = root._entry;
    startVisit(entry.persona, entry.scenario.seed);
  } else if ((action === "retry" || action === "followup") && root._entry) {
    // Aktuelle Fassung des Profils nehmen, falls es inzwischen bearbeitet wurde.
    const entry = root._entry;
    const profile = allProfiles().find((p) => p.id === entry.profile.id) || entry.profile;
    state.difficulty = entry.difficulty;
    localStorage.setItem("anruf-trainer.difficulty", state.difficulty);
    if (action === "followup") {
      startCall(profile, followUp(entry));
    } else {
      // Gleiche Situation nochmal (bei „Zufall“ wird neu gewürfelt).
      const typ = entry.surprise ? "zufall" : entry.scenario?.typ || "direkt";
      startCall(profile, { typ, vorgeschichte: entry.scenario?.vorgeschichte || "" });
    }
  }
  if (action === "delete-entry" && root._entry && confirm("Dieses Gespräch aus dem Verlauf löschen?")) {
    deleteHistoryEntry(root._entry.id);
    location.hash = "#/verlauf";
  }
});

// Zweiter Anruf: Was beim ersten Anruf passiert ist, aus Sicht des Inhabers.
function followUp(entry) {
  switch (entry.outcome) {
    case "angebot":
      return {
        typ: "nachfass",
        vorgeschichte:
          "Im ersten Anruf hast du um ein Angebot für eine neue Website gebeten. Das Angebot kam vor ein paar Tagen per Mail.",
      };
    case "rueckruf":
      return {
        typ: "direkt",
        vorgeschichte:
          "Beim ersten Anruf passte es nicht oder du warst nicht da. Es wurde vereinbart, dass die Firma noch einmal anruft. Das ist jetzt dieser Anruf.",
      };
    case "nachricht": {
      const message = entry.messages
        .filter((m) => m.role === "user")
        .map((m) => m.content.replace(CUT_OFF, "").trim())
        .join(" ")
        .slice(0, 450);
      return {
        typ: "direkt",
        vorgeschichte: `Vor zwei Tagen hat dir jemand diese Nachricht auf den Anrufbeantworter gesprochen: „${message}“ Du hast nicht zurückgerufen.`,
      };
    }
    default:
      return {
        typ: "nachfass",
        vorgeschichte:
          "Im ersten Anruf hast du erlaubt, dass dir ein kostenloser Website-Entwurf geschickt wird. Der Entwurf kam vor ein paar Tagen per Mail.",
      };
  }
}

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
      <div class="card stat"><div class="num">${Math.round((reached / entries.length) * 100)} %</div><div class="label">Ziel erreicht</div></div>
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
            )} · ${formatTime(e.duration || 0)} Min. · ${esc(situationName(e.scenario))}</span></span>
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

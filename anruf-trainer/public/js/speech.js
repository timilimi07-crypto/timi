// Sprache im Browser (Web Speech API, am besten in Google Chrome):
//  - Listener: Mikrofon -> Text (Spracherkennung)
//  - speak():  Text -> Stimme (Sprachausgabe)
//  - ring():   Freizeichen am Anfang des Anrufs

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

export const canListen = Boolean(Recognition);
export const canSpeak = "speechSynthesis" in window;

// So lange Stille (in ms), dann gilt dein Satz als fertig und wird abgeschickt.
const SILENCE_MS = 1800;

export class Listener {
  constructor({ onInterim, onFinal, onState, onError }) {
    this.onInterim = onInterim;
    this.onFinal = onFinal;
    this.onState = onState;
    this.onError = onError;
    this.rec = null;
    this.active = false;
  }

  start() {
    if (!canListen || this.active) return;
    const rec = new Recognition();
    rec.lang = "de-DE";
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    let finalText = "";
    let silenceTimer = null;
    let aborted = false;
    const resetSilence = () => {
      clearTimeout(silenceTimer);
      silenceTimer = setTimeout(() => rec.stop(), SILENCE_MS);
    };

    rec.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) finalText += result[0].transcript + " ";
        else interim += result[0].transcript;
      }
      this.onInterim?.((finalText + interim).trim());
      resetSilence();
    };
    rec.onerror = (event) => {
      if (event.error === "aborted") return;
      this.onError?.(event.error);
    };
    rec.onend = () => {
      clearTimeout(silenceTimer);
      this.active = false;
      this.rec = null;
      this.onState?.(false);
      const text = finalText.trim();
      if (!aborted && text) this.onFinal?.(text);
      else this.onInterim?.("");
    };

    rec._abort = () => {
      aborted = true;
      rec.abort();
    };

    try {
      rec.start();
    } catch {
      return;
    }
    this.rec = rec;
    this.active = true;
    this.onState?.(true);
  }

  // Zuhören beenden und das Gehörte abschicken.
  stop() {
    this.rec?.stop();
  }

  // Zuhören abbrechen, nichts abschicken.
  abort() {
    this.rec?._abort();
  }
}

// ---------- Sprachausgabe ----------

const FEMALE = /anna|petra|katja|hedda|marlene|vicki|helena|\bfemale\b|google deutsch|amala|seraphina|louisa|elke|sabina/i;
const MALE = /markus|yannick|stefan|hans|conrad|\bmale\b|viktor|florian|kasper|killian|jonas|ralf|daniel/i;

export function germanVoices() {
  if (!canSpeak) return [];
  return speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith("de"));
}

// Wird aufgerufen, sobald der Browser seine Stimmen geladen hat.
export function onVoicesReady(callback) {
  if (!canSpeak) return;
  callback();
  speechSynthesis.addEventListener?.("voiceschanged", callback);
}

// Sucht eine passende Stimme. gender: "w" oder "m".
export function pickVoice(gender, preferredName) {
  const voices = germanVoices();
  if (preferredName) {
    const chosen = voices.find((v) => v.name === preferredName);
    if (chosen) return { voice: chosen, pitch: 1 };
  }
  const want = gender === "m" ? MALE : FEMALE;
  const other = gender === "m" ? FEMALE : MALE;
  const match = voices.find((v) => want.test(v.name) && !other.test(v.name));
  if (match) return { voice: match, pitch: 1 };
  // Keine passende Stimme gefunden: irgendeine deutsche, für Männer etwas tiefer.
  return { voice: voices[0] || null, pitch: gender === "m" ? 0.75 : 1.05 };
}

let speaking = null;

// Spricht den Text. Das Promise ist erfüllt, wenn fertig gesprochen wurde.
export function speak(text, { voice, pitch = 1, rate = 1.05 } = {}) {
  if (!canSpeak || !text) return Promise.resolve();
  stopSpeaking();
  // Chrome bricht lange Texte manchmal ab, deshalb Satz für Satz sprechen.
  const parts = text.match(/[^.!?…]+[.!?…]*\s*/g) || [text];
  return new Promise((resolve) => {
    let index = 0;
    const token = {};
    speaking = token;
    const next = () => {
      if (speaking !== token || index >= parts.length) {
        if (speaking === token) speaking = null;
        resolve();
        return;
      }
      const sentence = parts[index++].trim();
      const utterance = new SpeechSynthesisUtterance(sentence);
      utterance.lang = "de-DE";
      if (voice) utterance.voice = voice;
      utterance.pitch = pitch;
      utterance.rate = rate;
      // Sicherheitsnetz: Chrome meldet das Ende manchmal nicht.
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(watchdog);
        next();
      };
      const watchdog = setTimeout(finish, 3000 + sentence.length * 110);
      utterance.onend = finish;
      utterance.onerror = finish;
      token.utterance = utterance; // Referenz halten (Chrome-Fehler)
      speechSynthesis.speak(utterance);
    };
    next();
  });
}

export function stopSpeaking() {
  speaking = null;
  if (canSpeak) speechSynthesis.cancel();
}

// ---------- Freizeichen ----------

let audioCtx = null;

// Spielt das deutsche Freizeichen (425 Hz) so oft wie angegeben.
export async function ring(times = 2, isCancelled = () => false) {
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") await audioCtx.resume();
  } catch {
    return;
  }
  for (let i = 0; i < times; i++) {
    if (isCancelled()) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = 425;
    gain.gain.value = 0;
    osc.connect(gain).connect(audioCtx.destination);
    const t = audioCtx.currentTime;
    gain.gain.setTargetAtTime(0.12, t, 0.01);
    gain.gain.setTargetAtTime(0, t + 1, 0.01);
    osc.start(t);
    osc.stop(t + 1.1);
    await new Promise((r) => setTimeout(r, i < times - 1 ? 2200 : 1300));
  }
}

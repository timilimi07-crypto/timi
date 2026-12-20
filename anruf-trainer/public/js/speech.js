// Sprache im Browser:
//  - Listener:    Mikrofon -> Text (Spracherkennung von Chrome)
//  - playAudio(): spielt die echte Stimme von ElevenLabs ab, auf Wunsch mit Telefonklang
//  - speak():     Ersatz-Stimme des Browsers, falls ElevenLabs nicht eingerichtet ist
//  - ring():      Freizeichen am Anfang des Anrufs

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

export const canListen = Boolean(Recognition);
export const canSpeak = "speechSynthesis" in window;

// So lange Stille (in ms), dann gilt dein Satz als fertig und wird abgeschickt.
const SILENCE_MS = 1800;
// Wörter, die du am Stück sagen kannst, bevor dich jemand unterbricht.
export const countWords = (text) => (String(text).match(/[\p{L}\p{N}]+/gu) || []).length;

export class Listener {
  constructor({ onInterim, onFinal, onState, onError }) {
    this.onInterim = onInterim;
    this.onFinal = onFinal;
    this.onState = onState;
    this.onError = onError;
    this.rec = null;
    this.active = false;
  }

  // silenceMs: nach so viel Stille wird abgeschickt (Anrufbeantworter: länger).
  start({ silenceMs = SILENCE_MS } = {}) {
    if (!canListen || this.active) return;
    const rec = new Recognition();
    rec.lang = "de-DE";
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    let finalText = "";
    let latest = ""; // zuletzt Gehörtes, auch wenn noch nicht endgültig
    let silenceTimer = null;
    let aborted = false;
    const resetSilence = () => {
      clearTimeout(silenceTimer);
      silenceTimer = setTimeout(() => rec.stop(), silenceMs);
    };

    rec.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) finalText += result[0].transcript + " ";
        else interim += result[0].transcript;
      }
      latest = (finalText + interim).trim();
      this.onInterim?.(latest);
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
      // Beim Abbrechen mitten im Satz ist das letzte Stück evtl. noch nicht endgültig.
      const text = finalText.trim().length >= latest.length ? finalText.trim() : latest;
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

// Stoppt jede Sprachausgabe (echte Stimme und Browser-Stimme).
export function stopSpeaking() {
  speaking = null;
  if (canSpeak) speechSynthesis.cancel();
  stopAudio();
}

// ---------- Echte Stimme abspielen ----------

let audioCtx = null;

async function getAudioContext() {
  audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") await audioCtx.resume();
  return audioCtx;
}

// Weiche Verzerrung, wie bei einem kleinen Telefonlautsprecher.
function softClipCurve(amount) {
  const n = 1024;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = Math.tanh(amount * x) / Math.tanh(amount);
  }
  return curve;
}

// Telefonklang: Ein Telefon überträgt nur etwa 300 bis 3400 Hz.
// Tiefe Töne und Höhen fallen weg, die Mitten werden betont.
function phoneChain(ctx, input) {
  const highpass = ctx.createBiquadFilter();
  highpass.type = "highpass";
  highpass.frequency.value = 320;
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.frequency.value = 3300;
  const presence = ctx.createBiquadFilter();
  presence.type = "peaking";
  presence.frequency.value = 1700;
  presence.Q.value = 1;
  presence.gain.value = 5;
  const shaper = ctx.createWaveShaper();
  shaper.curve = softClipCurve(1.8);
  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = -24;
  compressor.ratio.value = 4;
  const volume = ctx.createGain();
  volume.gain.value = 0.95;
  input.connect(highpass).connect(lowpass).connect(presence).connect(shaper).connect(compressor).connect(volume);
  return volume;
}

let current = null;

// Spielt eine Audiodatei (z. B. MP3 von ElevenLabs). Das Promise ist erfüllt,
// wenn fertig abgespielt oder abgebrochen wurde.
export async function playAudio(arrayBuffer, { phone = true } = {}) {
  const ctx = await getAudioContext();
  const buffer = await ctx.decodeAudioData(arrayBuffer);
  stopAudio();
  return new Promise((resolve) => {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const output = phone ? phoneChain(ctx, source) : source;
    output.connect(ctx.destination);
    const entry = { source, resolve };
    current = entry;
    source.onended = () => {
      if (current === entry) current = null;
      resolve();
    };
    source.start();
  });
}

export function stopAudio() {
  if (!current) return;
  const entry = current;
  current = null;
  try {
    entry.source.stop();
  } catch {
    // war schon zu Ende
  }
  entry.resolve();
}

// ---------- Freizeichen ----------

// Spielt das deutsche Freizeichen (425 Hz) so oft wie angegeben.
export async function ring(times = 2, isCancelled = () => false) {
  try {
    await getAudioContext();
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

// Piepton des Anrufbeantworters: Jetzt kannst du sprechen.
export async function beep() {
  try {
    await getAudioContext();
  } catch {
    return;
  }
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.frequency.value = 1000;
  gain.gain.value = 0;
  osc.connect(gain).connect(audioCtx.destination);
  const t = audioCtx.currentTime;
  gain.gain.setTargetAtTime(0.1, t, 0.005);
  gain.gain.setTargetAtTime(0, t + 0.5, 0.005);
  osc.start(t);
  osc.stop(t + 0.6);
  await new Promise((r) => setTimeout(r, 700));
}

// Türglöckchen beim Betreten eines Ladens („Bimm-bamm“).
export async function doorbell() {
  try {
    await getAudioContext();
  } catch {
    return;
  }
  const t0 = audioCtx.currentTime;
  [
    [1318, 0],
    [1046, 0.28],
  ].forEach(([freq, delay]) => {
    for (const [mult, vol] of [
      [1, 0.09],
      [2.76, 0.03],
    ]) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq * mult;
      osc.connect(gain).connect(audioCtx.destination);
      const t = t0 + delay;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
      osc.start(t);
      osc.stop(t + 1.5);
    }
  });
  await new Promise((r) => setTimeout(r, 1400));
}

// ---------- Aufnahme für Tablet und Handy ----------
// Auf dem iPad ist die eingebaute Spracherkennung unzuverlässig. Deshalb nimmt der
// Recorder deinen Satz auf, merkt an der Lautstärke, wann du fertig bist, und lässt
// ihn auf dem Server (ElevenLabs) in Text umwandeln.

export const canRecord = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
// Tablet oder Handy? (Das iPad meldet sich wie ein Mac, hat aber einen Touchscreen.)
export const isTouchDevice =
  /iPad|iPhone|iPod|Android/i.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
export const isApple = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;

const RECORDER_SILENCE_MS = 1500;
const NO_SPEECH_MS = 9000; // so lange warten, bis jemand überhaupt etwas sagt
const MAX_RECORDING_MS = 90000;
const FRAME_MS = 50;

const MIC_ERROR_NAMES = { NotAllowedError: "not-allowed", SecurityError: "not-allowed", NotFoundError: "audio-capture", NotReadableError: "audio-capture" };

export class Recorder {
  // transcribe(blob, signal) -> Promise<string>
  // onLong(): du redest schon sehr lange am Stück (zum Unterbrechen)
  // onChange(): Anzeige aktualisieren (z. B. „wird erkannt …“)
  constructor({ onFinal, onState, onError, onLong, onChange, transcribe }) {
    Object.assign(this, { onFinal, onState, onError, onLong, onChange, transcribe });
    this.stream = null;
    this.source = null;
    this.analyser = null;
    this.active = false;
    this.transcribing = false;
    this.run = null; // die laufende Aufnahme
  }

  // Mikrofon freigeben lassen. Am besten direkt nach einem Klick aufrufen.
  async prepare() {
    if (this.stream?.getAudioTracks().some((t) => t.readyState === "live")) return this.stream;
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 },
    });
    this.source = null;
    return this.stream;
  }

  // Mikrofon wieder abgeben (am Ende des Gesprächs).
  release() {
    this.abort();
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    this.source?.disconnect();
    this.source = null;
  }

  start({ silenceMs = RECORDER_SILENCE_MS, maxSpeechMs = 0 } = {}) {
    if (!canRecord || this.active) return;
    const run = { aborted: false, heard: false, chunks: [], controller: null, timer: null, recorder: null };
    this.run = run;
    this.active = true;
    this.onState?.(true);
    this.#record(run, silenceMs, maxSpeechMs).catch((error) => {
      if (this.run !== run) return;
      this.#end(run);
      this.onError?.(MIC_ERROR_NAMES[error?.name] || "audio-capture");
    });
  }

  async #record(run, silenceMs, maxSpeechMs) {
    const stream = await this.prepare();
    if (run.aborted) return this.#end(run);
    const ctx = await getAudioContext();
    if (!this.source) {
      this.source = ctx.createMediaStreamSource(stream);
      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = 1024;
      this.source.connect(this.analyser);
    }
    const type = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm"].find((t) => MediaRecorder.isTypeSupported?.(t));
    const recorder = new MediaRecorder(stream, type ? { mimeType: type } : {});
    run.recorder = recorder;
    recorder.ondataavailable = (event) => event.data?.size && run.chunks.push(event.data);
    recorder.onstop = () => this.#finish(run, recorder.mimeType || type || "audio/mp4");
    recorder.start();

    // Lautstärke messen: Wann sprichst du, wann bist du fertig?
    const samples = new Float32Array(this.analyser.fftSize);
    const started = performance.now();
    let floor = 1;
    let voiced = 0;
    let firstVoice = 0;
    let lastVoice = 0;
    let longFired = false;
    run.timer = setInterval(() => {
      const now = performance.now();
      this.analyser.getFloatTimeDomainData(samples);
      let sum = 0;
      for (const s of samples) sum += s * s;
      const rms = Math.sqrt(sum / samples.length);
      if (now - started < 400) floor = Math.min(floor, rms); // Grundrauschen
      const threshold = Math.max(0.012, Math.min(floor, 0.025) * 3);
      if (rms > threshold) {
        voiced += FRAME_MS;
        lastVoice = now;
        if (!firstVoice) firstVoice = now;
        if (!run.heard && voiced >= 200) {
          run.heard = true;
          this.onChange?.();
        }
      }
      const stop = () => {
        clearInterval(run.timer);
        if (recorder.state !== "inactive") recorder.stop();
      };
      if (run.heard && now - lastVoice > silenceMs) return stop();
      if (!run.heard && now - started > NO_SPEECH_MS) return stop();
      if (now - started > MAX_RECORDING_MS) return stop();
      if (run.heard && maxSpeechMs && !longFired && now - firstVoice > maxSpeechMs) {
        longFired = true;
        this.onLong?.();
      }
    }, FRAME_MS);
  }

  async #finish(run, type) {
    clearInterval(run.timer);
    if (run.aborted || this.run !== run) return this.#end(run);
    let text = "";
    if (!run.heard && !run.forced) {
      this.onError?.("no-speech");
    } else {
      this.transcribing = true;
      this.onChange?.();
      run.controller = new AbortController();
      try {
        text = await this.transcribe(new Blob(run.chunks, { type: type.split(";")[0] === "audio/webm" ? "audio/webm" : type }), run.controller.signal);
      } catch (error) {
        if (run.aborted || error?.name === "AbortError") return this.#end(run);
        this.onError?.(error);
      }
    }
    if (run.aborted || this.run !== run) return this.#end(run);
    this.#end(run);
    this.onFinal?.(text.trim());
  }

  #end(run) {
    clearInterval(run.timer);
    if (this.run !== run) return;
    this.run = null;
    this.transcribing = false;
    this.active = false;
    this.onState?.(false);
  }

  // Aufnahme beenden und das Gesagte abschicken.
  stop() {
    const recorder = this.run?.recorder;
    if (recorder && recorder.state !== "inactive") {
      this.run.forced = true; // per Klick beendet: auch leises Sprechen abschicken
      clearInterval(this.run.timer);
      recorder.stop();
    }
  }

  // Aufnahme abbrechen, nichts abschicken.
  abort() {
    const run = this.run;
    if (!run) return;
    run.aborted = true;
    run.controller?.abort();
    if (run.recorder && run.recorder.state !== "inactive") run.recorder.stop();
    else this.#end(run);
  }
}

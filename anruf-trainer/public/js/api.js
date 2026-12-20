// Verbindung zum eigenen Backend (Netlify Functions).
// Das Passwort wird im Browser gespeichert und bei jeder Anfrage mitgeschickt.

const PASSWORD_KEY = "anruf-trainer.password";

export class ApiError extends Error {
  constructor(message, status = 0, code = "") {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const getPassword = () => localStorage.getItem(PASSWORD_KEY) || "";
export const setPassword = (pw) => localStorage.setItem(PASSWORD_KEY, pw);
export const clearPassword = () => localStorage.removeItem(PASSWORD_KEY);

async function post(path, body, signal) {
  let res;
  try {
    res = await fetch(path, {
      method: "POST",
      headers: { "content-type": "application/json", "x-app-password": getPassword() },
      body: JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    throw new ApiError("Keine Verbindung zum Server. Bist du online?");
  }
  if (!res.ok) {
    let data = null;
    try {
      data = await res.json();
    } catch {
      // keine JSON-Antwort
    }
    if (res.status === 401) window.dispatchEvent(new Event("auth-failed"));
    const fallback =
      res.status === 504 || res.status === 502
        ? "Der Server hat zu lange gebraucht. Bitte nochmal versuchen."
        : `Fehler ${res.status}`;
    throw new ApiError(data?.error || fallback, res.status, data?.code || "");
  }
  return res;
}

// Echte Stimme: holt die gesprochene Antwort als Audiodatei.
export async function fetchSpeech(text, gender, signal) {
  const res = await post("/api/tts", { text, gender }, signal);
  return res.arrayBuffer();
}

// Spracherkennung über den Server (Tablet): schickt die Aufnahme, bekommt Text zurück.
export async function transcribe(blob, signal) {
  let res;
  try {
    res = await fetch("/api/stt", {
      method: "POST",
      headers: { "content-type": blob.type || "audio/mp4", "x-app-password": getPassword() },
      body: blob,
      signal,
    });
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    throw new ApiError("Keine Verbindung zum Server. Bist du online?");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401) window.dispatchEvent(new Event("auth-failed"));
    throw new ApiError(data?.error || `Fehler ${res.status}`, res.status, data?.code || "");
  }
  return String(data?.text || "");
}

export async function apiJson(path, body) {
  const res = await post(path, body);
  return res.json();
}

// Die Auswertung kommt Stück für Stück. onProgress bekommt die Anzahl
// der bisher empfangenen Zeichen.
export async function streamFeedback(body, onProgress) {
  const res = await post("/api/feedback", body);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    onProgress?.(text.length);
  }
  const marker = text.indexOf("@@FEHLER@@");
  if (marker >= 0) throw new ApiError(text.slice(marker + 10).trim());
  try {
    return JSON.parse(text);
  } catch {
    throw new ApiError("Die Auswertung konnte nicht gelesen werden. Bitte nochmal versuchen.");
  }
}

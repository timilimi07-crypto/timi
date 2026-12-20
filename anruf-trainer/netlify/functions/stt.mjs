// Spracherkennung für Tablet und Handy: Der Browser schickt die Aufnahme
// deines Satzes, ElevenLabs („Scribe“) macht daraus Text.
// Am Computer mit Chrome wird das nicht gebraucht, dort erkennt Chrome selbst.
//
// Umgebungsvariablen (in Netlify):
//   ELEVENLABS_API_KEY     Pflicht (derselbe Key wie für die Stimme).
//                          Der Key braucht die Berechtigung „Speech to Text“.
//   ELEVENLABS_STT_MODEL   optional: Modell (Standard: scribe_v2)
import { checkPassword, json } from "../lib/shared.mjs";

const DEFAULT_MODEL = "scribe_v2";
// Ein Satz von bis zu etwa einer Minute ist deutlich kleiner.
const MAX_BYTES = 4 * 1024 * 1024;
const TYPES = /^audio\/(mp4|aac|m4a|x-m4a|webm|ogg|mpeg|wav|x-wav)\b/;

function explain(status, detail) {
  const code = detail?.status || "";
  if (code === "quota_exceeded") {
    return { code: "quota", error: "Dein ElevenLabs-Guthaben ist aufgebraucht. Die Spracherkennung über ElevenLabs geht erst wieder nach dem Aufladen." };
  }
  if (code === "detected_unusual_activity") {
    return { code: "blocked", error: "ElevenLabs blockiert das Gratis-Konto für Zugriffe über einen Server. Abhilfe: kleinster bezahlter Tarif." };
  }
  if (status === 401 || status === 403 || code === "invalid_api_key" || code === "missing_permissions") {
    return {
      code: "key",
      error: "Dein ElevenLabs-Key darf keine Spracherkennung. Stell bei ElevenLabs unter API Keys bei deinem Key „Speech to Text“ auf „Access“.",
    };
  }
  if (status === 429) return { code: "busy", error: "ElevenLabs ist gerade ausgelastet. Sag es bitte nochmal oder tippe." };
  return { code: "other", error: `Spracherkennung fehlgeschlagen (ElevenLabs-Fehler ${status}). Sag es bitte nochmal oder tippe.` };
}

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Nur POST erlaubt." }, 405);
  const denied = checkPassword(req);
  if (denied) return denied;

  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return json({ error: "Keine Spracherkennung eingerichtet (ElevenLabs-Key fehlt).", code: "not_configured" }, 503);

  const type = (req.headers.get("content-type") || "").toLowerCase();
  if (!TYPES.test(type)) return json({ error: "Unbekanntes Audioformat." }, 415);
  const audio = await req.arrayBuffer();
  if (audio.byteLength < 500) return json({ text: "" });
  if (audio.byteLength > MAX_BYTES) return json({ error: "Die Aufnahme ist zu lang. Bitte kürzer sprechen." }, 413);

  const form = new FormData();
  const ext = type.includes("webm") ? "webm" : type.includes("ogg") ? "ogg" : type.includes("wav") ? "wav" : type.includes("mpeg") ? "mp3" : "m4a";
  form.append("file", new Blob([audio], { type: type.split(";")[0] }), `satz.${ext}`);
  form.append("model_id", process.env.ELEVENLABS_STT_MODEL || DEFAULT_MODEL);
  form.append("language_code", "de");
  form.append("tag_audio_events", "false"); // kein „(lacht)“ im Text
  form.append("timestamps_granularity", "none");

  const base = process.env.ELEVENLABS_BASE_URL || "https://api.elevenlabs.io";
  let res;
  try {
    res = await fetch(`${base}/v1/speech-to-text`, { method: "POST", headers: { "xi-api-key": key }, body: form });
  } catch (error) {
    console.error("ElevenLabs nicht erreichbar:", error);
    return json({ error: "ElevenLabs ist nicht erreichbar. Bitte tippen.", code: "other" }, 502);
  }
  if (!res.ok) {
    const detail = (await res.json().catch(() => null))?.detail;
    console.error("ElevenLabs STT Fehler:", res.status, JSON.stringify(detail));
    return json(explain(res.status, detail), 502);
  }
  const data = await res.json().catch(() => null);
  const text = String(data?.text ?? "").replace(/\s+/g, " ").trim().slice(0, 1500);
  return json({ text });
};

export const config = { path: "/api/stt" };

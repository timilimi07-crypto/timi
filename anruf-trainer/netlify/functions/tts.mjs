// Echte Stimme für den Inhaber: Wandelt Text bei ElevenLabs in Sprache um.
// Der ElevenLabs-Key liegt nur hier auf dem Server, nie im Browser.
//
// Umgebungsvariablen (in Netlify eintragen):
//   ELEVENLABS_API_KEY       Pflicht, sonst nutzt die App die Browser-Stimme
//   ELEVENLABS_VOICE_MALE    optional: Stimmen-ID für Männer
//   ELEVENLABS_VOICE_FEMALE  optional: Stimmen-ID für Frauen
//   ELEVENLABS_VOICE_MALE2   optional: zweite Männerstimme (z. B. Vorzimmer)
//   ELEVENLABS_VOICE_FEMALE2 optional: zweite Frauenstimme (z. B. Vorzimmer)
//   ELEVENLABS_MODEL         optional: Modell (Standard: eleven_multilingual_v2)
import { LIMITS, checkPassword, json, readBody } from "../lib/shared.mjs";

// Standard-Stimmen aus der ElevenLabs-Grundausstattung.
const DEFAULT_VOICES = {
  m: "JBFqnCBsd6RMkjVDRZzb", // George: ruhig, etwas älter
  w: "EXAVITQu4vr4xnSDxMaL", // Sarah: freundlich, klar
  m2: "nPczCjzI2devNBz1zQrb", // Brian: zweite Männerstimme
  w2: "FGY2WhTYpPnrIDTdsKH5", // Laura: zweite Frauenstimme
};
const VOICE_ENV = {
  m: "ELEVENLABS_VOICE_MALE",
  w: "ELEVENLABS_VOICE_FEMALE",
  m2: "ELEVENLABS_VOICE_MALE2",
  w2: "ELEVENLABS_VOICE_FEMALE2",
};
const DEFAULT_MODEL = "eleven_multilingual_v2";

// Verständliche Fehlermeldungen für typische ElevenLabs-Fehler.
function explain(status, detail) {
  const code = detail?.status || "";
  if (code === "quota_exceeded") {
    return { code: "quota", error: "Dein ElevenLabs-Guthaben für diesen Monat ist aufgebraucht. Die App nutzt jetzt die Browser-Stimme." };
  }
  if (code === "detected_unusual_activity") {
    return {
      code: "blocked",
      error: "ElevenLabs blockiert das Gratis-Konto für Zugriffe über einen Server. Abhilfe: kleinster bezahlter Tarif. Bis dahin: Browser-Stimme.",
    };
  }
  if (code === "voice_not_found" || (status === 404 && /voice/i.test(detail?.message || ""))) {
    return { code: "voice", error: "Die eingestellte ElevenLabs-Stimme gibt es nicht. Bitte die Stimmen-ID in Netlify prüfen." };
  }
  if (status === 401 || code === "invalid_api_key") {
    return { code: "key", error: "Der ElevenLabs-Key ist ungültig oder hat keine Berechtigung für Text-to-Speech." };
  }
  if (status === 429) {
    return { code: "busy", error: "ElevenLabs ist gerade ausgelastet. Diese Antwort kommt mit der Browser-Stimme." };
  }
  return { code: "other", error: `ElevenLabs-Fehler (${status}). Diese Antwort kommt mit der Browser-Stimme.` };
}

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Nur POST erlaubt." }, 405);
  const denied = checkPassword(req);
  if (denied) return denied;

  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) {
    return json({ error: "Keine echte Stimme eingerichtet.", code: "not_configured" }, 503);
  }

  const body = await readBody(req);
  const text = String(body?.text ?? "").trim().slice(0, LIMITS.ttsMaxChars);
  if (!text) return json({ error: "Kein Text." }, 400);
  // "m", "w" oder die zweiten Stimmen "m2", "w2".
  const gender = Object.hasOwn(VOICE_ENV, body?.gender) ? body.gender : "m";
  const voiceFor = (g) => process.env[VOICE_ENV[g]] || DEFAULT_VOICES[g];
  const model = process.env.ELEVENLABS_MODEL || DEFAULT_MODEL;

  const payload = {
    text,
    model_id: model,
    voice_settings: {
      stability: 0.4, // niedriger = lebendiger, mehr Gefühl in der Stimme
      similarity_boost: 0.8,
      style: 0.2,
      use_speaker_boost: true,
    },
  };
  // Die schnellen v2.5-Modelle kann man fest auf Deutsch stellen.
  if (/v2_5/.test(model)) payload.language_code = "de";

  const base = process.env.ELEVENLABS_BASE_URL || "https://api.elevenlabs.io";
  const request = (voiceId) =>
    fetch(`${base}/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": key, "content-type": "application/json", accept: "audio/mpeg" },
      body: JSON.stringify(payload),
    });

  let res;
  try {
    res = await request(voiceFor(gender));
    // Zweite Stimme nicht verfügbar: dann die normale Stimme nehmen.
    if (!res.ok && gender.length === 2 && (res.status === 400 || res.status === 404)) {
      const detail = (await res.clone().json().catch(() => null))?.detail;
      if (res.status === 404 || detail?.status === "voice_not_found") {
        console.error("Zweite Stimme nicht gefunden, nehme Standardstimme:", gender);
        res = await request(voiceFor(gender[0]));
      }
    }
  } catch (error) {
    console.error("ElevenLabs nicht erreichbar:", error);
    return json({ error: "ElevenLabs ist nicht erreichbar.", code: "other" }, 502);
  }

  if (!res.ok) {
    let detail = null;
    try {
      detail = (await res.json())?.detail;
    } catch {
      // keine JSON-Antwort
    }
    console.error("ElevenLabs Fehler:", res.status, JSON.stringify(detail));
    return json(explain(res.status, detail), 502);
  }

  return new Response(res.body, {
    headers: {
      "content-type": res.headers.get("content-type") || "audio/mpeg",
      "cache-control": "no-store",
    },
  });
};

export const config = { path: "/api/tts" };

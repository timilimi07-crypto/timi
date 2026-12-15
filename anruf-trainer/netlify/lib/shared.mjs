// Gemeinsame Hilfsfunktionen für alle Netlify Functions.
// Dieser Ordner liegt bewusst NICHT in netlify/functions, damit Netlify ihn
// nicht als eigene Function behandelt. Er wird beim Hochladen mit eingepackt.

import { timingSafeEqual } from "node:crypto";
import Anthropic from "@anthropic-ai/sdk";

// Das Modell, das den Inhaber spielt und das Feedback schreibt.
export const MODEL = "claude-sonnet-5-5";

// Grenzen gegen Missbrauch und hohe Kosten.
export const LIMITS = {
  maxMessages: 60, // so viele Gesprächsbeiträge pro Anruf (beide Seiten zusammen)
  maxMessageChars: 1500, // so lang darf ein einzelner Beitrag sein
  maxFieldChars: 600, // so lang darf ein Feld im Firmenprofil sein
  maxExtraChars: 1200, // so lang dürfen die erweiterten Felder sein (Fakten, verdeckte Infos …)
  chatMaxTokens: 300, // Länge einer Antwort des Inhabers (kurz wie am Telefon)
  feedbackMaxTokens: 4000, // Länge der Auswertung
  ttsMaxChars: 600, // so viel Text darf eine Antwort für die echte Stimme haben
};

// Antwort im JSON-Format.
export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

// Prüft das Passwort aus dem Header "x-app-password".
// Gibt null zurück, wenn alles stimmt, sonst eine fertige Fehler-Antwort.
export function checkPassword(req) {
  const expected = process.env.APP_PASSWORD;
  if (!expected) {
    return json(
      { error: "Auf dem Server ist kein APP_PASSWORD eingetragen. Siehe README." },
      500,
    );
  }
  const given = req.headers.get("x-app-password") || "";
  const a = Buffer.from(given, "utf8");
  const b = Buffer.from(expected, "utf8");
  const ok = a.length === b.length && timingSafeEqual(a, b);
  if (!ok) return json({ error: "Falsches Passwort." }, 401);
  return null;
}

// Liest den JSON-Body einer Anfrage. Gibt null bei kaputtem JSON zurück.
export async function readBody(req) {
  try {
    return await req.json();
  } catch {
    return null;
  }
}

export function getClient() {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new ConfigError(
      "Auf dem Server ist kein ANTHROPIC_API_KEY eingetragen. Siehe README.",
    );
  }
  return new Anthropic();
}

export class ConfigError extends Error {}

// Kürzt einen Text auf eine Höchstlänge und entfernt Leerzeichen am Rand.
function clip(value, max) {
  return String(value ?? "").trim().slice(0, max);
}

// Prüft und säubert das Firmenprofil, das der Browser mitschickt.
export function cleanProfile(p) {
  if (!p || typeof p !== "object") return null;
  const max = LIMITS.maxFieldChars;
  const profile = {
    name: clip(p.name, 120),
    branche: clip(p.branche, 200),
    ort: clip(p.ort, 200),
    ansprechpartner: clip(p.ansprechpartner, 200),
    problem: clip(p.problem, max),
    charakter: clip(p.charakter, max),
    stimme: p.stimme === "w" ? "w" : "m",
    // Erweiterte Felder (optional), für ausführliche Szenarien.
    begruessung: clip(p.begruessung, 200),
    fakten: clip(p.fakten, LIMITS.maxExtraChars),
    verdeckt: clip(p.verdeckt, LIMITS.maxExtraChars),
    einwaende: clip(p.einwaende, LIMITS.maxExtraChars),
    reaktion: clip(p.reaktion, LIMITS.maxExtraChars),
    ziel: clip(p.ziel, max),
  };
  if (!profile.name || !profile.problem || !profile.charakter) return null;
  return profile;
}

export function cleanDifficulty(d) {
  return ["leicht", "mittel", "schwer"].includes(d) ? d : "mittel";
}

// Prüft den Gesprächsverlauf: abwechselnd "assistant" (Inhaber) und "user" (du).
// Der Verlauf beginnt immer mit der Begrüßung des Inhabers.
export function cleanMessages(list, { mustEndWithUser }) {
  if (!Array.isArray(list) || list.length === 0) return null;
  if (list.length > LIMITS.maxMessages) return null;
  const messages = [];
  for (const m of list) {
    if (!m || (m.role !== "user" && m.role !== "assistant")) return null;
    const content = clip(m.content, LIMITS.maxMessageChars);
    if (!content) return null;
    messages.push({ role: m.role, content });
  }
  if (messages[0].role !== "assistant") return null;
  if (mustEndWithUser && messages[messages.length - 1].role !== "user") return null;
  return messages;
}

// Einheitliche Fehlerbehandlung für Fehler der Claude API.
export function apiErrorResponse(error) {
  if (error instanceof ConfigError) return json({ error: error.message }, 500);
  if (error instanceof Anthropic.AuthenticationError) {
    return json({ error: "Der Claude-API-Key ist ungültig. Bitte in Netlify prüfen." }, 500);
  }
  if (error instanceof Anthropic.RateLimitError) {
    return json({ error: "Zu viele Anfragen auf einmal. Bitte kurz warten." }, 429);
  }
  if (error instanceof Anthropic.BadRequestError) {
    console.error("Claude API BadRequest:", error.message);
    return json({ error: "Die Anfrage an Claude war ungültig: " + error.message }, 500);
  }
  if (error instanceof Anthropic.APIError) {
    console.error("Claude API Fehler:", error.status, error.message);
    return json(
      {
        error: `Claude API Fehler (${error.status ?? "?"}). Bitte gleich nochmal versuchen. ` +
          "Wenn es bleibt: Guthaben in der Claude Console prüfen.",
      },
      502,
    );
  }
  console.error("Unerwarteter Fehler:", error);
  return json({ error: "Unerwarteter Fehler auf dem Server." }, 500);
}

// Eine Antwort des Inhabers im Gespräch.
// Der Browser schickt Firmenprofil, Schwierigkeit und den bisherigen Verlauf.
import {
  LIMITS,
  MODEL,
  apiErrorResponse,
  checkPassword,
  cleanDifficulty,
  cleanMessages,
  cleanProfile,
  getClient,
  json,
  readBody,
} from "../lib/shared.mjs";
import { HANDOVER, OUTCOMES, ownerSystemPrompt } from "../lib/prompts.mjs";
import { backstage, buildScenario, cleanScenario, openingCue } from "../lib/scenarios.mjs";
import { PERSONA_SCHEMA, VISIT_CUE, cleanPersona, personaPrompt, visitSetup, visitSystemPrompt } from "../lib/vorort.mjs";

// Endmarkierungen im Modus „Vor Ort“.
const VISIT_OUTCOMES = {
  "[RAUS]": "raus",
  "[AUFGELEGT]": "raus",
  "[TERMIN]": "termin",
  "[NUMMER]": "nummer",
  "[WIEDERKOMMEN]": "wiederkommen",
  "[ENTWURF]": "entwurf",
  "[ANGEBOT]": "nummer",
};

const textOf = (response) =>
  response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("")
    .trim();

// Gemeinsame Einstellungen für alle Anfragen an Claude.
const BASE = {
  model: MODEL,
  thinking: { type: "between_tools" },
  // Falls Claude eine Antwort aus Sicherheitsgründen ablehnt, springt
  // automatisch ein Ersatzmodell ein.
  betas: ["server-side-fallback-2026-07-01"],
  fallbacks: "default",
};

const REFUSED = () =>
  json({ error: "Die KI hat diese Antwort abgelehnt. Formuliere deinen Satz bitte anders." }, 422);

// ---------- Modus „Vor Ort im Laden“ ----------
async function visit(body) {
  const { seed } = cleanScenario(body?.scenario);
  let history = [];
  if (Array.isArray(body?.messages) && body.messages.length > 0) {
    history = cleanMessages(body.messages, { mustEndWithUser: true });
    if (!history) return json({ error: "Gesprächsverlauf ist ungültig oder zu lang." }, 400);
  }
  if (history.length >= LIMITS.maxMessages) {
    return json({ error: "Das Gespräch ist zu lang geworden. Bitte beenden." }, 400);
  }
  const client = getClient();

  // Ohne Persona: Laden und Person ausdenken, dann die Szene zeigen.
  let persona = body?.persona ? cleanPersona(body.persona, seed) : null;
  if (!persona) {
    if (history.length > 0) return json({ error: "Die Person im Laden fehlt. Bitte neu starten." }, 400);
    const response = await client.beta.messages.create({
      ...BASE,
      max_tokens: 1500,
      output_config: { effort: "low", format: { type: "json_schema", schema: PERSONA_SCHEMA } },
      messages: [{ role: "user", content: personaPrompt(visitSetup(seed)) }],
    });
    if (response.stop_reason === "refusal") return REFUSED();
    try {
      persona = cleanPersona(JSON.parse(textOf(response)), seed);
    } catch {
      persona = null;
    }
    if (!persona) return json({ error: "Der Laden konnte nicht ausgedacht werden. Bitte nochmal versuchen." }, 502);
  }
  const cast = { inhaber: { label: persona.geschlecht === "w" ? "Inhaberin" : "Inhaber", voice: persona.geschlecht } };

  // Gesprächsbeginn: nur die Szene, noch kein Wort der Person.
  if (history.length === 0) {
    return json({ reply: `(${persona.szene.replace(/^\(|\)$/g, "")})`, outcome: null, persona, cast, backstage: [] });
  }

  const response = await client.beta.messages.create({
    ...BASE,
    max_tokens: LIMITS.chatMaxTokens + 150, // etwas mehr Platz für Handlungen in Klammern
    output_config: { effort: "low" },
    system: visitSystemPrompt(persona),
    messages: [{ role: "user", content: VISIT_CUE }, ...history],
  });
  if (response.stop_reason === "refusal") return REFUSED();
  let text = textOf(response);
  let outcome = null;
  for (const [marker, value] of Object.entries(VISIT_OUTCOMES)) {
    if (text.includes(marker)) {
      outcome = value;
      text = text.split(marker).join("");
    }
  }
  text = text.replace(/\n{2,}/g, "\n").trim();
  if (!text) text = outcome ? "(nickt zum Abschied)" : "(guckt dich fragend an)";
  return json({ reply: text, outcome, persona, cast, backstage: [] });
}

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Nur POST erlaubt." }, 405);
  const denied = checkPassword(req);
  if (denied) return denied;

  const body = await readBody(req);
  if (body?.modus === "vorort") {
    try {
      return await visit(body);
    } catch (error) {
      return apiErrorResponse(error);
    }
  }
  const profile = cleanProfile(body?.profile);
  if (!profile) return json({ error: "Firmenprofil fehlt oder ist unvollständig." }, 400);
  const difficulty = cleanDifficulty(body?.difficulty);
  const details = buildScenario(cleanScenario(body?.scenario), profile);

  // Leerer Verlauf = Gesprächsbeginn: Der Inhaber nimmt ab.
  let history = [];
  if (Array.isArray(body?.messages) && body.messages.length > 0) {
    history = cleanMessages(body.messages, { mustEndWithUser: true });
    if (!history) return json({ error: "Gesprächsverlauf ist ungültig oder zu lang." }, 400);
  }
  if (history.length >= LIMITS.maxMessages) {
    return json({ error: "Das Gespräch ist zu lang geworden. Bitte beenden." }, 400);
  }

  try {
    const client = getClient();
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: LIMITS.chatMaxTokens,
      // Kein langes Nachdenken: Antworten sollen schnell kommen wie am Telefon.
      thinking: { type: "between_tools" },
      output_config: { effort: "low" },
      system: ownerSystemPrompt(profile, difficulty, details),
      messages: [{ role: "user", content: openingCue(details) }, ...history],
      // Falls Claude eine Antwort aus Sicherheitsgründen ablehnt, springt
      // automatisch ein Ersatzmodell ein.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
    });

    if (response.stop_reason === "refusal") {
      return json({ error: "Die KI hat diese Antwort abgelehnt. Formuliere deinen Satz bitte anders." }, 422);
    }

    let text = response.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("")
      .trim();

    // Endmarkierung suchen und aus dem Text entfernen.
    let outcome = null;
    for (const [marker, value] of Object.entries(OUTCOMES)) {
      if (text.includes(marker)) {
        outcome = value;
        text = text.split(marker).join("");
      }
    }
    // Die Ansage des Anrufbeantworters beendet nie das Gespräch: Danach kommt der Piepton.
    if (details.typ === "anrufbeantworter") outcome = null;

    // Übergabe vom Vorzimmer zum Inhaber: nur einmal und nur, wenn der Chef da ist.
    text = text.replace(/\[(UEBERGABE|ÜBERGABE)\]/gi, HANDOVER);
    const handedOver = history.some((m) => m.role === "assistant" && m.content.includes(HANDOVER));
    const canHandOver = details.typ === "vorzimmer" && details.vorzimmer.chefDa && !handedOver;
    if (text.includes(HANDOVER)) {
      const [before, ...after] = text.split(HANDOVER);
      text = canHandOver ? `${before.trim()}\n${HANDOVER}\n${after.join(" ").trim()}` : [before, ...after].join(" ");
    }
    text = text.replace(/\n{2,}/g, "\n").trim();
    if (!text || text === HANDOVER) text = outcome ? "Auf Wiederhören." : "Hallo?";

    // reply enthält ggf. [UEBERGABE]; der Browser zeigt an der Stelle den Sprecherwechsel.
    return json({ reply: text, outcome, cast: details.cast, backstage: backstage(details) });
  } catch (error) {
    return apiErrorResponse(error);
  }
};

export const config = { path: "/api/chat" };

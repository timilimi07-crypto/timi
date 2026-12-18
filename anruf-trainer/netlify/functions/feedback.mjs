// Auswertung eines Übungsanrufs.
// Die Antwort wird Stück für Stück an den Browser gestreamt, damit die
// Verbindung nicht wegen eines Zeitlimits abbricht.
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
import { FEEDBACK_SCHEMA, FEEDBACK_SYSTEM, feedbackUserPrompt } from "../lib/prompts.mjs";
import { buildScenario, cleanScenario } from "../lib/scenarios.mjs";
import { TYPEN, VISIT_FEEDBACK_EXTRA, cleanPersona, personaForFeedback } from "../lib/vorort.mjs";

const VISIT_END = {
  raus: "Die Person hat Tim abgewimmelt oder rausgeschickt.",
  termin: "Es wurde ein Termin ausgemacht.",
  nummer: "Tim hat die Nummer bzw. Mailadresse bekommen.",
  wiederkommen: "Tim soll zu einem bestimmten Zeitpunkt wiederkommen.",
  entwurf: "Die Person will einen kostenlosen Entwurf bzw. eine Demo sehen.",
};

// Auftrag an den Trainer für ein Gespräch vor Ort im Laden.
function visitFeedbackPrompt(persona, messages, outcome) {
  const who = persona.geschlecht === "w" ? "Inhaberin" : "Inhaber";
  const transcript = messages
    .map((m, i) =>
      i === 0 && m.role === "assistant" ? `Szene: ${m.content}` : `${m.role === "user" ? "Tim" : who}: ${m.content}`,
    )
    .join("\n")
    .replaceAll("[UNTERBROCHEN]", "… (unterbrochen)");
  return `${personaForFeedback(persona)}

# Ende laut Rollenspiel
${VISIT_END[outcome] || "Tim hat das Gespräch mit STOPP beendet, ohne klares Ergebnis."}

# Protokoll
${transcript}`;
}

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Nur POST erlaubt." }, 405);
  const denied = checkPassword(req);
  if (denied) return denied;

  const body = await readBody(req);
  const visit = body?.modus === "vorort";
  const persona = visit ? cleanPersona(body?.persona, cleanScenario(body?.scenario).seed) : null;
  if (visit && !persona) return json({ error: "Die Person im Laden fehlt." }, 400);
  const profile = visit ? { stimme: persona.geschlecht } : cleanProfile(body?.profile);
  if (!profile) return json({ error: "Firmenprofil fehlt oder ist unvollständig." }, 400);
  const difficulty = visit ? TYPEN[persona.typ].difficulty : cleanDifficulty(body?.difficulty);
  const messages = cleanMessages(body?.messages, { mustEndWithUser: false });
  if (!messages) return json({ error: "Gesprächsverlauf ist ungültig oder zu lang." }, 400);
  if (!messages.some((m) => m.role === "user")) {
    return json({ error: "Du hast in diesem Gespräch noch nichts gesagt." }, 400);
  }
  const outcome = typeof body?.outcome === "string" ? body.outcome : null;
  const details = visit ? null : buildScenario(cleanScenario(body?.scenario), profile);

  let stream;
  try {
    const client = getClient();
    stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: LIMITS.feedbackMaxTokens,
      thinking: { type: "between_tools" },
      output_config: {
        effort: "medium",
        format: { type: "json_schema", schema: FEEDBACK_SCHEMA },
      },
      system: visit ? `${FEEDBACK_SYSTEM}\n\n${VISIT_FEEDBACK_EXTRA}` : FEEDBACK_SYSTEM,
      messages: [
        {
          role: "user",
          content: visit
            ? visitFeedbackPrompt(persona, messages, outcome)
            : feedbackUserPrompt(profile, difficulty, messages, outcome, details),
        },
      ],
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
    });
    // Auf den Start warten, damit Fehler (z. B. falscher Key) als normale
    // Fehlermeldung beim Browser ankommen.
    await stream.withResponse();
  } catch (error) {
    return apiErrorResponse(error);
  }

  const encoder = new TextEncoder();
  const body$ = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode("\n@@FEHLER@@Die KI hat die Auswertung abgelehnt."));
        } else if (final.stop_reason === "max_tokens") {
          controller.enqueue(encoder.encode("\n@@FEHLER@@Die Auswertung war zu lang und wurde abgeschnitten."));
        }
      } catch (error) {
        console.error("Fehler beim Streamen der Auswertung:", error);
        controller.enqueue(encoder.encode("\n@@FEHLER@@Die Verbindung zu Claude ist abgebrochen."));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(body$, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
  });
};

export const config = { path: "/api/feedback" };

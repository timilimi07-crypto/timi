// Kleine Hilfsfunktionen für die Anzeige.

export const $ = (selector, root = document) => root.querySelector(selector);

// Macht Text sicher für HTML (verhindert, dass Text als Code ausgeführt wird).
export function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function initials(name) {
  const words = String(name).replace(/[^\p{L}\s-]/gu, "").split(/\s+/).filter(Boolean);
  const skip = new Set(["hotel-pension", "pension", "tischlerei", "möbeltischlerei", "malermeister"]);
  const main = words.filter((w) => !skip.has(w.toLowerCase()));
  const use = main.length ? main : words;
  return (use[0]?.[0] || "?").toUpperCase() + (use[1]?.[0] || "").toUpperCase();
}

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function scoreClass(note) {
  if (note >= 7) return "s-high";
  if (note >= 4) return "s-mid";
  return "s-low";
}

export const OUTCOME_TEXT = {
  auftrag: { text: "Auftrag! Der Inhaber sagt zu.", kind: "good" },
  termin: { text: "Termin vereinbart!", kind: "good" },
  entwurf: { text: "Du darfst einen kostenlosen Entwurf bzw. eine Demo zeigen!", kind: "good" },
  angebot: { text: "Der Inhaber möchte ein Angebot.", kind: "neutral" },
  rueckruf: { text: "Rückruf vereinbart.", kind: "good" },
  nachricht: { text: "Nachricht hinterlassen.", kind: "neutral" },
  aufgelegt: { text: "Es wurde aufgelegt.", kind: "bad" },
  // Vor Ort im Laden
  raus: { text: "Du wurdest rausgeschickt.", kind: "bad" },
  nummer: { text: "Du hast die Nummer bzw. eine Möglichkeit, dich zu melden!", kind: "good" },
  wiederkommen: { text: "Du sollst nochmal wiederkommen!", kind: "good" },
};

// ---------- Vor Ort im Laden ----------
export const VISIT_TYPES = {
  freundlich: { label: "freundlich-neugierig", difficulty: "leicht" },
  skeptisch: { label: "skeptisch-misstrauisch", difficulty: "mittel" },
  gestresst: { label: "gestresst-abweisend", difficulty: "schwer" },
};
export const isVisit = (scenario) => scenario?.typ === "vorort";

// Was laut gesprochen wird: alles außerhalb der Klammern.
export function spokenText(text) {
  return String(text)
    .replace(/\([^)]*\)/g, " ")
    .replace(/[()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Hebt Handlungen in Klammern hervor (Text muss schon escaped sein).
const withActions = (html) => html.replace(/\([^)]*\)/g, (m) => `<em class="action">${m}</em>`);

// Markierungen im Gesprächsverlauf (siehe netlify/lib/prompts.mjs).
export const HANDOVER = "[UEBERGABE]";
export const CUT_OFF = "[UNTERBROCHEN]";

// Wer am anderen Ende spricht, bevor durchgestellt wird.
export function firstSpeaker(scenario, cast) {
  if (scenario?.typ === "vorzimmer") return { key: "vorzimmer", label: cast?.vorzimmer?.label || "Vorzimmer" };
  if (scenario?.typ === "anrufbeantworter") return { key: "band", label: "Anrufbeantworter" };
  return { key: "inhaber", label: cast?.inhaber?.label || "Inhaber" };
}

// Zerlegt den Verlauf in Sprechblasen. Beim Vorzimmer wechselt der Sprecher an der Übergabe.
export function toBubbles(messages, scenario, cast) {
  const bubbles = [];
  let speaker = firstSpeaker(scenario, cast);
  for (const [index, m] of messages.entries()) {
    // Vor Ort: Die erste „Antwort“ ist die Beschreibung der Szene.
    if (index === 0 && m.role === "assistant" && isVisit(scenario)) {
      bubbles.push({ cls: "scene", text: m.content });
      continue;
    }
    if (m.role === "user") {
      const cut = m.content.includes(CUT_OFF);
      bubbles.push({ cls: "me", who: "Du", text: m.content.replace(CUT_OFF, "").trim(), cut });
      continue;
    }
    m.content.split(HANDOVER).forEach((part, i) => {
      if (i > 0) {
        speaker = { key: "inhaber", label: cast?.inhaber?.label || "Inhaber" };
        bubbles.push({ cls: "system", text: "… wird durchgestellt …" });
      }
      if (part.trim()) bubbles.push({ cls: `owner ${speaker.key}`, who: speaker.label, text: part.trim() });
    });
  }
  return bubbles;
}

export function bubblesHtml(bubbles) {
  return bubbles
    .map((b) =>
      b.cls === "system" || b.cls === "scene"
        ? `<div class="bubble ${b.cls}">${b.cls === "scene" ? withActions(esc(b.text)) : esc(b.text)}</div>`
        : `<div class="bubble ${b.cls}"><span class="who">${esc(b.who)}</span>${withActions(esc(b.text))}${
            b.cut ? ` …<span class="cut-tag">unterbrochen</span>` : ""
          }</div>`,
    )
    .join("");
}

const SITUATION_NAME = {
  direkt: "Chef geht ran",
  vorzimmer: "Vorzimmer",
  zeitpunkt: "Schlechter Zeitpunkt",
  anrufbeantworter: "Anrufbeantworter",
  nachfass: "Zweiter Anruf",
  vorort: "Vor Ort im Laden",
};
export const situationName = (scenario) => SITUATION_NAME[scenario?.typ] || SITUATION_NAME.direkt;

// Ergebnisse, nach denen ein zweiter Anruf sinnvoll ist.
export const FOLLOW_UP = ["entwurf", "angebot", "rueckruf", "nachricht"];

// Baut die Auswertung als HTML.
export function renderFeedback(fb, { profile, difficulty, messages, date, scenario, cast, backstage, outcome, persona }) {
  const visit = isVisit(scenario);
  const note = Math.max(1, Math.min(10, Number(fb.note) || 1));
  const list = (items) =>
    items?.length ? `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : `<p class="muted">–</p>`;
  const objections = fb.einwaende?.length
    ? fb.einwaende
        .map(
          (o) => `
        <div class="objection">
          <div class="quote">„${esc(o.einwand)}“</div>
          <dl>
            <dt>Deine Reaktion</dt><dd>${esc(o.deine_reaktion)}</dd>
            <dt>Besser</dt><dd>${esc(o.besser)}</dd>
            <dt>So geht's</dt><dd><div class="say">„${esc(o.beispielsatz)}“</div></dd>
          </dl>
        </div>`,
        )
        .join("")
    : `<p class="muted">Es kamen keine echten Einwände.</p>`;

  const transcript = bubblesHtml(toBubbles(messages, scenario, cast));
  const PARTS = [
    ["einstieg", visit ? "Einstieg (erste 10 Sek.)" : "Einstieg (erste 15 Sek.)"],
    ["bedarfsanalyse", "Bedarfsanalyse / Fragen"],
    ["einwandbehandlung", "Einwandbehandlung"],
    ["nutzen", "Nutzen statt Produkt"],
    ["abschluss", "Abschluss"],
  ];
  const parts = fb.teilnoten
    ? `<div class="feedback-section">
          <h3>Teilnoten</h3>
          <div class="part-scores">${PARTS.map(([key, label]) => {
            const n = Math.max(1, Math.min(10, Number(fb.teilnoten[key]) || 1));
            return `<div class="part-score"><span>${esc(label)}</span><span class="bar"><span class="${scoreClass(n)}" style="width:${n * 10}%"></span></span><strong>${n}</strong></div>`;
          }).join("")}</div>
        </div>`
    : "";
  const mistakes = fb.fehler?.length
    ? `<div class="feedback-section">
          <h3>Die größten Fehler und wie es besser geht</h3>
          ${fb.fehler
            .map(
              (f) => `
            <div class="objection">
              <div class="quote">„${esc(f.zitat)}“</div>
              <dl>
                <dt>Problem</dt><dd>${esc(f.problem)}</dd>
                <dt>Besser</dt><dd><div class="say">„${esc(f.besser)}“</div></dd>
              </dl>
            </div>`,
            )
            .join("")}
        </div>`
    : "";
  const hidden = fb.verdeckte_infos?.length
    ? `<div class="feedback-section">
          <h3>${visit ? "Über die Person herausgefunden" : "Verdeckte Infos"}: ${fb.verdeckte_infos.filter((v) => v.herausgefunden).length} von ${fb.verdeckte_infos.length} herausgefunden</h3>
          <ul class="hidden-infos">${fb.verdeckte_infos
            .map(
              (v) =>
                `<li class="${v.herausgefunden ? "found" : "missed"}"><strong>${v.herausgefunden ? "✓" : "✗"} ${esc(v.info)}</strong><br><span class="small muted">${esc(v.wie)}</span></li>`,
            )
            .join("")}</ul>
        </div>`
    : "";
  const behind = backstage?.length
    ? `<div class="feedback-section backstage">
          <h3>Hinter den Kulissen</h3>
          <p class="small muted">Das wusstest du beim Anruf nicht. So war der Inhaber heute drauf:</p>
          ${list(backstage)}
        </div>`
    : "";

  const toughest = fb.schwerster_einwand?.einwand
    ? `<div class="feedback-section">
          <h3>Der Einwand, der dich am meisten ins Schwimmen gebracht hat</h3>
          <div class="objection">
            <div class="quote">„${esc(fb.schwerster_einwand.einwand)}“</div>
            <dl>
              <dt>Woran man's gemerkt hat</dt><dd>${esc(fb.schwerster_einwand.warum)}</dd>
              <dt>Nächstes Mal</dt><dd><div class="say">„${esc(fb.schwerster_einwand.antwort)}“</div></dd>
            </dl>
          </div>
        </div>`
    : "";
  const type = VISIT_TYPES[persona?.typ];
  const who = visit && persona
    ? `<div class="feedback-section backstage">
          <h3>So war die Person wirklich</h3>
          <p class="small muted">Das hatte sich die KI ausgedacht. Du wusstest es beim Reingehen nicht.</p>
          <ul>
            <li><strong>${esc(persona.name)}</strong>, ${esc(persona.alter)} Jahre, ${esc(persona.rolle)} von „${esc(persona.laden)}“ (${esc(persona.geschaeft)}, Rostock-${esc(persona.stadtteil)})</li>
            <li>Typ: <strong>${esc(type?.label || persona.typ)}</strong></li>
            <li>Den Laden gibt es ${esc(persona.seit)}.</li>
            <li>Laune heute: ${esc(persona.laune)}</li>
            <li>Charakter: ${esc(persona.charakter)}</li>
            <li>Online-Auftritt: ${esc(persona.website)}</li>
            <li>Mitarbeiter: ${esc(persona.mitarbeiter)}</li>
            <li>Kunden: ${esc(persona.kunden)}</li>
            <li>Was die Person wirklich beschäftigt: ${esc(persona.sorgen)}</li>
          </ul>
        </div>`
    : "";
  const buttons = visit
    ? `<button class="btn" data-action="retry" type="button">Gleichen Laden nochmal</button>
        <button class="btn btn-primary" data-action="new-visit" type="button">Neuer Laden</button>`
    : `${FOLLOW_UP.includes(outcome) ? `<button class="btn" data-action="followup" type="button">Zweiten Anruf üben</button>` : ""}
        <button class="btn" data-action="retry" type="button">Nochmal anrufen</button>
        <a class="btn btn-primary" href="#/">Andere Firma</a>`;
  const level = visit && type ? type.label : difficulty;

  return `
    <div class="page-head">
      <div>
        <h1>Auswertung</h1>
        <p class="muted">${esc(profile.name)} · <span class="badge ${esc(difficulty)}">${esc(level)}</span> · ${esc(situationName(scenario))}${
          date ? ` · ${esc(new Date(date).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" }))}` : ""
        }</p>
      </div>
      <div class="no-print" style="display:flex; gap:.5rem">
        ${buttons}
      </div>
    </div>
    <div class="feedback-layout">
      <aside class="card score-card">
        <div class="muted small">Deine Note</div>
        <div class="score ${scoreClass(note)}"><div>${note}<small>/10</small></div></div>
        <div class="goal ${fb.ziel_erreicht ? "yes" : "no"}">${fb.ziel_erreicht ? "✓ Ziel erreicht" : "✗ Ziel nicht erreicht"}</div>
        <div class="small muted">Ergebnis: <strong>${esc(fb.ergebnis)}</strong></div>
        ${fb.ziel_begruendung ? `<p class="small" style="text-align:left">${esc(fb.ziel_begruendung)}</p>` : ""}
      </aside>
      <div class="card">
        <div class="feedback-section">
          <h2>Fazit</h2>
          <p>${esc(fb.fazit)}</p>
        </div>
        ${parts}
        <div class="feedback-section">
          <h3>${fb.fehler ? "Die besten Momente" : "Was gut lief"}</h3>
          ${list(fb.gut_gelaufen)}
        </div>
        ${mistakes}
        <div class="feedback-section">
          <h3>Einwände und bessere Antworten</h3>
          ${objections}
        </div>
        ${toughest}
        ${hidden}
        <div class="feedback-section">
          <h3>${visit ? "Fürs nächste Mal" : "Für den nächsten Anruf"}</h3>
          ${list(fb.verbesserungen)}
        </div>
        ${behind}
        ${who}
        <div class="feedback-section">
          <h3>${
            scenario?.typ === "anrufbeantworter"
              ? "So könnte deine Nachricht klingen"
              : visit
                ? "Besserer Einstieg: deine ersten 10 Sekunden"
                : "Starker Einstieg für diese Firma"
          }</h3>
          <div class="say">„${esc(fb.tipp_naechstes_mal)}“</div>
        </div>
        <details class="transcript">
          <summary>Gesprächsprotokoll anzeigen</summary>
          <div class="chat-log">${transcript}</div>
        </details>
      </div>
    </div>`;
}

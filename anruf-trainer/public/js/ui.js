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
  termin: { text: "Termin vereinbart!", kind: "good" },
  entwurf: { text: "Du darfst einen kostenlosen Entwurf schicken!", kind: "good" },
  angebot: { text: "Der Inhaber möchte ein Angebot.", kind: "neutral" },
  aufgelegt: { text: "Der Inhaber hat aufgelegt.", kind: "bad" },
};

// Baut die Auswertung als HTML.
export function renderFeedback(fb, { profile, difficulty, messages, date }) {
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

  const transcript = messages
    .map(
      (m) =>
        `<div class="bubble ${m.role === "user" ? "me" : "owner"}"><span class="who">${
          m.role === "user" ? "Du" : "Inhaber"
        }</span>${esc(m.content)}</div>`,
    )
    .join("");

  return `
    <div class="page-head">
      <div>
        <h1>Auswertung</h1>
        <p class="muted">${esc(profile.name)} · <span class="badge ${esc(difficulty)}">${esc(difficulty)}</span>${
          date ? ` · ${esc(new Date(date).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" }))}` : ""
        }</p>
      </div>
      <div class="no-print" style="display:flex; gap:.5rem">
        <button class="btn" data-action="retry" type="button">Nochmal anrufen</button>
        <a class="btn btn-primary" href="#/">Andere Firma</a>
      </div>
    </div>
    <div class="feedback-layout">
      <aside class="card score-card">
        <div class="muted small">Deine Note</div>
        <div class="score ${scoreClass(note)}"><div>${note}<small>/10</small></div></div>
        <div class="goal ${fb.ziel_erreicht ? "yes" : "no"}">${fb.ziel_erreicht ? "✓ Ziel erreicht" : "✗ Ziel nicht erreicht"}</div>
        <div class="small muted">Ergebnis: <strong>${esc(fb.ergebnis)}</strong></div>
      </aside>
      <div class="card">
        <div class="feedback-section">
          <h2>Fazit</h2>
          <p>${esc(fb.fazit)}</p>
        </div>
        <div class="feedback-section">
          <h3>Was gut lief</h3>
          ${list(fb.gut_gelaufen)}
        </div>
        <div class="feedback-section">
          <h3>Einwände und bessere Antworten</h3>
          ${objections}
        </div>
        <div class="feedback-section">
          <h3>Für den nächsten Anruf</h3>
          ${list(fb.verbesserungen)}
        </div>
        <div class="feedback-section">
          <h3>Starker Einstieg für diese Firma</h3>
          <div class="say">„${esc(fb.tipp_naechstes_mal)}“</div>
        </div>
        <details class="transcript">
          <summary>Gesprächsprotokoll anzeigen</summary>
          <div class="chat-log">${transcript}</div>
        </details>
      </div>
    </div>`;
}

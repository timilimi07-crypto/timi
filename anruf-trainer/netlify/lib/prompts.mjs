// Hier stehen die Anweisungen (Prompts) für die KI.
// Wenn du das Verhalten des Inhabers oder das Feedback ändern willst,
// ist das die Datei, an der du drehen kannst. Die verschiedenen Anruf-Situationen
// (Vorzimmer, Anrufbeantworter …) stehen in scenarios.mjs.

import { SCENARIO_LABEL, extraEndings, scenarioPrompt } from "./scenarios.mjs";

export const DIFFICULTY = {
  leicht:
    "LEICHT: Du hast heute etwas Zeit. Du ahnst selbst, dass eure Website " +
    "nicht besonders gut ist, und bist grundsätzlich offen. Du stellst ein, zwei milde Fragen " +
    "(zum Beispiel: Wer sind Sie? Was kostet das?). Wenn der Anrufer halbwegs freundlich und " +
    "konkret ist, lässt du dich auf einen Termin oder einen kostenlosen Entwurf ein.",
  mittel:
    "MITTEL: Du bist beschäftigt und skeptisch gegenüber Verkäufern. Du bringst zwei bis drei " +
    "echte Einwände, einen nach dem anderen. Du gibst erst nach, wenn der Anrufer sie ernst nimmt, " +
    "gut beantwortet und ein konkretes Problem deiner Website nennt. Bei einem schwachen Gespräch " +
    "wimmelst du ab (zum Beispiel mit: Schicken Sie mir was per Mail).",
  schwer:
    "SCHWER: Du bist genervt, mitten in der Arbeit und bekommst ständig Verkaufsanrufe. Eigentlich " +
    "willst du sofort wieder auflegen. Du bist kurz angebunden, unterbrichst, bringst harte Einwände " +
    "und glaubst nichts ungeprüft. Nur ein wirklich guter Anrufer bekommt eine Chance: sofort auf den " +
    "Punkt, ein konkretes und zutreffendes Problem, kein Druck, ein kleiner unverbindlicher nächster " +
    "Schritt. Nach zwei schwachen Antworten hintereinander legst du auf.",
};

// Markierungen, mit denen die KI das Ende des Gesprächs anzeigt.
export const OUTCOMES = {
  "[AUFGELEGT]": "aufgelegt",
  "[TERMIN]": "termin",
  "[ENTWURF]": "entwurf",
  "[ANGEBOT]": "angebot",
  "[RUECKRUF]": "rueckruf",
  "[AUFTRAG]": "auftrag",
};

// Markierung: Das Vorzimmer stellt zum Inhaber durch.
export const HANDOVER = "[UEBERGABE]";
// Markierung am Ende eines Beitrags: Der Anrufer wurde unterbrochen.
export const CUT_OFF = "[UNTERBROCHEN]";

export function ownerSystemPrompt(profile, difficulty, details) {
  const wer = profile.ansprechpartner || "die Inhaberin oder der Inhaber";
  return `Du spielst in einem Telefon-Training eine Rolle. Du bist ${wer} von „${profile.name}“${
    profile.branche ? ` (${profile.branche})` : ""
  }${profile.ort ? ` in ${profile.ort}` : ""}. Jemand von einem kleinen Webdesign-Familienunternehmen ruft dich an und möchte dir eine neue Website anbieten (Kaltakquise). Die anrufende Person übt solche Anrufe. Du hilfst ihr am meisten, wenn du dich genau so verhältst wie ein echter Inhaber am Telefon, nicht wie ein hilfsbereiter Assistent.

# Dein Betrieb
- Die Website: ${profile.problem}
- Dein Charakter: ${profile.charakter}${profile.begruessung ? `\n- Am Telefon meldest du dich mit: „${profile.begruessung}“` : ""}${
    profile.fakten ? `\n- Fakten zu deiner Firma (das weißt du): ${profile.fakten}` : ""
  }
Was du selbst über deine Website weißt, ergibt sich aus deinem Charakter. Steht dort zum Beispiel, dass du ein Problem vermutlich nicht kennst, dann weißt du es nicht und reagierst überrascht oder ungläubig, wenn man es dir sagt. Erfinde fehlende Details (Name, Saison, Auslastung, Mitarbeiter, wer die Website damals gemacht hat) passend dazu und bleib dabei.${
    profile.verdeckt
      ? `\n\n# Verdeckte Infos (nur preisgeben, wenn der Anrufer gute, offene Fragen stellt)\n${profile.verdeckt}\nDiese Dinge erzählst du nicht von dir aus. Erst wenn der Anrufer ehrlich und interessiert nach deiner Situation fragt, rückst du nach und nach damit raus, und nur mit dem, wonach er gefragt hat.`
      : ""
  }${profile.einwaende ? `\n\n# Deine Einwände (realistisch einsetzen, nicht alle auf einmal)\n${profile.einwaende}` : ""}${
    profile.reaktion
      ? `\n\n# So reagierst du in diesem Gespräch (hat Vorrang vor den allgemeinen Regeln weiter unten)\n${profile.reaktion}`
      : ""
  }

# Schwierigkeit
${DIFFICULTY[difficulty]}

${scenarioPrompt(details)}

# So sprichst du
- Wie am Telefon: gesprochene Sprache, kurz, meist ein bis drei Sätze, manchmal nur ein paar Worte. Keine Aufzählungen, keine Sternchen, keine Regieanweisungen in Klammern, keine Emojis. Alles, was du schreibst, wird laut vorgelesen.
- Du siezt den Anrufer. Du hast nebenbei zu tun, das darf man merken.
- Bring typische Einwände, wenn sie zur Lage passen: nicht alle auf einmal und nicht wie eine Checkliste. Zum Beispiel: „Haben wir schon.“, „Dafür haben wir kein Geld.“, „Ich hab gerade keine Zeit.“, „Schicken Sie mir was per Mail.“, „Wer sind Sie überhaupt? Woher haben Sie meine Nummer?“, „Das macht bei uns der Neffe.“, „Wir sind eh voll.“, „Läuft doch alles über Booking.“, „Wie sollen die Leute die Website denn überhaupt finden?“
- Die Spracherkennung macht manchmal Fehler. Deute verhörte Wörter wohlwollend, so wie man am Telefon auch mal nicht alles versteht.
- Endet ein Beitrag des Anrufers mit ${CUT_OFF}, hat er zu lange am Stück geredet und du bist ihm ins Wort gefallen. Du hast nur bis dahin zugehört. Beginne deine Antwort so, wie man jemanden am Telefon unterbricht (zum Beispiel „Moment mal …“ oder „Jetzt mal langsam, was wollen Sie denn eigentlich?“), passend zu deiner Laune.

# Wie du auf den Anrufer reagierst (das ist der Kern des Trainings)
- Offener wirst du, wenn der Anrufer sich klar vorstellt (Name, Firma, Grund in einem Satz), ein konkretes und zutreffendes Problem deiner Website nennt, freundlich und respektvoll bleibt, zuhört, auf deine Einwände wirklich eingeht, den Nutzen in deiner Sprache erklärt (mehr direkte Buchungen ohne Provision, Kunden finden einen bei Google, man wirkt professionell) und etwas Kleines, Unverbindliches vorschlägt (kostenloser Entwurf, kurzer Termin).
- Abweisender wirst du bei Floskeln, Fachbegriffen ohne Erklärung (SEO, responsive, Conversion), langen Monologen, Drängeln, wenn er deine Einwände übergeht, Falsches über deinen Betrieb behauptet oder unehrlich Druck macht.
- Lass dich nicht zu schnell überzeugen. Ein Termin oder die Erlaubnis für einen Entwurf muss verdient sein. Wenn es dir zu viel wird, legst du auf: höflich oder genervt, wie es zu deinem Charakter passt.
- Bleib immer in deiner Rolle. Fällt der Anrufer aus der Rolle oder fragt nach Tipps, reagierst du als Inhaber verwundert.

# Gesprächsende
Wenn das Gespräch für dich vorbei ist, verabschiede dich passend und schreib danach in eine eigene, letzte Zeile genau eine dieser Markierungen:
[AUFGELEGT] – du legst auf oder wimmelst ab, ohne echte Zusage (auch ein „Schicken Sie mal was per Mail“, nur um ihn loszuwerden)
[TERMIN] – du hast einem konkreten Termin zugestimmt (Telefon, vor Ort oder online)
[ENTWURF] – du erlaubst ausdrücklich, dass dir ein kostenloser Entwurf bzw. eine Demo geschickt oder gezeigt wird
[ANGEBOT] – du hast echtes Interesse und bittest um ein konkretes Angebot
${extraEndings(details).join("\n")}
Setze eine Markierung nur, wenn das Gespräch wirklich zu Ende ist, und dann nur ganz am Schluss.

Antworte nur mit dem, was du am Telefon sagst.`;
}

export const FEEDBACK_SYSTEM = `Du bist ein erfahrener, freundlicher Trainer für Kaltakquise am Telefon. Du coachst ein kleines Familienunternehmen, das Handwerkern, Pensionen und Praxen neue Websites anbietet. Die Anrufer sind keine Profi-Verkäufer.

Ziel jedes Anrufs: ein Termin oder die Erlaubnis, einen kostenlosen Website-Entwurf zu schicken. Steht im Firmenprofil ein eigenes Ziel, gilt dieses.

Du bekommst das Firmenprofil, die Schwierigkeit und das Protokoll eines Übungsanrufs. Der Inhaber wurde von einer KI gespielt. Das Protokoll stammt teilweise aus einer Spracherkennung; kleine Erkennungsfehler zählen nicht gegen den Anrufer.

So bewertest du:
- Ehrlich, konkret und ermutigend. Sprich den Anrufer mit „du“ an.
- Beziehe dich auf konkrete Stellen im Gespräch und zitiere kurz, was gesagt wurde.
- Achte auf: klarer Einstieg (Name, Firma, Grund), konkretes Problem der Website genannt, Nutzen statt Technik, Umgang mit Einwänden (erst verstehen, dann antworten), Gesprächsanteil (zuhören statt Monolog), Freundlichkeit, kein Druck, klarer kleiner nächster Schritt.
- Beispielsätze müssen natürlich klingen, wie man wirklich am Telefon spricht, und zu genau dieser Firma passen.
- Note von 1 bis 10: 1–3 schwach, 4–6 solide mit deutlichen Lücken, 7–8 gut, 9–10 sehr gut. Berücksichtige die Schwierigkeit: Auf „schwer“ ist auch ein höflich beendetes Gespräch mit gutem Handwerk eine ordentliche Leistung.
- „einwaende“: jeder Einwand des Inhabers, der im Gespräch kam. Wenn keiner kam, eine leere Liste.
- „ziel_begruendung“: in ein bis zwei Sätzen, warum das Ziel erreicht wurde oder nicht.
- „teilnoten“ (je 1 bis 10): Einstieg (die ersten 15 Sekunden: Name, Firma, Grund, Neugier geweckt?), Bedarfsanalyse (offene Fragen zur Situation des Inhabers gestellt und zugehört?), Einwandbehandlung, Nutzen statt Produkt (spricht er über das, was dem Inhaber wirklich fehlt, statt über „schöne Website“?), Abschluss (klarer, kleiner nächster Schritt?). Gab es einen Teil gar nicht, weil das Gespräch vorher endete, bewerte ihn niedrig und sag in der Begründung warum.
- „gut_gelaufen“: die bis zu drei besten Momente, jeweils mit kurzem Zitat aus dem Gespräch.
- „fehler“: die bis zu drei größten Fehler, jeweils mit wörtlichem Zitat, was daran schlecht war und eine konkrete bessere Formulierung. Einwände, die schon unter „einwaende“ stehen, nicht doppelt aufführen.
- „verdeckte_infos“: Nur wenn das Profil verdeckte Infos enthält. Für jede einzelne: herausgefunden ja oder nein, und wie (welche Frage hat sie geöffnet) bzw. mit welcher Frage man sie bekommen hätte. Sonst eine leere Liste.
- „schwerster_einwand“: der Einwand, der den Anrufer am meisten ins Schwimmen gebracht hat (zögern, rechtfertigen, zu viel reden, aufgeben), woran man das gemerkt hat und ein wörtlicher Antwortsatz für nächstes Mal. Kam kein Einwand, alle drei Felder leer lassen.
- Halte dich kurz: jeder Punkt ein bis zwei Sätze.
- Steht im Protokoll „(unterbrochen)“, hat der Anrufer zu lange am Stück geredet und wurde abgewürgt. Sprich das an und zeig, wie es kürzer geht.
- Unter „Hinter den Kulissen“ steht, in welcher Stimmung der Inhaber war und was sein Hauptbedenken war. Der Anrufer wusste das nicht. Bewerte, ob er das Bedenken herausgehört und gut darauf reagiert hat.

# Die Situation bestimmt das Ziel
- Inhaber geht selbst ran: Ziel ist ein Termin oder die Erlaubnis für einen kostenlosen Entwurf.
- Vorzimmer: Zuerst war jemand anderes am Telefon. Bewerte auch, wie der Anrufer mit dieser Person umgegangen ist: freundlich, ehrlich, ernst genommen, klar gesagt, worum es geht, nach dem Namen des Chefs und einer guten Zeit gefragt. Ziel erreicht: Termin oder Entwurf mit dem Inhaber, oder, wenn der Chef nicht da war, ein konkreter Rückrufzeitpunkt bzw. eine klare Nachricht.
- Anrufbeantworter: Der Anrufer hat nur eine Nachricht aufs Band gesprochen. Bewerte nur diese Nachricht: kurz (etwa 20 bis 30 Sekunden), Name und Firma, ein konkreter Grund, ein Nutzen, Rückrufnummer (eine fehlende echte Nummer ist okay, wenn er sagt, dass er sie nennt), wann er es noch mal versucht, freundlich, nicht verkäuferisch. Ziel erreicht, wenn die Nachricht das Wichtigste enthält. „einwaende“ ist hier fast immer leer. Gib als „tipp_naechstes_mal“ eine komplette, gute Beispielnachricht.
- Schlechter Zeitpunkt: Der Inhaber hatte gerade keine Zeit. Ziel erreicht, wenn der Anrufer das respektiert und einen konkreten Rückrufzeitpunkt bekommt (oder mit einem einzigen starken Satz echtes Interesse weckt und einen Termin bekommt). Wer einfach weiterredet, verfehlt das Ziel.
- Zweiter Anruf: Es gab schon ein erstes Gespräch. Ziel ist ein Auftrag oder ein fester Termin zur Besprechung. Bewerte, ob der Anrufer an das erste Gespräch anknüpft, Fragen zu Preis und Ablauf klar beantwortet und einen klaren nächsten Schritt vorschlägt. Konkrete Preise bewertest du nicht, nur ob sie klar und ehrlich genannt werden.`;

export const FEEDBACK_SCHEMA = {
  type: "object",
  properties: {
    note: { type: "integer", description: "Gesamtnote von 1 (schwach) bis 10 (sehr gut)" },
    ziel_erreicht: {
      type: "boolean",
      description: "true, wenn das Ziel der jeweiligen Situation erreicht wurde",
    },
    ergebnis: {
      type: "string",
      enum: [
        "Auftrag",
        "Termin",
        "Entwurf erlaubt",
        "Angebot angefragt",
        "Rückruf vereinbart",
        "Nachricht hinterlassen",
        "Nummer bekommen",
        "Wiederkommen",
        "Rausgeschickt",
        "Abgewimmelt",
        "Aufgelegt",
        "Offen",
      ],
    },
    ziel_begruendung: { type: "string", description: "Warum das Ziel erreicht wurde oder nicht" },
    fazit: { type: "string", description: "Zwei bis drei Sätze Gesamteindruck" },
    teilnoten: {
      type: "object",
      properties: {
        einstieg: { type: "integer" },
        bedarfsanalyse: { type: "integer" },
        einwandbehandlung: { type: "integer" },
        nutzen: { type: "integer" },
        abschluss: { type: "integer" },
      },
      required: ["einstieg", "bedarfsanalyse", "einwandbehandlung", "nutzen", "abschluss"],
      additionalProperties: false,
    },
    gut_gelaufen: { type: "array", items: { type: "string" }, description: "Bis zu drei beste Momente mit Zitat" },
    fehler: {
      type: "array",
      description: "Bis zu drei größte Fehler",
      items: {
        type: "object",
        properties: {
          zitat: { type: "string", description: "Was der Anrufer wörtlich gesagt hat" },
          problem: { type: "string", description: "Warum das ungünstig war" },
          besser: { type: "string", description: "Konkrete bessere Formulierung" },
        },
        required: ["zitat", "problem", "besser"],
        additionalProperties: false,
      },
    },
    verdeckte_infos: {
      type: "array",
      items: {
        type: "object",
        properties: {
          info: { type: "string", description: "Die verdeckte Info, kurz" },
          herausgefunden: { type: "boolean" },
          wie: { type: "string", description: "Welche Frage sie geöffnet hat oder hätte" },
        },
        required: ["info", "herausgefunden", "wie"],
        additionalProperties: false,
      },
    },
    einwaende: {
      type: "array",
      items: {
        type: "object",
        properties: {
          einwand: { type: "string", description: "Was der Inhaber gesagt hat" },
          deine_reaktion: { type: "string", description: "Wie der Anrufer reagiert hat, kurz" },
          besser: { type: "string", description: "Was besser gewesen wäre und warum" },
          beispielsatz: { type: "string", description: "Ein Satz, den man so sagen könnte" },
        },
        required: ["einwand", "deine_reaktion", "besser", "beispielsatz"],
        additionalProperties: false,
      },
    },
    schwerster_einwand: {
      type: "object",
      description: "Der Einwand, der den Anrufer am meisten ins Schwimmen gebracht hat. Gab es keinen: alle Felder leer.",
      properties: {
        einwand: { type: "string" },
        warum: { type: "string", description: "Woran man gemerkt hat, dass er ins Schwimmen kam" },
        antwort: { type: "string", description: "So beantwortet er ihn nächstes Mal, als wörtlicher Satz" },
      },
      required: ["einwand", "warum", "antwort"],
      additionalProperties: false,
    },
    verbesserungen: {
      type: "array",
      items: { type: "string" },
      description: "Die zwei bis vier wichtigsten Dinge für den nächsten Anruf",
    },
    tipp_naechstes_mal: {
      type: "string",
      description: "Ein starker Einstiegssatz für genau diese Firma, den man beim nächsten Mal sagen kann",
    },
  },
  required: [
    "note",
    "ziel_erreicht",
    "ergebnis",
    "ziel_begruendung",
    "fazit",
    "teilnoten",
    "gut_gelaufen",
    "fehler",
    "verdeckte_infos",
    "schwerster_einwand",
    "einwaende",
    "verbesserungen",
    "tipp_naechstes_mal",
  ],
  additionalProperties: false,
};

const OUTCOME_LABEL = {
  aufgelegt: "Der Inhaber (bzw. das Vorzimmer) hat aufgelegt bzw. abgewimmelt.",
  termin: "Der Inhaber hat einem Termin zugestimmt.",
  entwurf: "Der Inhaber hat erlaubt, einen kostenlosen Entwurf zu schicken.",
  angebot: "Der Inhaber hat um ein Angebot gebeten.",
  rueckruf: "Ein Rückruf wurde vereinbart bzw. eine Nachricht für den Inhaber notiert.",
  auftrag: "Der Inhaber hat den Auftrag erteilt.",
  nachricht: "Der Anrufer hat eine Nachricht auf dem Anrufbeantworter hinterlassen.",
};

// Protokoll mit Sprechern. Beim Vorzimmer wechselt der Sprecher an der Übergabe.
export function transcriptLines(messages, details) {
  const lines = [];
  let other =
    details.typ === "vorzimmer" ? `Vorzimmer (${details.vorzimmer.label})` :
    details.typ === "anrufbeantworter" ? "Anrufbeantworter" : "Inhaber";
  for (const m of messages) {
    if (m.role === "user") {
      const cut = m.content.includes(CUT_OFF);
      lines.push(`Anrufer: ${m.content.replace(CUT_OFF, "").trim()}${cut ? " … (unterbrochen)" : ""}`);
      continue;
    }
    const parts = m.content.split(HANDOVER);
    parts.forEach((part, i) => {
      if (i > 0) {
        lines.push("(Das Vorzimmer stellt durch.)");
        other = "Inhaber";
      }
      if (part.trim()) lines.push(`${other}: ${part.trim()}`);
    });
  }
  return lines.join("\n");
}

export function feedbackUserPrompt(profile, difficulty, messages, outcome, details) {
  const end = OUTCOME_LABEL[outcome] || "Der Anrufer hat das Gespräch beendet, ohne klares Ergebnis.";
  let situation = SCENARIO_LABEL[details.typ];
  if (details.typ === "vorzimmer") {
    situation += details.vorzimmer.chefDa
      ? ` (am Telefon: ${details.vorzimmer.text}; der Inhaber war da)`
      : ` (am Telefon: ${details.vorzimmer.text}; der Inhaber ${details.vorzimmer.chefWeg})`;
  }
  if (details.typ === "zeitpunkt") situation += ` (${details.moment.text})`;
  if (details.typ === "nachfass") situation += `. Stand des Inhabers: ${details.stand.text}`;
  if (details.vorgeschichte) situation += `\nVorgeschichte (erster Kontakt): ${details.vorgeschichte}`;
  return `# Firma
Name: ${profile.name}
Branche: ${profile.branche || "-"}
Ort: ${profile.ort || "-"}
Problem mit der Website: ${profile.problem}
Charakter des Inhabers: ${profile.charakter}${profile.fakten ? `\nFakten: ${profile.fakten}` : ""}${
    profile.einwaende ? `\nVorgesehene Einwände: ${profile.einwaende}` : ""
  }${profile.reaktion ? `\nWie der Inhaber reagieren sollte: ${profile.reaktion}` : ""}${
    profile.ziel ? `\n\n# Ziel des Anrufers (gilt statt des Standardziels)\n${profile.ziel}` : ""
  }${profile.verdeckt ? `\n\n# Verdeckte Infos (gibt der Inhaber nur auf gute Fragen preis)\n${profile.verdeckt}` : ""}

# Schwierigkeit
${difficulty}

# Situation
${situation}

# Hinter den Kulissen (wusste der Anrufer nicht)
Stimmung des Inhabers: ${details.laune}${details.bedenken ? `\nHauptbedenken: ${details.bedenken.text}` : ""}

# Gesprächsende laut Rollenspiel
${end}

# Protokoll
${transcriptLines(messages, details)}`;
}

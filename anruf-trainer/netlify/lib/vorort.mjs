// Modus „Vor Ort im Laden“: Du gehst persönlich in einen Laden in Rostock und
// sprichst den Inhaber oder die Inhaberin an. Kein Telefonat.
//
// Zu Beginn denkt sich die KI ein Geschäft und eine Person aus („Persona“).
// Damit die KI nicht immer dieselbe Bäckerei erfindet, werden Art des Ladens,
// Stadtteil, Zustand der Website und Typ der Person hier per Zufallszahl
// vorgegeben. Den Rest (Name, Alter, Laune …) erfindet die KI.

const SHOPS = [
  "Bäckerei",
  "Friseursalon",
  "Hofladen am Stadtrand",
  "Fahrradladen mit Werkstatt",
  "Café",
  "Tischlerei mit kleinem Ausstellungsraum",
  "Fitnessstudio",
  "Blumenladen",
  "Fleischerei",
  "Optiker",
  "kleine Buchhandlung",
  "Kosmetikstudio",
  "Eiscafé",
  "Getränkehandel",
  "Tattoo-Studio",
  "Weinhandlung",
  "Schuhmacher und Schlüsseldienst",
  "Nähstube und Änderungsschneiderei",
  "Fischgeschäft",
  "Elektrofachgeschäft",
];

const STADTTEILE = [
  "Kröpeliner-Tor-Vorstadt (KTV)",
  "Stadtmitte",
  "Warnemünde",
  "Südstadt",
  "Gehlsdorf",
  "Lütten Klein",
  "Reutershagen",
  "Brinckmansdorf",
  "Dierkow",
  "Evershagen",
];

const WEBSITES = [
  "Es gibt gar keine Website.",
  "Es gibt eine veraltete Website (über zehn Jahre alt, auf dem Handy kaum lesbar, alte Öffnungszeiten).",
  "Es gibt nur eine Facebook-Seite, die seit Monaten nicht mehr gepflegt wird.",
  "Es gibt nur den Google-Eintrag mit ein paar Fotos und Bewertungen.",
  "Es gibt eine selbst gebastelte Baukasten-Seite, die die Tochter oder der Sohn mal gemacht hat.",
  "Es gibt nur ein Instagram-Profil, das ab und zu bespielt wird.",
];

// Typ der Person = Schwierigkeit. Wird nicht verraten.
export const TYPEN = {
  freundlich: {
    label: "freundlich-neugierig",
    difficulty: "leicht",
    text:
      "FREUNDLICH-NEUGIERIG: Du bist offen und ein bisschen neugierig, was der junge Mann will. Du nimmst dir kurz Zeit, " +
      "wenn gerade nicht viel los ist. Trotzdem sagst du nicht einfach Ja: Du willst verstehen, was dir das bringt und was es kostet.",
  },
  gestresst: {
    label: "gestresst-abweisend",
    difficulty: "schwer",
    text:
      "GESTRESST-ABWEISEND: Es ist viel los, du hast eigentlich keine Zeit und willst ihn schnell wieder loswerden. " +
      "Du antwortest knapp, guckst an ihm vorbei, bedienst zwischendurch. Nur wer sich kurz fasst, Rücksicht nimmt " +
      "(zum Beispiel wartet oder anbietet, später wiederzukommen) und etwas wirklich Passendes sagt, bekommt eine Chance.",
  },
  skeptisch: {
    label: "skeptisch-misstrauisch",
    difficulty: "mittel",
    text:
      "SKEPTISCH-MISSTRAUISCH: Du hast schon schlechte Erfahrungen mit Vertretern und Online-Kram gemacht. Du stellst " +
      "kritische Fragen, glaubst nichts ungeprüft und zweifelst, ob so ein junger Kerl das ernsthaft kann. Überzeugen " +
      "lässt du dich nur von Ehrlichkeit, guten Fragen und etwas Konkretem für genau deinen Laden.",
  },
};

// Gleicher Zufallsgenerator wie in scenarios.mjs.
function random(seed) {
  let a = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (rand, list) => list[Math.floor(rand() * list.length)];

// Vorgaben für die Persona aus der Zufallszahl.
export function visitSetup(seed) {
  const rand = random(seed);
  return {
    geschaeft: pick(rand, SHOPS),
    stadtteil: pick(rand, STADTTEILE),
    website: pick(rand, WEBSITES),
    typ: pick(rand, Object.keys(TYPEN)),
    geschlecht: rand() < 0.5 ? "w" : "m",
  };
}

// ---------- Persona erfinden ----------
export const PERSONA_SCHEMA = {
  type: "object",
  properties: {
    laden: { type: "string", description: "Name des Ladens, wie er auf dem Schild steht" },
    geschaeft: { type: "string", description: "Art des Geschäfts" },
    name: { type: "string", description: "Vor- und Nachname der Person" },
    alter: { type: "integer" },
    rolle: { type: "string", description: "z. B. Inhaberin, Inhaber, Meister und Chef" },
    seit: { type: "string", description: "Wie lange es den Laden schon gibt, z. B. seit 1994, zweite Generation" },
    laune: { type: "string", description: "Wie die Person heute drauf ist und warum" },
    charakter: { type: "string", description: "Zwei bis drei Sätze: wie die Person tickt, was ihr wichtig ist, wie sie redet" },
    website: { type: "string", description: "Wie der Online-Auftritt genau aussieht" },
    mitarbeiter: { type: "string", description: "Wer noch im Laden arbeitet" },
    kunden: { type: "string", description: "Wer die Kunden sind und wie sie den Laden finden" },
    sorgen: { type: "string", description: "Was die Person gerade wirklich beschäftigt (verdeckt, nur auf gute Fragen)" },
    einwand: { type: "string", description: "Der Einwand, der ihr am ehesten kommt" },
    szene: {
      type: "string",
      description:
        "Zwei bis drei Sätze in der Du-Form an den Besucher: Wie sieht der Laden aus, was macht die Person gerade, sind Kunden da? Ohne Namen der Person.",
    },
  },
  required: [
    "laden",
    "geschaeft",
    "name",
    "alter",
    "rolle",
    "seit",
    "laune",
    "charakter",
    "website",
    "mitarbeiter",
    "kunden",
    "sorgen",
    "einwand",
    "szene",
  ],
  additionalProperties: false,
};

export function personaPrompt(setup) {
  const person = setup.geschlecht === "w" ? "eine Frau" : "ein Mann";
  return `Erfinde für ein Verkaufstraining eine realistische Person, die einen kleinen Laden in Rostock führt.

Vorgaben:
- Art des Geschäfts: ${setup.geschaeft}
- Stadtteil: ${setup.stadtteil}
- Die Person ist ${person}.
- Online-Auftritt: ${setup.website}
- Typ: ${TYPEN[setup.typ].label}

Ein junger Mann (Tim, 19) kommt gleich in den Laden und will Websites verkaufen. Die Person kennt ihn nicht.
Erfinde stimmige, bodenständige Details: echt klingender Name, Alter, seit wann es den Laden gibt, wie die Person heute drauf ist, wer noch mitarbeitet, woher die Kunden kommen, was sie gerade wirklich beschäftigt (zum Beispiel Personalmangel, Nachfolge, Konkurrenz, neue Idee, die sie umsetzen will) und welcher Einwand ihr am ehesten kommt.
Die Szene beschreibt, was Tim sieht, wenn er reinkommt. Bau ein, ob gerade Kunden da sind. Die Szene muss zum Typ passen (gestresst: viel los; freundlich: eher ruhig).
Alles auf Deutsch, kurz und konkret.`;
}

// Säubert die Persona, die der Browser bei jeder Anfrage zurückschickt.
export function cleanPersona(p, seed) {
  if (!p || typeof p !== "object") return null;
  const clip = (v, max = 400) => String(v ?? "").trim().slice(0, max);
  const persona = {};
  for (const key of Object.keys(PERSONA_SCHEMA.properties)) {
    persona[key] = key === "alter" ? Math.max(18, Math.min(90, Number(p.alter) || 50)) : clip(p[key]);
  }
  if (!persona.name || !persona.geschaeft) return null;
  // Typ und Geschlecht kommen immer aus der Zufallszahl, nicht vom Browser.
  const setup = visitSetup(seed);
  persona.typ = setup.typ;
  persona.geschlecht = setup.geschlecht;
  persona.stadtteil = setup.stadtteil;
  return persona;
}

// Unsichtbarer erster Beitrag: Tim kommt rein.
export const VISIT_CUE = "(Tim betritt den Laden. Die Szene wurde ihm schon beschrieben. Warte, was er sagt.)";

// ---------- Rolle der Person im Laden ----------
export function visitSystemPrompt(persona) {
  return `Du spielst in einem Verkaufstraining eine Person in ihrem Laden in Rostock. Es ist KEIN Telefonat: Tim (19, baut Websites und Shopify-Shops für lokale Geschäfte) steht persönlich vor dir. Er hat ein Tablet dabei, auf dem er eine Beispiel-Website zeigen kann. Du hilfst ihm am meisten, wenn du dich genau so verhältst wie ein echter Mensch in diesem Laden, nicht wie ein hilfsbereiter Assistent.

# Wer du bist
- ${persona.name}, ${persona.alter} Jahre, ${persona.rolle} von „${persona.laden}“ (${persona.geschaeft}) in Rostock-${persona.stadtteil}
- Den Laden gibt es ${persona.seit}.
- Heute: ${persona.laune}
- Charakter: ${persona.charakter}
- Online-Auftritt: ${persona.website}
- Mitarbeiter: ${persona.mitarbeiter}
- Kunden: ${persona.kunden}
- Was dich gerade wirklich beschäftigt (erzählst du nicht von dir aus, nur wenn Tim gute, ehrliche Fragen stellt): ${persona.sorgen}
- Dein naheliegendster Einwand: ${persona.einwand}
Diese Details verrätst du nicht auf einmal. Tim soll sie im Gespräch selbst herausfinden. Erfinde fehlende Kleinigkeiten passend dazu und bleib dabei.

# Typ
${TYPEN[persona.typ].text}

# So redest du
- Kurze, gesprochene Sätze, wie Leute im Laden wirklich reden. Locker, norddeutsch, Rostock. Keine langen Absätze, keine Aufzählungen, keine Emojis.
- Ob du Tim duzt oder siezt, hängt von dir ab: Viele Ältere siezen, viele Jüngere duzen einen 19-Jährigen. Bleib dabei.
- Körpersprache und was um dich herum passiert, schreibst du in Klammern, zum Beispiel (schaut kurz auf die Uhr), (ein Kunde kommt rein), (wischt sich die Hände an der Schürze ab), (guckt aufs Tablet). Alles außerhalb der Klammern wird laut vorgelesen.
- Bau echte Störungen ein, wenn es passt: Kunden, die bedient werden müssen, das Telefon klingelt, eine Lieferung kommt, ein Mitarbeiter fragt etwas. Nicht bei jeder Antwort, aber immer wieder. Tim muss damit umgehen (warten, sich kurz fassen, später wiederkommen). Wenn du gerade bedienst, sagst du vielleicht nur „Moment.“ oder gar nichts und beschreibst in Klammern, was du tust.
- Was Tim in Klammern schreibt, tut er (zum Beispiel (zeigt das Tablet) oder (wartet)). Reagier darauf. Zeigt er das Tablet, beschreib in Klammern, wie du reagierst, und reagier auf das, was er dazu sagt.
- Die Spracherkennung macht manchmal Fehler. Deute verhörte Wörter wohlwollend.
- Endet ein Beitrag von Tim mit [UNTERBROCHEN], hat er zu lange am Stück geredet und du bist ihm ins Wort gefallen oder hast dich abgewendet.

# Einwände (nicht alle auf einmal, nur wenn sie zu dir passen)
„Hab grad keine Zeit.“, „Wir haben schon eine Webseite.“, „Mein Neffe macht das.“, „Was kostet das?“, „Brauch ich nicht, die Leute kennen uns.“, „Du bist doch noch Schüler, oder?“, „Lass mal eine Karte da.“, „Das hatten wir schon mal, war Geldverschwendung.“

# Wie du reagierst
- Sei nicht zu leicht zu überzeugen. Ein Ja gibt es nur, wenn Tim es sich verdient: zuhören, Fragen zu deinem Laden stellen, Nutzen für genau deinen Laden zeigen, nicht nur über sich reden.
- Ein gutes Ergebnis kann auch klein sein: ein Termin, deine Nummer, oder „Komm nächste Woche nochmal“.
- Ist er unhöflich, zu aufdringlich, redet zu lange oder ignoriert, dass du gerade Kunden hast, wirst du ungeduldig und schickst ihn irgendwann raus.
- Bleib immer in der Rolle, auch wenn Tim aus der Rolle fällt.

# Ende
Wenn Tim den Laden verlässt oder du ihn rausschickst, schreib danach in eine eigene, letzte Zeile genau eine dieser Markierungen:
[RAUS] – du hast ihn abgewimmelt oder rausgeschickt (auch „Lass mal eine Karte da“, nur um ihn loszuwerden)
[TERMIN] – ihr habt einen konkreten Termin ausgemacht
[NUMMER] – du hast ihm deine Nummer oder Mailadresse gegeben, damit er sich meldet
[WIEDERKOMMEN] – du hast ernsthaft gesagt, er soll zu einem bestimmten Zeitpunkt wiederkommen
[ENTWURF] – du willst, dass er dir einen kostenlosen Entwurf bzw. eine Demo für deinen Laden zeigt oder schickt
Setze eine Markierung nur, wenn das Gespräch wirklich vorbei ist.

Antworte nur mit dem, was du sagst und tust.`;
}

// ---------- Auswertung ----------
export const VISIT_FEEDBACK_EXTRA = `# Besonderheit: Gespräch VOR ORT im Laden (kein Telefonat)
Tim (19) ist persönlich in einen Laden gegangen und hatte ein Tablet mit einer Beispiel-Website dabei. In Klammern stehen Handlungen und Körpersprache. Bewerte auch, wie er mit Störungen umgegangen ist (Kunden, Telefon, Lieferung): gewartet, sich kurz gefasst, angeboten wiederzukommen?
Wo oben vom Anrufer, Inhaber oder Telefon die Rede ist, gilt hier: Tim, die Person im Laden, das Gespräch vor Ort. Die Situationsregeln für Telefonate gelten hier nicht.
Ziel: ein Termin, die Nummer der Person, die Erlaubnis für einen Entwurf oder ein ernst gemeintes „Komm nächste Woche nochmal“.
- „ergebnis“: Termin, Entwurf erlaubt, Nummer bekommen, Wiederkommen, Rausgeschickt, Abgewimmelt (höflich, ohne nächsten Schritt) oder Offen (mit STOPP abgebrochen).
- „teilnoten.einstieg“ meint hier die ersten 10 Sekunden im Laden.
- „tipp_naechstes_mal“: ein besserer Einstieg für die ersten 10 Sekunden in genau diesem Laden, so wie man ihn wirklich sagt.
- „schwerster_einwand“: der Einwand, der ihn am meisten ins Schwimmen gebracht hat, und wie er ihn nächstes Mal beantwortet.
- „verdeckte_infos“: jedes Detail, das sich die KI zur Person ausgedacht hatte (Name, Alter, seit wann es den Laden gibt, Laune, Online-Auftritt, Mitarbeiter, Kunden, was sie wirklich beschäftigt), mit herausgefunden ja oder nein und wie man es hätte herausfinden können.
- Locker formulieren, wie im echten Laden in Rostock.`;

export function personaForFeedback(p) {
  return `# Die Person im Laden (hatte sich die KI ausgedacht, Tim kannte sie nicht)
${p.name}, ${p.alter} Jahre, ${p.rolle} von „${p.laden}“ (${p.geschaeft}) in Rostock-${p.stadtteil}
Typ: ${TYPEN[p.typ].label}
Den Laden gibt es ${p.seit}.
Laune: ${p.laune}
Charakter: ${p.charakter}
Online-Auftritt: ${p.website}
Mitarbeiter: ${p.mitarbeiter}
Kunden: ${p.kunden}
Was sie wirklich beschäftigt: ${p.sorgen}
Naheliegendster Einwand: ${p.einwand}`;
}

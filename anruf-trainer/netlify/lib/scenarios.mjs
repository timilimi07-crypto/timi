// Anruf-Situationen: Wer geht ran, in welcher Lage ist der Inhaber, welche
// Tagesform hat er? Damit nicht jeder Anruf gleich abläuft.
//
// Der Browser schickt nur die Art der Situation und eine Zufallszahl ("seed").
// Alles andere (Laune, Hauptbedenken, wer im Vorzimmer sitzt …) wird hier aus
// dieser Zahl abgeleitet. So bleibt es während eines Anrufs immer gleich und
// lässt sich nicht von außen mit eigenem Text füllen.

export const SCENARIO_TYPES = ["direkt", "vorzimmer", "anrufbeantworter", "zeitpunkt", "nachfass"];

export const SCENARIO_LABEL = {
  direkt: "Inhaber geht selbst ran",
  vorzimmer: "Vorzimmer",
  anrufbeantworter: "Anrufbeantworter",
  zeitpunkt: "Schlechter Zeitpunkt",
  nachfass: "Zweiter Anruf",
};

// Kleiner Zufallsgenerator, der bei gleicher Startzahl immer gleich würfelt.
function random(seed) {
  let a = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) >>> 0; // ähnliche Zahlen gut durchmischen
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (rand, list) => list[Math.floor(rand() * list.length)];

// ---------- Zufall: Tagesform und Hauptbedenken ----------
const LAUNEN = [
  "gut gelaunt, heute läuft alles",
  "etwas gestresst, heute Morgen hat schon ein Kunde gemeckert",
  "müde, es war eine lange Woche",
  "eigentlich neugierig, weil gerade wenig los ist",
  "misstrauisch, weil letzte Woche eine Abzocke am Telefon war (angeblicher Branchenbuch-Eintrag)",
  "abgelenkt, nebenbei passiert gerade etwas im Betrieb",
  "gesprächig, man kommt schnell vom Thema ab",
  "wortkarg, du sagst nur das Nötigste",
];

// kurz: steht in der Auswertung. text: Anweisung für die KI.
const BEDENKEN = [
  { kurz: "die Kosten", text: "die Kosten: Du willst nicht viel Geld ausgeben und fragst früh nach dem Preis" },
  { kurz: "der Aufwand", text: "der Aufwand: Du hast keine Zeit, dich auch noch um eine Website zu kümmern" },
  { kurz: "schlechte Erfahrung mit einem früheren Webdesigner", text: "eine schlechte Erfahrung: Ein Webdesigner hat dich früher schon mal hängen lassen" },
  { kurz: "Zweifel am Nutzen", text: "der Nutzen: Du bezweifelst, dass eine Website überhaupt neue Kunden oder Gäste bringt" },
  { kurz: "Misstrauen gegenüber Fremden am Telefon", text: "Misstrauen: Du kennst die Firma nicht und willst wissen, wer dahintersteckt und ob es seriös ist" },
  { kurz: "Angst vor Abo und laufenden Kosten", text: "laufende Kosten: Du hast Angst vor einem Abo oder Vertrag, aus dem du nicht mehr rauskommst" },
  { kurz: "„Läuft doch über Empfehlungen und Portale“", text: "Mundpropaganda reicht: Deine Kunden oder Gäste kommen über Empfehlung, Stammkunden oder Portale" },
  { kurz: "„Wie finden die Leute die Website überhaupt?“", text: "die Auffindbarkeit: Du fragst, wie die Leute die neue Website überhaupt finden sollen" },
];

const WERBEANRUFE = ["keinen", "schon einen", "schon zwei", "schon drei"];

// ---------- Vorzimmer ----------
// partner: Ehepartner, Stimme immer das andere Geschlecht als der Inhaber.
const VORZIMMER = [
  {
    key: "partner",
    label: { m: "Ehemann", w: "Ehefrau" },
    text: { m: "der Ehemann der Inhaberin, der im Büro mithilft", w: "die Ehefrau des Inhabers, die im Büro mithilft" },
    beschuetzer: "Du schützt deinen Partner vor Zeitfressern, bist aber nicht unfreundlich.",
  },
  {
    key: "buero",
    label: { m: "Büro", w: "Büro" },
    text: { m: "der Mitarbeiter im Büro", w: "die Mitarbeiterin im Büro" },
    beschuetzer: "Du nimmst viele Anrufe entgegen und wimmelst Werbung routiniert ab: „Worum geht's denn?“, „Schicken Sie das per Mail.“",
  },
  {
    key: "azubi",
    label: { m: "Azubi", w: "Aushilfe" },
    text: { m: "der Azubi, der zufällig ans Telefon gegangen ist", w: "die Aushilfe, die zufällig ans Telefon gegangen ist" },
    beschuetzer: "Du bist etwas unsicher am Telefon und weißt nicht genau, ob du stören darfst.",
  },
  {
    key: "kollege",
    label: { m: "Mitarbeiter", w: "Mitarbeiterin" },
    text: { m: "ein Mitarbeiter aus dem Betrieb", w: "eine Mitarbeiterin aus dem Betrieb" },
    beschuetzer: "Du bist hilfsbereit, aber kurz angebunden, weil du selbst zu tun hast.",
  },
];

const CHEF_WEG = [
  "ist unterwegs zu einem Termin und erst morgen wieder da",
  "ist heute nicht im Haus",
  "ist im Urlaub und kommt Anfang nächster Woche wieder",
  "ist gerade außer Haus, kommt aber am Nachmittag zurück",
];

// ---------- Schlechter Zeitpunkt ----------
const SCHLECHTE_MOMENTE = [
  { kurz: "mitten in einer Arbeit, die nicht warten kann", text: "Du bist mitten in einer Arbeit, die du nicht unterbrechen kannst (auf der Leiter, an der Maschine, beim Frühstück für die Gäste)." },
  { kurz: "ein Kunde bzw. Gast stand gerade daneben", text: "Vor dir steht gerade ein Kunde bzw. Gast und wartet." },
  { kurz: "im Auto auf dem Weg zu einem Termin", text: "Du sitzt im Auto, freisprechend, auf dem Weg zu einem Termin, und bist gleich da." },
  { kurz: "gerade war etwas schiefgegangen", text: "Gerade ist etwas schiefgegangen (Lieferung falsch, Wasserschaden, Gast beschwert sich) und du musst dich darum kümmern." },
  { kurz: "wollte gerade in den Feierabend bzw. die Mittagspause", text: "Du bist gerade dabei, Feierabend bzw. Mittagspause zu machen, und willst los." },
];

// ---------- Zweiter Anruf ----------
const NACHFASS_STAND = [
  { kurz: "fand es gut, hatte aber Fragen zu Preis, laufenden Kosten und Aufwand", text: "Du hast dir angeschaut, was dir geschickt wurde, findest es ganz gut, hast aber Fragen: Was kostet das genau, was kommt danach noch an Kosten, wie viel Arbeit hast du damit, wer pflegt die Seite?" },
  { kurz: "hatte es noch gar nicht angeschaut, die Mail war untergegangen", text: "Du hast dir das noch gar nicht angeschaut. Die Mail ist untergegangen, du musst erst mal überlegen, worum es ging." },
  { kurz: "war unsicher und wollte es erst besprechen", text: "Du hast kurz draufgeschaut und bist unsicher. Du willst es dir noch überlegen oder mit deinem Partner bzw. den anderen besprechen." },
  { kurz: "hatte inzwischen ein günstiges Angebot von einem Bekannten", text: "Inzwischen hat dir ein Bekannter angeboten, die Website günstig nebenbei zu machen. Du bist hin- und hergerissen." },
  { kurz: "fand es gut, aber ein Punkt (Farben, Bilder, Texte) gefiel nicht", text: "Du fandest es gut, aber dir gefällt ein Punkt nicht (Farben, Bilder, Texte) und du fragst, ob man das ändern kann." },
];

const DEFAULT_VORGESCHICHTE =
  "Vor etwa einer Woche hat jemand von dieser Webdesign-Firma angerufen. Du hast erlaubt, dass sie dir " +
  "einen kostenlosen Entwurf für eine neue Website schicken. Der Entwurf kam vor ein paar Tagen per Mail.";

// ---------- Prüfen ----------
export function cleanScenario(s) {
  const typ = SCENARIO_TYPES.includes(s?.typ) ? s.typ : "direkt";
  const seed = Number.isInteger(s?.seed) && s.seed >= 0 && s.seed < 2 ** 31 ? s.seed : 1;
  const vorgeschichte = String(s?.vorgeschichte ?? "").trim().slice(0, 700);
  return { typ, seed, vorgeschichte };
}

// Leitet alle Details der Situation aus Typ und Zufallszahl ab.
// profile: das geprüfte Firmenprofil (Stimme, ob eigene Einwände festgelegt sind).
export function buildScenario(scenario, profile) {
  const owner = profile.stimme === "w" ? "w" : "m";
  const rand = random(scenario.seed);
  const details = {
    typ: scenario.typ,
    laune: pick(rand, LAUNEN),
    bedenken: pick(rand, BEDENKEN),
    werbeanrufe: pick(rand, WERBEANRUFE),
  };
  // Hat das Profil eigene Einwände, wird kein zufälliges Hauptbedenken dazugewürfelt.
  if (profile.einwaende) details.bedenken = null;
  // Wer spricht mit welcher Stimme (für die echte Stimme im Browser).
  details.cast = { inhaber: { label: owner === "w" ? "Inhaberin" : "Inhaber", voice: owner } };

  if (scenario.typ === "vorzimmer") {
    const role = pick(rand, VORZIMMER);
    const gender = role.key === "partner" ? (owner === "m" ? "w" : "m") : rand() < 0.5 ? "m" : "w";
    // Gleiches Geschlecht wie der Inhaber: zweite Stimme, damit man sie unterscheiden kann.
    const voice = gender === owner ? `${gender}2` : gender;
    details.vorzimmer = {
      label: role.label[gender],
      text: role.text[gender],
      beschuetzer: role.beschuetzer,
      chefDa: rand() < 0.6,
      chefWeg: pick(rand, CHEF_WEG),
    };
    details.cast.vorzimmer = { label: role.label[gender], voice };
  }
  if (scenario.typ === "zeitpunkt") details.moment = pick(rand, SCHLECHTE_MOMENTE);
  if (scenario.typ === "nachfass") {
    details.stand = pick(rand, NACHFASS_STAND);
    details.vorgeschichte = scenario.vorgeschichte || DEFAULT_VORGESCHICHTE;
  } else if (scenario.vorgeschichte) {
    details.vorgeschichte = scenario.vorgeschichte;
  }
  return details;
}

// Für die Auswertung: Was der Anrufer vorher nicht wusste.
export function backstage(details) {
  const list = [`Stimmung: ${details.laune}.`];
  if (details.bedenken) list.push(`Hauptbedenken: ${details.bedenken.kurz}.`);
  if (details.vorzimmer) {
    list.push(
      details.vorzimmer.chefDa
        ? `Am Telefon war ${details.vorzimmer.text}. Der Chef war da und hätte durchgestellt werden können.`
        : `Am Telefon war ${details.vorzimmer.text}. Der Chef ${details.vorzimmer.chefWeg}.`,
    );
  }
  if (details.moment) list.push(`Lage beim Anruf: ${details.moment.kurz}.`);
  if (details.stand) list.push(`Stand beim zweiten Anruf: ${details.stand.kurz}.`);
  return list;
}

// ---------- Texte für die KI ----------

// Der erste (unsichtbare) Beitrag: Was passiert, wenn das Telefon klingelt.
export function openingCue(details) {
  switch (details.typ) {
    case "vorzimmer":
      return `(Das Telefon klingelt, die Nummer kennst du nicht. Am Apparat ist zuerst nicht der Inhaber, sondern ${details.vorzimmer.text}. Melde dich so, wie man sich in diesem Betrieb am Telefon meldet. Nur die Begrüßung, sonst nichts.)`;
    case "anrufbeantworter":
      return "(Das Telefon klingelt, aber niemand geht ran. Es springt der Anrufbeantworter an. Schreib nur den Ansagetext, den du selbst aufgesprochen hast: ein bis drei Sätze, zum Beispiel mit Firmenname, Bitte um Nachricht und vielleicht Öffnungszeiten. Keine Markierung.)";
    case "nachfass":
      return "(Das Telefon klingelt. Du nimmst ab und meldest dich wie immer. Du weißt noch nicht, wer anruft. Nur die Begrüßung, sonst nichts.)";
    default:
      return "(Das Telefon klingelt, die Nummer kennst du nicht. Du nimmst ab und meldest dich so, wie du dich in deinem Betrieb am Telefon meldest. Nur die Begrüßung, sonst nichts.)";
  }
}

// Zusätzlicher Abschnitt für die Rollenanweisung, je nach Situation.
export function scenarioPrompt(details) {
  const tagesform = `# Deine Tagesform heute
- Stimmung: ${details.laune}. Das färbt dein Verhalten nur leicht; dein Charakter und die Schwierigkeit gehen vor.
${
  details.bedenken
    ? `- Dein Hauptbedenken bei diesem Thema: ${details.bedenken.text}. Bring das im Gespräch irgendwann ins Spiel. Andere Einwände kommen nur, wenn sie wirklich passen; nimm nicht jedes Mal dieselben.\n`
    : ""
}- Werbeanrufe heute: ${details.werbeanrufe}.`;

  let lage = "";
  if (details.typ === "vorzimmer") {
    const v = details.vorzimmer;
    lage = `# Situation: Vorzimmer
Am Telefon ist zuerst ${v.text} (im Folgenden „Vorzimmer“). Du spielst zuerst nur diese Person. ${v.beschuetzer}
${
  v.chefDa
    ? `Der Inhaber ist da, aber beschäftigt. Du stellst nur durch, wenn der Anrufer freundlich und klar sagt, wer er ist und worum es geht, dich ernst nimmt und nicht ausweicht oder herumdruckst. Wer sich als „Kunde“ ausgibt oder lügt, um durchzukommen, fliegt raus. Wenn der Anrufer dich nett fragt, wie der Chef heißt oder wann er gut zu erreichen ist, sagst du es ihm.
Wenn du durchstellst: Sag kurz so etwas wie „Moment, ich verbinde“, schreib dann in eine eigene Zeile genau [UEBERGABE] und direkt danach, wie sich der Inhaber meldet. Ab da spielst du nur noch den Inhaber. Er weiß nur, was das Vorzimmer ihm kurz zugerufen hat (zum Beispiel: „Da ist wer wegen der Website“).`
    : `Der Inhaber ${v.chefWeg}. Du kannst also nicht durchstellen und schreibst niemals [UEBERGABE]. Ein guter Anrufer fragt nach dem Namen des Inhabers, wann er gut zu erreichen ist, und hinterlässt eine kurze, klare Nachricht oder vereinbart einen Rückruf. Das notierst du, wenn er freundlich ist.`
}`;
  } else if (details.typ === "zeitpunkt") {
    lage = `# Situation: Schlechter Zeitpunkt
Der Anruf kommt in einem denkbar schlechten Moment. ${details.moment.text} Pass die Lage an deinen Betrieb an.
Sobald der Anrufer sich vorgestellt hat, machst du klar, dass es gerade überhaupt nicht passt. Ein guter Anrufer respektiert das sofort, fragt in einem Satz, wann es besser passt, und bekommt von dir einen konkreten Zeitpunkt für einen Rückruf. Wer in einem einzigen Satz etwas wirklich Interessantes sagt und höflich um 30 Sekunden bittet, darf ganz kurz weiterreden. Wer einfach weiterredet, als hättest du nichts gesagt, wird abgewürgt.`;
  } else if (details.typ === "nachfass") {
    lage = `# Situation: Zweiter Anruf
Diese Firma hat dich schon einmal angerufen. Was damals passiert ist: ${details.vorgeschichte}
Heute ruft sie zum zweiten Mal an. Du erkennst den Anrufer nicht sofort und musst kurz überlegen, wer das ist.
Dein Stand heute: ${details.stand.text}
Jetzt geht es um die Entscheidung. Typische Fragen: Was kostet das genau? Was kommt danach noch? Wie lange dauert das? Was muss ich selbst machen? Was, wenn mir was nicht gefällt? Du sagst nur zu, wenn der Anrufer deine Fragen klar und ehrlich beantwortet, dich nicht drängt und einen klaren nächsten Schritt vorschlägt.`;
  }
  if (details.vorgeschichte && details.typ !== "nachfass") {
    lage += `${lage ? "\n\n" : ""}# Vorgeschichte
Diese Firma hatte schon einmal Kontakt mit dir: ${details.vorgeschichte}
Du erinnerst dich nur vage daran, bis der Anrufer es erwähnt.`;
  }
  return lage ? `${tagesform}\n\n${lage}` : tagesform;
}

// Welche Endmarkierungen in dieser Situation erlaubt sind (zusätzlich zu den
// Standard-Markierungen).
export function extraEndings(details) {
  const lines = [];
  if (details.typ === "vorzimmer" || details.typ === "zeitpunkt" || details.typ === "nachfass") {
    lines.push("[RUECKRUF] – ein konkreter Zeitpunkt für einen Rückruf wurde vereinbart oder eine klare Nachricht für den Inhaber notiert");
  }
  if (details.typ === "nachfass") {
    lines.push("[AUFTRAG] – du sagst verbindlich zu, dass die Firma deine Website machen soll");
  }
  return lines;
}

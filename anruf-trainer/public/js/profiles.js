// Die fünf Startprofile. Eigene Profile legst du in der App an,
// sie werden im Browser gespeichert (nicht hier).
//
// Felder:
//   name            Name der Firma
//   branche         Branche / Art des Betriebs
//   ort             Ort
//   ansprechpartner Wer ans Telefon geht
//   stimme          "w" oder "m": für die Sprachausgabe
//   problem         Was mit der Website los ist
//   charakter       Wie der Inhaber tickt

export const DEFAULT_PROFILES = [
  {
    id: "pastow",
    name: "Hotel-Pension Pastow",
    branche: "Hotel-Pension mit 15 Zimmern",
    ort: "Pastow bei Rostock",
    ansprechpartner: "die Inhaberin",
    stimme: "w",
    problem:
      "Keine eigene Website. Es gibt nur eine Standard-Vorlage auf einem Tourismusportal. " +
      "Die meisten Gäste buchen über Booking.com, das kostet jedes Mal Provision.",
    charakter:
      "Freundlich, aber gestresst. Macht Rezeption, Frühstück und Büro fast allein und hat kaum Zeit. " +
      "Findet Booking bequem, ärgert sich aber über die Provision.",
  },
  {
    id: "hoehle",
    name: "Tischlerei Steffen Höhle",
    branche: "Tischlerei",
    ort: "Rostock",
    ansprechpartner: "Steffen Höhle, Tischlermeister und Inhaber",
    stimme: "m",
    problem:
      "Besitzt die Domain tischlerei-rostock.de, aber dort ist nur ein leeres Blatt mit einem Smiley zu sehen. " +
      "Eine sehr gute Domain, die nicht genutzt wird.",
    charakter:
      "Wortkarg und kurz angebunden, misstrauisch gegenüber Verkäufern. Steht meist in der Werkstatt. " +
      "Hat schlechte Erfahrungen mit Branchenbuch-Vertretern gemacht. Respektiert Leute, die ehrlich und direkt sind.",
  },
  {
    id: "schekahn",
    name: "Malermeister René Schekahn",
    branche: "Malerbetrieb, kleiner Betrieb",
    ort: "bei Wismar",
    ansprechpartner: "René Schekahn, Malermeister und Inhaber",
    stimme: "m",
    problem:
      "Seine alte Domain ist abgelaufen und zeigt inzwischen einen fremden Fußball-Blog mit Wettwerbung. " +
      "Wer seinen Betrieb im Internet sucht, landet dort.",
    charakter:
      "Bodenständig und eigentlich umgänglich, aber viel auf Baustellen unterwegs. Weiß vermutlich nicht, " +
      "was auf seiner alten Domain inzwischen zu sehen ist. Ist erst ungläubig, dann besorgt, wenn man es ihm sagt.",
  },
  {
    id: "meinert",
    name: "Möbeltischlerei Meinert",
    branche: "Möbeltischlerei, Familienbetrieb in 3. Generation",
    ort: "Rostock",
    ansprechpartner: "Herr Meinert, Tischlermeister und Inhaber",
    stimme: "m",
    problem:
      "Alte Baukasten-Website: veraltetes Design, kleine Bilder, auf dem Handy schlecht lesbar. " +
      "Die Qualität der Möbel kommt dort nicht rüber.",
    charakter:
      "Stolz auf sein Handwerk und die Familientradition. Legt großen Wert auf Qualität und mag nichts Billiges. " +
      "Fragt nach Referenzen und danach, wer genau dahintersteckt.",
  },
  {
    id: "kleineinsel",
    name: "Pension Kleine Insel",
    branche: "Pension, familiengeführt",
    ort: "Usedom",
    ansprechpartner: "eine der Inhaberinnen (die Pension gehört zwei Familien)",
    stimme: "w",
    problem:
      "Keine eigene Website, nur eine Vorlage auf einem Tourismusportal. Gäste finden die Pension kaum direkt.",
    charakter:
      "Nett und gesprächig, entscheidet aber nichts allein: Die Pension gehört zwei Familien, alles wird erst " +
      "abgesprochen. Sagt oft „Da muss ich erst mit den anderen reden“. Ein guter nächster Schritt ist etwas, " +
      "das man den anderen zeigen kann.",
  },
];

export const DIFFICULTIES = {
  leicht: { label: "Leicht", hint: "Offen und interessiert" },
  mittel: { label: "Mittel", hint: "Skeptisch, ein paar Einwände" },
  schwer: { label: "Schwer", hint: "Genervt, will auflegen" },
};

// Anruf-Situationen. "zufall" würfelt bei jedem Anruf eine der ersten vier aus.
export const SITUATIONS = {
  zufall: { label: "Zufall", hint: "Wie im echten Leben: Du weißt vorher nicht, was passiert" },
  direkt: { label: "Chef geht ran", hint: "Der Inhaber nimmt selbst ab" },
  vorzimmer: { label: "Vorzimmer", hint: "Ehefrau, Büro oder Azubi geht ran" },
  zeitpunkt: { label: "Schlechter Zeitpunkt", hint: "Der Inhaber hat gerade gar keine Zeit" },
  anrufbeantworter: { label: "Anrufbeantworter", hint: "Keiner geht ran: Nachricht aufs Band" },
  nachfass: { label: "Zweiter Anruf", hint: "Entwurf ist verschickt, jetzt geht es um den Auftrag" },
};

// Wie oft welche Situation bei "Zufall" vorkommt.
export const RANDOM_WEIGHTS = { direkt: 35, vorzimmer: 25, zeitpunkt: 20, anrufbeantworter: 20 };

---
name: premium-webseite
description: Ablauf für Webseiten, die nicht nach KI aussehen – Vorbild-Seite studieren, Design-Plan mit Freigabe, Bau mit GSAP/Three.js/ThreeUI, Prüfung auf KI-Muster und Handy-Check. Weiß außerdem, welcher von neun kostenlosen Design- und Animations-Skills (Frontend Design, Taste, Impeccable, UI UX Pro Max, GSAP, Emil Kowalski, Three.js, ThreeUI, Meng To) wann hilft und wie man ihn installiert. Nutze diesen Skill immer, wenn Tim eine Webseite, Landingpage oder einen One-Pager bauen, neu gestalten oder hochwertiger machen will, wenn eine Seite "nach KI", "generisch", "billig" oder "wie eine Vorlage" aussieht, wenn er einen Link schickt und sagt "so ähnlich" oder "wie auf der Seite", wenn er Inspiration oder Vorbild-Seiten sucht oder fragt, welche Website-Skills er installieren soll.
---

# Premium-Webseite

Ohne Vorgaben baut Claude die Seite, die jeder bekommt: lila Verlauf, zentrierte Überschrift, drei gleiche Karten. Dagegen helfen drei Dinge: **ein Vorbild**, **ein Plan vor dem Code** und **eine ehrliche Prüfung danach**. Dieser Skill führt durch alle drei.

Antworte Tim auf Deutsch, locker und kurz.

## Zusammenspiel mit Tims anderen Skills

Falls installiert, gelten sie weiter. Dieser Skill ersetzt sie nicht:
- `tims-webseiten-stil`: Aufbau, Kundenmaterial, Rechtliches und Übergabe bei lokalen Geschäften.
- `tims-effekte`: fertige Rezepte für Effekte.
- `agentur`: ganzer Kundenauftrag mit Design-Wettbewerb. Dort liefert dieser Skill Vorbild, Plan-Format und Prüfung für jeden Designer.

Bei Widerspruch gewinnt, was Tim gerade sagt, danach das echte Material des Kunden, danach dieser Skill.

## Ablauf

### 1. Briefing

Du brauchst drei Angaben: **Was** wird angeboten, **wer** soll es kaufen, und **welche Seite** gefällt Tim. Was schon im Gespräch oder in den Kundendaten steht, nicht noch mal fragen.

Fehlt nur das Vorbild, lies `references/inspiration.md` und schlag zwei bis drei passende Seiten mit je einem Satz Begründung vor.

### 2. Vorbild studieren

Öffne die Seite im Browser, scrolle durch und mach Screenshots auf Desktop und Handy. Der HTML-Text allein verrät nichts über Wirkung und Bewegung. Halte fest, was sie hochwertig macht: Schriften, Farben, Abstände, Bewegung.

Übernimm das **Prinzip**, nicht das Ergebnis. „Eine riesige Schrift, sonst fast nichts" ist ein Prinzip. Texte, Bilder, Logo und die unverwechselbare Idee der Seite gehören jemand anderem.

Lässt sich die Seite nicht öffnen, sag das und bitte um Screenshots. Beschreibe sie nicht aus dem Gedächtnis.

### 3. Design-Plan, dann auf das OK warten

Noch kein Code. Eine Richtung zu ändern kostet hier einen Satz, nach dem Bau einen halben Tag. Zeig Tim diesen Plan:

```markdown
## Design-Plan: [Name]
**Idee in einem Satz:** …
**Vom Vorbild übernommen:** … / **Bewusst anders:** …
**Schriften:** [Überschrift] + [Fließtext], je mit Grund
**Farben:** 4–6 Hex-Werte mit Aufgabe (Hintergrund, Text, Akzent …)
**Abschnitte:** 1. [Name] – [Layout in einem Satz] …
**Der EINE besondere Moment:** was passiert, wo, warum es zu diesem Geschäft passt
**Bewegung sonst:** …
**Fehlt noch / Platzhalter:** …
```

Mach vorher den Austausch-Test: Würde der Plan genauso für irgendeine andere Firma passen, ist er noch zu allgemein. Farben und der besondere Moment sollen aus dem Geschäft selbst kommen, also Material, Ort, Handwerk oder Produkt.

Warte danach auf Tims OK. Ausnahme: Er hat ausdrücklich gesagt, dass du durchbauen sollst. Dann zeig den Plan trotzdem und mach weiter.

### 4. Bauen

Welcher Skill welchen Schritt übernimmt, steht unten. Dabei gilt:

- **Echte Bilder oder deutliche Platzhalter**, die man später tauschen kann.
- **Nichts erfinden:** keine Logos, Zahlen, Bewertungen oder Auszeichnungen. Bei echten Kunden ist das peinlich und kann abgemahnt werden.
- **Bewegung nur, wo sie etwas bringt.** Ein starker Moment wirkt, zehn mittlere wirken billig.
- **`prefers-reduced-motion` von Anfang an einbauen.** Wer Bewegung abschaltet, sieht sofort alle Inhalte, ohne Pinning und weiches Scrollen.
- **Handy mitdenken:** Schweres 3D dort verkleinern oder durch ein Standbild ersetzen.
- Schriften und Bibliotheken bei deutschen Kundenseiten lokal einbinden, damit keine Besucherdaten an fremde Server gehen.

### 5. Prüfen und reparieren

1. **KI-Muster suchen.** Wenn `impeccable` verfügbar ist, damit prüfen. Der reine Scan läuft auch ohne Installation: `npx impeccable detect <Datei, Ordner oder URL>` (Exit-Code 2 heißt „Funde", nicht „Absturz"). Über eine URL findet er mehr, etwa schwache Kontraste. Funde beurteilen statt blind umsetzen: Was der freigegebene Plan bewusst so will, bleibt.
2. **Handy (390 px) und Desktop (1440 px):** komplett durchscrollen, Screenshots an mehreren Stellen, keine seitliche Scrollleiste, keine Konsolenfehler.
3. **Reduzierte Bewegung:** noch mal laden mit Playwright `reducedMotion: 'reduce'`. Alles muss sichtbar und bedienbar sein. Hier bleiben gern Texte unsichtbar, weil ihre Einblendung nie startet.
4. **Eigenständig genug?** Neben die Vorbild-Seite legen. Wirkt es wie eine Kopie, ändern. Übernommenen Code oder Material nach Lizenz nennen.

Gefundenes erst beheben, dann Screenshots von Desktop und Handy schicken. Sag dazu, welche Platzhalter noch offen sind, und bitte Tim, die Seite einmal auf seinem echten Handy zu öffnen, denn Ruckeln sieht man auf Screenshots nicht.

Soll nur eine **bestehende Seite** besser werden, beginne mit Schritt 5, nenne die größten Probleme und mach daraus einen kurzen Plan nach Schritt 3.

## Welcher Skill wofür

| Phase | Aufgabe | Skill |
|---|---|---|
| Vor dem Bau | Grundlage für jede Seite | `frontend-design` |
| Vor dem Bau | Gefühl ist klar („ruhig und edel"), Stil noch nicht | `ui-ux-pro-max` |
| Beim Bau | generischen Look gar nicht erst entstehen lassen | `design-taste-frontend` |
| Beim Bau | Text erscheint beim Scrollen, Parallax, fixierte Abschnitte | `gsap-scrolltrigger`, `gsap-timeline`, `gsap-performance` |
| Beim Bau | Buttons, Menüs, kleine Reaktionen | `emil-design-eng` |
| Beim Bau | 3D, Objekte folgen der Maus | `threejs-fundamentals`, `threejs-interaction` |
| Beim Bau | fertiger 3D-Hero oder Hintergrund | ThreeUI (threeui.com) |
| Beim Bau | ein ausgefallener Spezialeffekt | ein einzelner Skill aus MengTo/Skills |
| Nach dem Bau | KI-Muster finden, Feinschliff | `impeccable` |

Nimm nur, was die Seite braucht: meist einer für das Design, einer für die Bewegung und `impeccable` am Ende. Mehrere Design-Skills gleichzeitig geben widersprüchliche Ratschläge. Der freigegebene Plan entscheidet dann.

**Fehlt ein Skill, arbeite trotzdem weiter**, der Ablauf oben funktioniert auch ohne. Weise kurz darauf hin, wenn einer deutlich helfen würde. Installiere erst nach Tims OK, weil das fremder Code ist. Befehle, Umfang und Stolperfallen stehen in `references/skills-installieren.md`.

# Anruf-Trainer

Mit dieser kleinen Web-App übst du Kaltakquise, bevor du echte Firmen anrufst oder besuchst.
Eine KI (Claude) spielt den Inhaber einer Firma. Du sprichst ins Mikrofon, die KI antwortet
mit Stimme. Danach bekommst du eine Auswertung mit Note und Tipps.

Es gibt zwei Arten zu üben (oben auf der Startseite umschalten):

- **📞 Telefon:** Kaltakquise-Anrufe bei Firmen.
- **🚪 Vor Ort im Laden:** Du gehst mit deinem Tablet in einen Laden in Rostock. Die KI denkt sich jedes Mal
  einen neuen Laden und eine neue Person aus und verrät erst in der Auswertung, wie die Person wirklich war.

**Was die App kann:**

- **Firmen auswählen:** sechs fertige Profile und beliebig viele eigene. Das Profil **Paul Althans** ist ein
  ausführliches Drehbuch mit verdeckten Infos, die der Geschäftsführer nur auf gute Fragen verrät.
- **Schwierigkeit wählen:** leicht, mittel oder schwer.
- **Situation wählen:** Inhaber geht selbst ran, Vorzimmer (Ehefrau, Büro, Azubi), schlechter Zeitpunkt,
  Anrufbeantworter oder zweiter Anruf nach dem Entwurf. Bei **Zufall** weißt du vorher nicht, was passiert.
- **Jeder Anruf ist anders:** Der Inhaber hat jedes Mal eine andere Laune und ein anderes Hauptbedenken.
  Wer zu lange am Stück redet, wird unterbrochen.
- **Telefonieren:** Du sprichst ins Mikrofon, der Inhaber antwortet mit einer echt klingenden Stimme
  (ElevenLabs), auf Wunsch mit Telefonklang. Tippen geht auch.
- **Auswertung:** Note von 1 bis 10, was gut lief, Einwände mit besseren Antworten und Beispielsätzen,
  und ob du das Ziel erreicht hast.
- **Verlauf:** Alle Übungsgespräche mit Note werden in deinem Browser gespeichert, mit Fortschritts-Diagramm.
- **Vor Ort im Laden:** echte Szenen mit Körpersprache in Klammern, Störungen durch Kunden, Telefon und Lieferungen,
  verdeckter Typ (freundlich, gestresst oder skeptisch). Mit **STOPP** beendest du das Gespräch.
- **Spickzettel:** Gesprächsleitfaden und Antworten auf die häufigsten Einwände, auch zum Ausdrucken.

---

## Inhalt

1. [Was du brauchst](#1-was-du-brauchst)
2. [Claude-API-Key besorgen](#2-claude-api-key-besorgen)
   und [ElevenLabs-Key für die echte Stimme](#2b-elevenlabs-key-für-die-echte-stimme)
3. [Die App auf deinem Rechner testen](#3-die-app-auf-deinem-rechner-testen)
4. [Die App mit Netlify online stellen](#4-die-app-mit-netlify-online-stellen)
5. [So benutzt du die App](#5-so-benutzt-du-die-app)
6. [Kosten und Sicherheit](#6-kosten-und-sicherheit)
7. [Selbst anpassen](#7-selbst-anpassen)
8. [Wenn etwas nicht klappt](#8-wenn-etwas-nicht-klappt)
9. [Welche Datei macht was?](#9-welche-datei-macht-was)

---

## 1. Was du brauchst

- Am Computer **Google Chrome** (oder Microsoft Edge). Auf dem **iPad** geht Safari, die Spracherkennung läuft dort über ElevenLabs (siehe 2b).
- **Ein Mikrofon**, am besten ein Headset. Dann hört das Mikrofon die Stimme des Inhabers nicht mit.
- **Ein Konto bei der Claude Console** (für den API-Key, siehe Schritt 2).
- **Ein GitHub-Konto** (dort liegt der Code) und **ein kostenloses Netlify-Konto** (dort läuft die App).
- **Node.js**, nur wenn du die App auch auf deinem Rechner testen willst (siehe Schritt 3).

## 2. Claude-API-Key besorgen

Der API-Key ist wie ein Passwort, mit dem die App die KI nutzen darf. Jedes Gespräch kostet
ein paar Cent, die von deinem Guthaben abgebucht werden.

1. Öffne **https://platform.claude.com** und lege ein Konto an (oder melde dich an).
2. Lade unter **Billing** etwas Guthaben auf. 5 bis 10 Dollar reichen für viele Übungsgespräche.
3. **Empfohlen:** Setze unter **Limits** ein monatliches Ausgabenlimit (zum Beispiel 10 Dollar).
   Dann kann nie mehr abgebucht werden, egal was passiert.
4. Gehe zu **API Keys** und klicke auf **Create Key**. Gib ihm einen Namen, zum Beispiel `anruf-trainer`.
5. Kopiere den Key (er beginnt mit `sk-ant-`) und speichere ihn an einem sicheren Ort.
   Er wird nur einmal angezeigt.

> **Wichtig:** Gib den Key nie weiter und schreib ihn nie direkt in den Code.
> Er gehört nur in die Datei `.env` (auf deinem Rechner) und in die Netlify-Einstellungen.

## 2b. ElevenLabs-Key für die echte Stimme

Ohne ElevenLabs spricht der Inhaber mit der eingebauten Browser-Stimme. Die klingt roboterhaft.
Mit ElevenLabs klingt er wie ein echter Mensch.

1. Öffne **https://elevenlabs.io** und lege ein Konto an. Der Gratis-Tarif reicht zum Ausprobieren.
2. Klicke unten links auf dein Profil, dann **API Keys** (oder **Developers → API Keys**), dann **Create API Key**.
   Wenn du Berechtigungen auswählen kannst: **Text to Speech** und **Speech to Text** müssen erlaubt sein
   (Speech to Text braucht die App für die Spracherkennung auf dem iPad, siehe unten).
   Einen schon angelegten Key kannst du dort nachträglich bearbeiten.
3. Kopiere den Key und speichere ihn sicher, genau wie den Claude-Key.

**Wie lange reicht das?** Der Gratis-Tarif hat ungefähr 10.000 Zeichen im Monat. Ein Übungsanruf braucht
etwa 1.000 bis 1.500 Zeichen, also reicht das für ungefähr 6 bis 10 Anrufe. Danach spricht die App automatisch
wieder mit der Browser-Stimme, bis das Guthaben im nächsten Monat wieder da ist. Für mehr Anrufe gibt es den kleinsten
bezahlten Tarif (etwa 5 Dollar im Monat).

**Spracherkennung auf dem iPad und anderen Tablets:** Die eingebaute Spracherkennung von Safari ist unzuverlässig.
Deshalb nimmt die App auf dem Tablet deinen Satz auf, und ElevenLabs („Scribe“) macht daraus Text. Das braucht
denselben Key, verbraucht aber zusätzlich etwas ElevenLabs-Guthaben (nach Länge der Aufnahme). Am Computer mit
Chrome erkennt weiter Chrome selbst, kostenlos. Im Gespräch kannst du unter **Einstellungen → Erkennung** auch fest
„Browser“ oder „ElevenLabs“ wählen. Modell ändern (optional): `ELEVENLABS_STT_MODEL` (Standard `scribe_v2`).

**Andere Stimmen wählen (optional):** Die App nutzt zwei Standard-Stimmen von ElevenLabs (eine männliche, eine weibliche).
Du kannst in ElevenLabs unter **Voices** eine andere Stimme suchen, zum Beispiel mit dem Filter **Sprache: Deutsch**.
Kopiere die **Voice ID** und trage sie in Netlify als `ELEVENLABS_VOICE_MALE` oder `ELEVENLABS_VOICE_FEMALE` ein
(siehe 4.2). Für das Vorzimmer gibt es eine zweite Männer- und eine zweite Frauenstimme, damit man es vom Chef
unterscheiden kann: `ELEVENLABS_VOICE_MALE2` und `ELEVENLABS_VOICE_FEMALE2`. Je nach Tarif sind Stimmen aus der Voice Library erst nutzbar, wenn du sie zu „My Voices“ hinzufügst.

**Modell (optional):** Standard ist `eleven_multilingual_v2`, das natürlichste Modell. Mit
`ELEVENLABS_MODEL=eleven_flash_v2_5` antwortet die Stimme schneller und verbraucht etwa halb so viel Guthaben,
klingt aber etwas weniger natürlich.

## 3. Die App auf deinem Rechner testen

Dieser Schritt ist freiwillig. Du kannst auch direkt mit Schritt 4 weitermachen.

1. **Node.js installieren:** Lade auf **https://nodejs.org** die Version „LTS“ herunter und installiere sie.
2. **Code herunterladen:** Lade das Repository von GitHub herunter (grüner Knopf **Code**, dann **Download ZIP**)
   und entpacke es. Oder, wenn du Git kennst: `git clone` und auf den richtigen Branch wechseln.
3. **Terminal öffnen** (Mac: Programm „Terminal“; Windows: „Eingabeaufforderung“ oder „PowerShell“)
   und in den Ordner `anruf-trainer` wechseln, zum Beispiel:
   ```
   cd Downloads/timi/anruf-trainer
   ```
4. **Pakete installieren** (einmalig):
   ```
   npm install
   ```
5. **Datei `.env` anlegen:** Kopiere die Datei `.env.example` und nenne die Kopie `.env`.
   Öffne sie mit einem Texteditor und trage deinen API-Key und ein Passwort deiner Wahl ein:
   ```
   ANTHROPIC_API_KEY=sk-ant-dein-key
   APP_PASSWORD=dein-passwort
   ELEVENLABS_API_KEY=dein-elevenlabs-key
   ```
   Die Datei `.env` wird **nicht** zu GitHub hochgeladen. Dafür sorgt die Datei `.gitignore`.
6. **App starten:**
   ```
   npm run dev
   ```
7. Öffne in Chrome **http://localhost:8888**, gib dein Passwort ein und erlaube das Mikrofon, wenn Chrome fragt.

Zum Beenden drückst du im Terminal `Strg + C`.

## 4. Die App mit Netlify online stellen

Netlify holt sich den Code von GitHub und stellt die App ins Internet. Bei jeder Änderung auf GitHub
aktualisiert Netlify die App automatisch.

### 4.1 Netlify mit GitHub verbinden

1. Öffne **https://app.netlify.com** und melde dich mit **GitHub** an.
2. Klicke auf **Add new project** (manchmal heißt es **Add new site**), dann **Import an existing project**.
3. Wähle **GitHub** und erlaube Netlify den Zugriff auf das Repository `timi`.
4. Wähle das Repository **timi** aus.
5. Trage diese Einstellungen ein:
   - **Branch to deploy:** der Branch, auf dem die App liegt (zum Beispiel `master`, wenn der Code dort gelandet ist).
   - **Base directory:** `anruf-trainer` ← **wichtig**, weil im Repository noch andere Projekte liegen.
   - **Build command** und **Publish directory:** leer lassen. Netlify liest sie aus der Datei `netlify.toml`.
6. Trage **vor** dem ersten Veröffentlichen die Umgebungsvariablen ein
   (auf derselben Seite unter **Add environment variables**, oder danach wie in 4.2 beschrieben).
7. Klicke auf **Deploy**.

### 4.2 API-Key und Passwort in Netlify eintragen

1. Öffne in Netlify dein Projekt.
2. Gehe zu **Project configuration** (manchmal **Site configuration**), dann **Environment variables**.
3. Klicke auf **Add a variable** und lege diese Variablen an:

   | Key                  | Value                            |
   | -------------------- | -------------------------------- |
   | `ANTHROPIC_API_KEY`  | dein Claude-API-Key (`sk-ant-…`) |
   | `APP_PASSWORD`       | das Passwort für die App         |
   | `ELEVENLABS_API_KEY` | dein ElevenLabs-Key (für die echte Stimme) |

   Optional, nur wenn du andere Stimmen oder ein anderes Modell willst (siehe 2b):
   `ELEVENLABS_VOICE_MALE`, `ELEVENLABS_VOICE_FEMALE`, `ELEVENLABS_VOICE_MALE2`, `ELEVENLABS_VOICE_FEMALE2`, `ELEVENLABS_MODEL`.

   Wenn Netlify nach dem **Scope** fragt, muss mindestens **Functions** ausgewählt sein.
   Wenn du gefragt wirst, ob der Wert geheim ist („Contains secret values“), wähle **Ja**.
4. **Neu veröffentlichen:** Neue oder geänderte Variablen gelten erst nach einem neuen Deploy.
   Gehe zu **Deploys**, dann **Trigger deploy** und **Deploy project**.

### 4.3 Adresse aufrufen

Netlify zeigt dir oben die Adresse, zum Beispiel `https://irgendwas-123.netlify.app`.
Unter **Project configuration → Change project name** kannst du einen besseren Namen wählen,
zum Beispiel `mein-anruf-trainer`. Dann heißt die Adresse `https://mein-anruf-trainer.netlify.app`.

Öffne die Adresse in Chrome, gib das Passwort ein und los geht's.
Die Adresse funktioniert auch für deine Familie: Gib ihnen einfach Link und Passwort.

## 5. So benutzt du die App

> **Auf dem iPad:** Öffne die Netlify-Adresse in **Safari**. Beim ersten Anruf fragt Safari nach dem Mikrofon:
> **Erlauben** tippen.
> Sprich wie am Computer. Wenn du kurz still bist, wird dein Satz abgeschickt, danach dauert es etwa eine Sekunde,
> bis er erkannt ist. Die Einstellungen (Stimme, Telefonklang …) sind hochkant unter **Einstellungen** zugeklappt.

1. **Anmelden** mit dem Passwort. Der Browser merkt es sich, bis du auf **Abmelden** klickst.
2. **Schwierigkeit und Situation wählen** und bei einer Firma auf **Anrufen** klicken.
3. Es **klingelt**, dann meldet sich der Inhaber, jemand aus dem Vorzimmer oder der Anrufbeantworter.
4. **Sprechen:** Nach jeder Antwort hört die App automatisch zu (der Mikrofon-Knopf wird rot).
   Sprich deinen Satz. Wenn du kurz still bist, wird er abgeschickt. Mit einem Klick auf den roten Knopf
   schickst du sofort ab. Spricht der Inhaber gerade, unterbricht ein Klick ihn.
   **Tippen** geht jederzeit unten im Textfeld.
5. **Ende:** Der Inhaber kann auflegen, einen Termin zusagen, einen Entwurf erlauben, um ein Angebot bitten
   oder einen Rückruf vereinbaren. Du kannst auch selbst auf **Auflegen & auswerten** klicken.
6. **Auswertung lesen:** Note, was gut lief, Einwände mit besseren Antworten und ein Einstiegssatz für das nächste Mal.
   Unter **Hinter den Kulissen** steht, wie der Inhaber heute drauf war und was ihn eigentlich gestört hat.
   Nach einem Entwurf, Angebot, Rückruf oder einer Nachricht auf dem Band kannst du direkt den **zweiten Anruf üben**.
7. Unter **Verlauf** siehst du alle Gespräche und deinen Fortschritt.
   Unter **Spickzettel** findest du den Leitfaden fürs echte Telefonat.

**Die Situationen:**
- **Chef geht ran:** der normale Anruf.
- **Vorzimmer:** Erst geht die Ehefrau, das Büro oder der Azubi ran. Sei freundlich und ehrlich, dann wirst du
  durchgestellt. Manchmal ist der Chef nicht da: Dann frag, wann er gut zu erreichen ist, und hinterlass eine Nachricht.
- **Schlechter Zeitpunkt:** Der Inhaber hat gerade überhaupt keine Zeit. Ziel: das respektieren und einen Rückruf vereinbaren.
- **Anrufbeantworter:** Nach dem Piepton sprichst du deine Nachricht. Wenn du etwa 4 Sekunden still bist oder
  aufs Mikrofon klickst, ist sie fertig.
- **Zweiter Anruf:** Der Entwurf ist verschickt. Jetzt kommen Fragen zu Preis und Ablauf, und es geht um den Auftrag.
- **Zufall:** Die App würfelt zwischen den ersten vier aus.
- **Unterbrechen:** Redest du zu lange am Stück (leicht etwa 90, mittel 65, schwer 45 Wörter), fällt dir der Inhaber
  ins Wort. Das passiert nur beim Sprechen, nicht beim Tippen.

**Vor Ort im Laden:**
1. Oben auf der Startseite auf **🚪 Vor Ort im Laden** umschalten und **Laden betreten** klicken.
2. Das Türglöckchen bimmelt, und du siehst die Szene: welcher Laden, wer hinter der Theke steht, was gerade los ist.
   Das Ladenschild siehst du, den Namen der Person und wie sie drauf ist nicht.
3. **Du fängst an.** Sprich wie im echten Laden. Handlungen schreibst du in Klammern, z. B. *(zeigt das Tablet)*,
   oder du nimmst die Knöpfe unter dem Chat: **Tablet zeigen**, **Warten**, **Karte geben**. Was im Textfeld steht,
   wird mit der Handlung zusammen abgeschickt.
4. Die Person antwortet kurz und gesprochen. Was sie tut, steht in Klammern und wird nicht vorgelesen.
   Es kommen echte Störungen: Kunden, Telefon, Lieferung. Wer drängelt oder zu lange redet, fliegt raus.
5. **Ende:** Die Person kann dich rausschicken, einen Termin ausmachen, deine Nummer nehmen, dich nächste Woche
   wiederkommen lassen oder einen Entwurf sehen wollen. Du beendest selbst mit **STOPP** (sagen, tippen oder Knopf).
6. **Auswertung:** Note und Ergebnis, was gut war (mit deinen Sätzen), deine größten Fehler mit besserem Satz,
   ein besserer Einstieg für die ersten 10 Sekunden, der Einwand, der dich am meisten ins Schwimmen gebracht hat,
   und **So war die Person wirklich**: Name, Alter, seit wann es den Laden gibt, Laune, Online-Auftritt …
   mit dem, was du davon hättest herausfinden können.
7. **Gleichen Laden nochmal** übt dieselbe Person noch einmal, **Neuer Laden** denkt sich einen neuen aus.

**Tipps:**
- Unter dem Mikrofon steht die **Stimme** auf „echt (ElevenLabs)“. Dort kannst du auch eine Browser-Stimme
  wählen, falls dein ElevenLabs-Guthaben aufgebraucht ist.
- **Telefonklang** macht die Stimme dumpfer, wie durch einen Telefonhörer. Das wirkt oft echter.
  Ausschalten, wenn du den Inhaber schlecht verstehst.
- Mit **Eigene Firma anlegen** übst du einen echten Anruf, bevor du ihn machst. Beschreib das Problem der Website
  und den Charakter des Inhabers möglichst genau.
  Unter **Ausführliches Szenario** kannst du ein ganzes Drehbuch hinterlegen: Begrüßung, Fakten, verdeckte Infos,
  Einwände, wie er reagiert und ein eigenes Ziel. Die Auswertung zeigt dann Teilnoten (Einstieg, Bedarfsanalyse,
  Einwandbehandlung, Nutzen, Abschluss), deine größten Fehler mit Zitat und welche verdeckten Infos du herausbekommen hast.
- Verlauf und eigene Profile liegen nur in **diesem** Browser auf **diesem** Gerät.
  Ein anderes Familienmitglied auf einem anderen Laptop hat seinen eigenen Verlauf.

## 6. Kosten und Sicherheit

**Kosten:**
- **Netlify:** Der Gratis-Tarif reicht für diese App locker. Sie braucht keine Datenbank und keinen eigenen Server.
- **Claude API:** Ein Übungsgespräch mit Auswertung kostet ungefähr 5 bis 15 Cent, je nach Länge.
  Den aktuellen Verbrauch siehst du in der Claude Console unter **Usage**.
- **ElevenLabs:** Gratis für etwa 6 bis 10 Anrufe im Monat (siehe 2b). Den Verbrauch siehst du in ElevenLabs
  unter deinem Profil. Ist das Guthaben weg, spricht die App mit der Browser-Stimme, es entstehen keine Extrakosten.

**Schutz vor fremder Nutzung:**
- Die KI-Funktionen (Gespräch und Auswertung) funktionieren **nur mit dem richtigen Passwort**.
  Das Passwort wird bei jeder Anfrage auf dem Server geprüft. Ohne Passwort entstehen keine Kosten.
- Die Seiten selbst (auch der Spickzettel) kann jeder sehen, der die Adresse kennt. Sie enthalten aber nichts Geheimes.
- Die API-Keys (Claude und ElevenLabs) liegen nur bei Netlify und werden **nie** an den Browser geschickt.
- Die Antworten sind begrenzt: Der Inhaber antwortet kurz (höchstens etwa 300 Tokens), ein Gespräch darf
  höchstens 60 Beiträge haben, und jeder Beitrag höchstens 1500 Zeichen.
- Wähle ein Passwort, das man nicht erraten kann, und setze in der Claude Console ein **Ausgabenlimit** (siehe Schritt 2).
- Wenn das Passwort in falsche Hände gerät: in Netlify ändern und neu deployen (siehe 4.2).

**Hinweis zum Datenschutz:** Was du im Gespräch sagst, wird zur Auswertung an Claude (Anthropic) geschickt,
und die Antworten des Inhabers gehen zum Vorlesen an ElevenLabs.
Gib im Training also keine echten Kundendaten ein, die dort nicht hingehören.

## 7. Selbst anpassen

| Was du ändern willst | Datei |
| --- | --- |
| Die Startprofile (auch das ausführliche Althans-Szenario) | `public/js/profiles.js` |
| Wie sich der Inhaber verhält, die Schwierigkeitsstufen, wie streng die Auswertung ist | `netlify/lib/prompts.mjs` |
| Situationen, Launen, Hauptbedenken, wer im Vorzimmer sitzt | `netlify/lib/scenarios.mjs` |
| Vor Ort: welche Läden, Stadtteile, Typen, wie sich die Person verhält | `netlify/lib/vorort.mjs` |
| Wie oft welche Situation bei „Zufall“ kommt | `public/js/profiles.js` (`RANDOM_WEIGHTS`) |
| Ab wie vielen Wörtern du unterbrochen wirst | `public/js/app.js` (oben, `CUT_WORDS`) |
| Modell, Antwortlänge, Grenzen gegen Missbrauch | `netlify/lib/shared.mjs` (oben, `MODEL` und `LIMITS`) |
| Spickzettel | `public/spickzettel.html` |
| Farben und Aussehen | `public/style.css` (oben, die Farben unter `:root`) |
| Wie lange du schweigen musst, bis abgeschickt wird | `public/js/speech.js` (`SILENCE_MS`, in Millisekunden) |

Nach einer Änderung: lokal mit `npm run dev` testen, dann zu GitHub hochladen. Netlify veröffentlicht automatisch.

## 8. Wenn etwas nicht klappt

| Problem | Lösung |
| --- | --- |
| „Falsches Passwort“ | Stimmt das Passwort mit `APP_PASSWORD` in Netlify überein? Nach einer Änderung neu deployen. |
| „Kein APP_PASSWORD / kein ANTHROPIC_API_KEY eingetragen“ | Variablen in Netlify eintragen (4.2) und **neu deployen**. Lokal: Datei `.env` prüfen. |
| „Der Claude-API-Key ist ungültig“ | Key in der Claude Console prüfen, gegebenenfalls einen neuen anlegen und in Netlify ersetzen. |
| „Claude API Fehler“ | Kurz warten und nochmal versuchen. Wenn es bleibt: Guthaben in der Claude Console prüfen. |
| Mikrofon-Knopf ist grau | Dieser Browser kann weder selbst erkennen noch aufnehmen. Nimm Chrome (Computer) oder Safari (iPad), oder tippe. |
| iPad: „Mikrofon ist blockiert“ | In Safari oben links auf **aA** tippen → **Website-Einstellungen** → **Mikrofon: Erlauben**. Seite neu laden. |
| iPad: „Dein ElevenLabs-Key darf keine Spracherkennung“ | Bei ElevenLabs unter **API Keys** deinen Key bearbeiten und **Speech to Text** erlauben. |
| iPad: Die App hört nicht auf zuzuhören | Es ist zu laut im Raum. Tipp aufs Mikrofon, dann wird sofort abgeschickt. |
| „Mikrofon ist blockiert“ | In Chrome links neben der Adresse auf das Symbol klicken und **Mikrofon: Zulassen** wählen. Seite neu laden. |
| „Die Spracherkennung braucht Internet“ | Chrome schickt die Sprache zur Erkennung an Google. Ohne Internet klappt nur Tippen. |
| Der Inhaber spricht nicht | Haken bei **Inhaber spricht laut** prüfen, Lautstärke prüfen, eine andere Stimme wählen. |
| Die Stimme klingt roboterhaft | Die echte Stimme ist nicht aktiv. Unter dem Mikrofon steht dann ein gelber Hinweis mit dem Grund. Meist fehlt `ELEVENLABS_API_KEY` in Netlify (danach neu deployen) oder das Guthaben ist aufgebraucht. |
| „ElevenLabs blockiert das Gratis-Konto …“ | ElevenLabs sperrt Gratis-Konten manchmal, wenn die Anfragen von einem Server kommen (wie bei Netlify). Dann hilft nur der kleinste bezahlte Tarif. |
| „Die eingestellte ElevenLabs-Stimme gibt es nicht“ | Die Voice ID in `ELEVENLABS_VOICE_MALE` / `_FEMALE` prüfen oder die Variable löschen (dann gilt die Standard-Stimme). |
| Die Stimme antwortet etwas verzögert | Das ist die Zeit, die ElevenLabs zum Erzeugen braucht. Schneller wird es mit `ELEVENLABS_MODEL=eleven_flash_v2_5`. |
| Die App hört ihre eigene Stimme | Headset benutzen oder **Automatisch zuhören** ausschalten und den Knopf selbst drücken. |
| Die App schickt zu früh ab | In `public/js/speech.js` den Wert `SILENCE_MS` erhöhen, zum Beispiel auf `2500`. |
| Netlify zeigt „Page not found“ | **Base directory** muss `anruf-trainer` sein (Project configuration → Build & deploy). |
| Fehler in den Functions ansehen | In Netlify: **Logs → Functions**, dann `chat` oder `feedback` wählen. |

## 9. Welche Datei macht was?

```
anruf-trainer/
├── public/                 Alles, was der Browser anzeigt
│   ├── index.html          Die App (Anmeldung, Firmen, Gespräch, Auswertung, Verlauf)
│   ├── spickzettel.html    Der Spickzettel
│   ├── style.css           Das Aussehen
│   └── js/
│       ├── app.js          Ablauf der App
│       ├── profiles.js     Die Startprofile
│       ├── speech.js       Mikrofon, Stimme, Telefonklang, Freizeichen
│       ├── api.js          Verbindung zum Server
│       ├── storage.js      Speichern im Browser (Verlauf, eigene Profile)
│       └── ui.js           Anzeige der Auswertung und kleine Helfer
├── netlify/
│   ├── functions/          Das Backend: läuft bei Netlify, nicht im Browser
│   │   ├── login.mjs       Prüft das Passwort
│   │   ├── chat.mjs        Holt die nächste Antwort des Inhabers von Claude
│   │   ├── feedback.mjs    Holt die Auswertung von Claude
│   │   ├── tts.mjs         Holt die echte Stimme von ElevenLabs
│   │   └── stt.mjs         Spracherkennung fürs Tablet (ElevenLabs)
│   └── lib/
│       ├── prompts.mjs     Die Anweisungen an die KI
│       ├── scenarios.mjs   Situationen und Zufall (Laune, Vorzimmer …)
│       ├── vorort.mjs      Modus „Vor Ort im Laden“ (Laden und Person ausdenken)
│       └── shared.mjs      Passwortprüfung, Grenzen, Fehlermeldungen
├── dev-server.mjs          Nur zum lokalen Testen (npm run dev)
├── netlify.toml            Einstellungen für Netlify
├── package.json            Liste der benötigten Pakete
├── .env.example            Vorlage für die Datei .env
└── .gitignore              Sorgt dafür, dass .env nicht hochgeladen wird
```

Die App benutzt das Modell **Claude Sonnet 5.5** (`claude-sonnet-5-5`). Falls Claude eine Antwort aus
Sicherheitsgründen ablehnt, springt automatisch ein Ersatzmodell ein (Funktion „server-side fallback“).
Bei einem Übungs-Telefonat passiert das praktisch nie.

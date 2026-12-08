# Anruf-Trainer

Mit dieser kleinen Web-App übst du Kaltakquise-Anrufe, bevor du echte Firmen anrufst.
Eine KI (Claude) spielt den Inhaber einer Firma. Du sprichst ins Mikrofon, die KI antwortet
mit Stimme, wie am Telefon. Danach bekommst du eine Auswertung mit Note und Tipps.

**Was die App kann:**

- **Firmen auswählen:** fünf fertige Profile und beliebig viele eigene.
- **Schwierigkeit wählen:** leicht, mittel oder schwer.
- **Telefonieren:** Du sprichst ins Mikrofon, der Inhaber antwortet mit Stimme. Tippen geht auch.
- **Auswertung:** Note von 1 bis 10, was gut lief, Einwände mit besseren Antworten und Beispielsätzen,
  und ob du das Ziel erreicht hast.
- **Verlauf:** Alle Übungsgespräche mit Note werden in deinem Browser gespeichert, mit Fortschritts-Diagramm.
- **Spickzettel:** Gesprächsleitfaden und Antworten auf die häufigsten Einwände, auch zum Ausdrucken.

---

## Inhalt

1. [Was du brauchst](#1-was-du-brauchst)
2. [Claude-API-Key besorgen](#2-claude-api-key-besorgen)
3. [Die App auf deinem Rechner testen](#3-die-app-auf-deinem-rechner-testen)
4. [Die App mit Netlify online stellen](#4-die-app-mit-netlify-online-stellen)
5. [So benutzt du die App](#5-so-benutzt-du-die-app)
6. [Kosten und Sicherheit](#6-kosten-und-sicherheit)
7. [Selbst anpassen](#7-selbst-anpassen)
8. [Wenn etwas nicht klappt](#8-wenn-etwas-nicht-klappt)
9. [Welche Datei macht was?](#9-welche-datei-macht-was)

---

## 1. Was du brauchst

- **Google Chrome** (oder Microsoft Edge). Die Spracherkennung funktioniert nur in diesen Browsern zuverlässig.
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
6. Trage **vor** dem ersten Veröffentlichen die beiden Umgebungsvariablen ein
   (auf derselben Seite unter **Add environment variables**, oder danach wie in 4.2 beschrieben).
7. Klicke auf **Deploy**.

### 4.2 API-Key und Passwort in Netlify eintragen

1. Öffne in Netlify dein Projekt.
2. Gehe zu **Project configuration** (manchmal **Site configuration**), dann **Environment variables**.
3. Klicke auf **Add a variable** und lege diese zwei Variablen an:

   | Key                 | Value                          |
   | ------------------- | ------------------------------ |
   | `ANTHROPIC_API_KEY` | dein Claude-API-Key (`sk-ant-…`) |
   | `APP_PASSWORD`      | das Passwort für die App       |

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

1. **Anmelden** mit dem Passwort. Der Browser merkt es sich, bis du auf **Abmelden** klickst.
2. **Schwierigkeit wählen** (leicht, mittel, schwer) und bei einer Firma auf **Anrufen** klicken.
3. Es **klingelt**, dann meldet sich der Inhaber.
4. **Sprechen:** Nach jeder Antwort hört die App automatisch zu (der Mikrofon-Knopf wird rot).
   Sprich deinen Satz. Wenn du kurz still bist, wird er abgeschickt. Mit einem Klick auf den roten Knopf
   schickst du sofort ab. Spricht der Inhaber gerade, unterbricht ein Klick ihn.
   **Tippen** geht jederzeit unten im Textfeld.
5. **Ende:** Der Inhaber kann auflegen, einen Termin zusagen, einen Entwurf erlauben oder um ein Angebot bitten.
   Du kannst auch selbst auf **Auflegen & auswerten** klicken.
6. **Auswertung lesen:** Note, was gut lief, Einwände mit besseren Antworten und ein Einstiegssatz für das nächste Mal.
7. Unter **Verlauf** siehst du alle Gespräche und deinen Fortschritt.
   Unter **Spickzettel** findest du den Leitfaden fürs echte Telefonat.

**Tipps:**
- Unter dem Mikrofon kannst du die **Stimme** des Inhabers wählen. Die Auswahl hängt von deinem Computer ab.
  In Chrome klingen die Stimmen „Google Deutsch“ und unter Windows „Microsoft Katja“ oder „Microsoft Conrad“ gut.
- Mit **Eigene Firma anlegen** übst du einen echten Anruf, bevor du ihn machst. Beschreib das Problem der Website
  und den Charakter des Inhabers möglichst genau.
- Verlauf und eigene Profile liegen nur in **diesem** Browser auf **diesem** Gerät.
  Ein anderes Familienmitglied auf einem anderen Laptop hat seinen eigenen Verlauf.

## 6. Kosten und Sicherheit

**Kosten:**
- **Netlify:** Der Gratis-Tarif reicht für diese App locker. Sie braucht keine Datenbank und keinen eigenen Server.
- **Claude API:** Ein Übungsgespräch mit Auswertung kostet ungefähr 5 bis 15 Cent, je nach Länge.
  Den aktuellen Verbrauch siehst du in der Claude Console unter **Usage**.

**Schutz vor fremder Nutzung:**
- Die KI-Funktionen (Gespräch und Auswertung) funktionieren **nur mit dem richtigen Passwort**.
  Das Passwort wird bei jeder Anfrage auf dem Server geprüft. Ohne Passwort entstehen keine Kosten.
- Die Seiten selbst (auch der Spickzettel) kann jeder sehen, der die Adresse kennt. Sie enthalten aber nichts Geheimes.
- Der API-Key liegt nur bei Netlify und wird **nie** an den Browser geschickt.
- Die Antworten sind begrenzt: Der Inhaber antwortet kurz (höchstens etwa 300 Tokens), ein Gespräch darf
  höchstens 60 Beiträge haben, und jeder Beitrag höchstens 1500 Zeichen.
- Wähle ein Passwort, das man nicht erraten kann, und setze in der Claude Console ein **Ausgabenlimit** (siehe Schritt 2).
- Wenn das Passwort in falsche Hände gerät: in Netlify ändern und neu deployen (siehe 4.2).

**Hinweis zum Datenschutz:** Was du im Gespräch sagst, wird zur Auswertung an Claude (Anthropic) geschickt.
Gib im Training also keine echten Kundendaten ein, die dort nicht hingehören.

## 7. Selbst anpassen

| Was du ändern willst | Datei |
| --- | --- |
| Die fünf Startprofile | `public/js/profiles.js` |
| Wie sich der Inhaber verhält, die Schwierigkeitsstufen, wie streng die Auswertung ist | `netlify/lib/prompts.mjs` |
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
| Mikrofon-Knopf ist grau | Spracherkennung gibt es nur in Chrome und Edge. In anderen Browsern kannst du tippen. |
| „Mikrofon ist blockiert“ | In Chrome links neben der Adresse auf das Symbol klicken und **Mikrofon: Zulassen** wählen. Seite neu laden. |
| „Die Spracherkennung braucht Internet“ | Chrome schickt die Sprache zur Erkennung an Google. Ohne Internet klappt nur Tippen. |
| Der Inhaber spricht nicht | Haken bei **Inhaber spricht laut** prüfen, Lautstärke prüfen, eine andere Stimme wählen. |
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
│       ├── profiles.js     Die fünf Startprofile
│       ├── speech.js       Mikrofon, Stimme, Freizeichen
│       ├── api.js          Verbindung zum Server
│       ├── storage.js      Speichern im Browser (Verlauf, eigene Profile)
│       └── ui.js           Anzeige der Auswertung und kleine Helfer
├── netlify/
│   ├── functions/          Das Backend: läuft bei Netlify, nicht im Browser
│   │   ├── login.mjs       Prüft das Passwort
│   │   ├── chat.mjs        Holt die nächste Antwort des Inhabers von Claude
│   │   └── feedback.mjs    Holt die Auswertung von Claude
│   └── lib/
│       ├── prompts.mjs     Die Anweisungen an die KI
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

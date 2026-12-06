# 🎪 Spiegelkabinett – Roblox-Horrorspiel

Ein Horrorspiel für Roblox: Du und dein Kumpel werdet in ein **riesiges Zirkus-Spiegellabyrinth** teleportiert.
Irgendwo ist der **Ausgang**. Nach **10 Sekunden** zerbrechen die ersten Spiegel und **Monster mit riesigem Maul
und großen weißen Zähnen** kriechen heraus. Sie sind **ein kleines bisschen schneller als du**. Lauf!

Die komplette Map (Lobby-Zirkuszelt, Labyrinth, Monster, Menüs) wird **automatisch per Skript gebaut** –
du musst nichts von Hand bauen.

---

## So läuft das Spiel ab

### 1. Die Lobby (Zirkuszelt)
- Du spawnst in einem großen rot-weißen **Zirkuszelt** mit Manege, Tribünen, Lichterketten und einem riesigen
  Deko-Spiegel in der Mitte.
- In der Manege leuchten **4 Kreise**. Läufst du als Erster in einen Kreis, öffnet sich das Menü **„Runde erstellen“**:
  - **Map:** Spiegelkabinett
  - **Spieleranzahl:** 1 (Singleplayer), 2 (mit Kumpel), 3 oder 4
  - **Schwierigkeit:** Einfach, Normal oder Albtraum
- Über dem Kreis steht dann z. B. `Spiegelkabinett · Albtraum – Spieler 1/2 · warte auf Mitspieler`.
- Dein Kumpel läuft **in denselben Kreis**. Sobald genug Spieler drin sind, startet ein Countdown (5 Sekunden,
  allein 3 Sekunden) und ihr werdet **zusammen ins Labyrinth teleportiert**.
- Wer den Kreis verlässt, bricht ab. Mehrere Gruppen können gleichzeitig spielen – jede bekommt ihr eigenes Labyrinth.

### 2. Das Spiegellabyrinth
- Wände aus **Spiegeln** mit goldenen Säulen, Schachbrett-Boden, rot-weiß gestreifte Zeltdecke,
  flackernde Glühbirnen, Luftballons, Zirkuskisten, gruselige Puppenköpfe und blutrote Schmierereien
  („DREH DICH NICHT UM“, „HAHAHA“ …).
- Jeder Spieler hat eine **Taschenlampe**. Es ist dunkel und neblig.
- Jedes Mal wird ein **neues, zufälliges Labyrinth** erzeugt. Der Ausgang liegt immer am weitesten vom Start entfernt.
- Oben siehst du Schwierigkeit und Zeit, in der Mitte den Countdown **„Die Spiegel erwachen in 10 …“**.

### 3. Die Monster
- Nach 10 Sekunden färbt sich ein Spiegel rot, bekommt Risse, **zerspringt** – und ein Monster kriecht heraus.
- Aussehen: dürrer schwarzer Körper, Zirkus-Halskrause, lange Arme mit Krallen, roten Leuchtaugen und ein
  **riesiges Maul mit großen weißen Zähnen**, das beim Jagen auf- und zuschnappt.
- Monster **streifen herum**, bis sie dich **wittern** – dann jagen sie dich durch die Gänge.
  Sie sind nur **ein bisschen schneller** als du (Spieler 16, Monster 17 / 18 / 19).
- Kommt ein Monster näher, wird der **Bildschirmrand rot** und die Kamera zittert.
- Mit der Zeit zerbrechen **weitere Spiegel** und es kommen mehr Monster.
- Wirst du erwischt: **Jumpscare** (Kamera direkt ins Maul) – du bist raus und landest wieder in der Lobby.

### 4. Gewinnen & Verlieren
- Erreicht **einer** aus der Gruppe den grün leuchtenden **AUSGANG**, hat die ganze Gruppe gewonnen: **„ENTKOMMEN!“**
  mit Zeit, danach geht's zurück in die Lobby.
- Werden **alle** gefressen: **„GEFRESSEN …“**.

### Schwierigkeitsgrade

| | Einfach | Normal | Albtraum |
|---|---|---|---|
| Labyrinth | 15 × 15 Gänge | 21 × 21 Gänge | 29 × 29 Gänge |
| Licht | hell-ish, viele Lampen | dunkel | fast stockdunkel, rotes Licht |
| Monster-Tempo (du = 16) | 17 | 18 | 19 |
| Monster nach 10 s | 1 | 2 | 3 |
| Max. Monster | 3 | 5 | 8 |
| Neues Monster alle | 45 s | 32 s | 22 s |
| Wittern dich ab | 7 Gängen | 10 Gängen | 14 Gängen |
| Taschenlampe | 60 Studs | 48 Studs | 36 Studs |

Alles davon kannst du in `SpiegelConfig` ändern.

---

## Installation in Roblox Studio

### Variante A – Installer (am einfachsten)
1. Roblox Studio öffnen → **Neu** → **Baseplate**.
2. Oben **Ansicht (View)** → **Befehlsleiste (Command Bar)** einschalten.
3. Den kompletten Inhalt von [`Installer.lua`](Installer.lua) kopieren, in die Befehlsleiste einfügen, **Enter**.
4. In der Ausgabe steht `[Spiegelkabinett] Installiert!` → **Play** drücken.

> Falls die Befehlsleiste den langen Text nicht annimmt, nimm Variante B.

### Variante B – Von Hand
Lege diese Objekte an (Rechtsklick → *Insert Object*) und kopiere jeweils den Inhalt der Datei hinein.
**Die Namen müssen genau stimmen.**

| Wo in Studio | Typ | Name | Datei |
|---|---|---|---|
| ReplicatedStorage | ModuleScript | `SpiegelConfig` | `src/ReplicatedStorage/SpiegelConfig.lua` |
| ServerScriptService | Script | `GameServer` | `src/ServerScriptService/GameServer.server.lua` |
| ServerScriptService | Folder | `Spiegelkabinett` | – |
| ServerScriptService › Spiegelkabinett | ModuleScript | `Util` | `src/ServerScriptService/Spiegelkabinett/Util.lua` |
| ServerScriptService › Spiegelkabinett | ModuleScript | `MazeGenerator` | `…/Spiegelkabinett/MazeGenerator.lua` |
| ServerScriptService › Spiegelkabinett | ModuleScript | `MazeBuilder` | `…/Spiegelkabinett/MazeBuilder.lua` |
| ServerScriptService › Spiegelkabinett | ModuleScript | `Monster` | `…/Spiegelkabinett/Monster.lua` |
| ServerScriptService › Spiegelkabinett | ModuleScript | `Match` | `…/Spiegelkabinett/Match.lua` |
| ServerScriptService › Spiegelkabinett | ModuleScript | `LobbyBuilder` | `…/Spiegelkabinett/LobbyBuilder.lua` |
| StarterPlayer › StarterPlayerScripts | LocalScript | `SpiegelClient` | `src/StarterPlayerScripts/SpiegelClient.client.lua` |

### Variante C – Rojo (für Fortgeschrittene)
`default.project.json` liegt bei: `rojo serve` starten und im Studio-Plugin verbinden.

### Empfohlene Einstellungen
- **Lighting → Technology = Future** (schönere Lichter und Schatten).
- Das Skript entfernt beim Start die Standard-Baseplate und den Standard-Spawn – das ist gewollt.

### Mit Kumpel testen
- In Studio: Reiter **Test** → **Clients and Servers** → 2 Spieler → **Start**.
- Echt mit Freunden: Spiel veröffentlichen (**Datei → In Roblox veröffentlichen**), dann gemeinsam beitreten.

---

## Sounds hinzufügen
Viele Audio-IDs auf Roblox sind privat, deshalb sind im Code keine eingetragen. Such im **Creator Store**
(Toolbox → Audio) z. B. nach „circus music“, „horror ambience“, „glass break“, „scream“, „heartbeat“ und
trag die IDs in `SpiegelConfig` → `Config.Sounds` ein, z. B. `MirrorBreak = "rbxassetid://1234567890"`.

## Dateien
- `src/ReplicatedStorage/SpiegelConfig.lua` – alle Einstellungen (Schwierigkeiten, Tempo, Sounds, Licht …)
- `src/ServerScriptService/GameServer.server.lua` – startet alles, verwaltet die Kreise in der Lobby
- `src/ServerScriptService/Spiegelkabinett/LobbyBuilder.lua` – baut das Zirkuszelt
- `src/ServerScriptService/Spiegelkabinett/MazeGenerator.lua` – erzeugt zufällige, schwere Labyrinthe
- `src/ServerScriptService/Spiegelkabinett/MazeBuilder.lua` – baut Spiegel, Boden, Decke, Lampen, Deko, Ausgang
- `src/ServerScriptService/Spiegelkabinett/Monster.lua` – das Monster-Modell mit beweglichem Kiefer
- `src/ServerScriptService/Spiegelkabinett/Match.lua` – eine Runde: Monster-KI, Fangen, Sieg/Niederlage
- `src/StarterPlayerScripts/SpiegelClient.client.lua` – Menü, Anzeigen, Licht, Jumpscare
- `Installer.lua` – wird mit `python3 tools/build_installer.py` aus den Dateien in `src/` erzeugt

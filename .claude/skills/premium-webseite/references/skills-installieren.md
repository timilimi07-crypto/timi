# Die neun Skills installieren

Am schnellsten geht das Skript. Es installiert in das aktuelle Projekt (`.claude/skills/`):

```bash
bash <skill-ordner>/scripts/install.sh          # Grundausstattung: 1, 2, 3, 5, 6
bash <skill-ordner>/scripts/install.sh --3d     # dazu Three.js (7)
bash <skill-ordner>/scripts/install.sh --stile  # dazu UI UX Pro Max (4)
```

Nummern 8 und 9 installierst du bewusst einzeln, siehe Tabelle.

| # | Skill | Einzelbefehl |
|---|---|---|
| 1 | Frontend Design (Anthropic) | `npx skills add anthropics/skills --skill frontend-design` |
| 2 | Taste | `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend` |
| 3 | Impeccable | `npx skills add pbakaus/impeccable --skill impeccable` |
| 4 | UI UX Pro Max | `npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max` |
| 5 | GSAP (offiziell) | `npx skills add greensock/gsap-skills` |
| 6 | Emil Kowalski | `npx skills add emilkowalski/skills --skill emil-design-eng` |
| 7 | Three.js | `npx skills add cloudai-x/threejs-skills` |
| 8 | ThreeUI | `npm install @designcodeio/threeui` (nur React-Projekte, zum Stöbern nichts nötig) |
| 9 | Meng To | `npx skills add MengTo/Skills --skill <name>` |

Ohne Rückfragen, etwa wenn Claude es ausführt: bei `npx skills` hinten `--agent claude-code --yes` anhängen.

## Stolperfallen

- **Nr. 9 nie komplett installieren.** Das Repo enthält fast 300 Skills. Alle Beschreibungen landen in jeder Unterhaltung und machen die Auswahl schlechter. Erst `npx skills add MengTo/Skills --list`, dann einen aussuchen.
- **Nr. 4 und 6 enthalten mehr als nötig** (Folien, Swift, Expo). Deshalb oben mit `--skill`.
- **Nr. 3 hat zusätzlich einen eigenen Installer** (`npx impeccable install`, so steht es im Leitfaden). Er kann einen Hook einrichten, der jede bearbeitete UI-Datei automatisch prüft. Praktisch, läuft aber auch ohne Nachfrage mit, also nur auf Tims Wunsch. Er lädt von impeccable.style, was in Cloud-Sitzungen gesperrt sein kann.
- **Schon vorhanden?** Vorher in der Skill-Liste nachsehen. `frontend-design` und `impeccable` sind oft bereits als Plugin da, doppelt bringt nichts.
- **Danach Claude Code neu starten.** Im laufenden Gespräch kannst du die neue `SKILL.md` auch direkt lesen.
- **Cloud-Sitzung:** Was nicht committet ist, ist später weg. Frag Tim, ob die Skills dauerhaft ins Repo sollen.
- **Befehl klappt nicht?** Nicht raten, sondern die README des Repos lesen und mit dem Rest weitermachen.

Befehle zuletzt geprüft am 24.12.2026.

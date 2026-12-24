#!/usr/bin/env bash
# Installiert die Website-Skills in das aktuelle Projekt (.claude/skills/).
# Aufruf: install.sh [--3d] [--stile]
set -u

extra_3d=0; extra_stile=0
for arg in "$@"; do
  case "$arg" in
    --3d) extra_3d=1 ;;
    --stile) extra_stile=1 ;;
    *) echo "Unbekannte Option: $arg (erlaubt: --3d, --stile)" >&2; exit 64 ;;
  esac
done
command -v npx >/dev/null || { echo "Node.js fehlt: https://nodejs.org" >&2; exit 1; }

fehler=()
# Ein Fehlschlag stoppt nicht den Rest, sondern steht am Ende in der Liste.
schritt() {
  local name="$1" log; shift
  log="$(mktemp)"
  if "$@" </dev/null >"$log" 2>&1; then
    echo "ok      $name"
  else
    echo "FEHLER  $name"; tail -n 5 "$log"; fehler+=("$name")
  fi
  rm -f "$log"
}
add() { npx -y skills add "$@" --agent claude-code --yes; }

schritt "Frontend Design" add anthropics/skills --skill frontend-design
schritt "Taste"           add Leonxlnx/taste-skill --skill design-taste-frontend
schritt "Impeccable"      add pbakaus/impeccable --skill impeccable
schritt "GSAP"            add greensock/gsap-skills
schritt "Emil Kowalski"   add emilkowalski/skills --skill emil-design-eng
[ $extra_3d = 1 ]    && schritt "Three.js"      add cloudai-x/threejs-skills
[ $extra_stile = 1 ] && schritt "UI UX Pro Max" add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max

if [ ${#fehler[@]} -gt 0 ]; then
  echo "Nicht installiert: ${fehler[*]} – bitte die README des jeweiligen Repos lesen."
  exit 1
fi
echo "Fertig. Claude Code neu starten, damit die Skills geladen werden."

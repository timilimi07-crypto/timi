#!/usr/bin/env python3
"""Erzeugt Installer.lua: ein Skript für die Befehlsleiste (Command Bar) von Roblox Studio,
das alle Skripte des Spiels automatisch an der richtigen Stelle anlegt.

Aufruf (im Ordner roblox-spiegelkabinett):  python3 tools/build_installer.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"

# (Dienst, Unterordner oder None, Name, Klasse, Datei)
ENTRIES = [
    ("ReplicatedStorage", None, "SpiegelConfig", "ModuleScript", "ReplicatedStorage/SpiegelConfig.lua"),
    ("ServerScriptService", "Spiegelkabinett", "Util", "ModuleScript", "ServerScriptService/Spiegelkabinett/Util.lua"),
    ("ServerScriptService", "Spiegelkabinett", "MazeGenerator", "ModuleScript", "ServerScriptService/Spiegelkabinett/MazeGenerator.lua"),
    ("ServerScriptService", "Spiegelkabinett", "MazeBuilder", "ModuleScript", "ServerScriptService/Spiegelkabinett/MazeBuilder.lua"),
    ("ServerScriptService", "Spiegelkabinett", "Monster", "ModuleScript", "ServerScriptService/Spiegelkabinett/Monster.lua"),
    ("ServerScriptService", "Spiegelkabinett", "Match", "ModuleScript", "ServerScriptService/Spiegelkabinett/Match.lua"),
    ("ServerScriptService", "Spiegelkabinett", "LobbyBuilder", "ModuleScript", "ServerScriptService/Spiegelkabinett/LobbyBuilder.lua"),
    ("ServerScriptService", None, "GameServer", "Script", "ServerScriptService/GameServer.server.lua"),
    ("StarterPlayerScripts", None, "SpiegelClient", "LocalScript", "StarterPlayerScripts/SpiegelClient.client.lua"),
]


def long_string(text: str) -> str:
    level = 1
    while ("]" + "=" * level + "]") in text:
        level += 1
    eq = "=" * level
    return f"[{eq}[\n{text}]{eq}]"


def main() -> None:
    out = [
        "-- SPIEGELKABINETT – Installer",
        "-- In Roblox Studio: Ansicht (View) > Befehlsleiste (Command Bar) öffnen,",
        "-- diesen GESAMTEN Text hineinkopieren und Enter drücken.",
        "-- Danach auf Play drücken. Vorhandene Skripte mit gleichem Namen werden ersetzt.",
        "",
        "local services = {",
        "\tReplicatedStorage = game:GetService(\"ReplicatedStorage\"),",
        "\tServerScriptService = game:GetService(\"ServerScriptService\"),",
        "\tStarterPlayerScripts = game:GetService(\"StarterPlayer\"):WaitForChild(\"StarterPlayerScripts\"),",
        "}",
        "local function install(serviceName, folderName, name, className, source)",
        "\tlocal parent = services[serviceName]",
        "\tif folderName then",
        "\t\tlocal folder = parent:FindFirstChild(folderName)",
        "\t\tif not folder then",
        "\t\t\tfolder = Instance.new(\"Folder\")",
        "\t\t\tfolder.Name = folderName",
        "\t\t\tfolder.Parent = parent",
        "\t\tend",
        "\t\tparent = folder",
        "\tend",
        "\tlocal old = parent:FindFirstChild(name)",
        "\tif old then old:Destroy() end",
        "\tlocal script = Instance.new(className)",
        "\tscript.Name = name",
        "\tscript.Source = source",
        "\tscript.Parent = parent",
        "end",
        "",
    ]
    for service, folder, name, cls, rel in ENTRIES:
        text = (SRC / rel).read_text(encoding="utf-8")
        folder_lua = f'"{folder}"' if folder else "nil"
        out.append(f'install("{service}", {folder_lua}, "{name}", "{cls}", {long_string(text)})')
        out.append("")
    out.append('print("[Spiegelkabinett] Installiert! Drück jetzt auf Play.")')
    (ROOT / "Installer.lua").write_text("\n".join(out) + "\n", encoding="utf-8")
    print("Installer.lua geschrieben")


if __name__ == "__main__":
    main()

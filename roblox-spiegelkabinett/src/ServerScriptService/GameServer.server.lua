-- GameServer (Script in ServerScriptService)
-- Startet alles: baut die Lobby, verwaltet die Kreise (Rundenerstellung) und startet die Runden.

local Lighting = game:GetService("Lighting")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ServerScriptService = game:GetService("ServerScriptService")

local Config = require(ReplicatedStorage:WaitForChild("SpiegelConfig"))
local moduleFolder = ServerScriptService:WaitForChild("Spiegelkabinett")
local LobbyBuilder = require(moduleFolder:WaitForChild("LobbyBuilder"))
local Match = require(moduleFolder:WaitForChild("Match"))

---------------------------------------------------------------------------
-- RemoteEvents (Kommunikation Server <-> Spieler)
---------------------------------------------------------------------------
local remotes = Instance.new("Folder")
remotes.Name = "SpiegelRemotes"
for _, name in ipairs({ "OpenSetup", "CloseSetup", "ConfigurePad", "Notify", "MatchStarted", "MatchEnded", "Jumpscare" }) do
	local remote = Instance.new("RemoteEvent")
	remote.Name = name
	remote.Parent = remotes
end
remotes.Parent = ReplicatedStorage

---------------------------------------------------------------------------
-- Welt vorbereiten
---------------------------------------------------------------------------
-- Standard-Baseplate und Standard-Spawn entfernen (wir bauen unsere eigene Welt)
local oldBaseplate = workspace:FindFirstChild("Baseplate")
if oldBaseplate and oldBaseplate:IsA("BasePart") then
	oldBaseplate:Destroy()
end
for _, child in ipairs(workspace:GetChildren()) do
	if child:IsA("SpawnLocation") then
		child:Destroy()
	end
end

for key, value in pairs(Config.LobbyLighting) do
	Lighting[key] = value
end

local lobby = LobbyBuilder.build(Config)

if Config.Sounds.LobbyMusic ~= "" then
	local music = Instance.new("Sound")
	music.Name = "Zirkusmusik"
	music.SoundId = Config.Sounds.LobbyMusic
	music.Looped = true
	music.Volume = 0.5
	music.RollOffMaxDistance = 140
	music.RollOffMinDistance = 60
	music.Parent = lobby.folder:FindFirstChild("Riesenspiegel", true) or lobby.folder
	music:Play()
end

---------------------------------------------------------------------------
-- Spieler
---------------------------------------------------------------------------
local playersInMatch = {} -- [Player] = Match

local function onCharacterAdded(character)
	local humanoid = character:WaitForChild("Humanoid")
	humanoid.WalkSpeed = Config.PlayerWalkSpeed
end

local function onPlayerAdded(player)
	player.CharacterAdded:Connect(onCharacterAdded)
	if player.Character then
		task.spawn(onCharacterAdded, player.Character)
	end
end

Players.PlayerAdded:Connect(onPlayerAdded)
for _, player in ipairs(Players:GetPlayers()) do
	onPlayerAdded(player)
end

Players.PlayerRemoving:Connect(function(player)
	playersInMatch[player] = nil
end)

local function notify(player, text, color, duration)
	if player.Parent then
		remotes.Notify:FireClient(player, text, color, duration)
	end
end

---------------------------------------------------------------------------
-- Runden starten
---------------------------------------------------------------------------
local activeSlots = {}
local nextMatchId = 0

local function startMatch(members, difficultyName)
	local slot = 1
	while activeSlots[slot] do
		slot += 1
	end
	activeSlots[slot] = true
	nextMatchId += 1

	local match
	match = Match.new({
		id = nextMatchId,
		origin = Config.MatchAreaStart + Vector3.new((slot - 1) * Config.MatchAreaSpacing, 0, 0),
		players = members,
		difficultyName = difficultyName,
		remotes = remotes,
		lobbySpawn = lobby.spawnCFrame,
		onPlayerOut = function(player)
			if playersInMatch[player] == match then
				playersInMatch[player] = nil
			end
		end,
		onEnded = function()
			activeSlots[slot] = nil
			for _, player in ipairs(members) do
				if playersInMatch[player] == match then
					playersInMatch[player] = nil
				end
			end
		end,
	})
	for _, player in ipairs(members) do
		playersInMatch[player] = match
	end

	task.spawn(function()
		local ok, err = pcall(function()
			match:start()
		end)
		if not ok then
			warn("[Spiegelkabinett] Fehler beim Starten der Runde: " .. tostring(err))
			activeSlots[slot] = nil
			for _, player in ipairs(members) do
				playersInMatch[player] = nil
				notify(player, "Fehler beim Starten der Runde :(", Color3.fromRGB(255, 80, 80), 4)
			end
		end
	end)
end

---------------------------------------------------------------------------
-- Kreise (Pads): hineinlaufen -> Runde erstellen
---------------------------------------------------------------------------
local pads = lobby.pads
local padsById = {}
for _, pad in ipairs(pads) do
	pad.state = "idle"
	pad.order = {}
	pad.warned = {}
	padsById[pad.id] = pad
end

local IDLE_COLOR = Color3.fromRGB(120, 230, 255)
local SETUP_COLOR = Color3.fromRGB(255, 220, 90)

local function setPadLook(pad, color, title, subtitle)
	pad.ring.Color = color
	pad.beam.Color = color
	pad.spot.Color = color
	pad.title.Text = title
	pad.subtitle.Text = subtitle
end

local function resetPad(pad)
	pad.state = "idle"
	pad.host = nil
	pad.config = nil
	pad.countdownEnd = nil
	pad.warned = {}
	setPadLook(pad, IDLE_COLOR, "KREIS " .. pad.id, "Lauf hinein, um eine Runde zu erstellen")
end

for _, pad in ipairs(pads) do
	resetPad(pad)
end

local function isOnPad(player, pad)
	local character = player.Character
	local rootPart = character and character:FindFirstChild("HumanoidRootPart")
	local humanoid = character and character:FindFirstChildOfClass("Humanoid")
	if not rootPart or not humanoid or humanoid.Health <= 0 then
		return false
	end
	local d = rootPart.Position - pad.center
	return Vector3.new(d.X, 0, d.Z).Magnitude <= pad.radius and d.Y > -3 and d.Y < 12
end

remotes.ConfigurePad.OnServerEvent:Connect(function(player, padId, count, difficultyName)
	local pad = padsById[padId]
	if not pad or pad.host ~= player or pad.state ~= "configuring" then
		return
	end
	if typeof(count) ~= "number" or count ~= math.floor(count) or count < 1 or count > Config.MaxPartySize then
		return
	end
	if typeof(difficultyName) ~= "string" or not Config.Difficulties[difficultyName] then
		return
	end
	pad.config = { count = count, difficulty = difficultyName }
	pad.state = "waiting"
	remotes.CloseSetup:FireClient(player)
end)

local function updatePad(pad)
	-- Wer steht gerade im Kreis? (Reihenfolge = wer zuerst da war)
	local onPad = {}
	for _, player in ipairs(Players:GetPlayers()) do
		if not playersInMatch[player] and isOnPad(player, pad) then
			onPad[player] = true
			if not table.find(pad.order, player) then
				table.insert(pad.order, player)
			end
		end
	end
	for i = #pad.order, 1, -1 do
		if not onPad[pad.order[i]] then
			table.remove(pad.order, i)
		end
	end

	if pad.state == "idle" then
		if #pad.order > 0 then
			pad.host = pad.order[1]
			pad.state = "configuring"
			setPadLook(pad, SETUP_COLOR, "KREIS " .. pad.id, pad.host.DisplayName .. " erstellt eine Runde …")
			remotes.OpenSetup:FireClient(pad.host, pad.id)
		end
		return
	end

	-- Ersteller hat den Kreis verlassen -> abbrechen
	if not pad.host or not onPad[pad.host] then
		if pad.host and pad.host.Parent then
			remotes.CloseSetup:FireClient(pad.host)
			if not playersInMatch[pad.host] then
				notify(pad.host, "Runde abgebrochen – du hast den Kreis verlassen.", Color3.fromRGB(255, 200, 120), 3)
			end
		end
		resetPad(pad)
		return
	end

	if pad.state == "configuring" then
		return
	end

	-- Mitglieder: Ersteller + die nächsten Spieler im Kreis
	local cfg = pad.config
	local diff = Config.Difficulties[cfg.difficulty]
	local members = { pad.host }
	for _, player in ipairs(pad.order) do
		if player ~= pad.host then
			if #members < cfg.count then
				table.insert(members, player)
			elseif not pad.warned[player] then
				pad.warned[player] = true
				notify(player, "Dieser Kreis ist schon voll!", Color3.fromRGB(255, 200, 120), 3)
			end
		end
	end

	local header = Config.Maps[1].Name .. " · " .. diff.DisplayName
	if #members >= cfg.count then
		if pad.state ~= "countdown" then
			pad.state = "countdown"
			pad.countdownEnd = os.clock() + ((cfg.count == 1) and Config.SoloCountdown or Config.LobbyCountdown)
		end
		local remaining = math.ceil(pad.countdownEnd - os.clock())
		if remaining <= 0 then
			resetPad(pad)
			startMatch(members, cfg.difficulty)
		else
			setPadLook(pad, diff.Color, header, ("Spieler %d/%d · Start in %d …"):format(#members, cfg.count, remaining))
		end
	else
		pad.state = "waiting"
		pad.countdownEnd = nil
		setPadLook(pad, diff.Color, header, ("Spieler %d/%d · warte auf Mitspieler"):format(#members, cfg.count))
	end
end

task.spawn(function()
	while true do
		for _, pad in ipairs(pads) do
			local ok, err = pcall(updatePad, pad)
			if not ok then
				warn("[Spiegelkabinett] Kreis-Fehler: " .. tostring(err))
				resetPad(pad)
			end
		end
		task.wait(0.2)
	end
end)

print("[Spiegelkabinett] Lobby bereit – viel Spaß!")

-- SpiegelClient (LocalScript in StarterPlayer > StarterPlayerScripts)
-- Alles, was der Spieler sieht: Menü im Kreis, Meldungen, Countdown, Licht im Labyrinth,
-- roter Bildschirmrand wenn ein Monster nahe ist, Jumpscare und Sieg-/Niederlage-Bildschirm.

local CollectionService = game:GetService("CollectionService")
local Lighting = game:GetService("Lighting")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local SoundService = game:GetService("SoundService")
local TweenService = game:GetService("TweenService")

local player = Players.LocalPlayer
local Config = require(ReplicatedStorage:WaitForChild("SpiegelConfig"))
local remotes = ReplicatedStorage:WaitForChild("SpiegelRemotes")
local camera = workspace.CurrentCamera

local GOLD = Color3.fromRGB(255, 210, 90)
local WHITE = Color3.new(1, 1, 1)
local MONSTER_TAG = "Spiegelmonster"

---------------------------------------------------------------------------
-- Helfer
---------------------------------------------------------------------------
local function create(className, props, children)
	local inst = Instance.new(className)
	for key, value in pairs(props) do
		if key ~= "Parent" then
			inst[key] = value
		end
	end
	for _, child in ipairs(children or {}) do
		child.Parent = inst
	end
	if props.Parent then
		inst.Parent = props.Parent
	end
	return inst
end

local function corner(radius)
	return create("UICorner", { CornerRadius = UDim.new(0, radius or 10) })
end

local function textStroke(thickness)
	return create("UIStroke", { Thickness = thickness or 2, Color = Color3.new(0, 0, 0) })
end

local function formatTime(seconds)
	seconds = math.max(0, seconds)
	return ("%02d:%02d"):format(math.floor(seconds / 60), math.floor(seconds % 60))
end

local function makeSound(id, volume, looped)
	if id == "" then
		return nil
	end
	return create("Sound", { SoundId = id, Volume = volume, Looped = looped, Parent = SoundService })
end

local ambienceSound = makeSound(Config.Sounds.MazeAmbience, 0.6, true)
local heartbeatSound = makeSound(Config.Sounds.Heartbeat, 0, true)
local screamSound = makeSound(Config.Sounds.Jumpscare, 1, false)
if heartbeatSound then
	heartbeatSound:Play()
end

---------------------------------------------------------------------------
-- Licht (nur lokal für diesen Spieler)
---------------------------------------------------------------------------
local LIGHT_KEYS = { "ClockTime", "Brightness", "Ambient", "OutdoorAmbient", "FogStart", "FogEnd", "FogColor", "ExposureCompensation" }
local atmosphere = Lighting:FindFirstChildOfClass("Atmosphere")
local savedAtmosphere
if atmosphere then
	savedAtmosphere = {
		Density = atmosphere.Density,
		Offset = atmosphere.Offset,
		Color = atmosphere.Color,
		Decay = atmosphere.Decay,
		Glare = atmosphere.Glare,
		Haze = atmosphere.Haze,
	}
end
local colorCorrection = create("ColorCorrectionEffect", {
	Name = "SpiegelFarbe",
	Enabled = false,
	Saturation = -0.25,
	Contrast = 0.15,
	TintColor = Color3.fromRGB(240, 225, 255),
	Parent = Lighting,
})

local function applyLighting(settings, inMaze)
	for _, key in ipairs(LIGHT_KEYS) do
		if settings[key] ~= nil then
			Lighting[key] = settings[key]
		end
	end
	colorCorrection.Enabled = inMaze
	if atmosphere and savedAtmosphere then
		if inMaze then
			atmosphere.Density = settings.AtmosphereDensity or 0.5
			atmosphere.Offset = 0
			atmosphere.Color = settings.FogColor
			atmosphere.Decay = settings.FogColor
			atmosphere.Glare = 0
			atmosphere.Haze = 2
		else
			for key, value in pairs(savedAtmosphere) do
				atmosphere[key] = value
			end
		end
	end
end

---------------------------------------------------------------------------
-- Oberfläche
---------------------------------------------------------------------------
local gui = create("ScreenGui", {
	Name = "SpiegelUI",
	ResetOnSpawn = false,
	IgnoreGuiInset = true,
	ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
	Parent = player:WaitForChild("PlayerGui"),
})

local function makeVignette(name, color, zIndex)
	local group = create("CanvasGroup", {
		Name = name,
		Size = UDim2.fromScale(1, 1),
		BackgroundTransparency = 1,
		GroupTransparency = 1,
		ZIndex = zIndex,
		Parent = gui,
	})
	local edges = {
		{ UDim2.fromScale(0.28, 1), UDim2.fromScale(0, 0), 0 },
		{ UDim2.fromScale(0.28, 1), UDim2.fromScale(0.72, 0), 180 },
		{ UDim2.fromScale(1, 0.32), UDim2.fromScale(0, 0), 90 },
		{ UDim2.fromScale(1, 0.32), UDim2.fromScale(0, 0.68), 270 },
	}
	for _, edge in ipairs(edges) do
		create("Frame", {
			Size = edge[1],
			Position = edge[2],
			BackgroundColor3 = color,
			BorderSizePixel = 0,
			Parent = group,
		}, {
			create("UIGradient", {
				Rotation = edge[3],
				Transparency = NumberSequence.new({
					NumberSequenceKeypoint.new(0, 0),
					NumberSequenceKeypoint.new(1, 1),
				}),
			}),
		})
	end
	return group
end

local darkVignette = makeVignette("Dunkel", Color3.new(0, 0, 0), 1)
local dangerVignette = makeVignette("Gefahr", Color3.fromRGB(200, 0, 0), 2)

-- Meldungen in der Bildschirmmitte
local messageStroke = textStroke(2)
local messageLabel = create("TextLabel", {
	Name = "Meldung",
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.26),
	Size = UDim2.fromScale(0.8, 0.07),
	BackgroundTransparency = 1,
	Font = Enum.Font.Bangers,
	TextScaled = true,
	TextColor3 = WHITE,
	TextTransparency = 1,
	Text = "",
	ZIndex = 10,
	Parent = gui,
}, { messageStroke })
messageStroke.Transparency = 1

local messageToken = 0
local function showMessage(text, color, duration)
	messageToken += 1
	local token = messageToken
	messageLabel.Text = text
	messageLabel.TextColor3 = color or WHITE
	messageLabel.TextTransparency = 0
	messageStroke.Transparency = 0
	task.delay(duration or 3, function()
		if token ~= messageToken then
			return
		end
		local info = TweenInfo.new(0.6)
		TweenService:Create(messageLabel, info, { TextTransparency = 1 }):Play()
		TweenService:Create(messageStroke, info, { Transparency = 1 }):Play()
	end)
end

-- Countdown bis die Monster kommen
local countdownLabel = create("TextLabel", {
	Name = "Countdown",
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.4),
	Size = UDim2.fromScale(0.8, 0.09),
	BackgroundTransparency = 1,
	Font = Enum.Font.Creepster,
	TextScaled = true,
	TextColor3 = Color3.fromRGB(255, 80, 80),
	Text = "",
	Visible = false,
	ZIndex = 10,
	Parent = gui,
}, { textStroke(2) })

-- Anzeige oben: Schwierigkeit + Zeit
local hudLabel = create("TextLabel", {
	Name = "Rundenanzeige",
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0, 12),
	Size = UDim2.new(0, 320, 0, 34),
	BackgroundColor3 = Color3.fromRGB(20, 8, 25),
	BackgroundTransparency = 0.3,
	Font = Enum.Font.Bangers,
	TextScaled = true,
	TextColor3 = WHITE,
	Text = "",
	Visible = false,
	ZIndex = 10,
	Parent = gui,
}, { corner(10), create("UIPadding", { PaddingTop = UDim.new(0, 4), PaddingBottom = UDim.new(0, 4) }) })

-- Endbildschirm (Sieg / gefressen)
local endOverlay = create("Frame", {
	Name = "Ende",
	Size = UDim2.fromScale(1, 1),
	BackgroundColor3 = Color3.new(0, 0, 0),
	BackgroundTransparency = 0.35,
	Visible = false,
	ZIndex = 30,
	Parent = gui,
})
local endTitle = create("TextLabel", {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.42),
	Size = UDim2.fromScale(0.85, 0.16),
	BackgroundTransparency = 1,
	Font = Enum.Font.Bangers,
	TextScaled = true,
	TextColor3 = WHITE,
	Text = "",
	ZIndex = 31,
	Parent = endOverlay,
}, { textStroke(3) })
local endSubtitle = create("TextLabel", {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.56),
	Size = UDim2.fromScale(0.8, 0.06),
	BackgroundTransparency = 1,
	Font = Enum.Font.GothamBold,
	TextScaled = true,
	TextColor3 = WHITE,
	Text = "",
	ZIndex = 31,
	Parent = endOverlay,
}, { textStroke(1.5) })

local endToken = 0
local function showEndScreen(title, color, subtitle, duration)
	endToken += 1
	local token = endToken
	endTitle.Text = title
	endTitle.TextColor3 = color
	endSubtitle.Text = subtitle
	endOverlay.Visible = true
	if duration then
		task.delay(duration, function()
			if token == endToken then
				endOverlay.Visible = false
			end
		end)
	end
end

-- Roter Blitz beim Jumpscare
local jumpOverlay = create("Frame", {
	Name = "Jumpscare",
	Size = UDim2.fromScale(1, 1),
	BackgroundColor3 = Color3.fromRGB(180, 0, 0),
	BackgroundTransparency = 0.5,
	Visible = false,
	ZIndex = 40,
	Parent = gui,
})

---------------------------------------------------------------------------
-- Menü "Runde erstellen" (öffnet sich, wenn man als Erster in einen Kreis läuft)
---------------------------------------------------------------------------
local panel = create("Frame", {
	Name = "RundeErstellen",
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.5),
	Size = UDim2.fromOffset(500, 540),
	BackgroundColor3 = Color3.fromRGB(28, 12, 36),
	Visible = false,
	ZIndex = 20,
	Parent = gui,
}, {
	corner(16),
	create("UIStroke", { Color = GOLD, Thickness = 3, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }),
	create("UIPadding", {
		PaddingTop = UDim.new(0, 14),
		PaddingBottom = UDim.new(0, 14),
		PaddingLeft = UDim.new(0, 18),
		PaddingRight = UDim.new(0, 18),
	}),
	create("UIListLayout", {
		Padding = UDim.new(0, 8),
		HorizontalAlignment = Enum.HorizontalAlignment.Center,
		SortOrder = Enum.SortOrder.LayoutOrder,
	}),
})
local panelScale = create("UIScale", { Parent = panel })

local function updatePanelScale()
	local size = camera.ViewportSize
	panelScale.Scale = math.clamp(math.min(size.X / 540, size.Y / 580), 0.5, 1.2)
end
updatePanelScale()
camera:GetPropertyChangedSignal("ViewportSize"):Connect(updatePanelScale)

local function panelLabel(text, height, font, color, order)
	return create("TextLabel", {
		Size = UDim2.new(1, 0, 0, height),
		BackgroundTransparency = 1,
		Text = text,
		Font = font,
		TextScaled = true,
		TextWrapped = true,
		TextColor3 = color,
		LayoutOrder = order,
		Parent = panel,
	})
end

local function row(order)
	return create("Frame", {
		Size = UDim2.new(1, 0, 0, 46),
		BackgroundTransparency = 1,
		LayoutOrder = order,
		Parent = panel,
	}, {
		create("UIListLayout", {
			FillDirection = Enum.FillDirection.Horizontal,
			HorizontalAlignment = Enum.HorizontalAlignment.Center,
			Padding = UDim.new(0, 8),
			SortOrder = Enum.SortOrder.LayoutOrder,
		}),
	})
end

local function button(parent, text, widthScale, color, order)
	local selectStroke = create("UIStroke", { Color = GOLD, Thickness = 0, ApplyStrokeMode = Enum.ApplyStrokeMode.Border })
	local b = create("TextButton", {
		Size = UDim2.new(widthScale, -6, 1, 0),
		BackgroundColor3 = color,
		Text = text,
		Font = Enum.Font.GothamBlack,
		TextScaled = true,
		TextColor3 = WHITE,
		AutoButtonColor = true,
		LayoutOrder = order,
		Parent = parent,
	}, {
		corner(8),
		selectStroke,
		create("UIPadding", { PaddingTop = UDim.new(0, 8), PaddingBottom = UDim.new(0, 8) }),
	})
	return b, selectStroke
end

local function setSelected(btn, selectStroke, selected)
	selectStroke.Thickness = selected and 3 or 0
	btn.BackgroundTransparency = selected and 0 or 0.55
end

panelLabel("SPIEGELKABINETT", 46, Enum.Font.Bangers, GOLD, 1)

-- Map-Auswahl
panelLabel("MAP", 20, Enum.Font.GothamBlack, Color3.fromRGB(200, 190, 220), 2)
local mapRow = row(3)
local mapDescription = panelLabel("", 32, Enum.Font.Gotham, Color3.fromRGB(220, 210, 235), 4)
local selectedMap = 1
local mapButtons = {}
for i, map in ipairs(Config.Maps) do
	local b, s = button(mapRow, map.Name, 1 / math.min(#Config.Maps, 3), Color3.fromRGB(120, 40, 140), i)
	mapButtons[i] = { button = b, stroke = s }
end

-- Spieleranzahl
panelLabel("SPIELERANZAHL", 20, Enum.Font.GothamBlack, Color3.fromRGB(200, 190, 220), 5)
local countRow = row(6)
panelLabel("1 = allein (Singleplayer)  ·  2+ = mit Freunden", 18, Enum.Font.Gotham, Color3.fromRGB(200, 190, 220), 7)
local selectedCount = 1
local countButtons = {}
for count = 1, Config.MaxPartySize do
	local b, s = button(countRow, tostring(count), 1 / Config.MaxPartySize, Color3.fromRGB(70, 60, 140), count)
	countButtons[count] = { button = b, stroke = s }
end

-- Schwierigkeit
panelLabel("SCHWIERIGKEIT", 20, Enum.Font.GothamBlack, Color3.fromRGB(200, 190, 220), 8)
local difficultyRow = row(9)
local difficultyDescription = panelLabel("", 36, Enum.Font.Gotham, Color3.fromRGB(230, 220, 240), 10)
local selectedDifficulty = "Normal"
local difficultyButtons = {}
for i, name in ipairs(Config.DifficultyOrder) do
	local diff = Config.Difficulties[name]
	local b, s = button(difficultyRow, diff.DisplayName, 1 / #Config.DifficultyOrder, diff.Color, i)
	difficultyButtons[name] = { button = b, stroke = s }
end

local startButton = create("TextButton", {
	Size = UDim2.new(1, 0, 0, 52),
	BackgroundColor3 = Color3.fromRGB(40, 170, 80),
	Text = "RUNDE ERSTELLEN",
	Font = Enum.Font.Bangers,
	TextScaled = true,
	TextColor3 = WHITE,
	LayoutOrder = 11,
	Parent = panel,
}, {
	corner(10),
	create("UIPadding", { PaddingTop = UDim.new(0, 6), PaddingBottom = UDim.new(0, 6) }),
	textStroke(2),
})
panelLabel("Verlasse den Kreis, um abzubrechen.", 18, Enum.Font.Gotham, Color3.fromRGB(170, 160, 190), 12)

local function refreshPanel()
	for i, entry in ipairs(mapButtons) do
		setSelected(entry.button, entry.stroke, i == selectedMap)
	end
	mapDescription.Text = Config.Maps[selectedMap].Description
	for count, entry in pairs(countButtons) do
		setSelected(entry.button, entry.stroke, count == selectedCount)
	end
	for name, entry in pairs(difficultyButtons) do
		setSelected(entry.button, entry.stroke, name == selectedDifficulty)
	end
	difficultyDescription.Text = Config.Difficulties[selectedDifficulty].Description
end

for i, entry in ipairs(mapButtons) do
	entry.button.Activated:Connect(function()
		selectedMap = i
		refreshPanel()
	end)
end
for count, entry in pairs(countButtons) do
	entry.button.Activated:Connect(function()
		selectedCount = count
		refreshPanel()
	end)
end
for name, entry in pairs(difficultyButtons) do
	entry.button.Activated:Connect(function()
		selectedDifficulty = name
		refreshPanel()
	end)
end

local currentPadId = nil
startButton.Activated:Connect(function()
	if currentPadId then
		remotes.ConfigurePad:FireServer(currentPadId, selectedCount, selectedDifficulty)
	end
end)

remotes.OpenSetup.OnClientEvent:Connect(function(padId)
	currentPadId = padId
	refreshPanel()
	panel.Visible = true
end)

remotes.CloseSetup.OnClientEvent:Connect(function()
	currentPadId = nil
	panel.Visible = false
end)

remotes.Notify.OnClientEvent:Connect(function(text, color, duration)
	showMessage(text, color, duration)
end)

---------------------------------------------------------------------------
-- Rundenablauf
---------------------------------------------------------------------------
local inMatch = false
local matchInfo = nil
local jumpscareActive = false
local danger = 0

local function enterMazeVisuals(info)
	inMatch = true
	matchInfo = info
	local diff = Config.Difficulties[info.difficulty]
	applyLighting(diff.Lighting, true)
	darkVignette.GroupTransparency = 0.2
	hudLabel.Visible = true
	endOverlay.Visible = false
	if ambienceSound then
		ambienceSound:Play()
	end
end

local function leaveMazeVisuals()
	inMatch = false
	matchInfo = nil
	applyLighting(Config.LobbyLighting, false)
	darkVignette.GroupTransparency = 1
	dangerVignette.GroupTransparency = 1
	danger = 0
	hudLabel.Visible = false
	countdownLabel.Visible = false
	if ambienceSound then
		ambienceSound:Stop()
	end
	if heartbeatSound then
		heartbeatSound.Volume = 0
	end
	local character = player.Character
	local humanoid = character and character:FindFirstChildOfClass("Humanoid")
	if humanoid then
		humanoid.CameraOffset = Vector3.zero
	end
end

remotes.MatchStarted.OnClientEvent:Connect(function(info)
	panel.Visible = false
	currentPadId = nil
	enterMazeVisuals(info)
	local diff = Config.Difficulties[info.difficulty]
	showMessage("Findet den AUSGANG! (" .. diff.DisplayName .. ")", diff.Color, 4)
end)

remotes.MatchEnded.OnClientEvent:Connect(function(info)
	local diff = Config.Difficulties[info.difficulty]
	local diffName = diff and diff.DisplayName or info.difficulty
	if info.result == "win" then
		local who = info.winner and (info.winner .. " hat den Ausgang gefunden!") or "Ihr habt den Ausgang gefunden!"
		showEndScreen("ENTKOMMEN!", Color3.fromRGB(90, 255, 140), ("%s  Zeit: %s  ·  %s"):format(who, formatTime(info.time), diffName), Config.ReturnToLobbyDelay + 1)
		if inMatch then
			task.delay(Config.ReturnToLobbyDelay, function()
				leaveMazeVisuals()
			end)
		end
	else
		showEndScreen("GEFRESSEN …", Color3.fromRGB(255, 60, 60), ("Niemand ist entkommen.  Zeit: %s  ·  %s"):format(formatTime(info.time), diffName), 5)
	end
end)

remotes.Jumpscare.OnClientEvent:Connect(function(model)
	jumpscareActive = true
	local face = model and model:FindFirstChild("Face")
	if screamSound then
		screamSound:Play()
	end
	jumpOverlay.Visible = true
	countdownLabel.Visible = false
	camera.CameraType = Enum.CameraType.Scriptable

	local startTime = os.clock()
	local connection
	connection = RunService.RenderStepped:Connect(function()
		local t = os.clock() - startTime
		if t > 1.6 then
			connection:Disconnect()
			jumpOverlay.Visible = false
			camera.CameraType = Enum.CameraType.Custom
			jumpscareActive = false
			showEndScreen("DU WURDEST GEFRESSEN", Color3.fromRGB(255, 50, 50), "Gleich geht's zurück in die Lobby …", nil)
			return
		end
		jumpOverlay.BackgroundTransparency = 0.55 + math.sin(t * 40) * 0.3
		if face and face.Parent then
			local look = face.CFrame.LookVector
			local target = face.Position - Vector3.new(0, 0.8, 0)
			local distance = math.max(2.5, 7 - t * 6)
			local shake = Vector3.new(math.random() - 0.5, math.random() - 0.5, math.random() - 0.5) * 0.7
			camera.CFrame = CFrame.lookAt(target + look * distance + Vector3.new(0, 0.6, 0) + shake, target)
		end
	end)
end)

player.CharacterAdded:Connect(function()
	camera.CameraType = Enum.CameraType.Custom
	jumpscareActive = false
	jumpOverlay.Visible = false
	endToken += 1
	endOverlay.Visible = false
	leaveMazeVisuals()
end)

---------------------------------------------------------------------------
-- Jeden Frame: Zeit, Countdown, Monster-Nähe
---------------------------------------------------------------------------
RunService.RenderStepped:Connect(function(dt)
	if inMatch and matchInfo then
		local elapsed = workspace:GetServerTimeNow() - matchInfo.startedAt
		local diff = Config.Difficulties[matchInfo.difficulty]
		hudLabel.Text = ("%s  ·  %s"):format(string.upper(diff.DisplayName), formatTime(elapsed))
		local untilMonsters = matchInfo.firstMonsterDelay - elapsed
		if untilMonsters > 0 and not jumpscareActive then
			countdownLabel.Visible = true
			countdownLabel.Text = ("Die Spiegel erwachen in %d …"):format(math.ceil(untilMonsters))
		else
			countdownLabel.Visible = false
		end
	end

	local character = player.Character
	local rootPart = character and character:FindFirstChild("HumanoidRootPart")
	local target = 0
	if inMatch and rootPart then
		local nearest = math.huge
		for _, model in ipairs(CollectionService:GetTagged(MONSTER_TAG)) do
			local monsterRoot = model:IsA("Model") and model.PrimaryPart
			if monsterRoot then
				local d = (monsterRoot.Position - rootPart.Position).Magnitude
				if d < nearest then
					nearest = d
				end
			end
		end
		target = math.clamp(1 - (nearest - 8) / 45, 0, 1)
	end
	danger += (target - danger) * math.min(1, dt * 5)
	dangerVignette.GroupTransparency = 1 - danger * 0.85
	if heartbeatSound then
		heartbeatSound.Volume = danger * 1.2
		heartbeatSound.PlaybackSpeed = 1 + danger * 0.6
	end

	local humanoid = character and character:FindFirstChildOfClass("Humanoid")
	if humanoid and not jumpscareActive then
		if danger > 0.05 then
			local shake = Vector3.new(math.random() - 0.5, math.random() - 0.5, 0) * danger * 0.3
			humanoid.CameraOffset = shake
		elseif humanoid.CameraOffset ~= Vector3.zero then
			humanoid.CameraOffset = Vector3.zero
		end
	end
end)

applyLighting(Config.LobbyLighting, false)

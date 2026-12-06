-- SPIEGELKABINETT – Installer
-- In Roblox Studio: Ansicht (View) > Befehlsleiste (Command Bar) öffnen,
-- diesen GESAMTEN Text hineinkopieren und Enter drücken.
-- Danach auf Play drücken. Vorhandene Skripte mit gleichem Namen werden ersetzt.

local services = {
	ReplicatedStorage = game:GetService("ReplicatedStorage"),
	ServerScriptService = game:GetService("ServerScriptService"),
	StarterPlayerScripts = game:GetService("StarterPlayer"):WaitForChild("StarterPlayerScripts"),
}
local function install(serviceName, folderName, name, className, source)
	local parent = services[serviceName]
	if folderName then
		local folder = parent:FindFirstChild(folderName)
		if not folder then
			folder = Instance.new("Folder")
			folder.Name = folderName
			folder.Parent = parent
		end
		parent = folder
	end
	local old = parent:FindFirstChild(name)
	if old then old:Destroy() end
	local script = Instance.new(className)
	script.Name = name
	script.Source = source
	script.Parent = parent
end

install("ReplicatedStorage", nil, "SpiegelConfig", "ModuleScript", [=[
-- SpiegelConfig (ModuleScript in ReplicatedStorage)
-- Hier kannst du das ganze Spiel einstellen, ohne den restlichen Code anzufassen.

local Config = {}

Config.GameName = "Spiegelkabinett"

-- Spieler
Config.PlayerWalkSpeed = 16 -- Roblox-Standard. Die Monster sind nur ein bisschen schneller (siehe Schwierigkeit).
Config.MaxPartySize = 4 -- maximale Spieleranzahl pro Kreis (1 = Singleplayer, 2 = mit Kumpel, ...)

-- Ablauf
Config.FirstMonsterDelay = 10 -- Sekunden, bis die ersten Monster aus den Spiegeln kommen
Config.LobbyCountdown = 5 -- Countdown im Kreis, bevor alle teleportiert werden
Config.SoloCountdown = 3 -- Countdown, wenn man allein spielt
Config.ReturnToLobbyDelay = 4 -- Sekunden nach Sieg, bis man zurück in die Lobby kommt

-- Labyrinth-Maße (in Studs)
Config.CellSize = 14 -- Breite eines Gangs
Config.WallHeight = 16 -- Höhe der Spiegel
Config.CatchDistance = 4 -- so nah muss ein Monster kommen, um dich zu fressen

-- Wo die Labyrinthe gebaut werden (weit weg von der Lobby, mehrere Runden gleichzeitig möglich)
Config.MatchAreaStart = Vector3.new(1500, 0, 0)
Config.MatchAreaSpacing = 1200

-- Sounds: trage hier IDs aus dem Roblox Creator Store ein, z. B. "rbxassetid://1234567890".
-- Leer lassen = kein Sound. (Wir geben bewusst keine IDs vor, weil viele Audio-IDs privat sind.)
Config.Sounds = {
	LobbyMusic = "", -- Zirkusmusik in der Lobby
	MazeAmbience = "", -- gruselige Hintergrundgeräusche im Labyrinth
	MonsterGrowl = "", -- Knurren/Lachen der Monster (3D, wird lauter wenn sie näher kommen)
	MirrorBreak = "", -- Spiegel zerspringt
	Jumpscare = "", -- Schrei beim Gefressenwerden
	Heartbeat = "", -- Herzschlag, wenn ein Monster in der Nähe ist
}

-- Maps (aktuell eine; weitere können später ergänzt werden)
Config.Maps = {
	{
		Id = "Spiegelkabinett",
		Name = "Spiegelkabinett",
		Description = "Ein riesiges Spiegellabyrinth unter dem Zirkuszelt. Irgendwo ist der Ausgang …",
	},
}

-- Licht in der Lobby
Config.LobbyLighting = {
	ClockTime = 20.5,
	Brightness = 1.5,
	Ambient = Color3.fromRGB(70, 55, 80),
	OutdoorAmbient = Color3.fromRGB(80, 60, 90),
	FogStart = 0,
	FogEnd = 100000,
	FogColor = Color3.fromRGB(40, 25, 50),
	ExposureCompensation = 0,
}

Config.DifficultyOrder = { "Einfach", "Normal", "Albtraum" }

Config.Difficulties = {
	Einfach = {
		DisplayName = "Einfach",
		Description = "Kleineres Labyrinth, mehr Licht, wenige und langsamere Monster.",
		Color = Color3.fromRGB(90, 210, 120),
		MazeSize = 15, -- 15 x 15 Gänge
		LoopChance = 0.10, -- Anteil zusätzlicher Durchgänge (Rundwege zum Entkommen)
		MonsterSpeed = 17, -- Spieler = 16
		WanderSpeedFactor = 0.55, -- Tempo, wenn das Monster niemanden jagt
		StartMonsters = 1, -- so viele kommen nach 10 Sekunden
		MaxMonsters = 3,
		SpawnInterval = 45, -- alle X Sekunden kommt ein weiteres Monster
		HuntRange = 7, -- ab dieser Entfernung (in Gängen) wittert dich ein Monster
		SpawnMinCells = 7, -- Monster erscheinen nie näher als X Gänge
		SpawnMaxCells = 16,
		LightChance = 0.18, -- Anteil der Gänge mit Deckenlampe
		FlashlightRange = 60,
		Lighting = {
			ClockTime = 0,
			Brightness = 0.6,
			Ambient = Color3.fromRGB(55, 45, 65),
			OutdoorAmbient = Color3.fromRGB(40, 30, 50),
			FogStart = 10,
			FogEnd = 170,
			FogColor = Color3.fromRGB(30, 20, 40),
			ExposureCompensation = 0,
			AtmosphereDensity = 0.3,
		},
		Theme = {
			FloorA = Color3.fromRGB(235, 230, 220),
			FloorB = Color3.fromRGB(30, 28, 35),
			Mirror = Color3.fromRGB(205, 215, 225),
			CeilingA = Color3.fromRGB(190, 30, 40),
			CeilingB = Color3.fromRGB(240, 230, 210),
			Light = Color3.fromRGB(255, 210, 150),
		},
	},

	Normal = {
		DisplayName = "Normal",
		Description = "Großes Labyrinth, dunkle Gänge, mehrere Monster jagen dich.",
		Color = Color3.fromRGB(240, 190, 60),
		MazeSize = 21,
		LoopChance = 0.06,
		MonsterSpeed = 18,
		WanderSpeedFactor = 0.6,
		StartMonsters = 2,
		MaxMonsters = 5,
		SpawnInterval = 32,
		HuntRange = 10,
		SpawnMinCells = 6,
		SpawnMaxCells = 14,
		LightChance = 0.12,
		FlashlightRange = 48,
		Lighting = {
			ClockTime = 0,
			Brightness = 0.3,
			Ambient = Color3.fromRGB(28, 22, 36),
			OutdoorAmbient = Color3.fromRGB(20, 15, 28),
			FogStart = 5,
			FogEnd = 110,
			FogColor = Color3.fromRGB(20, 12, 28),
			ExposureCompensation = -0.2,
			AtmosphereDensity = 0.45,
		},
		Theme = {
			FloorA = Color3.fromRGB(210, 205, 195),
			FloorB = Color3.fromRGB(25, 20, 30),
			Mirror = Color3.fromRGB(185, 190, 215),
			CeilingA = Color3.fromRGB(150, 20, 35),
			CeilingB = Color3.fromRGB(35, 25, 45),
			Light = Color3.fromRGB(255, 170, 120),
		},
	},

	Albtraum = {
		DisplayName = "Albtraum",
		Description = "Riesiges Labyrinth, fast kein Licht, viele schnelle Monster. Viel Glück …",
		Color = Color3.fromRGB(220, 40, 50),
		MazeSize = 29,
		LoopChance = 0.04,
		MonsterSpeed = 19,
		WanderSpeedFactor = 0.65,
		StartMonsters = 3,
		MaxMonsters = 8,
		SpawnInterval = 22,
		HuntRange = 14,
		SpawnMinCells = 5,
		SpawnMaxCells = 12,
		LightChance = 0.06,
		FlashlightRange = 36,
		Lighting = {
			ClockTime = 0,
			Brightness = 0,
			Ambient = Color3.fromRGB(12, 6, 14),
			OutdoorAmbient = Color3.fromRGB(8, 4, 10),
			FogStart = 0,
			FogEnd = 70,
			FogColor = Color3.fromRGB(12, 2, 8),
			ExposureCompensation = -0.4,
			AtmosphereDensity = 0.6,
		},
		Theme = {
			FloorA = Color3.fromRGB(90, 10, 20),
			FloorB = Color3.fromRGB(12, 8, 12),
			Mirror = Color3.fromRGB(150, 130, 160),
			CeilingA = Color3.fromRGB(60, 5, 15),
			CeilingB = Color3.fromRGB(15, 10, 18),
			Light = Color3.fromRGB(255, 60, 60),
		},
	},
}

return Config
]=])

install("ServerScriptService", "Spiegelkabinett", "Util", "ModuleScript", [=[
-- Util (ModuleScript): kleine Helfer zum Bauen von Parts und Schildern

local Util = {}

-- Erstellt ein verankertes Part. Shape wird zuerst gesetzt (wichtig für Kugeln).
function Util.part(props)
	local p = Instance.new(props.ClassName or "Part")
	if props.Shape then
		p.Shape = props.Shape
	end
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	if props.Size then
		p.Size = props.Size
	end
	for key, value in pairs(props) do
		if key ~= "ClassName" and key ~= "Shape" and key ~= "Parent" and key ~= "Size" then
			p[key] = value
		end
	end
	if props.Parent then
		p.Parent = props.Parent
	end
	return p
end

-- Ein dünnes Part zwischen zwei Punkten (Schnüre, Kabel, Risse ...)
function Util.beam(parent, a, b, thickness, color, material)
	local length = math.max((b - a).Magnitude, 0.05)
	local cframe
	if length < 0.1 or math.abs((b - a).Unit.Y) > 0.999 then
		-- senkrecht: lookAt wäre hier ungenau, also einfach um 90° kippen
		cframe = CFrame.new((a + b) / 2) * CFrame.Angles(math.rad(90), 0, 0)
	else
		cframe = CFrame.lookAt((a + b) / 2, b)
	end
	return Util.part({
		Name = "Schnur",
		Size = Vector3.new(thickness, thickness, length),
		CFrame = cframe,
		Color = color,
		Material = material or Enum.Material.SmoothPlastic,
		CanCollide = false,
		CastShadow = false,
		Parent = parent,
	})
end

-- Text auf eine Fläche eines Parts schreiben
function Util.surfaceText(part, face, text, options)
	options = options or {}
	local gui = Instance.new("SurfaceGui")
	gui.Face = face
	gui.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	gui.PixelsPerStud = options.PixelsPerStud or 30
	gui.LightInfluence = options.LightInfluence or 0
	gui.Parent = part

	local label = Instance.new("TextLabel")
	label.Size = options.Size or UDim2.fromScale(1, 1)
	label.Position = options.Position or UDim2.fromScale(0, 0)
	label.BackgroundTransparency = 1
	label.Text = text
	label.TextScaled = true
	label.TextWrapped = true
	label.Font = options.Font or Enum.Font.Bangers
	label.TextColor3 = options.Color or Color3.new(1, 1, 1)
	label.Rotation = options.Rotation or 0
	label.Parent = gui

	if options.StrokeColor then
		local stroke = Instance.new("UIStroke")
		stroke.Color = options.StrokeColor
		stroke.Thickness = options.StrokeThickness or 2
		stroke.Parent = label
	end
	return label, gui
end

-- Horizontal liegende Scheibe (Zylinder mit vertikaler Achse)
function Util.disc(props)
	local position = props.Position
	props.Position = nil
	props.Shape = Enum.PartType.Cylinder
	props.Size = Vector3.new(props.Thickness, props.Diameter, props.Diameter)
	props.Thickness = nil
	props.Diameter = nil
	props.CFrame = CFrame.new(position) * CFrame.Angles(0, 0, math.rad(90))
	return Util.part(props)
end

return Util
]=])

install("ServerScriptService", "Spiegelkabinett", "MazeGenerator", "ModuleScript", [=[
-- MazeGenerator (ModuleScript): erzeugt das Labyrinth als Gitter aus Zellen (reine Logik, keine Parts)
--
-- Koordinaten: x = 1..size (Richtung +X), z = 1..size (Richtung +Z)
-- Jede Zelle hat vier mögliche Wände: N (-Z), S (+Z), E (+X), W (-X)

local MazeGenerator = {}

local DIRS = {
	N = { dx = 0, dz = -1, opposite = "S" },
	S = { dx = 0, dz = 1, opposite = "N" },
	E = { dx = 1, dz = 0, opposite = "W" },
	W = { dx = -1, dz = 0, opposite = "E" },
}
local DIR_ORDER = { "N", "E", "S", "W" }

MazeGenerator.DIRS = DIRS
MazeGenerator.DIR_ORDER = DIR_ORDER

local Maze = {}
Maze.__index = Maze

function Maze:key(x, z)
	return (z - 1) * self.size + x
end

function Maze:inBounds(x, z)
	return x >= 1 and x <= self.size and z >= 1 and z <= self.size
end

function Maze:hasWall(x, z, dir)
	return self.walls[self:key(x, z)][dir]
end

function Maze:removeWall(x, z, dir)
	self.walls[self:key(x, z)][dir] = false
	local info = DIRS[dir]
	local nx, nz = x + info.dx, z + info.dz
	if self:inBounds(nx, nz) then
		self.walls[self:key(nx, nz)][info.opposite] = false
	end
end

-- Alle Nachbarzellen, die ohne Wand erreichbar sind
function Maze:openNeighbors(x, z)
	local result = {}
	local cellWalls = self.walls[self:key(x, z)]
	for _, dir in ipairs(DIR_ORDER) do
		if not cellWalls[dir] then
			local info = DIRS[dir]
			local nx, nz = x + info.dx, z + info.dz
			if self:inBounds(nx, nz) then
				table.insert(result, { x = nx, z = nz, dir = dir })
			end
		end
	end
	return result
end

-- Breitensuche: Weglänge (in Zellen) von (sx, sz) zu jeder Zelle
function Maze:distanceField(sx, sz)
	local dist = {}
	local queueX, queueZ = { sx }, { sz }
	local head = 1
	dist[self:key(sx, sz)] = 0
	while head <= #queueX do
		local x, z = queueX[head], queueZ[head]
		head += 1
		local d = dist[self:key(x, z)]
		for _, n in ipairs(self:openNeighbors(x, z)) do
			local k = self:key(n.x, n.z)
			if dist[k] == nil then
				dist[k] = d + 1
				table.insert(queueX, n.x)
				table.insert(queueZ, n.z)
			end
		end
	end
	return dist
end

function Maze:isDeadEnd(x, z)
	return #self:openNeighbors(x, z) == 1
end

-- rng: ein Roblox-Random-Objekt (Random.new())
function MazeGenerator.generate(size, loopChance, rng)
	local self = setmetatable({ size = size, walls = {} }, Maze)

	for z = 1, size do
		for x = 1, size do
			self.walls[self:key(x, z)] = { N = true, S = true, E = true, W = true }
		end
	end

	-- "Growing Tree"-Algorithmus: meistens die neueste Zelle (lange, verwinkelte Gänge),
	-- manchmal eine zufällige (viele Abzweigungen und Sackgassen) -> sehr schweres Labyrinth
	local visited = { [self:key(1, 1)] = true }
	local active = { { 1, 1 } }
	while #active > 0 do
		local index
		if rng:NextNumber() < 0.75 then
			index = #active
		else
			index = rng:NextInteger(1, #active)
		end
		local cell = active[index]
		local x, z = cell[1], cell[2]

		local options = {}
		for _, dir in ipairs(DIR_ORDER) do
			local info = DIRS[dir]
			local nx, nz = x + info.dx, z + info.dz
			if self:inBounds(nx, nz) and not visited[self:key(nx, nz)] then
				table.insert(options, dir)
			end
		end

		if #options > 0 then
			local dir = options[rng:NextInteger(1, #options)]
			local info = DIRS[dir]
			local nx, nz = x + info.dx, z + info.dz
			self:removeWall(x, z, dir)
			visited[self:key(nx, nz)] = true
			table.insert(active, { nx, nz })
		else
			table.remove(active, index)
		end
	end

	-- Ein paar zusätzliche Durchgänge, damit man Monstern im Kreis entkommen kann
	for z = 1, size do
		for x = 1, size do
			for _, dir in ipairs({ "E", "S" }) do
				local info = DIRS[dir]
				if self:inBounds(x + info.dx, z + info.dz) and self:hasWall(x, z, dir) and rng:NextNumber() < loopChance then
					self:removeWall(x, z, dir)
				end
			end
		end
	end

	-- Start in der Ecke, Ausgang am Rand an der am weitesten entfernten Stelle
	self.start = { x = 1, z = 1 }
	local dist = self:distanceField(1, 1)
	local best, bx, bz = -1, size, size
	for z = 1, size do
		for x = 1, size do
			if x == 1 or z == 1 or x == size or z == size then
				local d = dist[self:key(x, z)]
				if d and d > best then
					best, bx, bz = d, x, z
				end
			end
		end
	end

	local exitDir
	if bx == size then
		exitDir = "E"
	elseif bz == size then
		exitDir = "S"
	elseif bx == 1 then
		exitDir = "W"
	else
		exitDir = "N"
	end
	self.walls[self:key(bx, bz)][exitDir] = false
	self.exit = { x = bx, z = bz, dir = exitDir, distance = best }

	return self
end

return MazeGenerator
]=])

install("ServerScriptService", "Spiegelkabinett", "MazeBuilder", "ModuleScript", [=[
-- MazeBuilder (ModuleScript): baut aus dem Labyrinth-Gitter das echte Spiegelkabinett aus Parts

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage:WaitForChild("SpiegelConfig"))
local Util = require(script.Parent.Util)
local MazeGenerator = require(script.Parent.MazeGenerator)

local DIRS = MazeGenerator.DIRS

local MazeBuilder = {}

local GOLD = Color3.fromRGB(212, 170, 60)
local MIRROR_TINTS = {
	Color3.fromRGB(255, 170, 220), -- rosa
	Color3.fromRGB(160, 240, 255), -- türkis
	Color3.fromRGB(200, 160, 255), -- lila
	Color3.fromRGB(255, 230, 150), -- gold
}
local SCRIBBLES = {
	"HAHAHA",
	"DREH DICH NICHT UM",
	"ES SIEHT DICH",
	"KEIN AUSWEG",
	"LÄCHLE!",
	"ZU SPÄT",
	"WER IST HINTER DIR?",
	"HIER ENTLANG ->",
	"<- HIER ENTLANG",
	"SPIEGLEIN SPIEGLEIN ...",
}
local BALLOON_COLORS = {
	Color3.fromRGB(220, 40, 50),
	Color3.fromRGB(250, 200, 40),
	Color3.fromRGB(60, 160, 240),
	Color3.fromRGB(150, 60, 200),
	Color3.fromRGB(60, 200, 110),
}

-- Fläche eines Wand-Parts, die in Richtung "normal" zeigt
local function faceFor(normal)
	if math.abs(normal.X) > 0.5 then
		return normal.X > 0 and Enum.NormalId.Right or Enum.NormalId.Left
	else
		return normal.Z > 0 and Enum.NormalId.Back or Enum.NormalId.Front
	end
end
MazeBuilder.faceFor = faceFor

function MazeBuilder.build(maze, origin, difficulty, rng)
	local C = Config.CellSize
	local H = Config.WallHeight
	local T = 1 -- Spiegeldicke
	local P = 1.6 -- Säulenbreite
	local size = maze.size
	local theme = difficulty.Theme

	local folder = Instance.new("Folder")
	folder.Name = "Spiegellabyrinth"

	local floorFolder = Instance.new("Folder")
	floorFolder.Name = "Boden"
	floorFolder.Parent = folder
	local wallFolder = Instance.new("Folder")
	wallFolder.Name = "Spiegel"
	wallFolder.Parent = folder
	local decoFolder = Instance.new("Folder")
	decoFolder.Name = "Deko"
	decoFolder.Parent = folder

	local function cellCenter(x, z)
		return origin + Vector3.new((x - 0.5) * C, 0, (z - 0.5) * C)
	end

	-- Boden: Schachbrett wie im Zirkus
	for z = 1, size do
		for x = 1, size do
			Util.part({
				Name = "Fliese",
				Size = Vector3.new(C, 1, C),
				CFrame = CFrame.new(cellCenter(x, z) - Vector3.new(0, 0.5, 0)),
				Color = ((x + z) % 2 == 0) and theme.FloorA or theme.FloorB,
				Material = Enum.Material.Marble,
				CastShadow = false,
				Parent = floorFolder,
			})
		end
	end

	-- Decke: rot-weiß gestreifter Zeltstoff
	for z = 1, size do
		Util.part({
			Name = "Zeltdecke",
			Size = Vector3.new(size * C + P, 1, C),
			CFrame = CFrame.new(origin + Vector3.new(size * C / 2, H + 0.5, (z - 0.5) * C)),
			Color = (z % 2 == 0) and theme.CeilingA or theme.CeilingB,
			Material = Enum.Material.Fabric,
			CastShadow = false,
			Parent = decoFolder,
		})
	end

	-- Goldene Säulen an allen Ecken
	for gz = 0, size do
		for gx = 0, size do
			Util.part({
				Name = "Saeule",
				Size = Vector3.new(P, H, P),
				CFrame = CFrame.new(origin + Vector3.new(gx * C, H / 2, gz * C)),
				Color = GOLD,
				Material = Enum.Material.Metal,
				Parent = wallFolder,
			})
		end
	end

	-- Spiegelwände
	local walls = {}
	local wallByKey = {}

	local function addWall(x, z, dir)
		local info = DIRS[dir]
		local center = cellCenter(x, z) + Vector3.new(info.dx * C / 2, H / 2, info.dz * C / 2)
		local wallSize
		if info.dx ~= 0 then
			wallSize = Vector3.new(T, H, C - P)
		else
			wallSize = Vector3.new(C - P, H, T)
		end

		local color = theme.Mirror
		if rng:NextNumber() < 0.15 then
			color = theme.Mirror:Lerp(MIRROR_TINTS[rng:NextInteger(1, #MIRROR_TINTS)], 0.45)
		end

		local part = Util.part({
			Name = "Spiegel",
			Size = wallSize,
			CFrame = CFrame.new(center),
			Color = color,
			Material = Enum.Material.Glass,
			Reflectance = 0.6,
			Parent = wallFolder,
		})

		local entry = { part = part, broken = false, sides = {} }
		-- Seite in Zelle (x, z): Normale zeigt in die Zelle hinein
		table.insert(entry.sides, { x = x, z = z, normal = Vector3.new(-info.dx, 0, -info.dz) })
		local nx, nz = x + info.dx, z + info.dz
		if maze:inBounds(nx, nz) then
			table.insert(entry.sides, { x = nx, z = nz, normal = Vector3.new(info.dx, 0, info.dz) })
		end
		table.insert(walls, entry)
		wallByKey[x .. "," .. z .. "," .. dir] = entry

		-- Gruselige Schmierereien auf manchen Spiegeln
		if rng:NextNumber() < 0.05 then
			local side = entry.sides[rng:NextInteger(1, #entry.sides)]
			Util.surfaceText(part, faceFor(side.normal), SCRIBBLES[rng:NextInteger(1, #SCRIBBLES)], {
				Font = Enum.Font.Creepster,
				Color = Color3.fromRGB(170, 0, 10),
				LightInfluence = 1,
				Size = UDim2.fromScale(0.9, 0.35),
				Position = UDim2.fromScale(0.05, 0.3),
				Rotation = rng:NextNumber(-10, 10),
			})
		end
		return entry
	end

	for z = 1, size do
		for x = 1, size do
			local w = maze.walls[maze:key(x, z)]
			if w.E then
				addWall(x, z, "E")
			end
			if w.S then
				addWall(x, z, "S")
			end
			if x == 1 and w.W then
				addWall(x, z, "W")
			end
			if z == 1 and w.N then
				addWall(x, z, "N")
			end
		end
	end

	-- Deckenlampen (manche flackern)
	local flickerLights = {}
	for z = 1, size do
		for x = 1, size do
			if rng:NextNumber() < difficulty.LightChance then
				local pos = cellCenter(x, z) + Vector3.new(0, H - 2, 0)
				Util.beam(decoFolder, pos, pos + Vector3.new(0, 2, 0), 0.12, Color3.fromRGB(20, 20, 20))
				local bulb = Util.part({
					Name = "Gluehbirne",
					Shape = Enum.PartType.Ball,
					Size = Vector3.new(1.2, 1.2, 1.2),
					CFrame = CFrame.new(pos),
					Color = theme.Light,
					Material = Enum.Material.Neon,
					CanCollide = false,
					CastShadow = false,
					Parent = decoFolder,
				})
				local light = Instance.new("PointLight")
				light.Range = 20
				light.Brightness = 1.2
				light.Color = theme.Light
				light.Shadows = true
				light.Parent = bulb
				if rng:NextNumber() < 0.35 then
					table.insert(flickerLights, { bulb = bulb, light = light })
				end
			end
		end
	end

	-- Deko in Sackgassen: Luftballons, Zirkuskisten, Puppenköpfe
	local function addBalloons(base)
		local knot = base + Vector3.new(0, 3, 0)
		for i = 1, 3 do
			local offset = Vector3.new(rng:NextNumber(-1.6, 1.6), rng:NextNumber(5, 8), rng:NextNumber(-1.6, 1.6))
			local balloon = Util.part({
				Name = "Ballon",
				Shape = Enum.PartType.Ball,
				Size = Vector3.new(2.2, 2.2, 2.2),
				CFrame = CFrame.new(base + offset),
				Color = BALLOON_COLORS[rng:NextInteger(1, #BALLOON_COLORS)],
				Material = Enum.Material.SmoothPlastic,
				Reflectance = 0.15,
				CanCollide = false,
				Parent = decoFolder,
			})
			Util.beam(decoFolder, knot, balloon.Position - Vector3.new(0, 1.1, 0), 0.06, Color3.fromRGB(240, 240, 240))
		end
		Util.part({
			Name = "Gewicht",
			Size = Vector3.new(0.8, 0.6, 0.8),
			CFrame = CFrame.new(base + Vector3.new(0, 0.3, 0)),
			Color = Color3.fromRGB(40, 40, 40),
			Parent = decoFolder,
		})
		Util.beam(decoFolder, base + Vector3.new(0, 0.6, 0), knot, 0.06, Color3.fromRGB(240, 240, 240))
	end

	local function addCrate(base)
		local crate = Util.part({
			Name = "Zirkuskiste",
			Size = Vector3.new(3.4, 3.4, 3.4),
			CFrame = CFrame.new(base + Vector3.new(0, 1.7, 0)) * CFrame.Angles(0, rng:NextNumber(0, math.pi), 0),
			Color = Color3.fromRGB(170, 25, 35),
			Material = Enum.Material.Wood,
			Parent = decoFolder,
		})
		for _, y in ipairs({ -0.9, 0.9 }) do
			Util.part({
				Name = "Streifen",
				Size = Vector3.new(3.5, 0.4, 3.5),
				CFrame = crate.CFrame * CFrame.new(0, y, 0),
				Color = Color3.fromRGB(245, 235, 215),
				Material = Enum.Material.Wood,
				Parent = decoFolder,
			})
		end
	end

	local function addDollHead(base, facing)
		local head = Util.part({
			Name = "Puppenkopf",
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(2.4, 2.4, 2.4),
			CFrame = CFrame.lookAt(base + Vector3.new(0, 1.2, 0), base + Vector3.new(0, 1.2, 0) + facing),
			Color = Color3.fromRGB(235, 225, 215),
			Material = Enum.Material.SmoothPlastic,
			Parent = decoFolder,
		})
		Util.part({
			Name = "Grinsen",
			Size = Vector3.new(1.3, 0.2, 0.2),
			CFrame = head.CFrame * CFrame.new(0, -0.35, -1.05),
			Color = Color3.fromRGB(180, 0, 20),
			Material = Enum.Material.Neon,
			CanCollide = false,
			Parent = decoFolder,
		})
		for _, sx in ipairs({ -0.45, 0.45 }) do
			Util.part({
				Name = "Auge",
				Shape = Enum.PartType.Ball,
				Size = Vector3.new(0.35, 0.35, 0.35),
				CFrame = head.CFrame * CFrame.new(sx, 0.25, -1.05),
				Color = Color3.fromRGB(10, 10, 10),
				CanCollide = false,
				Parent = decoFolder,
			})
		end
	end

	local ex, ez = maze.exit.x, maze.exit.z
	for z = 1, size do
		for x = 1, size do
			local isSpecial = (x == 1 and z == 1) or (x == ex and z == ez)
			if not isSpecial and maze:isDeadEnd(x, z) and rng:NextNumber() < 0.4 then
				local opening = maze:openNeighbors(x, z)[1]
				local openDir = Vector3.new(DIRS[opening.dir].dx, 0, DIRS[opening.dir].dz)
				local base = cellCenter(x, z) - openDir * (C * 0.28)
				local roll = rng:NextInteger(1, 3)
				if roll == 1 then
					addBalloons(base)
				elseif roll == 2 then
					addCrate(base)
				else
					addDollHead(base, openDir)
				end
			end
		end
	end

	-- Willkommensschild am Start (Nordwand der Startzelle, zeigt nach +Z in die Zelle)
	local startWall = wallByKey["1,1,N"]
	if startWall then
		Util.surfaceText(startWall.part, Enum.NormalId.Back, "WILLKOMMEN IM SPIEGELKABINETT\nFinde den Ausgang … bevor SIE dich finden", {
			Font = Enum.Font.Bangers,
			Color = Color3.fromRGB(255, 215, 90),
			StrokeColor = Color3.fromRGB(60, 0, 0),
			Size = UDim2.fromScale(0.9, 0.4),
			Position = UDim2.fromScale(0.05, 0.15),
		})
	end

	-- Ausgang: kleine Kammer außerhalb des Labyrinths mit grünem Licht
	local exitInfo = DIRS[maze.exit.dir]
	local exitVec = Vector3.new(exitInfo.dx, 0, exitInfo.dz)
	local sideVec = Vector3.new(exitInfo.dz, 0, exitInfo.dx) -- quer zum Ausgang
	local exitCellCenter = cellCenter(ex, ez)
	local chamberCenter = exitCellCenter + exitVec * C
	local doorCenter = exitCellCenter + exitVec * (C / 2)
	local exitGreen = Color3.fromRGB(60, 255, 120)

	local exitFolder = Instance.new("Folder")
	exitFolder.Name = "Ausgang"
	exitFolder.Parent = folder

	Util.part({
		Name = "AusgangBoden",
		Size = Vector3.new(C + P, 1, C + P),
		CFrame = CFrame.new(chamberCenter - Vector3.new(0, 0.5, 0)),
		Color = Color3.fromRGB(30, 80, 45),
		Material = Enum.Material.Marble,
		Parent = exitFolder,
	})
	Util.part({
		Name = "AusgangDach",
		Size = Vector3.new(C + P, 1, C + P),
		CFrame = CFrame.new(chamberCenter + Vector3.new(0, H + 0.5, 0)),
		Color = Color3.fromRGB(15, 30, 20),
		Parent = exitFolder,
	})
	-- Seitenwände und Rückwand der Kammer
	for _, s in ipairs({ -1, 1 }) do
		local pos = chamberCenter + sideVec * (s * C / 2) + Vector3.new(0, H / 2, 0)
		Util.part({
			Name = "AusgangWand",
			Size = (math.abs(sideVec.X) > 0.5) and Vector3.new(T, H, C) or Vector3.new(C, H, T),
			CFrame = CFrame.new(pos),
			Color = Color3.fromRGB(20, 60, 35),
			Material = Enum.Material.Glass,
			Reflectance = 0.3,
			Parent = exitFolder,
		})
	end
	local backPos = chamberCenter + exitVec * (C / 2) + Vector3.new(0, H / 2, 0)
	local backWall = Util.part({
		Name = "Licht am Ende",
		Size = (math.abs(exitVec.X) > 0.5) and Vector3.new(T, H, C) or Vector3.new(C, H, T),
		CFrame = CFrame.new(backPos),
		Color = Color3.fromRGB(200, 255, 215),
		Material = Enum.Material.Neon,
		Parent = exitFolder,
	})
	Util.surfaceText(backWall, faceFor(-exitVec), "FREIHEIT", {
		Font = Enum.Font.Bangers,
		Color = Color3.fromRGB(20, 90, 40),
		Size = UDim2.fromScale(0.9, 0.3),
		Position = UDim2.fromScale(0.05, 0.35),
	})

	-- Grüner Neon-Torbogen + Schild "AUSGANG"
	local archTop = doorCenter + Vector3.new(0, H - 1.5, 0)
	local sign = Util.part({
		Name = "AusgangSchild",
		Size = Vector3.new(C - P, 2.6, 0.4),
		CFrame = CFrame.lookAt(archTop - exitVec * 0.6, archTop - exitVec * 2),
		Color = Color3.fromRGB(10, 40, 20),
		Parent = exitFolder,
	})
	Util.surfaceText(sign, Enum.NormalId.Front, "AUSGANG", {
		Font = Enum.Font.Bangers,
		Color = exitGreen,
		StrokeColor = Color3.fromRGB(0, 40, 10),
	})
	for _, s in ipairs({ -1, 1 }) do
		local pos = doorCenter + sideVec * (s * (C / 2 - P)) + Vector3.new(0, (H - 3) / 2, 0)
		Util.part({
			Name = "Torleuchte",
			Size = Vector3.new(0.5, H - 3, 0.5),
			CFrame = CFrame.new(pos),
			Color = exitGreen,
			Material = Enum.Material.Neon,
			CanCollide = false,
			Parent = exitFolder,
		})
	end
	local exitLight = Instance.new("PointLight")
	exitLight.Color = exitGreen
	exitLight.Range = 26
	exitLight.Brightness = 2
	exitLight.Parent = backWall

	-- Startpositionen (nebeneinander in der Startzelle, Blick in den offenen Gang)
	local startCenter = cellCenter(1, 1)
	local firstOpen = maze:openNeighbors(1, 1)[1]
	local lookDir = Vector3.new(DIRS[firstOpen.dir].dx, 0, DIRS[firstOpen.dir].dz)
	local across = Vector3.new(lookDir.Z, 0, lookDir.X)
	local startCFrames = {}
	local offsets = { -3, 3, -1, 1 }
	for i = 1, #offsets do
		local pos = startCenter + across * offsets[i] - lookDir * 2 + Vector3.new(0, 3.5, 0)
		table.insert(startCFrames, CFrame.lookAt(pos, pos + lookDir))
	end

	return {
		folder = folder,
		cellCenter = cellCenter,
		walls = walls,
		flickerLights = flickerLights,
		startCFrames = startCFrames,
		exitPosition = chamberCenter,
		origin = origin,
	}
end

return MazeBuilder
]=])

install("ServerScriptService", "Spiegelkabinett", "Monster", "ModuleScript", [=[
-- Monster (ModuleScript): baut das Spiegelmonster mit riesigem Maul und großen weißen Zähnen
--
-- Aufbau: ein unsichtbarer, verankerter "Root" wird vom Server bewegt. Alle anderen Teile sind
-- daran festgeschweißt. Der Unterkiefer hängt an einem Weld, dessen Winkel animiert wird (Maul auf/zu).

local CollectionService = game:GetService("CollectionService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage:WaitForChild("SpiegelConfig"))

local Monster = {}
Monster.__index = Monster

Monster.ROOT_HEIGHT = 5 -- Höhe des Roots über dem Boden
Monster.TAG = "Spiegelmonster"

local HINGE = CFrame.new(0, 6.5, 2.0) -- Kiefergelenk (hinten am Kopf)
local JAW_OFFSET = CFrame.new(0, -0.6, -2.3) -- Mitte des Unterkiefers relativ zum Gelenk

local SKIN = Color3.fromRGB(228, 222, 208)
local BODY = Color3.fromRGB(26, 22, 30)
local RAGS = Color3.fromRGB(45, 30, 40)
local TOOTH = Color3.fromRGB(255, 255, 250)
local MOUTH = Color3.fromRGB(120, 0, 12)
local EYE = Color3.fromRGB(255, 30, 30)
local ACCENTS = {
	Color3.fromRGB(170, 15, 30),
	Color3.fromRGB(110, 30, 150),
	Color3.fromRGB(20, 110, 130),
	Color3.fromRGB(200, 120, 10),
}

function Monster.new(parent, cframe, rng)
	local self = setmetatable({}, Monster)
	local accent = ACCENTS[rng:NextInteger(1, #ACCENTS)]

	local model = Instance.new("Model")
	model.Name = "Spiegelmonster"
	model.ModelStreamingMode = Enum.ModelStreamingMode.Atomic

	local root = Instance.new("Part")
	root.Name = "Root"
	root.Size = Vector3.new(2, 2, 2)
	root.Transparency = 1
	root.Anchored = true
	root.CanCollide = false
	root.CanQuery = false
	root.CanTouch = false
	root.CFrame = cframe
	root.Parent = model
	model.PrimaryPart = root
	model.Parent = parent

	local function add(name, shape, size, color, material, offset, anchor)
		anchor = anchor or root
		local p = Instance.new("Part")
		p.Name = name
		if shape then
			p.Shape = shape
		end
		p.Size = size
		p.Color = color
		p.Material = material or Enum.Material.SmoothPlastic
		p.TopSurface = Enum.SurfaceType.Smooth
		p.BottomSurface = Enum.SurfaceType.Smooth
		p.Anchored = false
		p.CanCollide = false
		p.CanQuery = false
		p.CanTouch = false
		p.Massless = true
		p.CastShadow = false
		p.CFrame = anchor.CFrame * offset
		p.Parent = model
		local weld = Instance.new("WeldConstraint")
		weld.Part0 = anchor
		weld.Part1 = p
		weld.Parent = p
		return p
	end

	local BALL = Enum.PartType.Ball
	local CYL = Enum.PartType.Cylinder
	local rad = math.rad

	-- Beine und dürrer Körper
	for _, sx in ipairs({ -0.75, 0.75 }) do
		add("Bein", nil, Vector3.new(0.8, 5, 0.8), BODY, Enum.Material.Fabric, CFrame.new(sx, -2.5, 0))
	end
	add("Koerper", nil, Vector3.new(2.8, 4.6, 1.6), BODY, Enum.Material.Fabric, CFrame.new(0, 2.2, 0))
	for i, sx in ipairs({ -1.05, -0.35, 0.35, 1.05 }) do
		add("Fetzen", nil, Vector3.new(0.6, 2.4, 0.15), RAGS, Enum.Material.Fabric,
			CFrame.new(sx, -0.6, -0.75) * CFrame.Angles(rad(8 + i * 3), 0, rad((i % 2 == 0) and 6 or -6)))
	end
	-- Zirkus-Bommel auf dem Bauch
	for _, y in ipairs({ 3.0, 1.8, 0.6 }) do
		add("Bommel", BALL, Vector3.new(0.7, 0.7, 0.7), accent, Enum.Material.Fabric, CFrame.new(0, y, -0.85))
	end

	-- Halskrause
	add("Halskrause", CYL, Vector3.new(0.9, 4.8, 4.8), accent, Enum.Material.Fabric,
		CFrame.new(0, 4.6, 0) * CFrame.Angles(0, 0, rad(90)))
	add("Halskrause2", CYL, Vector3.new(0.7, 3.9, 3.9), Color3.fromRGB(230, 225, 215), Enum.Material.Fabric,
		CFrame.new(0, 5.1, 0) * CFrame.Angles(0, 0, rad(90)))
	add("Hals", nil, Vector3.new(1, 1.2, 1), SKIN, nil, CFrame.new(0, 5.6, 0.4))

	-- Lange Arme mit Krallen
	for _, s in ipairs({ -1, 1 }) do
		local arm = add("Arm", nil, Vector3.new(0.55, 6.6, 0.55), BODY, Enum.Material.Fabric,
			CFrame.new(s * 1.9, 1.2, -0.5) * CFrame.Angles(rad(-25), 0, rad(s * 10)))
		for _, cx in ipairs({ -0.22, 0, 0.22 }) do
			add("Kralle", nil, Vector3.new(0.16, 1.4, 0.16), Color3.fromRGB(235, 230, 200), nil,
				CFrame.new(cx, -3.7, -0.1) * CFrame.Angles(rad(-20), 0, rad(cx * 60)), arm)
		end
	end

	-- Kopf
	add("Schaedel", BALL, Vector3.new(5.6, 5.6, 5.6), SKIN, nil, CFrame.new(0, 9.4, 0.3))
	add("Face", nil, Vector3.new(5.4, 2.3, 4.9), SKIN, nil, CFrame.new(0, 7.65, -0.25))
	add("Maulhoehle", nil, Vector3.new(4.8, 2.0, 3.4), MOUTH, Enum.Material.Neon, CFrame.new(0, 6.4, 0.3))

	for _, s in ipairs({ -1, 1 }) do
		local eye = add("Auge", BALL, Vector3.new(1.0, 1.0, 1.0), EYE, Enum.Material.Neon, CFrame.new(s * 1.25, 8.9, -2.15))
		if s == 1 then
			local glow = Instance.new("PointLight")
			glow.Color = EYE
			glow.Range = 12
			glow.Brightness = 2
			glow.Parent = eye
		end
		add("Braue", nil, Vector3.new(1.6, 0.3, 0.3), BODY, nil,
			CFrame.new(s * 1.2, 9.75, -2.3) * CFrame.Angles(0, 0, rad(-s * 20)))
		add("Haarbuesche", BALL, Vector3.new(2.4, 2.4, 2.4), accent, Enum.Material.Fabric, CFrame.new(s * 2.7, 9.3, 0.8))
	end

	-- Obere Zähne: riesige weiße Reihe vorne + zwei lange Reißzähne + seitliche Zähne
	for i = 0, 5 do
		local x = -2.2 + i * 0.88
		add("Zahn", nil, Vector3.new(1.2, 1.2, 0.35), TOOTH, nil,
			CFrame.new(x, 6.5, -2.5) * CFrame.Angles(0, 0, rad(45)))
	end
	for _, s in ipairs({ -1, 1 }) do
		add("Reisszahn", nil, Vector3.new(0.5, 2.4, 0.5), TOOTH, nil,
			CFrame.new(s * 1.65, 5.7, -2.35) * CFrame.Angles(0, rad(45), 0))
		for i = 0, 2 do
			add("Zahn", nil, Vector3.new(0.35, 1.0, 1.0), TOOTH, nil,
				CFrame.new(s * 2.5, 6.5, -1.6 + i * 0.9) * CFrame.Angles(rad(45), 0, 0))
		end
	end

	-- Unterkiefer (beweglich)
	local jaw = Instance.new("Part")
	jaw.Name = "Unterkiefer"
	jaw.Size = Vector3.new(5.2, 1.2, 4.7)
	jaw.Color = SKIN
	jaw.Material = Enum.Material.SmoothPlastic
	jaw.TopSurface = Enum.SurfaceType.Smooth
	jaw.BottomSurface = Enum.SurfaceType.Smooth
	jaw.Anchored = false
	jaw.CanCollide = false
	jaw.CanQuery = false
	jaw.CanTouch = false
	jaw.Massless = true
	jaw.CastShadow = false
	jaw.CFrame = root.CFrame * HINGE * JAW_OFFSET
	jaw.Parent = model

	local jawWeld = Instance.new("Weld")
	jawWeld.Part0 = root
	jawWeld.Part1 = jaw
	jawWeld.C0 = HINGE * JAW_OFFSET
	jawWeld.C1 = CFrame.new()
	jawWeld.Parent = jaw

	-- Rachen und Zunge bewegen sich mit dem Unterkiefer
	add("Rachen", nil, Vector3.new(4.6, 2.0, 3.2), MOUTH, Enum.Material.Neon, CFrame.new(0, 1.6, 0.5), jaw)
	add("Zunge", nil, Vector3.new(2.6, 0.35, 3.2), Color3.fromRGB(170, 40, 60), nil, CFrame.new(0, 0.7, 0.1), jaw)
	for i = 0, 5 do
		local x = -2.1 + i * 0.84
		add("Zahn", nil, Vector3.new(1.0, 1.0, 0.35), TOOTH, nil,
			CFrame.new(x, 0.6, -2.15) * CFrame.Angles(0, 0, rad(45)), jaw)
	end
	for _, s in ipairs({ -1, 1 }) do
		for i = 0, 1 do
			add("Zahn", nil, Vector3.new(0.35, 0.9, 0.9), TOOTH, nil,
				CFrame.new(s * 2.4, 0.6, -1.3 + i * 0.9) * CFrame.Angles(rad(45), 0, 0), jaw)
		end
	end

	-- Sound (optional)
	if Config.Sounds.MonsterGrowl ~= "" then
		local growl = Instance.new("Sound")
		growl.Name = "Knurren"
		growl.SoundId = Config.Sounds.MonsterGrowl
		growl.Looped = true
		growl.Volume = 0.8
		growl.RollOffMaxDistance = 70
		growl.RollOffMinDistance = 8
		growl.Parent = root
		growl:Play()
	end

	CollectionService:AddTag(model, Monster.TAG)

	self.model = model
	self.root = root
	self.jawWeld = jawWeld
	return self
end

function Monster:setPose(cframe, jawAngle)
	self.root.CFrame = cframe
	self.jawWeld.C0 = HINGE * CFrame.Angles(-jawAngle, 0, 0) * JAW_OFFSET
end

function Monster:destroy()
	if self.model then
		self.model:Destroy()
		self.model = nil
	end
end

return Monster
]=])

install("ServerScriptService", "Spiegelkabinett", "Match", "ModuleScript", [=[
-- Match (ModuleScript): eine laufende Runde im Spiegellabyrinth
-- Baut das Labyrinth, teleportiert die Gruppe hinein, lässt Monster aus Spiegeln kommen,
-- steuert die Monster-KI und erkennt Sieg (Ausgang erreicht) oder Niederlage (alle gefressen).

local Debris = game:GetService("Debris")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")

local Config = require(ReplicatedStorage:WaitForChild("SpiegelConfig"))
local MazeGenerator = require(script.Parent.MazeGenerator)
local MazeBuilder = require(script.Parent.MazeBuilder)
local Monster = require(script.Parent.Monster)
local Util = require(script.Parent.Util)

local Match = {}
Match.__index = Match

local function flat(v)
	return Vector3.new(v.X, 0, v.Z)
end

-- params: id, origin, players, difficultyName, remotes, lobbySpawn, onPlayerOut(player), onEnded(match)
function Match.new(params)
	local self = setmetatable({}, Match)
	self.id = params.id
	self.origin = params.origin
	self.playerList = params.players
	self.difficultyName = params.difficultyName
	self.diff = Config.Difficulties[params.difficultyName]
	self.remotes = params.remotes
	self.lobbySpawn = params.lobbySpawn
	self.onPlayerOut = params.onPlayerOut
	self.onEnded = params.onEnded
	self.rng = Random.new()
	self.states = {}
	self.monsters = {}
	self.pendingSpawns = 0
	self.fieldTimer = 0
	self.ended = false
	return self
end

function Match:notifyAll(text, color, duration)
	for player, st in pairs(self.states) do
		if player.Parent and st.alive then
			self.remotes.Notify:FireClient(player, text, color, duration)
		end
	end
end

local function addFlashlight(rootPart, diff)
	local attachment = Instance.new("Attachment")
	attachment.Name = "Taschenlampe"
	attachment.Position = Vector3.new(0, 1.2, -0.6)
	attachment.Parent = rootPart

	local spot = Instance.new("SpotLight")
	spot.Face = Enum.NormalId.Front
	spot.Range = diff.FlashlightRange
	spot.Angle = 55
	spot.Brightness = 2.6
	spot.Color = Color3.fromRGB(255, 240, 210)
	spot.Shadows = true
	spot.Parent = attachment

	local aura = Instance.new("PointLight")
	aura.Range = 9
	aura.Brightness = 0.45
	aura.Color = Color3.fromRGB(255, 230, 200)
	aura.Parent = attachment
end

local function removeFlashlight(rootPart)
	local light = rootPart and rootPart:FindFirstChild("Taschenlampe")
	if light then
		light:Destroy()
	end
end

function Match:start()
	local diff = self.diff

	-- Labyrinth erzeugen und bauen
	self.maze = MazeGenerator.generate(diff.MazeSize, diff.LoopChance, self.rng)
	self.build = MazeBuilder.build(self.maze, self.origin, diff, self.rng)
	self.build.folder.Name = "Spiegellabyrinth_" .. self.id
	self.build.folder.Parent = workspace

	self.monsterFolder = Instance.new("Folder")
	self.monsterFolder.Name = "Monster"
	self.monsterFolder.Parent = self.build.folder

	-- Umgebung für Streaming vorladen
	local startCFrames = self.build.startCFrames
	for _, player in ipairs(self.playerList) do
		if player.Parent then
			pcall(function()
				player:RequestStreamAroundAsync(startCFrames[1].Position, 5)
			end)
		end
	end

	-- Spieler teleportieren
	local names = {}
	for i, player in ipairs(self.playerList) do
		local character = player.Character
		local humanoid = character and character:FindFirstChildOfClass("Humanoid")
		local rootPart = character and character:FindFirstChild("HumanoidRootPart")
		if player.Parent and humanoid and rootPart and humanoid.Health > 0 then
			local st = {
				player = player,
				character = character,
				humanoid = humanoid,
				root = rootPart,
				alive = true,
				caught = false,
			}
			self.states[player] = st
			character:PivotTo(startCFrames[((i - 1) % #startCFrames) + 1])
			humanoid.WalkSpeed = Config.PlayerWalkSpeed
			addFlashlight(rootPart, diff)
			st.diedConnection = humanoid.Died:Connect(function()
				self:onPlayerDied(player)
			end)
			table.insert(names, player.DisplayName)
		elseif self.onPlayerOut then
			self.onPlayerOut(player)
		end
	end

	self.startTime = os.clock()
	local info = {
		difficulty = self.difficultyName,
		firstMonsterDelay = Config.FirstMonsterDelay,
		startedAt = workspace:GetServerTimeNow(),
		players = names,
		mazeSize = diff.MazeSize,
	}
	for player in pairs(self.states) do
		self.remotes.MatchStarted:FireClient(player, info)
	end

	if next(self.states) == nil then
		self:finish("lose")
		return
	end

	self.heartbeat = RunService.Heartbeat:Connect(function(dt)
		self:update(dt)
	end)

	-- Flackernde Lampen
	task.spawn(function()
		local lights = self.build.flickerLights
		while not self.ended and #lights > 0 do
			local entry = lights[self.rng:NextInteger(1, #lights)]
			if entry.light.Parent then
				entry.light.Enabled = false
				entry.bulb.Material = Enum.Material.SmoothPlastic
				task.wait(self.rng:NextNumber(0.05, 0.25))
				entry.light.Enabled = true
				entry.bulb.Material = Enum.Material.Neon
			end
			task.wait(self.rng:NextNumber(0.05, 0.6))
		end
	end)
end

-- Zelle, in der eine Position liegt
function Match:cellOf(position)
	local C = Config.CellSize
	local rel = position - self.origin
	local x = math.floor(rel.X / C) + 1
	local z = math.floor(rel.Z / C) + 1
	return x, z, self.maze:inBounds(x, z)
end

-- Wegfelder: für jeden Spieler die Entfernung (in Gängen) zu jeder Zelle
function Match:refreshFields()
	for _, st in pairs(self.states) do
		if st.alive and not st.caught and st.root.Parent then
			local x, z, inside = self:cellOf(st.root.Position)
			if inside then
				if st.cellX ~= x or st.cellZ ~= z or not st.field then
					st.cellX, st.cellZ = x, z
					st.field = self.maze:distanceField(x, z)
				end
			else
				st.field = nil
				st.cellX, st.cellZ = nil, nil
			end
		else
			st.field = nil
		end
	end
end

function Match:minPlayerDistance(x, z)
	local key = self.maze:key(x, z)
	local best
	for _, st in pairs(self.states) do
		if st.alive and st.field then
			local d = st.field[key]
			if d and (best == nil or d < best) then
				best = d
			end
		end
	end
	return best
end

function Match:update(dt)
	if self.ended then
		return
	end
	local diff = self.diff
	local now = os.clock()
	local elapsed = now - self.startTime

	-- Spieler prüfen (gestorben, verlassen, Charakter weg)
	for player, st in pairs(self.states) do
		if st.alive and (player.Parent == nil or st.character.Parent == nil or st.humanoid.Health <= 0) then
			self:onPlayerDied(player)
		end
	end
	if self.ended then
		return
	end

	-- Ausgang erreicht?
	for player, st in pairs(self.states) do
		if st.alive and not st.caught then
			if flat(st.root.Position - self.build.exitPosition).Magnitude < Config.CellSize * 0.55 then
				self:finish("win", player)
				return
			end
		end
	end

	-- Wegfelder aktualisieren
	self.fieldTimer -= dt
	if self.fieldTimer <= 0 then
		self.fieldTimer = 0.2
		self:refreshFields()
	end

	-- Monster kommen aus den Spiegeln
	if not self.firstWaveDone then
		if elapsed >= Config.FirstMonsterDelay then
			self.firstWaveDone = true
			self.nextSpawnAt = elapsed + diff.SpawnInterval
			for _ = 1, diff.StartMonsters do
				self:spawnMonster()
			end
			self:notifyAll("Die Spiegel zerbrechen … LAUF!", Color3.fromRGB(255, 60, 60), 3)
		end
	elseif elapsed >= self.nextSpawnAt then
		self.nextSpawnAt = elapsed + diff.SpawnInterval
		if #self.monsters + self.pendingSpawns < diff.MaxMonsters then
			self:spawnMonster()
			self:notifyAll("Irgendwo zerspringt ein Spiegel …", Color3.fromRGB(255, 120, 120), 3)
		end
	end

	for _, m in ipairs(self.monsters) do
		self:updateMonster(m, dt, now)
		if self.ended then
			return
		end
	end
end

---------------------------------------------------------------------------
-- Monster erscheinen lassen
---------------------------------------------------------------------------

function Match:spawnMonster()
	local diff = self.diff
	local candidates, fallback = {}, {}
	local sx, sz = self.maze.start.x, self.maze.start.z

	for _, wall in ipairs(self.build.walls) do
		if not wall.broken then
			for _, side in ipairs(wall.sides) do
				if not (side.x == sx and side.z == sz) then
					local d = self:minPlayerDistance(side.x, side.z)
					if d then
						if d >= diff.SpawnMinCells and d <= diff.SpawnMaxCells then
							table.insert(candidates, { wall = wall, side = side })
						elseif d >= 4 then
							table.insert(fallback, { wall = wall, side = side })
						end
					end
				end
			end
		end
	end

	local list = (#candidates > 0) and candidates or fallback
	if #list == 0 then
		return
	end
	local pick = list[self.rng:NextInteger(1, #list)]
	pick.wall.broken = true
	self.pendingSpawns += 1

	self:crackMirror(pick.wall, pick.side)
	task.delay(1.3, function()
		self.pendingSpawns -= 1
		if self.ended then
			return
		end
		self:shatterMirror(pick.wall, pick.side)
		self:createMonster(pick.wall, pick.side)
	end)
end

-- Spiegel färbt sich rot und bekommt Risse
function Match:crackMirror(wall, side)
	local part = wall.part
	local normal = side.normal
	local up = Vector3.new(0, 1, 0)
	local right = up:Cross(normal)
	local faceCenter = part.Position + normal * (part.Size.X < part.Size.Z and part.Size.X or part.Size.Z) / 2

	TweenService:Create(part, TweenInfo.new(1.2), { Color = Color3.fromRGB(150, 0, 15) }):Play()

	local glow = Instance.new("PointLight")
	glow.Color = Color3.fromRGB(255, 30, 30)
	glow.Range = 16
	glow.Brightness = 0
	glow.Parent = part
	TweenService:Create(glow, TweenInfo.new(1.2), { Brightness = 3 }):Play()
	wall.glow = glow

	wall.cracks = {}
	for _ = 1, 6 do
		local offset = right * self.rng:NextNumber(-4, 4) + up * self.rng:NextNumber(-5, 5)
		local crack = Util.part({
			Name = "Riss",
			Size = Vector3.new(self.rng:NextNumber(2.5, 6), 0.15, 0.08),
			CFrame = CFrame.fromMatrix(faceCenter + offset + normal * 0.05, right, up) * CFrame.Angles(0, 0, self.rng:NextNumber(0, math.pi)),
			Color = Color3.fromRGB(15, 0, 0),
			CanCollide = false,
			CastShadow = false,
			Parent = self.build.folder,
		})
		table.insert(wall.cracks, crack)
	end
end

-- Spiegel zerspringt: Scherben fliegen heraus
function Match:shatterMirror(wall, side)
	local part = wall.part
	for _, crack in ipairs(wall.cracks or {}) do
		crack:Destroy()
	end
	wall.cracks = nil

	part.Color = Color3.fromRGB(10, 5, 10)
	part.Reflectance = 0
	part.Transparency = 0.35
	if wall.glow then
		TweenService:Create(wall.glow, TweenInfo.new(2), { Brightness = 0.6 }):Play()
	end

	local normal = side.normal
	local up = Vector3.new(0, 1, 0)
	local right = up:Cross(normal)
	for _ = 1, 12 do
		local shardSize = self.rng:NextNumber(0.5, 1.4)
		local pos = part.Position + normal * 0.8 + right * self.rng:NextNumber(-4, 4) + up * self.rng:NextNumber(-5, 5)
		local shard = Util.part({
			Name = "Scherbe",
			Size = Vector3.new(shardSize, shardSize * 1.3, 0.1),
			CFrame = CFrame.new(pos) * CFrame.Angles(self.rng:NextNumber(0, 6), self.rng:NextNumber(0, 6), 0),
			Color = Color3.fromRGB(210, 220, 235),
			Material = Enum.Material.Glass,
			Reflectance = 0.6,
			Anchored = false,
			CanCollide = true,
			CanTouch = false,
			Parent = self.build.folder,
		})
		shard.AssemblyLinearVelocity = normal * self.rng:NextNumber(12, 28) + right * self.rng:NextNumber(-8, 8) + up * self.rng:NextNumber(0, 10)
		Debris:AddItem(shard, 4)
	end

	if Config.Sounds.MirrorBreak ~= "" then
		local sound = Instance.new("Sound")
		sound.SoundId = Config.Sounds.MirrorBreak
		sound.Volume = 1
		sound.RollOffMaxDistance = 120
		sound.Parent = part
		sound:Play()
		Debris:AddItem(sound, 5)
	end
end

function Match:createMonster(wall, side)
	local center = self.build.cellCenter(side.x, side.z)
	local wallFlat = Vector3.new(wall.part.Position.X, self.origin.Y, wall.part.Position.Z)
	local startPos = wallFlat - side.normal * 0.5
	local cf = CFrame.lookAt(startPos + Vector3.new(0, Monster.ROOT_HEIGHT, 0), startPos + Vector3.new(0, Monster.ROOT_HEIGHT, 0) + side.normal)

	local m = {
		obj = Monster.new(self.monsterFolder, cf, self.rng),
		state = "emerging",
		pos = startPos,
		emergeFrom = startPos,
		emergeTo = center,
		emergeT = 0,
		facing = side.normal,
		cx = side.x,
		cz = side.z,
		hunting = false,
		retarget = 0,
		cooldown = 0,
		phase = self.rng:NextNumber(0, 10),
	}
	table.insert(self.monsters, m)
end

---------------------------------------------------------------------------
-- Monster-KI
---------------------------------------------------------------------------

function Match:chooseTarget(m)
	local diff = self.diff
	local mx, mz, inside = self:cellOf(m.pos)
	if not inside then
		mx, mz = m.cx, m.cz
	end
	local key = self.maze:key(mx, mz)
	local bestSt, bestD = nil, math.huge
	for _, st in pairs(self.states) do
		if st.alive and not st.caught and st.field then
			local d = st.field[key]
			if d and d < bestD then
				bestSt, bestD = st, d
			end
		end
	end

	local range = m.hunting and (diff.HuntRange + 4) or diff.HuntRange
	if bestSt and bestD <= range and m.cooldown <= 0 then
		m.hunting = true
		m.target = bestSt
		-- Läuft das Monster gerade vom Spieler weg? Dann umdrehen.
		if m.nx then
			local f = bestSt.field
			local dNext = f[self.maze:key(m.nx, m.nz)]
			local dCur = f[self.maze:key(m.cx, m.cz)]
			if dNext and dCur and dCur < dNext then
				m.cx, m.cz, m.nx, m.nz = m.nx, m.nz, m.cx, m.cz
			end
		end
	else
		m.hunting = false
		m.target = nil
	end
end

function Match:chooseNextCell(m)
	local neighbors = self.maze:openNeighbors(m.cx, m.cz)
	local st = m.hunting and m.target
	if st and st.field then
		local best, bestD = nil, math.huge
		for _, n in ipairs(neighbors) do
			local d = st.field[self.maze:key(n.x, n.z)]
			if d and d < bestD then
				best, bestD = n, d
			end
		end
		if best then
			m.nx, m.nz = best.x, best.z
			return
		end
	end

	-- Herumstreifen: nicht direkt umkehren, außer in Sackgassen
	local options = {}
	for _, n in ipairs(neighbors) do
		if not (n.x == m.prevX and n.z == m.prevZ) then
			table.insert(options, n)
		end
	end
	if #options == 0 then
		options = neighbors
	end
	local n = options[self.rng:NextInteger(1, #options)]
	m.nx, m.nz = n.x, n.z
end

function Match:updateMonster(m, dt, now)
	local diff = self.diff
	m.cooldown = math.max(0, m.cooldown - dt)

	if m.killing then
		-- Monster steht still und reißt das Maul auf
	elseif m.state == "emerging" then
		m.emergeT += dt / 1.4
		local a = math.min(m.emergeT, 1)
		m.pos = m.emergeFrom:Lerp(m.emergeTo, a)
		if a >= 1 then
			m.state = "active"
		end
	else
		m.retarget -= dt
		if m.retarget <= 0 then
			m.retarget = 0.25
			self:chooseTarget(m)
		end

		local speed = m.hunting and diff.MonsterSpeed or diff.MonsterSpeed * diff.WanderSpeedFactor
		local target = m.target
		local goal
		local pathMode = true

		if m.hunting and target and target.alive then
			local px, pz = self:cellOf(target.root.Position)
			local mx, mz = self:cellOf(m.pos)
			if px == mx and pz == mz then
				-- Gleicher Gang: direkt auf den Spieler zu
				goal = Vector3.new(target.root.Position.X, self.origin.Y, target.root.Position.Z)
				m.cx, m.cz = mx, mz
				m.nx, m.nz = nil, nil
				pathMode = false
			end
		end

		if pathMode then
			if not m.nx then
				self:chooseNextCell(m)
			end
			goal = self.build.cellCenter(m.nx, m.nz)
		end

		local delta = flat(goal - m.pos)
		local dist = delta.Magnitude
		local step = speed * dt
		if dist > 0.05 then
			m.facing = delta.Unit
		end
		if dist <= step then
			m.pos = Vector3.new(goal.X, self.origin.Y, goal.Z)
			if pathMode then
				m.prevX, m.prevZ = m.cx, m.cz
				m.cx, m.cz = m.nx, m.nz
				m.nx, m.nz = nil, nil
			end
		else
			m.pos += delta.Unit * step
		end
	end

	-- Fangen
	if not m.killing and m.cooldown <= 0 then
		for _, st in pairs(self.states) do
			if st.alive and not st.caught and st.root.Parent then
				local p = st.root.Position
				local d = flat(p - m.pos).Magnitude
				if d < Config.CatchDistance and math.abs(p.Y - (m.pos.Y + 3)) < 8 then
					self:catchPlayer(st, m)
					break
				end
			end
		end
	end

	-- Pose und Animation
	if m.obj.model then
		local t = now + m.phase
		local bob, jaw
		if m.killing then
			bob = 0
			jaw = 0.85 + math.sin(t * 30) * 0.08
		elseif m.hunting then
			bob = math.abs(math.sin(t * 9)) * 0.4
			jaw = 0.45 + math.sin(t * 10) * 0.2
		else
			bob = math.abs(math.sin(t * 5)) * 0.25
			jaw = 0.12 + math.sin(t * 2.5) * 0.08
		end
		local base = m.pos + Vector3.new(0, Monster.ROOT_HEIGHT + bob, 0)
		local sway = CFrame.Angles(0, 0, math.sin(t * 4) * 0.05)
		m.obj:setPose(CFrame.lookAt(base, base + m.facing) * sway, jaw)
	end
end

function Match:catchPlayer(st, m)
	st.caught = true
	m.killing = true
	m.hunting = false
	m.target = nil

	local toPlayer = flat(st.root.Position - m.pos)
	if toPlayer.Magnitude > 0.05 then
		m.facing = toPlayer.Unit
	end

	st.root.Anchored = true
	st.humanoid.WalkSpeed = 0
	self.remotes.Jumpscare:FireClient(st.player, m.obj.model)

	for player, other in pairs(self.states) do
		if other ~= st and other.alive and player.Parent then
			self.remotes.Notify:FireClient(player, st.player.DisplayName .. " wurde gefressen!", Color3.fromRGB(255, 70, 70), 3)
		end
	end

	task.delay(1.7, function()
		m.killing = false
		m.cooldown = 2.5
		if self.ended then
			-- Die Gruppe hat in der Zwischenzeit gewonnen: Glück gehabt!
			st.caught = false
			return
		end
		if st.humanoid.Parent then
			st.humanoid.Health = 0
		end
		self:onPlayerDied(st.player)
	end)
end

---------------------------------------------------------------------------
-- Rundenende
---------------------------------------------------------------------------

function Match:onPlayerDied(player)
	local st = self.states[player]
	if not st or not st.alive then
		return
	end
	st.alive = false
	st.field = nil
	if st.diedConnection then
		st.diedConnection:Disconnect()
		st.diedConnection = nil
	end
	if self.onPlayerOut then
		self.onPlayerOut(player)
	end

	if self.ended then
		return
	end
	for _, other in pairs(self.states) do
		if other.alive then
			return
		end
	end
	self:finish("lose")
end

function Match:finish(result, winner)
	if self.ended then
		return
	end
	self.ended = true
	if self.heartbeat then
		self.heartbeat:Disconnect()
		self.heartbeat = nil
	end

	local elapsed = os.clock() - (self.startTime or os.clock())
	for _, m in ipairs(self.monsters) do
		m.obj:destroy()
	end
	self.monsters = {}

	for player, st in pairs(self.states) do
		if player.Parent then
			self.remotes.MatchEnded:FireClient(player, {
				result = result,
				time = elapsed,
				winner = winner and winner.DisplayName or nil,
				difficulty = self.difficultyName,
			})
		end
		if st.alive then
			st.humanoid.WalkSpeed = 0
		end
	end

	task.delay(result == "win" and Config.ReturnToLobbyDelay or 1, function()
		local index = 0
		for player, st in pairs(self.states) do
			if st.alive and player.Parent and st.character.Parent then
				index += 1
				removeFlashlight(st.root)
				st.root.Anchored = false
				local offset = Vector3.new((index - 2.5) * 3, 0, 0)
				st.character:PivotTo(self.lobbySpawn + offset)
				st.humanoid.WalkSpeed = Config.PlayerWalkSpeed
			end
			if st.diedConnection then
				st.diedConnection:Disconnect()
			end
		end
		if self.build and self.build.folder then
			self.build.folder:Destroy()
		end
		if self.onEnded then
			self.onEnded(self)
		end
	end)
end

return Match
]=])

install("ServerScriptService", "Spiegelkabinett", "LobbyBuilder", "ModuleScript", [=[
-- LobbyBuilder (ModuleScript): baut die Start-Lobby – ein großes Zirkuszelt mit Manege,
-- Tribünen, Lichterketten, Infotafeln und den Kreisen, in denen man eine Runde erstellt.

local Util = require(script.Parent.Util)

local LobbyBuilder = {}

local RED = Color3.fromRGB(185, 25, 35)
local CREAM = Color3.fromRGB(242, 232, 212)
local GOLD = Color3.fromRGB(212, 170, 60)
local BULB_COLORS = {
	Color3.fromRGB(255, 70, 70),
	Color3.fromRGB(255, 210, 80),
	Color3.fromRGB(255, 245, 220),
	Color3.fromRGB(120, 200, 255),
}

function LobbyBuilder.build(Config)
	local folder = Instance.new("Folder")
	folder.Name = "Lobby"

	local R = 92 -- Zeltradius
	local WALL_H = 34
	local ROOF_H = 34
	local SEGMENTS = 36
	local floorY = 0.2

	-- Wiese und Sägespäne-Boden
	Util.part({
		Name = "Wiese",
		Size = Vector3.new(420, 2, 420),
		CFrame = CFrame.new(0, -1, 0),
		Color = Color3.fromRGB(28, 42, 30),
		Material = Enum.Material.Grass,
		Parent = folder,
	})
	Util.disc({
		Name = "Saegespaene",
		Position = Vector3.new(0, 0.1, 0),
		Thickness = 0.2,
		Diameter = R * 2 + 2,
		Color = Color3.fromRGB(175, 135, 85),
		Material = Enum.Material.Sand,
		Parent = folder,
	})

	-- Zeltwände und Dach
	local tent = Instance.new("Folder")
	tent.Name = "Zelt"
	tent.Parent = folder
	local apex = Vector3.new(0, WALL_H + ROOF_H, 0)
	for i = 0, SEGMENTS - 1 do
		local a = (i + 0.5) / SEGMENTS * math.pi * 2
		local dir = Vector3.new(math.cos(a), 0, math.sin(a))
		local width = 2 * R * math.sin(math.pi / SEGMENTS) + 0.6
		local color = (i % 2 == 0) and RED or CREAM

		local wallPos = dir * R + Vector3.new(0, WALL_H / 2, 0)
		Util.part({
			Name = "Zeltwand",
			Size = Vector3.new(width, WALL_H, 1.2),
			CFrame = CFrame.lookAt(wallPos, Vector3.new(0, WALL_H / 2, 0)),
			Color = color,
			Material = Enum.Material.Fabric,
			Parent = tent,
		})

		local bottom = dir * R + Vector3.new(0, WALL_H, 0)
		local mid = (bottom + apex) / 2
		local length = (apex - bottom).Magnitude
		Util.part({
			Name = "Zeltdach",
			Size = Vector3.new(width * 1.03, 0.8, length),
			CFrame = CFrame.lookAt(mid, apex) * CFrame.new(0, (i % 2 == 0) and 0 or 0.3, 0),
			Color = color,
			Material = Enum.Material.Fabric,
			CastShadow = false,
			Parent = tent,
		})

		-- Lichterkette oben an der Zeltwand
		for j = 0, 1 do
			local b = (i + j * 0.5) / SEGMENTS * math.pi * 2
			local pos = Vector3.new(math.cos(b) * (R - 1.5), WALL_H - 2, math.sin(b) * (R - 1.5))
			local bulb = Util.part({
				Name = "Lichterkette",
				Shape = Enum.PartType.Ball,
				Size = Vector3.new(0.9, 0.9, 0.9),
				CFrame = CFrame.new(pos),
				Color = BULB_COLORS[((i * 2 + j) % #BULB_COLORS) + 1],
				Material = Enum.Material.Neon,
				CanCollide = false,
				CastShadow = false,
				Parent = tent,
			})
			if (i * 2 + j) % 6 == 0 then
				local light = Instance.new("PointLight")
				light.Range = 16
				light.Brightness = 1
				light.Color = bulb.Color
				light.Parent = bulb
			end
		end

		-- Lichterketten vom Rand zur Zeltspitze
		if i % 6 == 0 then
			for k = 1, 7 do
				local pos = bottom:Lerp(apex, k / 8) - Vector3.new(0, 1.2, 0)
				Util.part({
					Name = "Lichterkette",
					Shape = Enum.PartType.Ball,
					Size = Vector3.new(0.9, 0.9, 0.9),
					CFrame = CFrame.new(pos),
					Color = BULB_COLORS[(k % #BULB_COLORS) + 1],
					Material = Enum.Material.Neon,
					CanCollide = false,
					CastShadow = false,
					Parent = tent,
				})
			end
		end
	end

	-- Kronleuchter in der Mitte
	local chandelier = Util.part({
		Name = "Kronleuchter",
		Shape = Enum.PartType.Ball,
		Size = Vector3.new(4, 4, 4),
		CFrame = CFrame.new(0, 46, 0),
		Color = Color3.fromRGB(255, 220, 150),
		Material = Enum.Material.Neon,
		CanCollide = false,
		Parent = folder,
	})
	Util.beam(folder, chandelier.Position, apex, 0.3, GOLD, Enum.Material.Metal)
	local mainLight = Instance.new("PointLight")
	mainLight.Range = 60
	mainLight.Brightness = 1.6
	mainLight.Color = Color3.fromRGB(255, 215, 160)
	mainLight.Shadows = true
	mainLight.Parent = chandelier

	-- Manege
	local RING_R = 38
	Util.disc({
		Name = "Manege",
		Position = Vector3.new(0, 0.15, 0),
		Thickness = 0.3,
		Diameter = RING_R * 2,
		Color = Color3.fromRGB(110, 18, 30),
		Material = Enum.Material.Fabric,
		Parent = folder,
	})
	local RING_SEG = 48
	for i = 0, RING_SEG - 1 do
		local a = (i + 0.5) / RING_SEG * math.pi * 2
		local pos = Vector3.new(math.cos(a) * RING_R, floorY + 0.8, math.sin(a) * RING_R)
		Util.part({
			Name = "Manegenrand",
			Size = Vector3.new(2 * RING_R * math.sin(math.pi / RING_SEG) + 0.2, 1.6, 1.4),
			CFrame = CFrame.lookAt(pos, Vector3.new(0, pos.Y, 0)),
			Color = (i % 2 == 0) and RED or CREAM,
			Material = Enum.Material.SmoothPlastic,
			Parent = folder,
		})
	end

	-- Tribünen (hinterer Teil des Zelts, gegenüber vom Spawn)
	for step = 0, 2 do
		local radius = 60 + step * 7
		local height = 1.5 + step * 1.6
		local count = 26
		for i = 0, count - 1 do
			local a = math.rad(200) + (i + 0.5) / count * math.rad(140)
			local pos = Vector3.new(math.cos(a) * radius, height / 2, math.sin(a) * radius)
			Util.part({
				Name = "Tribuene",
				Size = Vector3.new(2 * radius * math.sin(math.rad(140) / count / 2) + 0.4, height, 6.5),
				CFrame = CFrame.lookAt(pos, Vector3.new(0, pos.Y, 0)),
				Color = ((i + step) % 2 == 0) and RED or CREAM,
				Material = Enum.Material.Wood,
				Parent = folder,
			})
		end
	end

	-- Großer Deko-Spiegel in der Mitte der Manege
	local mirrorBase = Vector3.new(0, floorY, 0)
	Util.part({
		Name = "Podest",
		Shape = Enum.PartType.Cylinder,
		Size = Vector3.new(1.2, 12, 12),
		CFrame = CFrame.new(mirrorBase + Vector3.new(0, 0.6, 0)) * CFrame.Angles(0, 0, math.rad(90)),
		Color = GOLD,
		Material = Enum.Material.Metal,
		Parent = folder,
	})
	local bigMirror = Util.part({
		Name = "Riesenspiegel",
		Size = Vector3.new(9, 15, 0.6),
		CFrame = CFrame.new(mirrorBase + Vector3.new(0, 9, 0)),
		Color = Color3.fromRGB(200, 210, 230),
		Material = Enum.Material.Glass,
		Reflectance = 0.8,
		Parent = folder,
	})
	for _, s in ipairs({ -1, 1 }) do
		Util.part({
			Name = "Spiegelrahmen",
			Size = Vector3.new(1, 16, 1),
			CFrame = CFrame.new(mirrorBase + Vector3.new(s * 5, 9, 0)),
			Color = GOLD,
			Material = Enum.Material.Metal,
			Parent = folder,
		})
	end
	local mirrorTop = Util.part({
		Name = "Spiegelschild",
		Size = Vector3.new(14, 3.5, 1),
		CFrame = CFrame.new(mirrorBase + Vector3.new(0, 18.5, 0)),
		Color = Color3.fromRGB(40, 10, 50),
		Material = Enum.Material.SmoothPlastic,
		Parent = folder,
	})
	for _, face in ipairs({ Enum.NormalId.Front, Enum.NormalId.Back }) do
		Util.surfaceText(mirrorTop, face, "SPIEGELKABINETT", {
			Font = Enum.Font.Bangers,
			Color = Color3.fromRGB(255, 215, 90),
			StrokeColor = Color3.fromRGB(80, 0, 0),
		})
	end
	local mirrorGlow = Instance.new("PointLight")
	mirrorGlow.Range = 18
	mirrorGlow.Brightness = 1
	mirrorGlow.Color = Color3.fromRGB(190, 120, 255)
	mirrorGlow.Parent = bigMirror

	-- Spawn (vorne im Zelt, Blick zur Manege)
	local spawnPos = Vector3.new(0, floorY + 0.5, 72)
	local spawn = Instance.new("SpawnLocation")
	spawn.Name = "LobbySpawn"
	spawn.Anchored = true
	spawn.Size = Vector3.new(14, 1, 14)
	spawn.CFrame = CFrame.lookAt(spawnPos, Vector3.new(0, spawnPos.Y, 0))
	spawn.Color = GOLD
	spawn.Material = Enum.Material.Metal
	spawn.Neutral = true
	spawn.Duration = 0
	spawn.TopSurface = Enum.SurfaceType.Smooth
	spawn.Parent = folder
	local lobbySpawnCFrame = CFrame.lookAt(spawnPos + Vector3.new(0, 4, -3), Vector3.new(0, spawnPos.Y + 4, 0))

	-- Infotafeln neben dem Spawn
	local function board(position, title, text)
		local p = Util.part({
			Name = "Infotafel",
			Size = Vector3.new(18, 11, 0.6),
			CFrame = CFrame.lookAt(position, Vector3.new(0, position.Y, 72)),
			Color = Color3.fromRGB(35, 12, 45),
			Parent = folder,
		})
		Util.surfaceText(p, Enum.NormalId.Front, title, {
			Font = Enum.Font.Bangers,
			Color = Color3.fromRGB(255, 215, 90),
			Size = UDim2.fromScale(0.9, 0.2),
			Position = UDim2.fromScale(0.05, 0.04),
		})
		local _, gui = Util.surfaceText(p, Enum.NormalId.Front, text, {
			Font = Enum.Font.GothamBold,
			Color = Color3.fromRGB(245, 235, 225),
			Size = UDim2.fromScale(0.9, 0.7),
			Position = UDim2.fromScale(0.05, 0.27),
		})
		gui.Name = "Text"
		for _, x in ipairs({ -9.4, 9.4 }) do
			Util.part({
				Name = "Pfosten",
				Size = Vector3.new(0.8, 14, 0.8),
				CFrame = p.CFrame * CFrame.new(x, -1.5, 0),
				Color = GOLD,
				Material = Enum.Material.Metal,
				Parent = folder,
			})
		end
	end
	board(Vector3.new(-24, 8, 56), "SO GEHT'S",
		"1. Lauf in einen leuchtenden Kreis.\n2. Wähle Spieleranzahl und Schwierigkeit.\n3. Dein Kumpel stellt sich mit in den Kreis.\n4. Ihr werdet ins Spiegelkabinett teleportiert.\n5. Findet den AUSGANG – nach 10 Sekunden kriechen Monster aus den Spiegeln!")
	board(Vector3.new(24, 8, 56), "SCHWIERIGKEIT",
		"EINFACH: kleines Labyrinth, mehr Licht, wenige Monster.\nNORMAL: großes Labyrinth, dunkel, mehrere Monster.\nALBTRAUM: riesiges Labyrinth, fast kein Licht, viele schnelle Monster.\n\nDie Monster sind immer ein kleines bisschen schneller als du!")

	-- Kreise (Pads) zum Erstellen einer Runde
	local pads = {}
	local padAngles = { 45, 135, 225, 315 }
	for i, deg in ipairs(padAngles) do
		local a = math.rad(deg)
		local center = Vector3.new(math.cos(a) * 21, floorY, math.sin(a) * 21)

		local ring = Util.disc({
			Name = "KreisLeuchtring",
			Position = center + Vector3.new(0, 0.2, 0),
			Thickness = 0.2,
			Diameter = 17,
			Color = Color3.fromRGB(120, 230, 255),
			Material = Enum.Material.Neon,
			Parent = folder,
		})
		Util.disc({
			Name = "KreisInnen",
			Position = center + Vector3.new(0, 0.25, 0),
			Thickness = 0.3,
			Diameter = 14.5,
			Color = Color3.fromRGB(30, 15, 40),
			Material = Enum.Material.SmoothPlastic,
			Parent = folder,
		})
		local beam = Util.part({
			Name = "KreisLichtsaeule",
			Shape = Enum.PartType.Cylinder,
			Size = Vector3.new(26, 14, 14),
			CFrame = CFrame.new(center + Vector3.new(0, 13.4, 0)) * CFrame.Angles(0, 0, math.rad(90)),
			Color = Color3.fromRGB(120, 230, 255),
			Material = Enum.Material.Neon,
			Transparency = 0.88,
			CanCollide = false,
			CanQuery = false,
			CastShadow = false,
			Parent = folder,
		})

		-- Scheinwerfer von oben
		local lamp = Util.part({
			Name = "Scheinwerfer",
			Size = Vector3.new(2, 2, 2),
			CFrame = CFrame.new(center + Vector3.new(0, 30, 0)),
			Color = Color3.fromRGB(30, 30, 30),
			Material = Enum.Material.Metal,
			CanCollide = false,
			Parent = folder,
		})
		local spot = Instance.new("SpotLight")
		spot.Face = Enum.NormalId.Bottom
		spot.Range = 40
		spot.Angle = 35
		spot.Brightness = 3
		spot.Color = Color3.fromRGB(120, 230, 255)
		spot.Parent = lamp

		-- Schwebende Anzeige über dem Kreis
		local anchor = Util.part({
			Name = "KreisAnzeige",
			Size = Vector3.new(1, 1, 1),
			CFrame = CFrame.new(center + Vector3.new(0, 10, 0)),
			Transparency = 1,
			CanCollide = false,
			CanQuery = false,
			Parent = folder,
		})
		local billboard = Instance.new("BillboardGui")
		billboard.Size = UDim2.fromScale(16, 6)
		billboard.LightInfluence = 0
		billboard.MaxDistance = 150
		billboard.Adornee = anchor
		billboard.Parent = anchor

		local title = Instance.new("TextLabel")
		title.Size = UDim2.fromScale(1, 0.55)
		title.BackgroundTransparency = 1
		title.Font = Enum.Font.Bangers
		title.TextScaled = true
		title.TextColor3 = Color3.fromRGB(255, 255, 255)
		title.Text = "KREIS " .. i
		title.Parent = billboard
		local titleStroke = Instance.new("UIStroke")
		titleStroke.Thickness = 2
		titleStroke.Parent = title

		local subtitle = Instance.new("TextLabel")
		subtitle.Size = UDim2.fromScale(1, 0.4)
		subtitle.Position = UDim2.fromScale(0, 0.58)
		subtitle.BackgroundTransparency = 1
		subtitle.Font = Enum.Font.GothamBold
		subtitle.TextScaled = true
		subtitle.TextColor3 = Color3.fromRGB(235, 235, 235)
		subtitle.Text = ""
		subtitle.Parent = billboard
		local subStroke = Instance.new("UIStroke")
		subStroke.Thickness = 1.5
		subStroke.Parent = subtitle

		table.insert(pads, {
			id = i,
			center = center,
			radius = 8,
			ring = ring,
			beam = beam,
			spot = spot,
			title = title,
			subtitle = subtitle,
		})
	end

	folder.Parent = workspace
	return {
		folder = folder,
		spawnCFrame = lobbySpawnCFrame,
		pads = pads,
	}
end

return LobbyBuilder
]=])

install("ServerScriptService", nil, "GameServer", "Script", [=[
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
]=])

install("StarterPlayerScripts", nil, "SpiegelClient", "LocalScript", [=[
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
]=])

print("[Spiegelkabinett] Installiert! Drück jetzt auf Play.")

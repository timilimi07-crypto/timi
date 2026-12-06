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

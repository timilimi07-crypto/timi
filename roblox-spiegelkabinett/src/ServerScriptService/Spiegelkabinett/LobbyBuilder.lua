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

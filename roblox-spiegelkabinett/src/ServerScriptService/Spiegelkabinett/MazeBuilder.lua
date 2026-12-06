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

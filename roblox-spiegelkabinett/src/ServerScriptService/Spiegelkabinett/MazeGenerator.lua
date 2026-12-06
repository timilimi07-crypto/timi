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

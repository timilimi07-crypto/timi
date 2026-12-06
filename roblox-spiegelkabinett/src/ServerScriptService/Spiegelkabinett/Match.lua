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

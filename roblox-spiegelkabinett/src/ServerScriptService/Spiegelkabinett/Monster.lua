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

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

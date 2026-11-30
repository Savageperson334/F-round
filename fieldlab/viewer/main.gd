extends Node3D
## The field lab viewer. It shows one bundle: 3D grids cut by two coloured sheets, arrows,
## routes with moving markers, a probe you can drag, and a chart. Every word, unit and
## number on screen comes from the bundle; nothing in this file knows about magma.
##
## A bundle whose "shape" is a globe is drawn as a ball instead of a box: one coloured
## skin, arrows standing on it, and a probe that slides over it.
##
##   godot --path fieldlab/viewer                           look around
##   godot --path fieldlab/viewer -- --shots=<folder>       save a set of pictures and quit
##   godot --headless --path fieldlab/viewer -- --check     compare readings with the bundle's own and quit
##   ... -- --bundle=<folder>                               open another bundle

const Bundle := preload("res://bundle.gd")
const Chart := preload("res://chart.gd")

const ROCK := Color(0.17, 0.155, 0.14)
const INK := {"real": "#7bd88f", "library": "#c9a2ff", "model": "#8fbcff", "assumed": "#ffc66d"}
const KINDS := {
	"real": "a catalogue repository's own code, run unmodified",
	"library": "worked out by an installed scientific library",
	"model": "worked out by this model's own code",
}

static var wanted := ""      # the bundle to open; survives a scene reload when another is picked
const DIM := "#9aa0aa"
const PULSES := 8
const ROWS := 13
const COLUMNS := 9
const HIDDEN := Vector3(0, -1000, 0)

var bundle: Bundle
var cases: Array = []
var fields: Array = []
var case_i := 0
var field_i := 0
var p0 := 0.55    # the probe, as fractions along the bundle's three axes
var p1 := 0.7
var p2 := 0.5
var clock := 0.0
var loop_days := 1.0
var playing := true

var radius := 4.0            # drawn radius, when the bundle is a globe
var arrow_rows := ROWS
var arrow_columns := COLUMNS
var marks: Array = []        # named places from the bundle: their dots and labels
var size := Vector3.ONE      # drawn size of the three axes: x = first axis (drawn upright), y, z
var unit := Vector3.ONE      # drawn length per real length, per axis
var yaw := 0.7
var pitch := 0.14
var distance := 15.0
var drag := ""

var camera: Camera3D
var long_sheet: MeshInstance3D
var cross_sheet: MeshInstance3D
var long_image: Image
var cross_image: Image
var long_texture: ImageTexture
var cross_texture: ImageTexture
var probe_ball: MeshInstance3D
var arrows: MultiMeshInstance3D
var routes: MeshInstance3D
var markers: MultiMeshInstance3D
var route_points: Array = []
var route_times: Array = []
var net_nodes: MultiMeshInstance3D
var net_edges: MeshInstance3D
var node_real := PackedVector3Array()
var node_drawn := PackedVector3Array()
var node_links := PackedInt32Array()
var ramps: Dictionary = {}
var ranges: Dictionary = {}
var tops: Dictionary = {}
var span := Vector2(0, 1)
var kind := "linear"
var ramp: Gradient

var case_buttons: Array = []
var field_buttons: Array = []
var summary_text: RichTextLabel
var field_text: RichTextLabel
var legend: TextureRect
var legend_low: Label
var legend_high: Label
var clock_text: Label
var probe_text: RichTextLabel
var compare_text: RichTextLabel
var chart: Control
var about: PanelContainer


func _ready() -> void:
	var path := "magma_conduit"
	var shots := ""
	var check := false
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--bundle="):
			path = arg.trim_prefix("--bundle=")
		elif arg.begins_with("--shots="):
			shots = arg.trim_prefix("--shots=")
		elif arg == "--check":
			check = true
	if wanted != "":
		path = wanted
	if not path.contains("/") and not path.contains("\\"):
		path = shelf().path_join(path)      # a bare name means one of the bundles kept beside the viewer
	bundle = Bundle.new()
	var problem := bundle.open(path)
	if problem != "":
		print("VIEW FAIL ", problem)
		get_tree().quit(1)
		return
	cases = bundle.meta["cases"]
	fields = bundle.meta["fields"]
	if bundle.globe:
		var shape: Dictionary = bundle.meta["shape"]
		radius = float(shape.get("drawn_radius", 4.0))
		arrow_rows = 11
		arrow_columns = 24
	if check:
		get_tree().quit(run_checks())
		return
	size = bundle.display
	unit = Vector3(size.x / (bundle.highs.x - bundle.lows.x), size.y / (bundle.highs.y - bundle.lows.y), size.z / (bundle.highs.z - bundle.lows.z))
	var view: Array = bundle.meta.get("view", [])
	if view.size() == 6:
		p0 = float(view[0])
		p1 = float(view[1])
		p2 = float(view[2])
		yaw = float(view[3])
		pitch = float(view[4])
		distance = float(view[5])
	build_ramps()
	build_world()
	build_network()
	build_ui()
	var start := cases.size() - 1
	for c in cases.size():
		var entry: Dictionary = cases[c]
		if str(entry["id"]) == str(bundle.meta.get("start_case", "")):
			start = c
	choose_case(start)
	if shots != "":
		take_shots(shots)


## The folder of bundles kept beside the viewer.
func shelf() -> String:
	return ProjectSettings.globalize_path("res://").path_join("../bundles").simplify_path()


# ---- the 3D part ------------------------------------------------------------------------------------

func place(f0: float, f1: float, f2: float) -> Vector3:
	if bundle.globe:
		return upward(f0, f1) * radius
	return Vector3((f1 - 0.5) * size.y, f0 * size.x, (f2 - 0.5) * size.z)


## On a globe: the direction from the centre out through a place. North pole up; longitude 0
## faces +z and east is to the right of it, so the globe is not drawn mirrored.
func upward(f0: float, f1: float) -> Vector3:
	var lat := deg_to_rad(lerpf(bundle.lows.x, bundle.highs.x, f0))
	var lon := deg_to_rad(lerpf(bundle.lows.y, bundle.highs.y, f1))
	return Vector3(cos(lat) * sin(lon), sin(lat), cos(lat) * cos(lon))


## On a globe: which way north and east run at a place.
func northward(f0: float, f1: float) -> Vector3:
	var lat := deg_to_rad(lerpf(bundle.lows.x, bundle.highs.x, f0))
	var lon := deg_to_rad(lerpf(bundle.lows.y, bundle.highs.y, f1))
	return Vector3(-sin(lat) * sin(lon), cos(lat), -sin(lat) * cos(lon))


func eastward(f1: float) -> Vector3:
	var lon := deg_to_rad(lerpf(bundle.lows.y, bundle.highs.y, f1))
	return Vector3(cos(lon), 0.0, -sin(lon))


func build_ramps() -> void:
	var heat := Gradient.new()
	heat.offsets = PackedFloat32Array([0.0, 0.25, 0.5, 0.75, 1.0])
	heat.colors = PackedColorArray([Color("#1b0c41"), Color("#6a176e"), Color("#bc3754"), Color("#f98e09"), Color("#fcffa4")])
	var green := Gradient.new()
	green.offsets = PackedFloat32Array([0.0, 0.25, 0.5, 0.75, 1.0])
	green.colors = PackedColorArray([Color("#440154"), Color("#3b528b"), Color("#21918c"), Color("#5ec962"), Color("#fde725")])
	# For a quantity that goes round: the two ends are the same colour.
	var wheel := Gradient.new()
	wheel.offsets = PackedFloat32Array([0.0, 0.25, 0.5, 0.75, 1.0])
	wheel.colors = PackedColorArray([Color("#f0e442"), Color("#d55e00"), Color("#3b1f5c"), Color("#2f8fd6"), Color("#f0e442")])
	var named := {"heat": heat, "green": green, "wheel": wheel}
	for n in fields.size():
		var field: Dictionary = fields[n]
		ramps[n] = named.get(str(field.get("ramp", "heat" if n == 0 else "green")), green)


func flat(colour: Color) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	m.albedo_color = colour
	if colour.a < 1.0:
		m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	return m


func sheet(mesh: Mesh, image: Image) -> MeshInstance3D:
	var texture := ImageTexture.create_from_image(image)
	var m := StandardMaterial3D.new()
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	m.cull_mode = BaseMaterial3D.CULL_DISABLED
	m.albedo_texture = texture
	m.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR
	# Samples sit on the edges of the data, texels do not: shrink the picture by half a texel all round.
	var w := image.get_width()
	var h := image.get_height()
	m.uv1_scale = Vector3(float(w - 1) / w, float(h - 1) / h, 1)
	m.uv1_offset = Vector3(0.5 / w, 0.5 / h, 0)
	var node := MeshInstance3D.new()
	node.mesh = mesh
	node.material_override = m
	node.set_meta("texture", texture)
	add_child(node)
	return node


func tag(text: String, at: Vector3, points: int = 40) -> Label3D:
	var label := Label3D.new()
	label.text = text
	label.font_size = points
	label.pixel_size = 0.0055
	label.billboard = BaseMaterial3D.BILLBOARD_ENABLED
	label.modulate = Color(0.75, 0.78, 0.84)
	label.outline_size = 8
	label.position = at
	add_child(label)
	return label


## The globe's skin: one corner per sample, so the picture laid over it lines up with the data.
func ball_mesh() -> ArrayMesh:
	var n := bundle.counts
	var points := PackedVector3Array()
	var uvs := PackedVector2Array()
	var corners := PackedInt32Array()
	for i in n.x:
		for j in n.y:
			var f0 := float(i) / (n.x - 1)
			var f1 := float(j) / (n.y - 1)
			points.append(place(f0, f1, 0.0))
			uvs.append(Vector2(f1, 1.0 - f0))
	for i in n.x - 1:
		for j in n.y - 1:
			var a := i * n.y + j
			corners.append_array(PackedInt32Array([a, a + n.y, a + 1, a + 1, a + n.y, a + n.y + 1]))
	var arrays := []
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX] = points
	arrays[Mesh.ARRAY_TEX_UV] = uvs
	arrays[Mesh.ARRAY_INDEX] = corners
	var mesh := ArrayMesh.new()
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays)
	return mesh


## Lines of latitude and longitude every 30 degrees, just clear of the skin.
func globe_lines() -> void:
	var points := PackedVector3Array()
	var lift := radius * 1.004
	for degrees in range(-60, 61, 30):
		var f0 := bundle.fraction(0, degrees)
		for s in 72:
			points.append(upward(f0, s / 72.0) * lift)
			points.append(upward(f0, (s + 1) / 72.0) * lift)
	for degrees in range(-180, 180, 30):
		var f1 := bundle.fraction(1, degrees)
		for s in 36:
			points.append(upward(s / 36.0, f1) * lift)
			points.append(upward((s + 1) / 36.0, f1) * lift)
	var net := MeshInstance3D.new()
	net.mesh = lines(points, Color(1, 1, 1, 0.2))
	add_child(net)
	tag("N", Vector3(0, radius * 1.1, 0))
	tag("S", Vector3(0, -radius * 1.1, 0))


## Named places from the bundle, each a dot with its name.
func build_marks() -> void:
	var listed: Array = bundle.meta.get("marks", [])
	for item: Dictionary in listed:
		var at: Array = item["at"]
		var spot := place(bundle.fraction(0, float(at[0])), bundle.fraction(1, float(at[1])), bundle.fraction(2, float(at[2])))
		var dot := MeshInstance3D.new()
		var ball := SphereMesh.new()
		ball.radius = 0.05
		ball.height = 0.1
		ball.radial_segments = 10
		ball.rings = 5
		dot.mesh = ball
		dot.material_override = flat(Color.WHITE)
		dot.position = spot * (1.004 if bundle.globe else 1.0)
		add_child(dot)
		marks.append(dot)
		marks.append(tag(str(item["label"]), spot * (1.06 if bundle.globe else 1.0) + (Vector3.ZERO if bundle.globe else Vector3(0, 0.2, 0)), 34))


func build_world() -> void:
	camera = Camera3D.new()
	camera.fov = 40
	add_child(camera)

	var n := bundle.counts
	long_image = Image.create(n.y, n.x, false, Image.FORMAT_RGB8)
	cross_image = Image.create(n.y, n.z, false, Image.FORMAT_RGB8)
	if bundle.globe:
		long_sheet = sheet(ball_mesh(), long_image)
	else:
		var quad := QuadMesh.new()
		quad.size = Vector2(size.y, size.x)
		long_sheet = sheet(quad, long_image)
	long_texture = long_sheet.get_meta("texture")
	var plane := PlaneMesh.new()
	plane.size = Vector2(size.y, size.z)
	cross_sheet = sheet(plane, cross_image)
	cross_texture = cross_sheet.get_meta("texture")
	cross_sheet.visible = not bundle.globe       # a globe has one skin and nothing to cut across

	if bundle.globe:
		globe_lines()
	else:
		# The box the data lives in.
		var corners := PackedVector3Array()
		for a in 2:
			for b in 2:
				corners.append(place(0, a, b))
				corners.append(place(1, a, b))
				corners.append(place(a, 0, b))
				corners.append(place(a, 1, b))
				corners.append(place(a, b, 0))
				corners.append(place(a, b, 1))
		var box := MeshInstance3D.new()
		box.mesh = lines(corners, Color(0.6, 0.64, 0.72, 0.45))
		add_child(box)

		var axes: Array = bundle.meta["axes"]
		var first: Dictionary = axes[0]
		var second: Dictionary = axes[1]
		tag("%s %s" % [nice(bundle.lows.x), first["unit"]], place(0, 0, 1) + Vector3(-0.45, 0.0, 0.3))
		tag("%s %s" % [nice(bundle.highs.x), first["unit"]], place(1, 0, 1) + Vector3(-0.45, 0.0, 0.3))
		tag("%s %s %s" % [nice(bundle.highs.y - bundle.lows.y), second["unit"], second.get("short", second["name"])], place(0, 0.5, 1) + Vector3(0, -0.35, 0.3))
	build_marks()

	arrows = MultiMeshInstance3D.new()
	var cone := CylinderMesh.new()
	cone.top_radius = 0.0
	cone.bottom_radius = 0.5
	cone.height = 1.0
	cone.radial_segments = 10
	cone.rings = 1
	arrows.multimesh = MultiMesh.new()
	arrows.multimesh.transform_format = MultiMesh.TRANSFORM_3D
	arrows.multimesh.mesh = cone
	arrows.multimesh.instance_count = arrow_rows * arrow_columns
	arrows.material_override = flat(Color(1, 1, 1, 0.9))
	add_child(arrows)

	routes = MeshInstance3D.new()
	add_child(routes)
	markers = MultiMeshInstance3D.new()
	var ball := SphereMesh.new()
	ball.radius = 0.055
	ball.height = 0.11
	ball.radial_segments = 10
	ball.rings = 5
	markers.multimesh = MultiMesh.new()
	markers.multimesh.transform_format = MultiMesh.TRANSFORM_3D
	markers.multimesh.mesh = ball
	markers.material_override = flat(Color(0.55, 0.95, 1.0))
	add_child(markers)

	probe_ball = MeshInstance3D.new()
	var big := SphereMesh.new()
	big.radius = 0.13
	big.height = 0.26
	probe_ball.mesh = big
	var white := flat(Color.WHITE)
	white.no_depth_test = true
	white.render_priority = 5
	probe_ball.material_override = white
	add_child(probe_ball)


## A network, if the bundle has one: balls for its nodes, lines for its links.
func build_network() -> void:
	var net: Dictionary = bundle.meta.get("network", {})
	var nodes: Array = net.get("nodes", [])
	if nodes.is_empty():
		return
	var sun := DirectionalLight3D.new()
	sun.rotation = Vector3(-0.9, 0.7, 0.0)
	add_child(sun)
	var world := WorldEnvironment.new()
	world.environment = Environment.new()
	world.environment.background_mode = Environment.BG_COLOR
	world.environment.background_color = Color(0.05, 0.055, 0.07)
	world.environment.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	world.environment.ambient_light_color = Color(0.62, 0.64, 0.7)
	add_child(world)

	node_links.resize(nodes.size())
	node_links.fill(0)
	var links: Array = net.get("links", [])
	for link: Array in links:
		node_links[int(link[0])] += 1
		node_links[int(link[1])] += 1
	net_nodes = MultiMeshInstance3D.new()
	var ball := SphereMesh.new()
	ball.radius = 0.5
	ball.height = 1.0
	ball.radial_segments = 12
	ball.rings = 6
	var skin := StandardMaterial3D.new()
	skin.vertex_color_use_as_albedo = true
	skin.roughness = 0.7
	net_nodes.multimesh = MultiMesh.new()
	net_nodes.multimesh.transform_format = MultiMesh.TRANSFORM_3D
	net_nodes.multimesh.use_colors = true
	net_nodes.multimesh.mesh = ball
	net_nodes.multimesh.instance_count = nodes.size()
	net_nodes.material_override = skin
	add_child(net_nodes)
	var shrink := float(net.get("drawn_size", 0.5))
	for n in nodes.size():
		var node: Array = nodes[n]
		var at := Vector3(float(node[0]), float(node[1]), float(node[2]))
		node_real.append(at)
		var drawn := place(bundle.fraction(0, at.x), bundle.fraction(1, at.y), bundle.fraction(2, at.z))
		node_drawn.append(drawn)
		net_nodes.multimesh.set_instance_transform(n, Transform3D(Basis.from_scale(Vector3.ONE * maxf(float(node[3]) * unit.y * shrink, 0.02)), drawn))
	net_edges = MeshInstance3D.new()
	add_child(net_edges)


func refresh_network() -> void:
	if net_nodes == null:
		return
	var entry: Dictionary = cases[case_i]
	var all_values: Dictionary = entry.get("network_values", {})
	var values: Array = all_values.get(field_id(field_i), [])
	for n in node_drawn.size():
		var shade := Color(0.6, 0.6, 0.6)
		if n < values.size() and values[n] != null:
			shade = colour(float(values[n]))
		net_nodes.multimesh.set_instance_color(n, shade)

	var net: Dictionary = bundle.meta["network"]
	var links: Array = net.get("links", [])
	var carried: Dictionary = entry.get("link_values", {})
	var amounts: Array = carried.get("values", [])
	var most := 1e-30
	for a: float in amounts:
		most = maxf(most, absf(a))
	var points := PackedVector3Array()
	var shades := PackedColorArray()
	for l in links.size():
		var link: Array = links[l]
		var strength := 0.3
		if l < amounts.size():
			strength = 0.06 + 0.94 * pow(absf(float(amounts[l])) / most, 0.5)
		points.append(node_drawn[int(link[0])])
		points.append(node_drawn[int(link[1])])
		shades.append(Color(1, 1, 1, strength))
		shades.append(Color(1, 1, 1, strength))
	var mesh := ArrayMesh.new()
	if not points.is_empty():
		var arrays := []
		arrays.resize(Mesh.ARRAY_MAX)
		arrays[Mesh.ARRAY_VERTEX] = points
		arrays[Mesh.ARRAY_COLOR] = shades
		mesh.add_surface_from_arrays(Mesh.PRIMITIVE_LINES, arrays)
		var ink := flat(Color(1, 1, 1, 0.99))
		ink.vertex_color_use_as_albedo = true
		mesh.surface_set_material(0, ink)
	net_edges.mesh = mesh


## The node nearest the probe, in the bundle's own units: its number and how far away it is.
func nearest_node() -> Vector2:
	var at := bundle.real(p0, p1, p2)
	var best := -1
	var gap := INF
	for n in node_real.size():
		var d := at.distance_squared_to(node_real[n])
		if d < gap:
			gap = d
			best = n
	return Vector2(best, sqrt(gap))


func lines(points: PackedVector3Array, colour: Color) -> ArrayMesh:
	var mesh := ArrayMesh.new()
	if points.is_empty():
		return mesh
	var arrays := []
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX] = points
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_LINES, arrays)
	mesh.surface_set_material(0, flat(colour))
	return mesh


func case_id() -> String:
	var entry: Dictionary = cases[case_i]
	return str(entry["id"])


func field_id(n: int) -> String:
	var entry: Dictionary = fields[n]
	return str(entry["id"])


func scaled(v: float, how: String) -> float:
	return log(maxf(v, 1e-30)) / log(10.0) if how == "log" else v


## The colour scale's ends for one field in one case, in the units it is coloured by.
func range_of(c: int, f: int) -> Vector2:
	var key := "%d/%d" % [c, f]
	if ranges.has(key):
		var known: Vector2 = ranges[key]
		return known
	var field: Dictionary = fields[f]
	var found := Vector2(INF, -INF)
	if field.get("range") != null:
		var given: Array = field["range"]
		found = Vector2(scaled(float(given[0]), str(field["scale"])), scaled(float(given[1]), str(field["scale"])))
	else:
		var entry: Dictionary = cases[c]
		var how := str(field["scale"])
		for v in bundle.grid(str(entry["id"]), str(field["id"])):
			if is_nan(v) or (how == "log" and v <= 0.0):
				continue
			var s := scaled(v, how)
			found.x = minf(found.x, s)
			found.y = maxf(found.y, s)
		if how == "log":
			found.x = maxf(found.x, found.y - 4.0)
	ranges[key] = found
	return found


func colour(v: float) -> Color:
	if is_nan(v):
		return ROCK
	return ramp.sample(clampf((scaled(v, kind) - span.x) / maxf(span.y - span.x, 1e-12), 0.0, 1.0))


func blend(a: float, b: float, t: float) -> float:
	if is_nan(a) or is_nan(b):
		return a if t < 0.5 else b
	return lerpf(a, b, t)


func refresh_sheets() -> void:
	var g := bundle.grid(case_id(), field_id(field_i))
	var n := bundle.counts
	if bundle.globe:
		probe_ball.position = place(p0, p1, 0.0)
		if g.size() != bundle.cells():
			long_image.fill(ROCK.darkened(0.5))
		else:
			for i in n.x:
				for j in n.y:
					long_image.set_pixel(j, n.x - 1 - i, colour(g[(i * n.y + j) * n.z]))
		long_texture.update(long_image)
		return
	long_sheet.position = Vector3(0, size.x / 2, (p2 - 0.5) * size.z)
	cross_sheet.position = Vector3(0, p0 * size.x, 0)
	probe_ball.position = place(p0, p1, p2)
	if g.size() != bundle.cells():
		# This case has no such grid: blank sheets, rather than a stale picture.
		long_image.fill(ROCK.darkened(0.5))
		cross_image.fill(ROCK.darkened(0.5))
		long_texture.update(long_image)
		cross_texture.update(cross_image)
		return
	var pk := p2 * (n.z - 1)
	var k := mini(int(pk), n.z - 2)
	for i in n.x:
		for j in n.y:
			var at := (i * n.y + j) * n.z + k
			long_image.set_pixel(j, n.x - 1 - i, colour(blend(g[at], g[at + 1], pk - k)))
	long_texture.update(long_image)
	var pi := p0 * (n.x - 1)
	var i0 := mini(int(pi), n.x - 2)
	var step := n.y * n.z
	for j in n.y:
		for kk in n.z:
			var at := (i0 * n.y + j) * n.z + kk
			cross_image.set_pixel(j, kk, colour(blend(g[at], g[at + step], pi - i0)))
	cross_texture.update(cross_image)
	long_sheet.position = Vector3(0, size.x / 2, (p2 - 0.5) * size.z)
	cross_sheet.position = Vector3(0, p0 * size.x, 0)
	probe_ball.position = place(p0, p1, p2)


func top_speed() -> float:
	if not tops.has(case_i):
		var parts: Array = bundle.meta["vector"]["components"]
		var top := 0.0
		if bundle.globe:
			# No part of the arrow is special on a globe: take the longest whole arrow.
			var a := bundle.grid(case_id(), str(parts[0]))
			var b := bundle.grid(case_id(), str(parts[1]))
			var c := bundle.grid(case_id(), str(parts[2]))
			if a.size() == b.size() and a.size() == c.size():
				for n in a.size():
					if not is_nan(a[n]):
						top = maxf(top, sqrt(a[n] * a[n] + b[n] * b[n] + c[n] * c[n]))
		else:
			for v in bundle.grid(case_id(), str(parts[0])):
				if not is_nan(v):
					top = maxf(top, absf(v))
		tops[case_i] = top
	var known: float = tops[case_i]
	return known


func refresh_arrows() -> void:
	if not bundle.meta.has("vector"):
		arrows.visible = false
		return
	var parts: Array = bundle.meta["vector"]["components"]
	var g0 := bundle.grid(case_id(), str(parts[0]))
	var g1 := bundle.grid(case_id(), str(parts[1]))
	var g2 := bundle.grid(case_id(), str(parts[2]))
	var top := maxf(top_speed(), 1e-30)
	var mm := arrows.multimesh
	var n := 0
	if bundle.globe:
		# The three parts are along the axes: north, east, up at each place. Each arrow stands on
		# its middle, clear of the skin, so one pointing into the ground can still be seen.
		var reach := radius * 0.12
		for a in arrow_rows:
			for b in arrow_columns:
				var f0 := (a + 1.0) / (arrow_rows + 1)
				var f1 := (b + 0.5) / arrow_columns
				var v0 := bundle.sample(g0, f0, f1, 0.0)
				var v1 := bundle.sample(g1, f0, f1, 0.0)
				var v2 := bundle.sample(g2, f0, f1, 0.0)
				var speed := 0.0 if is_nan(v0) else sqrt(v0 * v0 + v1 * v1 + v2 * v2)
				var where := Transform3D(Basis.from_scale(Vector3.ONE * 0.0001), HIDDEN)
				if speed > top * 0.004:
					var out := upward(f0, f1)
					var up := (northward(f0, f1) * v0 + eastward(f1) * v1 + out * v2).normalized()
					var side := up.cross(out)
					if side.length() < 0.01:
						side = up.cross(eastward(f1))
					side = side.normalized()
					var length := maxf(reach * speed / top, 0.05)
					where = Transform3D(Basis(side * 0.05, up * length, side.cross(up) * 0.05), out * (radius + length * 0.5 + 0.03))
				mm.set_instance_transform(n, where)
				n += 1
		return
	var longest := 0.92 * size.x / ROWS
	for a in ROWS:
		for b in COLUMNS:
			var f0 := (a + 0.5) / ROWS
			var f1 := (b + 0.5) / COLUMNS
			var v0 := bundle.sample(g0, f0, f1, p2)
			var v1 := bundle.sample(g1, f0, f1, p2)
			var v2 := bundle.sample(g2, f0, f1, p2)
			var speed := 0.0 if is_nan(v0) else sqrt(v0 * v0 + v1 * v1 + v2 * v2)
			var where := Transform3D(Basis.from_scale(Vector3.ONE * 0.0001), HIDDEN)
			if speed > top * 0.004:
				# Drawn direction: the pipe is drawn squashed, so each part is stretched the way the picture is.
				var up := Vector3(v1 * unit.y, v0 * unit.x, v2 * unit.z).normalized()
				var side := up.cross(Vector3.FORWARD)
				if side.length() < 0.01:
					side = up.cross(Vector3.RIGHT)
				side = side.normalized()
				var length := maxf(longest * speed / top, 0.05)
				where = Transform3D(Basis(side * 0.11, up * length, side.cross(up) * 0.11), place(f0, f1, p2) + Vector3(0, 0, 0.012))
			mm.set_instance_transform(n, where)
			n += 1


func refresh_routes() -> void:
	route_points.clear()
	route_times.clear()
	var entry: Dictionary = cases[case_i]
	var segments := PackedVector3Array()
	var paths: Array = entry.get("paths", [])
	for path: Array in paths:
		var points := PackedVector3Array()
		var times := PackedFloat32Array()
		for point: Array in path:
			points.append(place(bundle.fraction(0, float(point[0])), bundle.fraction(1, float(point[1])), bundle.fraction(2, float(point[2]))))
			times.append(float(point[3]))
		for s in points.size() - 1:
			segments.append(points[s])
			segments.append(points[s + 1])
		route_points.append(points)
		route_times.append(times)
	routes.mesh = lines(segments, Color(1, 1, 1, 0.28))
	markers.multimesh.instance_count = route_points.size() * PULSES
	loop_days = 1.0
	if not route_times.is_empty():
		var first: PackedFloat32Array = route_times[0]
		loop_days = maxf(first[first.size() - 1] * 1.6, 1e-12)
	clock = 0.0


func move_markers() -> void:
	var mm := markers.multimesh
	var gap := loop_days / 1.6 / 5.0
	var n := 0
	for r in route_points.size():
		var times: PackedFloat32Array = route_times[r]
		var points: PackedVector3Array = route_points[r]
		var last := times.size() - 1
		for m in PULSES:
			var age := clock - m * gap
			var where := HIDDEN
			if age >= 0.0 and age <= times[last]:
				var s := clampi(times.bsearch(age) - 1, 0, last - 1)
				var gap_here := times[s + 1] - times[s]
				where = points[s].lerp(points[s + 1], 0.0 if gap_here <= 0.0 else clampf((age - times[s]) / gap_here, 0.0, 1.0))
			mm.set_instance_transform(n, Transform3D(Basis.IDENTITY, where))
			n += 1


func _process(delta: float) -> void:
	if camera == null:
		return
	if playing:
		clock = fmod(clock + delta * loop_days / 12.0, loop_days)
	move_markers()
	if clock_text != null:
		clock_text.text = "Markers leave the bottom in waves. Clock: %s." % how_long(clock)
	var target := Vector3.ZERO if bundle.globe else Vector3(0, size.x * 0.5, 0)
	camera.position = target + Vector3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)) * distance
	camera.look_at(target, Vector3.UP)


# ---- choosing and probing ---------------------------------------------------------------------------

func choose_case(n: int) -> void:
	case_i = clampi(n, 0, cases.size() - 1)
	for i in case_buttons.size():
		var b: Button = case_buttons[i]
		b.set_pressed_no_signal(i == case_i)
	refresh_routes()
	choose_field(field_i)
	var entry: Dictionary = cases[case_i]
	var text := "[color=%s]%s[/color]\n" % [DIM, entry["note"]]
	var rows: Array = entry["summary"]
	for row: Dictionary in rows:
		text += "[color=%s]●[/color] %s: [b]%s[/b] %s\n" % [INK[str(row.get("kind", "model"))], row["label"], nice(float(row["value"])), row["unit"]]
	summary_text.text = text.strip_edges()
	var labels := {}
	for c: Dictionary in cases:
		labels[str(c["id"])] = str(c["label"])
	chart.call("show_curve", bundle.meta.get("curve", {}), case_id(), labels)


func choose_field(n: int) -> void:
	field_i = clampi(n, 0, fields.size() - 1)
	for i in field_buttons.size():
		var b: Button = field_buttons[i]
		b.set_pressed_no_signal(i == field_i)
	var field: Dictionary = fields[field_i]
	kind = str(field["scale"])
	ramp = ramps[field_i]
	span = range_of(case_i, field_i)
	# Names are not amounts: do not smear one into the next.
	var skin: StandardMaterial3D = long_sheet.material_override
	skin.texture_filter = BaseMaterial3D.TEXTURE_FILTER_NEAREST if field.has("names") else BaseMaterial3D.TEXTURE_FILTER_LINEAR
	var texture := GradientTexture2D.new()
	texture.gradient = ramp
	texture.width = 256
	texture.height = 8
	legend.texture = texture
	legend_low.text = amount(span.x if kind == "linear" else pow(10.0, span.x), field)
	legend_high.text = amount(span.y if kind == "linear" else pow(10.0, span.y), field)
	field_text.text = "[color=%s]●[/color] [color=%s]%s. %s.[/color]" % [INK[str(field.get("kind", "model"))], DIM, str(field["made_by"]).capitalize().left(1) + str(field["made_by"]).substr(1), str(field["evidence"]).left(1).to_upper() + str(field["evidence"]).substr(1)]
	refresh_sheets()
	refresh_arrows()
	refresh_network()
	refresh_readout()


## A value with its unit, in the most readable form for that unit.
func amount(v: float, field: Dictionary) -> String:
	if field.has("ends"):
		var ends: Array = field["ends"]
		return str(ends[0] if v < 0.5 else ends[1])
	if str(field["unit"]) == "K":
		return "%s K (%s °C)" % [nice(v), nice(v - 273.15)]
	if str(field["unit"]) == "days":
		return how_long(v)
	if field.has("names"):
		var names: Array = field["names"]
		return str(names[clampi(roundi(v), 0, names.size() - 1)])
	return ("%s %s" % [nice(v), field["unit"]]).strip_edges()


func set_probe(f0: float, f1: float, f2: float) -> void:
	var moved_sideways := not is_equal_approx(f2, p2)
	p0 = clampf(f0, 0.0, 1.0)
	p1 = clampf(f1, 0.0, 1.0)
	p2 = clampf(f2, 0.0, 1.0)
	refresh_sheets()
	if moved_sideways:
		refresh_arrows()
	refresh_readout()


func reading(c: int, f: int) -> String:
	var entry: Dictionary = cases[c]
	var field: Dictionary = fields[f]
	var g := bundle.grid(str(entry["id"]), str(field["id"]))
	var v := bundle.nearest(g, p0, p1, p2) if field.has("names") else bundle.sample(g, p0, p1, p2, float(field.get("wraps", 0.0)))
	if is_nan(v):
		return "—"
	if str(field["scale"]) == "power of ten":
		v = pow(10.0, v)
	return amount(v, field)


func refresh_readout() -> void:
	var axes: Array = bundle.meta["axes"]
	var at := bundle.real(p0, p1, p2)
	var text := ""
	for a in 3:
		if bundle.counts[a] < 2:
			continue
		var axis: Dictionary = axes[a]
		text += "%s: [b]%s %s[/b]\n" % [str(axis["name"]).capitalize().left(1) + str(axis["name"]).substr(1), nice(at[a]), axis["unit"]]
	var inside := not is_nan(bundle.sample(bundle.grid(case_id(), field_id(0)), p0, p1, p2))
	if not inside:
		text += "\n[color=%s]This spot is in the %s.[/color]\n" % [DIM, bundle.meta.get("outside", "empty part")]
	else:
		text += "\n"
		for f in fields.size():
			var field: Dictionary = fields[f]
			text += "[color=%s]●[/color] %s: [b]%s[/b]\n" % [INK[str(field.get("kind", "model"))], field["label"], reading(case_i, f)]
	if not node_real.is_empty():
		var net: Dictionary = bundle.meta["network"]
		var nodes: Array = net["nodes"]
		var found := nearest_node()
		var node: Array = nodes[int(found.x)]
		var first_axis: Dictionary = axes[0]
		text += "[color=%s]Nearest %s: no. %d, %s %s %s, %d %s, %s %s away[/color]" % [DIM, net.get("node_name", "node"), int(found.x),
				nice(float(node[3])), first_axis["unit"], net.get("size_word", "across"), node_links[int(found.x)], net.get("link_name", "links"),
				nice(found.y), first_axis["unit"]]
	probe_text.text = text.strip_edges()

	var table := "[table=%d]" % (cases.size() + 1)
	table += "[cell][/cell]"
	for c: Dictionary in cases:
		table += "[cell][color=%s]%s  [/color][/cell]" % [DIM, c.get("short", c["label"])]
	for f in fields.size():
		var field: Dictionary = fields[f]
		table += "[cell][color=%s]%s  [/color][/cell]" % [DIM, field["label"]]
		for c in cases.size():
			table += "[cell]%s  [/cell]" % ("[b]%s[/b]" % reading(c, f) if c == case_i else reading(c, f))
	compare_text.text = table + "[/table]"


func hit(at: Vector2, only: String) -> String:
	var from := camera.project_ray_origin(at)
	var along := camera.project_ray_normal(at)
	if bundle.globe:
		# Where the line of sight first meets the ball. While dragging, a miss follows the nearest edge.
		var half := from.dot(along)
		var inside := half * half - (from.length_squared() - radius * radius)
		if inside < 0.0 and only == "":
			return ""
		var spot := (from + along * (-half - sqrt(maxf(inside, 0.0)))).normalized()
		var lat := rad_to_deg(asin(clampf(spot.y, -1.0, 1.0)))
		var lon := rad_to_deg(atan2(spot.x, spot.z))
		set_probe(bundle.fraction(0, lat), bundle.fraction(1, lon), 0.0)
		return "long"
	var best := ""
	var nearest := INF
	var found := Vector3(p0, p1, p2)
	if only != "cross" and absf(along.z) > 1e-6:
		var t := (long_sheet.position.z - from.z) / along.z
		var p := from + along * t
		var inside := absf(p.x) <= size.y / 2 and p.y >= 0.0 and p.y <= size.x
		if t > 0.0 and (inside or only == "long"):
			best = "long"
			nearest = t
			found = Vector3(p.y / size.x, p.x / size.y + 0.5, p2)
	if only != "long" and absf(along.y) > 1e-6:
		var t := (cross_sheet.position.y - from.y) / along.y
		var p := from + along * t
		var inside := absf(p.x) <= size.y / 2 and absf(p.z) <= size.z / 2
		if t > 0.0 and t < nearest and (inside or only == "cross"):
			best = "cross"
			found = Vector3(p0, p.x / size.y + 0.5, p.z / size.z + 0.5)
	if best != "":
		set_probe(found.x, found.y, found.z)
	return best


func _unhandled_input(event: InputEvent) -> void:
	if camera == null:
		return
	if event is InputEventMouseButton:
		var click := event as InputEventMouseButton
		if click.button_index == MOUSE_BUTTON_WHEEL_UP and click.pressed:
			distance = maxf(radius * 1.5 if bundle.globe else 4.0, distance * 0.9)
		elif click.button_index == MOUSE_BUTTON_WHEEL_DOWN and click.pressed:
			distance = minf(45.0, distance * 1.1)
		elif click.button_index == MOUSE_BUTTON_LEFT:
			drag = ""
			if click.pressed:
				drag = hit(click.position, "")
				if drag == "":
					drag = "orbit"
		elif click.button_index == MOUSE_BUTTON_RIGHT:
			drag = "orbit" if click.pressed else ""
	elif event is InputEventMouseMotion and drag != "":
		var move := event as InputEventMouseMotion
		if drag == "orbit":
			yaw -= move.relative.x * 0.008
			pitch = clampf(pitch + move.relative.y * 0.006, -1.3, 1.3)
		else:
			hit(move.position, drag)
	elif event is InputEventKey:
		var key := event as InputEventKey
		if key.pressed and not key.echo:
			if key.keycode >= KEY_1 and key.keycode < KEY_1 + cases.size():
				choose_case(key.keycode - KEY_1)
			elif key.keycode == KEY_TAB:
				choose_field((field_i + 1) % fields.size())
			elif key.keycode == KEY_SPACE:
				playing = not playing


# ---- words and numbers ------------------------------------------------------------------------------

func nice(v: float) -> String:
	if is_nan(v):
		return "—"
	if v == 0.0:
		return "0"
	var a := absf(v)
	var power := int(floor(log(a) / log(10.0)))
	if a >= 1e5 or a < 1e-3:
		return "%.2f × 10^%d" % [v / pow(10.0, power), power]
	var text := "%.*f" % [clampi(3 - power, 0, 6), v]
	if text.contains("."):
		text = text.rstrip("0").rstrip(".")
	return text


func how_long(days: float) -> String:
	if days < 1.0 / 1440.0:
		return "%s seconds" % nice(snappedf(days * 86400.0, 0.1))
	if days < 0.05:
		return "%s minutes" % nice(snappedf(days * 1440.0, 0.1))
	if days < 2.0:
		return "%s hours" % nice(snappedf(days * 24.0, 0.1))
	if days < 800.0:
		return "%s days" % nice(snappedf(days, 0.1))
	return "%s years" % nice(snappedf(days / 365.25, 0.1))


# ---- the panels -------------------------------------------------------------------------------------

func column(layer: CanvasLayer, on_left: bool, width: float) -> VBoxContainer:
	var panel := PanelContainer.new()
	var back := StyleBoxFlat.new()
	back.bg_color = Color(0.075, 0.082, 0.1, 0.94)
	back.set_content_margin_all(14)
	panel.add_theme_stylebox_override("panel", back)
	panel.anchor_top = 0.0
	panel.anchor_bottom = 1.0
	panel.anchor_left = 0.0 if on_left else 1.0
	panel.anchor_right = panel.anchor_left
	panel.offset_left = 0.0 if on_left else -width
	panel.offset_right = width if on_left else 0.0
	panel.name = "LeftPanel" if on_left else "RightPanel"
	layer.add_child(panel)
	# If a bundle has more to say than the window is tall, the column scrolls rather than losing its end.
	var scroll := ScrollContainer.new()
	scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	panel.add_child(scroll)
	var box := VBoxContainer.new()
	box.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	box.add_theme_constant_override("separation", 7)
	scroll.add_child(box)
	return box


func words(parent: Node, text: String, points: int, colour: Color = Color(0.9, 0.91, 0.94)) -> Label:
	var label := Label.new()
	label.text = text
	label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	label.add_theme_font_size_override("font_size", points)
	label.add_theme_color_override("font_color", colour)
	parent.add_child(label)
	return label


func rich(parent: Node, points: int) -> RichTextLabel:
	var label := RichTextLabel.new()
	label.bbcode_enabled = true
	label.fit_content = true
	label.scroll_active = false
	label.add_theme_font_size_override("normal_font_size", points)
	label.add_theme_font_size_override("bold_font_size", points)
	label.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(label)
	return label


func build_ui() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	var grey := Color(0.6, 0.63, 0.67)

	var left := column(layer, true, 356)
	var names := PackedStringArray()
	for folder in DirAccess.get_directories_at(shelf()):
		if FileAccess.file_exists(shelf().path_join(folder).path_join("bundle.json")):
			names.append(folder)
	if names.size() > 1:
		var picker := OptionButton.new()
		picker.name = "Bundles"
		picker.add_theme_font_size_override("font_size", 13)
		for n in names.size():
			picker.add_item("Model: " + names[n].replace("_", " "))
			if bundle.folder.get_file() == names[n]:
				picker.select(n)
		picker.item_selected.connect(func(n: int) -> void:
			wanted = names[n]
			get_tree().reload_current_scene())
		left.add_child(picker)
	words(left, str(bundle.meta["title"]), 20)
	words(left, str(bundle.meta["blurb"]), 13, grey)
	var case_row := GridContainer.new()
	case_row.columns = cases.size() if cases.size() <= 3 else 2
	case_row.name = "Cases"
	left.add_child(case_row)
	var case_group := ButtonGroup.new()
	for i in cases.size():
		var entry: Dictionary = cases[i]
		var b := Button.new()
		b.text = str(entry["label"])
		b.toggle_mode = true
		b.button_group = case_group
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		b.add_theme_font_size_override("font_size", 13)
		b.pressed.connect(choose_case.bind(i))
		case_row.add_child(b)
		case_buttons.append(b)
	summary_text = rich(left, 13)
	summary_text.name = "Summary"

	words(left, "Colour the globe by" if bundle.globe else "Colour the sheets by", 13, grey)
	var field_grid := GridContainer.new()
	field_grid.columns = 2
	field_grid.name = "Fields"
	left.add_child(field_grid)
	var field_group := ButtonGroup.new()
	for i in fields.size():
		var field: Dictionary = fields[i]
		var b := Button.new()
		b.text = str(field["label"])
		b.toggle_mode = true
		b.button_group = field_group
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		b.add_theme_font_size_override("font_size", 13)
		b.pressed.connect(choose_field.bind(i))
		field_grid.add_child(b)
		field_buttons.append(b)
	legend = TextureRect.new()
	legend.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	legend.custom_minimum_size = Vector2(0, 12)
	left.add_child(legend)
	var ends := HBoxContainer.new()
	left.add_child(ends)
	legend_low = words(ends, "", 12)
	legend_low.autowrap_mode = TextServer.AUTOWRAP_OFF
	legend_low.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	legend_high = words(ends, "", 12)
	legend_high.autowrap_mode = TextServer.AUTOWRAP_OFF
	field_text = rich(left, 12)

	var has_routes := false
	for entry: Dictionary in cases:
		var paths: Array = entry.get("paths", [])
		has_routes = has_routes or not paths.is_empty()
	var layers := [["Globe", [long_sheet]]] if bundle.globe else [["Sheets", [long_sheet, cross_sheet]]]
	if not marks.is_empty():
		layers.append(["Places", marks])
	if net_nodes != null:
		var net: Dictionary = bundle.meta["network"]
		layers.append([str(net.get("layer_name", "Network")), [net_nodes, net_edges]])
	if bundle.meta.has("vector"):
		layers.append(["Arrows", [arrows]])
	if has_routes:
		layers.append(["Routes", [routes]])
		layers.append(["Markers", [markers]])
	var toggles := HBoxContainer.new()
	toggles.name = "Layers"
	left.add_child(toggles)
	for item: Array in layers:
		var box := CheckBox.new()
		box.text = str(item[0])
		box.button_pressed = true
		box.add_theme_font_size_override("font_size", 13)
		var shown: Array = item[1]
		box.toggled.connect(func(on: bool) -> void:
			for node: Node3D in shown:
				node.visible = on)
		toggles.add_child(box)
	if has_routes:
		clock_text = words(left, "", 12, grey)
	var squash := 1.0 if bundle.globe else unit.y / unit.x
	if squash > 1.5:
		words(left, "Drawn squashed: really %s times taller than this." % nice(snappedf(squash, 1.0)), 12, grey)
	var used := {}
	for field: Dictionary in fields:
		used[str(field.get("kind", "model"))] = true
	for entry: Dictionary in cases:
		var rows: Array = entry.get("summary", [])
		for row: Dictionary in rows:
			used[str(row.get("kind", "model"))] = true
	var key_lines := PackedStringArray()
	for name: String in KINDS:
		if used.has(name):
			key_lines.append("[color=%s]●[/color] %s" % [INK[name], KINDS[name]])
	var key := rich(left, 12)
	key.text = "\n".join(key_lines)
	var more := Button.new()
	more.text = "What is assumed and what is left out"
	more.add_theme_font_size_override("font_size", 13)
	left.add_child(more)

	var right := column(layer, false, 372)
	words(right, "The probe", 17)
	if bundle.globe:
		words(right, "Drag on the globe to move the white dot. Drag empty space, or hold the right button, to turn the view; scroll to zoom.", 12, grey)
	else:
		words(right, "Drag on either coloured sheet to move the white dot. Drag empty space to turn the view; scroll to zoom.", 12, grey)
	probe_text = rich(right, 13)
	probe_text.name = "Probe"
	words(right, str(bundle.meta.get("compare_title", "The same spot in each case")), 13, grey)
	compare_text = rich(right, 12)
	compare_text.name = "Compare"
	# A small table of the bundle's own, if it has one.
	var extra: Dictionary = bundle.meta.get("table", {})
	if not extra.is_empty():
		words(right, str(extra["title"]), 13, grey)
		var listed := rich(right, 12)
		listed.name = "Table"
		var heads: Array = extra["columns"]
		var body := "[table=%d]" % heads.size()
		for head: String in heads:
			body += "[cell][color=%s]%s  [/color][/cell]" % [DIM, head]
		var lines_of: Array = extra["rows"]
		for line: Array in lines_of:
			for cell: String in line:
				body += "[cell]%s  [/cell]" % cell
		listed.text = body + "[/table]"
		if extra.has("note"):
			words(right, str(extra["note"]), 12, grey)
	chart = Chart.new()
	chart.name = "Chart"
	chart.custom_minimum_size = Vector2(0, 226)
	right.add_child(chart)

	about = PanelContainer.new()
	about.name = "About"
	var back := StyleBoxFlat.new()
	back.bg_color = Color(0.1, 0.11, 0.13, 0.98)
	back.border_color = Color(0.4, 0.43, 0.5)
	back.set_border_width_all(1)
	back.set_content_margin_all(18)
	about.add_theme_stylebox_override("panel", back)
	about.set_anchors_preset(Control.PRESET_CENTER)
	about.custom_minimum_size = Vector2(520, 0)
	about.offset_left = -260
	about.offset_right = 260
	about.offset_top = -210
	about.visible = false
	layer.add_child(about)
	var sheet_box := VBoxContainer.new()
	about.add_child(sheet_box)
	var text := "[b][color=%s]Assumed[/color][/b] (round values, from no repository)\n" % INK["assumed"]
	var assumed: Array = bundle.meta.get("assumed", [])
	for line: String in assumed:
		text += "• %s\n" % line
	text += "\n[b]Left out[/b]\n%s\n\n[b]Real code and data used[/b]\n" % bundle.meta.get("left_out", "")
	var sources: Array = bundle.meta.get("sources", [])
	for source: Dictionary in sources:
		text += "[color=%s]●[/color] %s (%s): %s\n" % [INK["real"], source["repo"], source["licence"], source["used"]]
	var body := rich(sheet_box, 13)
	body.text = text.strip_edges()
	var close := Button.new()
	close.text = "Close"
	close.pressed.connect(func() -> void: about.visible = false)
	sheet_box.add_child(close)
	more.pressed.connect(func() -> void: about.visible = not about.visible)


# ---- checks and pictures ----------------------------------------------------------------------------

func run_checks() -> int:
	var fails := 0
	print("VIEW ok   bundle opens: %d cases, %d fields, grid %d x %d x %d" % [cases.size(), fields.size(), bundle.counts.x, bundle.counts.y, bundle.counts.z])
	var wrong_size := 0
	var files := 0
	for entry: Dictionary in cases:
		var names: Dictionary = entry["files"]
		for field: String in names:
			files += 1
			if bundle.grid(str(entry["id"]), field).size() != bundle.cells():
				wrong_size += 1
	fails += 1 if wrong_size > 0 else 0
	print("VIEW %s every grid file holds %d numbers (%d files, %d wrong)" % ["ok  " if wrong_size == 0 else "FAIL", bundle.cells(), files, wrong_size])

	var worst := 0.0
	var compared := 0
	var probes: Array = bundle.meta.get("probe_checks", [])
	for probe: Dictionary in probes:
		var point: Array = probe["point"]
		var values: Dictionary = probe["values"]
		for field: String in values:
			var wraps := 0.0
			for described: Dictionary in fields:
				if str(described["id"]) == field:
					wraps = float(described.get("wraps", 0.0))
			var got := bundle.sample(bundle.grid(str(probe["case"]), field), bundle.fraction(0, float(point[0])), bundle.fraction(1, float(point[1])), bundle.fraction(2, float(point[2])), wraps)
			var want := float(values[field])
			worst = maxf(worst, absf(got - want) / maxf(absf(want), 1e-30))
			compared += 1
	var agree := compared > 0 and worst < 1e-5
	fails += 0 if agree else 1
	print("VIEW %s probe readings match the model's own at %d spots (largest difference %s of the value)" % ["ok  " if agree else "FAIL", compared, nice(worst)])

	var first: Dictionary = cases[0]
	var mask: Array = bundle.meta.get("inside_checks", [])
	var mistaken := 0
	for item: Dictionary in mask:
		var point: Array = item["point"]
		var value := bundle.sample(bundle.grid(str(first["id"]), field_id(0)), bundle.fraction(0, float(point[0])), bundle.fraction(1, float(point[1])), bundle.fraction(2, float(point[2])))
		if is_nan(value) == bool(item["inside"]):
			mistaken += 1
	fails += 1 if mistaken > 0 or mask.is_empty() else 0
	print("VIEW %s spots the model says are inside or outside read that way (%d spots, %d wrong)" % ["ok  " if mistaken == 0 and not mask.is_empty() else "FAIL", mask.size(), mistaken])

	size = bundle.display
	var back := bundle.real(0.25, 0.5, 1.0)
	var round_trip := absf(bundle.fraction(0, back.x) - 0.25) < 1e-6 and absf(bundle.fraction(2, back.z) - 1.0) < 1e-6
	fails += 0 if round_trip else 1
	print("VIEW %s a spot turned into real units and back lands where it started" % ("ok  " if round_trip else "FAIL"))

	if bundle.globe:
		# The model says where some places sit in space (x through 0 E on the equator, y through
		# 90 E, z through the north pole). The viewer must draw them in those directions.
		var placed: Array = bundle.meta.get("globe_checks", [])
		var furthest := 0.0
		for item: Dictionary in placed:
			var at: Array = item["at"]
			var xyz: Array = item["xyz_km"]
			var said := Vector3(float(xyz[1]), float(xyz[2]), float(xyz[0])).normalized()
			furthest = maxf(furthest, said.distance_to(upward(bundle.fraction(0, float(at[0])), bundle.fraction(1, float(at[1])))))
		var placed_right := not placed.is_empty() and furthest < 1e-5
		fails += 0 if placed_right else 1
		print("VIEW %s places are drawn where the model's own functions put them in space (%d places, furthest off %s of the radius)" % ["ok  " if placed_right else "FAIL", placed.size(), nice(furthest)])
		var frame_ok := true
		for spot: Vector2 in [Vector2(0.3, 0.2), Vector2(0.8, 0.6), Vector2(0.5, 0.95)]:
			var out := upward(spot.x, spot.y)
			var north := northward(spot.x, spot.y)
			var east := eastward(spot.y)
			frame_ok = frame_ok and absf(north.dot(out)) < 1e-5 and absf(east.dot(out)) < 1e-5 and east.cross(north).distance_to(out) < 1e-5 and north.y > 0.0
		fails += 0 if frame_ok else 1
		print("VIEW %s north, east and up at a place are square to each other, with north towards the pole" % ("ok  " if frame_ok else "FAIL"))

	var net: Dictionary = bundle.meta.get("network", {})
	var nodes: Array = net.get("nodes", [])
	if not nodes.is_empty():
		var links: Array = net.get("links", [])
		var bad := 0
		for link: Array in links:
			if int(link[0]) < 0 or int(link[0]) >= nodes.size() or int(link[1]) < 0 or int(link[1]) >= nodes.size():
				bad += 1
		for entry: Dictionary in cases:
			var per_field: Dictionary = entry.get("network_values", {})
			for field: String in per_field:
				var values: Array = per_field[field]
				if values.size() != nodes.size():
					bad += 1
		fails += 1 if bad > 0 else 0
		print("VIEW %s the network holds %d nodes and %d links, every link and value list fits (%d wrong)" % ["ok  " if bad == 0 else "FAIL", nodes.size(), links.size(), bad])
		for n in nodes.size():
			var node: Array = nodes[n]
			node_real.append(Vector3(float(node[0]), float(node[1]), float(node[2])))
		var missed := 0
		var asked: Array = bundle.meta.get("node_checks", [])
		for item: Dictionary in asked:
			var point: Array = item["point"]
			p0 = bundle.fraction(0, float(point[0]))
			p1 = bundle.fraction(1, float(point[1]))
			p2 = bundle.fraction(2, float(point[2]))
			if int(nearest_node().x) != int(item["nearest"]):
				missed += 1
		fails += 1 if missed > 0 or asked.is_empty() else 0
		print("VIEW %s the nearest node to %d spots is the one the model says (%d wrong)" % ["ok  " if missed == 0 and not asked.is_empty() else "FAIL", asked.size(), missed])
	print("VIEW done, %d failed" % fails)
	return fails


func take_shots(folder: String) -> void:
	DirAccess.make_dir_recursive_absolute(folder)
	playing = false
	# Each picture: case, field number, the probe's three fractions, then the camera's turn and tilt.
	var plan: Array = bundle.meta.get("shots", [])
	if plan.is_empty():
		for entry: Dictionary in cases:
			plan.append([entry["id"], 0, p0, p1, p2, yaw, pitch])
	for n in plan.size():
		var shot: Array = plan[n]
		for c in cases.size():
			var entry: Dictionary = cases[c]
			if str(entry["id"]) == str(shot[0]):
				choose_case(c)
		choose_field(int(shot[1]))
		set_probe(float(shot[2]), float(shot[3]), float(shot[4]))
		yaw = float(shot[5])
		pitch = float(shot[6])
		clock = loop_days * 0.42
		for i in 8:
			await get_tree().process_frame
		await RenderingServer.frame_post_draw
		var file := folder.path_join("%02d_%s_%s.png" % [n + 1, shot[0], field_id(int(shot[1]))])
		get_viewport().get_texture().get_image().save_png(file)
		print("SHOT ", file)
	if bundle.globe:
		# Clicking: aim at a place on the side facing the camera and see that the probe lands on it.
		var want := Vector2(bundle.fraction(0, rad_to_deg(pitch) + 12.0), bundle.fraction(1, rad_to_deg(yaw) + 17.0))
		set_probe(0.1, 0.1, 0.0)
		await get_tree().process_frame
		var touched := hit(camera.unproject_position(place(want.x, want.y, 0.0)), "")
		var landed := touched == "long" and absf(p0 - want.x) < 0.002 and absf(p1 - want.y) < 0.002
		print("VIEW %s a click on the globe moves the probe to that place" % ("ok  " if landed else "FAIL"))
		var before := Vector2(p0, p1)
		touched = hit(Vector2(get_viewport().get_visible_rect().size.x * 0.5, 2.0), "")
		print("VIEW %s a click on empty space leaves the probe alone" % ("ok  " if touched == "" and before == Vector2(p0, p1) else "FAIL"))
		# Dragging off the edge keeps the probe on the globe, at its rim.
		touched = hit(Vector2(get_viewport().get_visible_rect().size.x * 0.5, 2.0), "long")
		var rim := place(p0, p1, 0.0).normalized().dot((camera.position).normalized())
		print("VIEW %s dragging past the edge leaves the probe on the rim" % ("ok  " if touched == "long" and rim > 0.0 and rim < 0.5 else "FAIL"))
		get_tree().quit()
		return
	# Clicking: aim at a known spot on each sheet and see that the probe lands on it.
	set_probe(0.5, 0.5, 0.5)
	await get_tree().process_frame
	# Aim on the camera's side of the level sheet, or that sheet is in the way and rightly takes the click.
	var aim := 0.7 if pitch > 0.0 else 0.3
	var sheet_hit := hit(camera.unproject_position(place(aim, 0.3, 0.5)), "")
	var upright := sheet_hit == "long" and absf(p0 - aim) < 0.01 and absf(p1 - 0.3) < 0.01 and absf(p2 - 0.5) < 0.01
	print("VIEW %s a click on the upright sheet moves the probe to that spot" % ("ok  " if upright else "FAIL"))
	set_probe(0.5, 0.5, 0.5)
	await get_tree().process_frame
	sheet_hit = hit(camera.unproject_position(place(0.5, 0.3, 0.8)), "")
	var level := sheet_hit == "cross" and absf(p0 - 0.5) < 0.01 and absf(p1 - 0.3) < 0.01 and absf(p2 - 0.8) < 0.01
	print("VIEW %s a click on the level sheet moves the probe to that spot" % ("ok  " if level else "FAIL"))
	sheet_hit = hit(Vector2(get_viewport().get_visible_rect().size.x * 0.5, 4.0), "")
	print("VIEW %s a click on empty space leaves the probe alone" % ("ok  " if sheet_hit == "" else "FAIL"))
	get_tree().quit()

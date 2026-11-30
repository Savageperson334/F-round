extends RefCounted
## One bundle on disk: bundle.json (words, units, where each number came from) and raw
## float32 grids beside it. Nothing here knows what the numbers mean.
##
## A grid holds counts.x * counts.y * counts.z values, first axis slowest:
## index = (i * counts.y + j) * counts.z + k. NaN means "outside" (rock, air, no data).
##
## A bundle whose "shape" is a globe is a surface, not a block: its first two axes are
## latitude and longitude in degrees and its third has one sample.

var folder := ""
var meta: Dictionary = {}
var counts := Vector3i.ONE
var lows := Vector3.ZERO
var highs := Vector3.ONE
var display := Vector3.ONE
var globe := false     # the first two axes are latitude and longitude in degrees, drawn on a ball
var _grids: Dictionary = {}


func open(path: String) -> String:
	folder = path
	var text := FileAccess.get_file_as_string(path.path_join("bundle.json"))
	if text.is_empty():
		return "no bundle.json in " + path
	var parsed: Variant = JSON.parse_string(text)
	if typeof(parsed) != TYPE_DICTIONARY:
		return "bundle.json is not a JSON object"
	meta = parsed
	var axes: Array = meta.get("axes", [])
	if axes.size() != 3:
		return "a bundle needs exactly three axes"
	var a: Dictionary = axes[0]
	var b: Dictionary = axes[1]
	var c: Dictionary = axes[2]
	counts = Vector3i(int(a["count"]), int(b["count"]), int(c["count"]))
	lows = Vector3(float(a["min"]), float(b["min"]), float(c["min"]))
	highs = Vector3(float(a["max"]), float(b["max"]), float(c["max"]))
	display = Vector3(float(a["display"]), float(b["display"]), float(c["display"]))
	var shape: Dictionary = meta.get("shape", {})
	globe = str(shape.get("kind", "")) == "globe"
	# A globe is a surface: latitude and longitude, and a third axis with a single sample.
	if counts.x < 2 or counts.y < 2 or (counts.z < 2 and not (globe and counts.z == 1)):
		return "every axis needs at least two samples"
	return ""


func cells() -> int:
	return counts.x * counts.y * counts.z


func grid(case_id: String, field: String) -> PackedFloat32Array:
	var key := case_id + "/" + field
	if not _grids.has(key):
		var file := ""
		var cases: Array = meta.get("cases", [])
		for entry: Dictionary in cases:
			if str(entry["id"]) == case_id:
				var files: Dictionary = entry["files"]
				file = str(files.get(field, ""))
		var bytes := PackedByteArray()
		if file != "":
			bytes = FileAccess.get_file_as_bytes(folder.path_join(file))
			if file.ends_with(".gz"):
				bytes = bytes.decompress_dynamic(-1, FileAccess.COMPRESSION_GZIP)
		_grids[key] = bytes.to_float32_array()
	var found: PackedFloat32Array = _grids[key]
	return found


## A reading between samples, at fractions (0..1) along the three axes.
## Next to a hole it falls back to the nearest sample, so the edge of the data stays readable.
## A quantity that goes round (a bearing, 0 to 360) gives `wraps`: readings are then blended the
## short way round, so half-way between 359 and 1 is 0, not 180.
func sample(g: PackedFloat32Array, f0: float, f1: float, f2: float, wraps: float = 0.0) -> float:
	if g.size() != cells():
		return NAN
	var p0 := clampf(f0, 0.0, 1.0) * (counts.x - 1)
	var p1 := clampf(f1, 0.0, 1.0) * (counts.y - 1)
	var p2 := clampf(f2, 0.0, 1.0) * (counts.z - 1)
	var deep := 2 if counts.z > 1 else 1
	var i := mini(int(p0), counts.x - 2)
	var j := mini(int(p1), counts.y - 2)
	var k := maxi(mini(int(p2), counts.z - 2), 0)
	var t0 := p0 - i
	var t1 := p1 - j
	var t2 := p2 - k if deep == 2 else 0.0
	var total := 0.0
	var hole := false
	var first := NAN
	for a in 2:
		for b in 2:
			for c in deep:
				var v := g[((i + a) * counts.y + j + b) * counts.z + k + c]
				if is_nan(v):
					hole = true
				elif wraps > 0.0:
					if is_nan(first):
						first = v
					v -= wraps * floorf((v - first) / wraps + 0.5)
				total += (t0 if a == 1 else 1.0 - t0) * (t1 if b == 1 else 1.0 - t1) * (t2 if c == 1 else 1.0 - t2) * v
	if hole:
		return nearest(g, f0, f1, f2)
	return fposmod(total, wraps) if wraps > 0.0 else total


## The sample nearest a spot, with no blending. For readings that are names rather than amounts.
func nearest(g: PackedFloat32Array, f0: float, f1: float, f2: float) -> float:
	if g.size() != cells():
		return NAN
	var i := roundi(clampf(f0, 0.0, 1.0) * (counts.x - 1))
	var j := roundi(clampf(f1, 0.0, 1.0) * (counts.y - 1))
	var k := roundi(clampf(f2, 0.0, 1.0) * (counts.z - 1))
	return g[(i * counts.y + j) * counts.z + k]


## The same point in the bundle's own units (metres, usually).
func real(f0: float, f1: float, f2: float) -> Vector3:
	return Vector3(lerpf(lows.x, highs.x, f0), lerpf(lows.y, highs.y, f1), lerpf(lows.z, highs.z, f2))


func fraction(axis: int, value: float) -> float:
	if is_equal_approx(highs[axis], lows[axis]):
		return 0.0
	return (value - lows[axis]) / (highs[axis] - lows[axis])

extends Control
## A small log-log chart drawn from a bundle's "curve": lines over shared x values, an
## optional level line, and a mark per case (on the level, or at its own height).

const LINE_COLOURS := [Color(0.56, 0.74, 1.0), Color(0.72, 0.72, 0.72), Color(0.79, 0.64, 1.0)]
const LEVEL_COLOUR := Color(1.0, 0.78, 0.43)
const INK := Color(0.82, 0.84, 0.88)
const FAINT := Color(0.82, 0.84, 0.88, 0.22)
const CAPTION := Color(0.6, 0.63, 0.67)

var curve: Dictionary = {}
var chosen := ""
var case_labels: Dictionary = {}


func show_curve(data: Dictionary, case_id: String, labels: Dictionary) -> void:
	curve = data
	chosen = case_id
	case_labels = labels
	visible = not data.is_empty()
	queue_redraw()


func _log10(v: float) -> float:
	return log(maxf(v, 1e-300)) / log(10.0)


## Where to put grid lines between two powers of ten, and what to call them.
## Wide spans get every second power; narrow ones get 1, 2 and 5 of each power, as plain numbers.
func _ticks(low: float, high: float) -> Array:
	var out := []
	if high - low > 4.0:
		for e in range(int(ceilf(low)), int(floorf(high)) + 1, 2):
			out.append([float(e), "10^%d" % e])
		return out
	for e in range(int(floorf(low)) - 1, int(ceilf(high)) + 1):
		for part: float in ([1.0, 2.0, 5.0] if high - low < 2.5 else [1.0]):
			var at := e + _log10(part)
			if at >= low - 1e-9 and at <= high + 1e-9:
				var value := part * pow(10.0, e)
				var text := "%d" % int(roundf(value)) if value >= 1.0 else ("%.*f" % [-e, value])
				out.append([at, text if absi(e) <= 4 else "10^%d" % e])
	return out


func _draw() -> void:
	if curve.is_empty():
		return
	var font := get_theme_default_font()
	var box := Rect2(44, 40, size.x - 54, size.y - 78)
	var x_axis: Dictionary = curve["x"]
	var y_axis: Dictionary = curve["y"]
	var xs: Array = x_axis["values"]
	var lines: Array = curve["lines"]
	var level: Dictionary = curve.get("level", {})
	var x_lo := INF
	var x_hi := -INF
	for x: float in xs:
		x_lo = minf(x_lo, _log10(x))
		x_hi = maxf(x_hi, _log10(x))
	var y_lo := INF
	var y_hi := -INF
	if not level.is_empty():
		y_lo = _log10(float(level["value"]))
		y_hi = y_lo
	for line: Dictionary in lines:
		var values: Array = line["values"]
		for v: float in values:
			y_lo = minf(y_lo, _log10(v))
			y_hi = maxf(y_hi, _log10(v))
	if y_hi - y_lo > 2.5:
		y_lo = floorf(y_lo)
		y_hi = ceilf(y_hi)
	else:
		var pad := maxf((y_hi - y_lo) * 0.08, 0.02)
		y_lo -= pad
		y_hi += pad
	if x_hi - x_lo < 2.5:
		var pad := maxf((x_hi - x_lo) * 0.06, 0.02)
		x_lo -= pad
		x_hi += pad

	draw_string(font, Vector2(0, 13), str(curve["title"]), HORIZONTAL_ALIGNMENT_LEFT, -1, 13, INK)
	draw_string(font, Vector2(0, 30), "%s%s, up the side" % [y_axis["label"], _unit(y_axis)], HORIZONTAL_ALIGNMENT_LEFT, -1, 11, CAPTION)
	draw_rect(box, FAINT, false, 1.0)
	for tick: Array in _ticks(y_lo, y_hi):
		var y := box.end.y - (float(tick[0]) - y_lo) / (y_hi - y_lo) * box.size.y
		draw_line(Vector2(box.position.x, y), Vector2(box.end.x, y), FAINT, 1.0)
		draw_string(font, Vector2(0, y + 4), str(tick[1]), HORIZONTAL_ALIGNMENT_LEFT, -1, 11, INK)
	for tick: Array in _ticks(x_lo, x_hi):
		var x := box.position.x + (float(tick[0]) - x_lo) / (x_hi - x_lo) * box.size.x
		var width := font.get_string_size(str(tick[1]), HORIZONTAL_ALIGNMENT_LEFT, -1, 11).x
		draw_line(Vector2(x, box.position.y), Vector2(x, box.end.y), FAINT, 1.0)
		draw_string(font, Vector2(x - width / 2, box.end.y + 14), str(tick[1]), HORIZONTAL_ALIGNMENT_LEFT, -1, 11, INK)
	draw_string(font, Vector2(box.position.x, box.end.y + 31), "%s%s, along the bottom" % [x_axis["label"], _unit(x_axis)],
			HORIZONTAL_ALIGNMENT_LEFT, -1, 11, CAPTION)

	for n in lines.size():
		var line: Dictionary = lines[n]
		var values: Array = line["values"]
		var points := PackedVector2Array()
		for i in values.size():
			points.append(Vector2(
					box.position.x + (_log10(float(xs[i])) - x_lo) / (x_hi - x_lo) * box.size.x,
					box.end.y - (_log10(float(values[i])) - y_lo) / (y_hi - y_lo) * box.size.y))
		var colour: Color = LINE_COLOURS[n % LINE_COLOURS.size()]
		draw_polyline(points, colour, 2.0, true)
		if bool(line.get("dots", false)):
			for point in points:
				draw_circle(point, 2.5, colour)
		if curve.has("key_at"):
			# Lines that run close together are named in a small key instead, wherever the bundle found room.
			var corner: Array = curve["key_at"]
			var at := box.position + Vector2(float(corner[0]) * box.size.x, float(corner[1]) * box.size.y + n * 15)
			draw_line(at + Vector2(0, -4), at + Vector2(16, -4), colour, 2.0)
			draw_string(font, at + Vector2(21, 0), str(line["label"]), HORIZONTAL_ALIGNMENT_LEFT, -1, 11, colour)
			continue
		# Name each line just under its lowest point, where little else is drawn.
		var anchor := points[0]
		for point in points:
			if point.y > anchor.y:
				anchor = point
		var name_width := font.get_string_size(str(line["label"]), HORIZONTAL_ALIGNMENT_LEFT, -1, 11).x
		draw_string(font, Vector2(clampf(anchor.x - name_width / 2, box.position.x + 2, box.end.x - name_width - 2), anchor.y + 15), str(line["label"]),
				HORIZONTAL_ALIGNMENT_LEFT, -1, 11, colour)

	var level_y := box.end.y
	if not level.is_empty():
		level_y = box.end.y - (_log10(float(level["value"])) - y_lo) / (y_hi - y_lo) * box.size.y
		draw_dashed_line(Vector2(box.position.x, level_y), Vector2(box.end.x, level_y), LEVEL_COLOUR, 1.5, 5.0)
		var level_width := font.get_string_size(str(level["label"]), HORIZONTAL_ALIGNMENT_LEFT, -1, 11).x
		draw_string(font, Vector2(box.position.x + box.size.x * 0.56 - level_width / 2, level_y - 5), str(level["label"]), HORIZONTAL_ALIGNMENT_LEFT, -1, 11, LEVEL_COLOUR)
	var marks: Array = curve.get("marks", [])
	for mark: Dictionary in marks:
		var at := Vector2(box.position.x + (_log10(float(mark["x"])) - x_lo) / (x_hi - x_lo) * box.size.x, level_y)
		if mark.has("y"):
			at.y = box.end.y - (_log10(float(mark["y"])) - y_lo) / (y_hi - y_lo) * box.size.y
		if str(mark["case"]) == chosen:
			draw_circle(at, 7.0, Color.WHITE)
			draw_circle(at, 4.5, LEVEL_COLOUR)
			var label := str(case_labels.get(chosen, ""))
			var width := font.get_string_size(label, HORIZONTAL_ALIGNMENT_LEFT, -1, 12).x
			draw_string(font, Vector2(clampf(at.x - width / 2, box.position.x, box.end.x - width), maxf(at.y - 12, box.position.y + 12)), label,
					HORIZONTAL_ALIGNMENT_LEFT, -1, 12, Color.WHITE)
		else:
			draw_circle(at, 4.5, LEVEL_COLOUR)
			draw_circle(at, 2.5, Color(0.08, 0.09, 0.11))


func _unit(axis: Dictionary) -> String:
	var unit := str(axis.get("unit", ""))
	return "" if unit == "" else " (%s)" % unit

extends Node3D
# Nhật ký Kendo · Kendo Diary — Godot 4 (nhánh engine/godot)
# Nhân vật: HairSample_Male VRoid CC0 (thư viện ngoài). Võ đường dựng cảnh,
# vật liệu toon tùy chỉnh, camera sau lưng, màn hình ngang. Chiến đấu đóng băng.

var character: Node3D
var cam_pivot: Node3D
var cam_yaw := 0.0
var cam_pitch := -0.12
var dragging := false
var idle_t := 0.0
var skeleton: Skeleton3D
var arm_l := -1
var arm_r := -1

const TOON := """
shader_type spatial;
render_mode diffuse_toon, specular_toon;
uniform vec4 albedo : source_color = vec4(1.0);
uniform sampler2D tex : source_color, filter_linear_mipmap, repeat_enable;
uniform float tex_mix : hint_range(0.0, 1.0) = 0.0;
uniform vec2 uv_scale = vec2(1.0);
void fragment() {
	vec4 t = texture(tex, UV * uv_scale);
	ALBEDO = mix(albedo.rgb, t.rgb, tex_mix);
	ROUGHNESS = 0.9;
	SPECULAR = 0.15;
}
"""

const OUTLINE := """
shader_type spatial;
render_mode cull_front, unshaded, depth_draw_opaque;
uniform float width = 0.006;
void vertex() { VERTEX += NORMAL * width; }
void fragment() { ALBEDO = vec3(0.05, 0.04, 0.08); }
"""

func toon_mat(color: Color, tex_path := "", uv_scale := Vector2.ONE, mix_amt := 1.0) -> ShaderMaterial:
	var sh := Shader.new()
	sh.code = TOON
	var m := ShaderMaterial.new()
	m.shader = sh
	m.set_shader_parameter("albedo", color)
	if tex_path != "":
		m.set_shader_parameter("tex", load(tex_path))
		m.set_shader_parameter("tex_mix", mix_amt)
		m.set_shader_parameter("uv_scale", uv_scale)
	return m

func box(parent: Node3D, pos: Vector3, size: Vector3, mat: Material) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = size
	bm.material = mat
	mi.mesh = bm
	mi.position = pos
	parent.add_child(mi)
	return mi

func _ready() -> void:
	# Môi trường + ánh sáng ấm
	var we := WorldEnvironment.new()
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color(0.10, 0.12, 0.18)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(1.0, 0.92, 0.80)
	env.ambient_light_energy = 0.55
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	we.environment = env
	add_child(we)

	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-48, -35, 0)
	sun.light_color = Color(1.0, 0.90, 0.74)
	sun.light_energy = 1.35
	sun.shadow_enabled = true
	add_child(sun)

	var fill := OmniLight3D.new()
	fill.position = Vector3(0, 3.2, 2.5)
	fill.light_color = Color(1.0, 0.85, 0.65)
	fill.omni_range = 9.0
	fill.light_energy = 0.7
	add_child(fill)

	_build_dojo()
	_load_character()
	_build_outfit_displays()
	_build_camera()
	_build_ui()
	_maybe_capture()

func _build_dojo() -> void:
	var wood := toon_mat(Color(0.62, 0.42, 0.24), "res://textures/wood.png", Vector2(6, 6))
	var shoji := toon_mat(Color(0.96, 0.92, 0.82), "res://textures/shoji.png", Vector2(3, 1.5))
	var dark_wood := toon_mat(Color(0.30, 0.19, 0.11))
	var wall := toon_mat(Color(0.85, 0.78, 0.64))
	var indigo := toon_mat(Color(0.15, 0.20, 0.42))

	# Sàn gỗ + vạch sân
	box(self, Vector3(0, -0.05, 0), Vector3(14, 0.1, 12), wood)
	box(self, Vector3(0, 0.012, -1.2), Vector3(5.4, 0.02, 0.09), toon_mat(Color(0.95, 0.93, 0.88)))
	box(self, Vector3(0, 0.012, 2.2), Vector3(5.4, 0.02, 0.09), toon_mat(Color(0.95, 0.93, 0.88)))

	# Tường sau shoji + khung gỗ
	box(self, Vector3(0, 2.0, -4.6), Vector3(14, 4.0, 0.15), shoji)
	for x in [-6.0, -3.0, 0.0, 3.0, 6.0]:
		box(self, Vector3(x, 2.0, -4.5), Vector3(0.18, 4.0, 0.12), dark_wood)
	box(self, Vector3(0, 3.95, -4.5), Vector3(14, 0.22, 0.14), dark_wood)
	box(self, Vector3(0, 0.12, -4.5), Vector3(14, 0.24, 0.14), dark_wood)

	# Tường hai bên
	box(self, Vector3(-7, 2.0, 0), Vector3(0.15, 4.0, 12), wall)
	box(self, Vector3(7, 2.0, 0), Vector3(0.15, 4.0, 12), wall)
	# Shoji hai bên một phần
	box(self, Vector3(-6.9, 2.1, -2), Vector3(0.1, 2.6, 4.4), shoji)
	box(self, Vector3(6.9, 2.1, -2), Vector3(0.1, 2.6, 4.4), shoji)

	# Xà trần
	for z in [-4.0, -1.5, 1.0, 3.5]:
		box(self, Vector3(0, 4.05, z), Vector3(14, 0.2, 0.24), dark_wood)

	# Kamidana + cuộn thư pháp giữa tường sau
	box(self, Vector3(0, 3.15, -4.42), Vector3(1.7, 0.12, 0.35), dark_wood)
	box(self, Vector3(0, 2.35, -4.48), Vector3(0.85, 1.5, 0.06), toon_mat(Color(0.97, 0.94, 0.86)))
	var scroll := Label3D.new()
	scroll.text = "剣道"
	scroll.font_size = 220
	scroll.modulate = Color(0.08, 0.08, 0.12)
	scroll.position = Vector3(0, 2.35, -4.42)
	scroll.pixel_size = 0.0022
	add_child(scroll)

	# Cờ dọc chàm hai bên
	for sx in [-1.0, 1.0]:
		box(self, Vector3(sx * 4.6, 2.2, -4.45), Vector3(0.62, 2.7, 0.05), indigo)
		var flag := Label3D.new()
		flag.text = "不屈" if sx < 0 else "一体"
		flag.font_size = 160
		flag.modulate = Color(0.96, 0.93, 0.85)
		flag.position = Vector3(sx * 4.6, 2.2, -4.40)
		flag.pixel_size = 0.002
		add_child(flag)

	# Giá shinai bên trái, kệ bogu bên phải
	box(self, Vector3(-5.6, 0.55, -3.6), Vector3(1.6, 0.1, 0.4), dark_wood)
	box(self, Vector3(-5.6, 1.25, -3.6), Vector3(1.6, 0.08, 0.3), dark_wood)
	for i in range(5):
		var shinai := MeshInstance3D.new()
		var cyl := CylinderMesh.new()
		cyl.top_radius = 0.016
		cyl.bottom_radius = 0.02
		cyl.height = 1.18
		cyl.material = toon_mat(Color(0.82, 0.66, 0.40))
		shinai.mesh = cyl
		shinai.position = Vector3(-6.15 + i * 0.28, 0.85, -3.55)
		shinai.rotation_degrees = Vector3(8, 0, 4)
		add_child(shinai)

	box(self, Vector3(5.6, 0.5, -3.6), Vector3(1.7, 1.0, 0.55), dark_wood)
	var do_mat := toon_mat(Color(0.16, 0.10, 0.12), "res://textures/do.png", Vector2(1, 1))
	for i in range(3):
		var do_mesh := MeshInstance3D.new()
		var sph := SphereMesh.new()
		sph.radius = 0.26
		sph.height = 0.52
		sph.material = do_mat
		do_mesh.mesh = sph
		do_mesh.scale = Vector3(1.0, 1.15, 0.55)
		do_mesh.position = Vector3(5.05 + i * 0.55, 1.32, -3.6)
		add_child(do_mesh)

	# Đèn lồng phát sáng
	for sx in [-1.0, 1.0]:
		var lamp := MeshInstance3D.new()
		var ls := SphereMesh.new()
		ls.radius = 0.22
		ls.height = 0.44
		var lm := StandardMaterial3D.new()
		lm.albedo_color = Color(1.0, 0.82, 0.55)
		lm.emission_enabled = true
		lm.emission = Color(1.0, 0.72, 0.42)
		lm.emission_energy_multiplier = 1.6
		ls.material = lm
		lamp.mesh = ls
		lamp.scale = Vector3(1, 0.82, 1)
		lamp.position = Vector3(sx * 3.2, 3.35, -2.5)
		add_child(lamp)
		var omni := OmniLight3D.new()
		omni.position = lamp.position
		omni.light_color = Color(1.0, 0.78, 0.52)
		omni.omni_range = 5.0
		omni.light_energy = 0.55
		add_child(omni)

func _load_character() -> void:
	var scene: PackedScene = load("res://models/HairSample_Male.glb")
	character = scene.instantiate()
	character.position = Vector3(0, 0, 0.4)
	character.rotation_degrees = Vector3(0, 0, 0)
	add_child(character)

	# Viền nét anime + hạ tay khỏi T-pose, thở nhẹ khi chờ
	var outline_sh := Shader.new()
	outline_sh.code = OUTLINE
	var outline_mat := ShaderMaterial.new()
	outline_mat.shader = outline_sh
	for node in character.find_children("*", "MeshInstance3D", true, false):
		var mi := node as MeshInstance3D
		if mi.mesh:
			for s in range(mi.mesh.get_surface_count()):
				var base := mi.get_surface_override_material(s)
				if base == null:
					base = mi.mesh.surface_get_material(s)
				if base is BaseMaterial3D:
					var dup: BaseMaterial3D = base.duplicate()
					dup.next_pass = outline_mat
					mi.set_surface_override_material(s, dup)
	for node in character.find_children("*", "Skeleton3D", true, false):
		skeleton = node
	if skeleton:
		for i in range(skeleton.get_bone_count()):
			var n := skeleton.get_bone_name(i)
			if n.ends_with("L_UpperArm"):
				arm_l = i
			if n.ends_with("R_UpperArm"):
				arm_r = i
		_pose_arms(0.0)

func _pose_arms(breath: float) -> void:
	if skeleton == null:
		return
	if arm_l >= 0:
		skeleton.set_bone_pose_rotation(arm_l, Quaternion(Vector3(0, 0, 1), deg_to_rad(72.0 + breath)))
	if arm_r >= 0:
		skeleton.set_bone_pose_rotation(arm_r, Quaternion(Vector3(0, 0, 1), deg_to_rad(-72.0 - breath)))

func _build_camera() -> void:
	cam_pivot = Node3D.new()
	cam_pivot.position = Vector3(0, 1.45, 0.4)
	add_child(cam_pivot)
	var cam := Camera3D.new()
	cam.position = Vector3(0.55, 0.42, 4.1)
	cam.fov = 46.0
	cam_pivot.add_child(cam)
	cam.look_at(Vector3(0, 1.25, 0.2), Vector3.UP)
	cam.current = true

func _build_ui() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	var title := Label.new()
	title.text = "Nhật ký Kendo · Kendo Diary"
	title.add_theme_font_size_override("font_size", 30)
	title.add_theme_color_override("font_color", Color(0.98, 0.95, 0.88))
	title.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.7))
	title.position = Vector2(24, 16)
	layer.add_child(title)
	var sub := Label.new()
	sub.text = "Sảnh chính — Godot 4 · nhân vật thư viện VRoid CC0 · kéo để xoay camera"
	sub.add_theme_font_size_override("font_size", 17)
	sub.add_theme_color_override("font_color", Color(0.90, 0.86, 0.76))
	sub.position = Vector2(24, 56)
	layer.add_child(sub)
	var rooms := HBoxContainer.new()
	rooms.set_anchors_preset(Control.PRESET_BOTTOM_WIDE)
	rooms.alignment = BoxContainer.ALIGNMENT_CENTER
	rooms.add_theme_constant_override("separation", 10)
	rooms.offset_top = -64
	rooms.offset_bottom = -16
	layer.add_child(rooms)
	for r in ["Sảnh chính", "Phòng thay đồ", "Phòng tập", "Nhật ký của tôi", "Học & Thi", "Câu lạc bộ"]:
		var b := Button.new()
		b.text = r
		b.custom_minimum_size = Vector2(150, 44)
		rooms.add_child(b)

func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT:
		dragging = event.pressed
	if event is InputEventScreenTouch:
		dragging = event.pressed
	if dragging and event is InputEventMouseMotion:
		cam_yaw = clamp(cam_yaw - event.relative.x * 0.005, -1.1, 1.1)
		cam_pitch = clamp(cam_pitch - event.relative.y * 0.003, -0.45, 0.25)
	if dragging and event is InputEventScreenDrag:
		cam_yaw = clamp(cam_yaw - event.relative.x * 0.006, -1.1, 1.1)
		cam_pitch = clamp(cam_pitch - event.relative.y * 0.004, -0.45, 0.25)

func _process(delta: float) -> void:
	idle_t += delta
	_pose_arms(sin(idle_t * 1.6) * 1.6)
	if character:
		character.position.y = sin(idle_t * 1.6) * 0.008
	if cam_pivot:
		cam_pivot.rotation = Vector3(cam_pitch, cam_yaw, 0)

# Trang phục CC0 thư viện: bỏ texture gốc, phủ vật liệu toon riêng của đội,
# trưng bày làm nền keikogi / bogu / tóc trong sảnh (chưa rig mặc lên nhân vật).
func _display_outfit(path: String, pos: Vector3, target_h: float, mat: Material, yaw := 0.0) -> void:
	var scene: PackedScene = load(path)
	if scene == null:
		return
	var inst: Node3D = scene.instantiate()
	add_child(inst)
	# Chuẩn hóa chiều cao theo AABB gộp
	var aabb := AABB()
	var first := true
	for node in inst.find_children("*", "MeshInstance3D", true, false):
		var mi := node as MeshInstance3D
		if mi.mesh:
			for s in range(mi.mesh.get_surface_count()):
				mi.set_surface_override_material(s, mat)
			var local: AABB = mi.global_transform * mi.get_aabb()
			if first:
				aabb = local
				first = false
			else:
				aabb = aabb.merge(local)
	if aabb.size.y > 0.001:
		var k := target_h / aabb.size.y
		inst.scale = Vector3.ONE * k
		inst.position = pos - Vector3(aabb.get_center().x * k, aabb.position.y * k, aabb.get_center().z * k)
	inst.rotation_degrees.y = yaw

func _build_outfit_displays() -> void:
	var indigo := toon_mat(Color(0.18, 0.25, 0.50), "res://textures/keikogi.png", Vector2(3, 3), 0.30)
	var lacquer := toon_mat(Color(0.42, 0.20, 0.16), "res://textures/do.png", Vector2(2, 2), 0.25)
	var hair_mat := toon_mat(Color(0.23, 0.16, 0.12))
	var stand := toon_mat(Color(0.30, 0.19, 0.11))
	# Giá trưng bày hai bên nhân vật
	for sx in [-1.0, 1.0]:
		box(self, Vector3(sx * 2.6, 0.45, -1.6), Vector3(0.12, 0.9, 0.12), stand)
		box(self, Vector3(sx * 2.6, 0.05, -1.6), Vector3(0.8, 0.1, 0.5), stand)
	_display_outfit("res://outfits/japanese-kimono.glb", Vector3(-2.6, 0.55, -1.6), 1.55, indigo)
	_display_outfit("res://outfits/samurai-armor.glb", Vector3(2.6, 0.55, -1.6), 1.45, lacquer)
	_display_outfit("res://outfits/samurai-helmet.glb", Vector3(3.9, 1.05, -2.6), 0.55, lacquer)
	box(self, Vector3(3.9, 0.5, -2.6), Vector3(0.1, 1.0, 0.1), stand)
	# Tóc mẫu trên đầu tượng nhỏ
	var hairs := ["man-with-ponytail", "anime-boy-spiky-hairstyle", "short-male-hairstyle"]
	for i in range(hairs.size()):
		var x := -4.3 + i * 0.85
		box(self, Vector3(x, 0.5, -2.9), Vector3(0.09, 1.0, 0.09), stand)
		_display_outfit("res://outfits/" + hairs[i] + ".glb", Vector3(x, 1.02, -2.9), 0.58, hair_mat)

func _maybe_capture() -> void:
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--shot="):
			var path := arg.trim_prefix("--shot=")
			await get_tree().create_timer(2.5).timeout
			await RenderingServer.frame_post_draw
			var img := get_viewport().get_texture().get_image()
			img.save_png(path)
			print("SHOT_SAVED ", path, " ", img.get_size())
			get_tree().quit()

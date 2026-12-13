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
var bones := {}
var pose_cur := {}
var bogu: Node3D
var hair_nodes := {}
var orig_hair: Node3D
var wardrobe: PanelContainer
var action_name := "breath"
var action_t := 0.0
var action_dur := 3.0
var forced_action := ""
var rng := RandomNumberGenerator.new()
var skirt_node: Node3D
var cloth_mats: Array = []
var sway_cur := 0.010
var sleeve_nodes: Array = []
var orig_mats := {}
var outfit_mode := "keikogi"  # keikogi | casual
var walk_state := "idle"  # idle | leaving | away | returning
var walk_t := 0.0
var next_change := 28.0
var walk_from := Vector3(0, 0, 0.4)
var walk_to := Vector3(-5.4, 0, -2.8)
const ACTIONS := ["breath", "look", "hakama", "wipe", "swing", "seiza", "bow", "shoulders", "kote", "admire"]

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

const CLIP_TOON := """
shader_type spatial;
render_mode diffuse_toon, specular_toon, cull_disabled;
uniform vec4 albedo : source_color = vec4(1.0);
uniform sampler2D tex : source_color, filter_linear_mipmap, repeat_enable;
uniform float tex_mix : hint_range(0.0, 1.0) = 0.0;
uniform vec2 uv_scale = vec2(1.0);
uniform float y_min = -10.0;
uniform float y_max = 10.0;
uniform float x_max = 10.0;
varying vec3 local_pos;
void vertex() { local_pos = VERTEX; }
void fragment() {
	if (local_pos.y < y_min || local_pos.y > y_max || abs(local_pos.x) > x_max) discard;
	vec4 t = texture(tex, UV * uv_scale);
	ALBEDO = mix(albedo.rgb, t.rgb, tex_mix);
	ROUGHNESS = 0.85;
	SPECULAR = 0.2;
}
"""

const OUTLINE := """
shader_type spatial;
render_mode cull_front, unshaded, depth_draw_opaque;
uniform float width = 0.006;
void vertex() { VERTEX += NORMAL * width; }
void fragment() { ALBEDO = vec3(0.05, 0.04, 0.08); }
"""


# Vải mềm nhẹ cho điện thoại: lưới nhiều đoạn + vertex shader đung đưa,
# mép trên ghim (UV.y=0), mép dưới tự do (UV.y=1) lay theo hành động/bước đi.
const CLOTH := """
shader_type spatial;
render_mode diffuse_toon, specular_toon, cull_disabled;
uniform vec4 albedo : source_color = vec4(1.0);
uniform sampler2D tex : source_color, filter_linear_mipmap, repeat_enable;
uniform float tex_mix : hint_range(0.0, 1.0) = 0.0;
uniform vec2 uv_scale = vec2(1.0);
uniform float sway_amp = 0.010;
uniform float sway_freq = 2.4;
uniform float phase = 0.0;
uniform float pleats = 0.0;
varying float v_u;
varying float v_w;
void vertex() {
	float w = UV.y;
	v_u = UV.x;
	v_w = w;
	float tm = TIME * sway_freq + phase;
	float bend = sin(tm + UV.x * 6.2831) * 0.62 + sin(tm * 1.71 + UV.x * 12.566) * 0.38;
	VERTEX += NORMAL * bend * sway_amp * w * w;
	VERTEX.x += cos(tm * 0.87 + UV.x * 4.0) * sway_amp * 0.55 * w * w;
	VERTEX.y += sin(tm * 1.33 + UV.x * 9.0) * sway_amp * 0.20 * w;
}
void fragment() {
	vec4 tx = texture(tex, UV * uv_scale);
	vec3 col = mix(albedo.rgb, tx.rgb, tex_mix);
	if (pleats > 0.5) {
		float pl = 0.60 + 0.40 * (0.5 + 0.5 * cos(v_u * 6.2831 * pleats));
		col *= pl;
	}
	col *= 0.92 + 0.08 * v_w;
	ALBEDO = col;
	ROUGHNESS = 0.92;
	SPECULAR = 0.10;
}
"""

func cloth_mat(color: Color, tex_path := "", uv_scale := Vector2.ONE, mix_amt := 0.35, phase := 0.0, pleats := 0.0) -> ShaderMaterial:
	var sh := Shader.new()
	sh.code = CLOTH
	var m := ShaderMaterial.new()
	m.shader = sh
	m.set_shader_parameter("albedo", color)
	m.set_shader_parameter("phase", phase)
	m.set_shader_parameter("pleats", pleats)
	if tex_path != "":
		m.set_shader_parameter("tex", load(tex_path))
		m.set_shader_parameter("tex_mix", mix_amt)
		m.set_shader_parameter("uv_scale", uv_scale)
	cloth_mats.append(m)
	return m

# Tấm vải lưới: mép trên ở gốc, rủ xuống -Y, phồng nhẹ ở giữa.
func cloth_panel(w_top: float, w_bot: float, height: float, mat: Material, seg_x := 10, seg_y := 8, bulge := 0.018) -> MeshInstance3D:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var pts := []
	for j in range(seg_y + 1):
		var v := float(j) / seg_y
		var row := []
		for i in range(seg_x + 1):
			var u := float(i) / seg_x
			var w := lerpf(w_top, w_bot, v)
			var x := (u - 0.5) * w
			var z := bulge * sin(u * PI) * (1.0 - v * 0.45) + 0.010 * sin(u * TAU * 3.0) * v
			row.append([Vector3(x, -v * height, z), Vector2(u, v)])
		pts.append(row)
	for j in range(seg_y):
		for i in range(seg_x):
			var a: Array = pts[j][i]
			var b: Array = pts[j][i + 1]
			var c: Array = pts[j + 1][i]
			var d: Array = pts[j + 1][i + 1]
			for vtx in [a, c, b, b, c, d]:
				st.set_uv(vtx[1])
				st.add_vertex(vtx[0])
	st.generate_normals()
	var mi := MeshInstance3D.new()
	mi.mesh = st.commit()
	mi.set_surface_override_material(0, mat)
	return mi

# Hakama: 7 nếp gấp hình học rõ, xòe từ eo tới cổ chân, gấu sóng.
func hakama_mesh(mat: Material) -> MeshInstance3D:
	var seg := 84
	var rows := 12
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var pts := []
	for j in range(rows + 1):
		var v := float(j) / rows
		var row := []
		for i in range(seg + 1):
			var th := float(i) / seg * TAU
			var r := lerpf(0.185, 0.320, pow(v, 0.82))
			r += cos(th * 7.0) * (0.006 + 0.030 * v)
			r += cos(th * 14.0) * 0.004 * v
			var y := lerpf(0.99, 0.13, v) + sin(th * 7.0) * 0.014 * v * v * v
			row.append([Vector3(sin(th) * r, y, cos(th) * r * 0.74), Vector2(float(i) / seg, v)])
		pts.append(row)
	for j in range(rows):
		for i in range(seg):
			var a: Array = pts[j][i]
			var b: Array = pts[j][i + 1]
			var c: Array = pts[j + 1][i]
			var d: Array = pts[j + 1][i + 1]
			for vtx in [a, b, c, b, d, c]:
				st.set_uv(vtx[1])
				st.add_vertex(vtx[0])
	st.generate_normals()
	var mi := MeshInstance3D.new()
	mi.mesh = st.commit()
	mi.set_surface_override_material(0, mat)
	return mi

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
	env.ambient_light_energy = 0.30
	env.tonemap_exposure = 0.82
	env.adjustment_enabled = true
	env.adjustment_brightness = 0.94
	env.adjustment_contrast = 1.07
	env.adjustment_saturation = 1.06
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	we.environment = env
	add_child(we)

	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-48, -35, 0)
	sun.light_color = Color(1.0, 0.90, 0.74)
	sun.light_energy = 0.92
	sun.shadow_enabled = true
	add_child(sun)

	var fill := OmniLight3D.new()
	fill.position = Vector3(0, 3.2, 2.5)
	fill.light_color = Color(1.0, 0.85, 0.65)
	fill.omni_range = 9.0
	fill.light_energy = 0.32
	add_child(fill)

	rng.randomize()
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--action="):
			forced_action = arg.trim_prefix("--action=")
	_build_dojo()
	_load_character()
	_dress_character()
	# trưng bày giáp bỏ: gây rối cảnh
	_build_camera()
	_build_ui()
	for arg in OS.get_cmdline_user_args():
		if arg == "--wardrobe":
			wardrobe.visible = true
		if arg.begins_with("--hair="):
			set_hair(arg.trim_prefix("--hair="))
		if arg == "--outfit-cycle":
			next_change = 0.5
	_maybe_capture()

func _build_dojo() -> void:
	var wood := toon_mat(Color(0.36, 0.24, 0.13), "res://textures/wood.png", Vector2(6, 6), 0.72)
	var shoji := toon_mat(Color(0.78, 0.71, 0.57), "res://textures/shoji.png", Vector2(3, 1.5), 0.62)
	var dark_wood := toon_mat(Color(0.30, 0.19, 0.11))
	var wall := toon_mat(Color(0.66, 0.59, 0.47))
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
	box(self, Vector3(0, 2.35, -4.48), Vector3(0.85, 1.5, 0.06), toon_mat(Color(0.82, 0.78, 0.68)))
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
		lm.emission_energy_multiplier = 0.9
		ls.material = lm
		lamp.mesh = ls
		lamp.scale = Vector3(1, 0.82, 1)
		lamp.position = Vector3(sx * 3.2, 3.35, -2.5)
		add_child(lamp)
		var omni := OmniLight3D.new()
		omni.position = lamp.position
		omni.light_color = Color(1.0, 0.78, 0.52)
		omni.omni_range = 5.0
		omni.light_energy = 0.28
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
			bones[n] = i
			if n.ends_with("L_UpperArm"):
				arm_l = i
			if n.ends_with("R_UpperArm"):
				arm_r = i
	for node in character.find_children("*", "MeshInstance3D", true, false):
		if (node as Node).name.begins_with("Hair"):
			orig_hair = node




func clip_mat(color: Color, tex_path: String, y_min: float, y_max: float, x_max: float, uv := Vector2(3, 3), mix_amt := 0.35) -> ShaderMaterial:
	var sh := Shader.new()
	sh.code = CLIP_TOON
	var m := ShaderMaterial.new()
	m.shader = sh
	m.set_shader_parameter("albedo", color)
	m.set_shader_parameter("tex", load(tex_path))
	m.set_shader_parameter("tex_mix", mix_amt)
	m.set_shader_parameter("uv_scale", uv)
	m.set_shader_parameter("y_min", y_min)
	m.set_shader_parameter("y_max", y_max)
	m.set_shader_parameter("x_max", x_max)
	return m

func _worn_piece(path: String, pos: Vector3, scl: float, mat: Material, parent: Node3D, yaw := 0.0) -> Node3D:
	var scene: PackedScene = load(path)
	var inst: Node3D = scene.instantiate()
	inst.position = pos
	inst.scale = Vector3.ONE * scl
	inst.rotation_degrees.y = yaw
	parent.add_child(inst)
	for node in inst.find_children("*", "MeshInstance3D", true, false):
		var mi := node as MeshInstance3D
		if mi.mesh:
			for s in range(mi.mesh.get_surface_count()):
				mi.set_surface_override_material(s, mat)
	return inst

func _bone_attach(bone_name: String) -> BoneAttachment3D:
	var ba := BoneAttachment3D.new()
	ba.bone_name = bone_name
	skeleton.add_child(ba)
	return ba

func _dress_character() -> void:
	# Mặc định ngay khi vào sảnh: keikogi chàm sashiko + hakama, không hoodie/quần dài.
	# Đổi vật liệu đúng bề mặt áo/quần của model thư viện, bỏ texture gốc.
	var keikogi := toon_mat(Color(0.12, 0.16, 0.32), "res://textures/keikogi.png", Vector2(4, 4), 0.18)
	var hakama := toon_mat(Color(0.10, 0.13, 0.29), "res://textures/hakama.png", Vector2(3, 2), 0.35)
	var skin := toon_mat(Color(0.96, 0.80, 0.68))
	for node in character.find_children("*", "MeshInstance3D", true, false):
		var mi := node as MeshInstance3D
		if mi.mesh == null:
			continue
		for s in range(mi.mesh.get_surface_count()):
			var base := mi.get_surface_override_material(s)
			var nm := ""
			if base:
				nm = base.resource_name
			if nm.contains("Tops") or nm.contains("Bottoms") or nm.contains("Shoes"):
				orig_mats[str(mi.get_instance_id()) + ":" + str(s)] = [mi, s, base]
			if nm.contains("Tops"):
				mi.set_surface_override_material(s, keikogi)
			elif nm.contains("Bottoms"):
				mi.set_surface_override_material(s, hakama)
			elif nm.contains("Shoes"):
				mi.set_surface_override_material(s, skin)
	# Hakama xòe gọn: frustum nếp chàm từ eo tới cổ chân, đúng tỉ lệ người
	skirt_node = Node3D.new()
	character.add_child(skirt_node)
	var hakama_mat := cloth_mat(Color(0.10, 0.14, 0.33), "res://textures/hakama.png", Vector2(7, 2), 0.30, 0.0, 7.0)
	skirt_node.add_child(hakama_mesh(hakama_mat))
	# Đai eo + dây himo trước, vải mềm
	var belt := MeshInstance3D.new()
	var belt_cyl := CylinderMesh.new()
	belt_cyl.top_radius = 0.195
	belt_cyl.bottom_radius = 0.20
	belt_cyl.height = 0.09
	belt_cyl.radial_segments = 36
	belt_cyl.material = toon_mat(Color(0.08, 0.11, 0.27))
	belt.mesh = belt_cyl
	belt.position = Vector3(0, 1.0, 0)
	belt.scale = Vector3(1.0, 1.0, 0.74)
	skirt_node.add_child(belt)
	for sx in [-1.0, 1.0]:
		var himo := cloth_panel(0.035, 0.045, 0.30, cloth_mat(Color(0.09, 0.12, 0.30), "res://textures/keikogi.png", Vector2(1, 2), 0.25, sx * 1.7), 4, 8, 0.008)
		himo.position = Vector3(sx * 0.07, 0.99, -0.155)
		himo.rotation_degrees = Vector3(-6, 180, sx * 5)
		skirt_node.add_child(himo)
	# Bogu gọn đúng vị trí: do sơn mài ôm ngực, tare ba vạt, men ôm đầu
	bogu = Node3D.new()
	character.add_child(bogu)
	var lacquer := toon_mat(Color(0.10, 0.09, 0.13))
	var do_mesh := MeshInstance3D.new()
	var do_sph := SphereMesh.new()
	do_sph.radius = 0.24
	do_sph.height = 0.48
	do_sph.material = lacquer
	do_mesh.mesh = do_sph
	do_mesh.scale = Vector3(0.95, 1.05, 0.58)
	do_mesh.position = Vector3(0, 1.22, 0)
	bogu.add_child(do_mesh)
	for i in range(3):
		var flap := cloth_panel(0.15, 0.165, 0.31, cloth_mat(Color(0.12, 0.17, 0.38), "res://textures/keikogi.png", Vector2(2, 2), 0.14, float(i) * 2.1), 8, 9, 0.016)
		flap.position = Vector3(-0.17 + i * 0.17, 1.02, 0.155)
		flap.rotation_degrees.x = 7.0
		bogu.add_child(flap)
		var flap_f := cloth_panel(0.15, 0.165, 0.31, cloth_mat(Color(0.12, 0.17, 0.38), "res://textures/keikogi.png", Vector2(2, 2), 0.14, float(i) * 2.1 + 0.9), 8, 9, 0.016)
		flap_f.position = Vector3(-0.17 + i * 0.17, 1.02, -0.155)
		flap_f.rotation_degrees = Vector3(-7, 180, 0)
		bogu.add_child(flap_f)
	for sx in [-1.0, 1.0]:
		var side_flap := cloth_panel(0.23, 0.25, 0.29, cloth_mat(Color(0.12, 0.17, 0.38), "res://textures/keikogi.png", Vector2(2, 2), 0.14, sx * 3.0), 8, 9, 0.016)
		side_flap.position = Vector3(sx * 0.245, 1.02, 0.0)
		side_flap.rotation_degrees = Vector3(0, sx * 90.0, sx * 5.0)
		bogu.add_child(side_flap)
	var men_mat := toon_mat(Color(0.14, 0.18, 0.37), "res://textures/keikogi.png", Vector2(3, 3), 0.30)
	var men_shell := MeshInstance3D.new()
	var men_sph := SphereMesh.new()
	men_sph.radius = 0.155
	men_sph.height = 0.31
	men_sph.material = men_mat
	men_shell.mesh = men_sph
	men_shell.scale = Vector3(1.0, 1.12, 1.05)
	men_shell.position = Vector3(0, 1.66, 0.01)
	bogu.add_child(men_shell)
	# Mengane lưới thép mặt trước (phía -Z), khung đỏ ôm lưới
	var steel := toon_mat(Color(0.38, 0.40, 0.45))
	for i in range(9):
		var bar := MeshInstance3D.new()
		var cyl := CylinderMesh.new()
		cyl.top_radius = 0.0035
		cyl.bottom_radius = 0.0035
		cyl.height = 0.22
		cyl.material = steel
		bar.mesh = cyl
		bar.position = Vector3(-0.08 + i * 0.02, 1.64, -0.155)
		bogu.add_child(bar)
	for i in range(5):
		var hbar := MeshInstance3D.new()
		var hcyl := CylinderMesh.new()
		hcyl.top_radius = 0.003
		hcyl.bottom_radius = 0.003
		hcyl.height = 0.17
		hcyl.material = steel
		hbar.mesh = hcyl
		hbar.rotation_degrees.z = 90.0
		hbar.position = Vector3(0, 1.55 + i * 0.045, -0.158)
		bogu.add_child(hbar)
	# Men-dare: vạt vải đệm rủ hai vai + sau gáy, lay nhẹ theo đầu/hành động
	for sx in [-1.0, 1.0]:
		var dare := cloth_panel(0.19, 0.23, 0.27, cloth_mat(Color(0.13, 0.18, 0.39), "res://textures/keikogi.png", Vector2(2, 2), 0.28, sx * 1.3), 9, 9, 0.022)
		dare.position = Vector3(sx * 0.185, 1.62, 0.0)
		dare.rotation_degrees = Vector3(0, sx * 32.0, sx * 16.0)
		bogu.add_child(dare)
	var dare_back := cloth_panel(0.24, 0.28, 0.26, cloth_mat(Color(0.13, 0.18, 0.39), "res://textures/keikogi.png", Vector2(2, 2), 0.28, 2.6), 10, 9, 0.020)
	dare_back.position = Vector3(0, 1.62, 0.145)
	dare_back.rotation_degrees.x = 10.0
	bogu.add_child(dare_back)
	# Tay áo keikogi rộng rủ mềm theo tay (gắn xương cánh tay trên)
	for side in ["L", "R"]:
		var sx := 1.0 if side == "L" else -1.0
		var sleeve := cloth_panel(0.19, 0.25, 0.32, cloth_mat(Color(0.11, 0.16, 0.35), "res://textures/keikogi.png", Vector2(2, 2), 0.16, sx * 2.2), 10, 10, 0.026)
		sleeve.name = "Sleeve" + side
		bogu.add_child(sleeve)
		sleeve_nodes.append(sleeve)
	# Kote gắn tay + shinai tay phải
	if skeleton:
		for side in ["L", "R"]:
			var ba := _bone_attach("J_Bip_" + side + "_Hand")
			var kote := MeshInstance3D.new()
			var sph := SphereMesh.new()
			sph.radius = 0.075
			sph.height = 0.15
			sph.material = men_mat
			kote.mesh = sph
			kote.scale = Vector3(1.0, 1.35, 1.0)
			ba.add_child(kote)
			bogu.set_meta("kote_" + side, ba)
		var hand_r := _bone_attach("J_Bip_R_Hand")
		var shinai := MeshInstance3D.new()
		var sc := CylinderMesh.new()
		sc.top_radius = 0.014
		sc.bottom_radius = 0.018
		sc.height = 1.18
		sc.material = toon_mat(Color(0.84, 0.68, 0.42))
		shinai.mesh = sc
		shinai.position = Vector3(0, 0.45, 0)
		hand_r.add_child(shinai)
	# Tóc tùy chọn gắn xương đầu
	if skeleton:
		var head_ba := _bone_attach("J_Bip_C_Head")
		var hair_defs := {"buoc": "man-with-ponytail", "dung": "anime-boy-spiky-hairstyle", "ngan": "short-male-hairstyle"}
		for key in hair_defs:
			var holder := Node3D.new()
			head_ba.add_child(holder)
			var inst := _worn_piece("res://outfits/" + hair_defs[key] + ".glb", Vector3.ZERO, 1.0, toon_mat(Color(0.16, 0.12, 0.10)), holder)
			var aabb := AABB()
			var first := true
			for node in inst.find_children("*", "MeshInstance3D", true, false):
				var mi := node as MeshInstance3D
				var local: AABB = mi.global_transform * mi.get_aabb()
				aabb = local if first else aabb.merge(local)
				first = false
			if aabb.size.y > 0.01:
				var k := 0.40 / aabb.size.y
				inst.scale = Vector3.ONE * k
				inst.position = -Vector3(aabb.get_center().x, aabb.position.y, aabb.get_center().z) * k + Vector3(0, -0.06, 0.02)
			holder.visible = false
			hair_nodes[key] = holder

func set_hair(key: String) -> void:
	if orig_hair:
		orig_hair.visible = key == "goc"
	for k in hair_nodes:
		hair_nodes[k].visible = k == key


func set_outfit(mode: String) -> void:
	outfit_mode = mode
	var keikogi := toon_mat(Color(0.12, 0.16, 0.32), "res://textures/keikogi.png", Vector2(4, 4), 0.18)
	var hakama := toon_mat(Color(0.10, 0.13, 0.29), "res://textures/hakama.png", Vector2(3, 2), 0.35)
	var skin := toon_mat(Color(0.96, 0.80, 0.68))
	for key in orig_mats:
		var rec: Array = orig_mats[key]
		var mi: MeshInstance3D = rec[0]
		var s: int = rec[1]
		if mode == "casual":
			mi.set_surface_override_material(s, rec[2])
		else:
			var nm: String = (rec[2] as Material).resource_name
			mi.set_surface_override_material(s, keikogi if nm.contains("Tops") else hakama if nm.contains("Bottoms") else skin)
	if skirt_node:
		skirt_node.visible = mode == "keikogi"
	if bogu:
		bogu.visible = mode == "keikogi"

func _update_walk(delta: float) -> bool:
	# Thỉnh thoảng đi khuất sau cửa hông thay đồ rồi quay lại, không đổi tức thì.
	if walk_state == "idle":
		next_change -= delta
		if next_change <= 0.0:
			walk_state = "leaving"
			walk_t = 0.0
			walk_from = character.position
		return false
	walk_t += delta
	if walk_state == "away":
		character.visible = false
		if skirt_node: skirt_node.visible = false
		if bogu: bogu.visible = false
		if walk_t > 2.2:
			set_outfit("casual" if outfit_mode == "keikogi" else "keikogi")
			character.visible = true
			walk_state = "returning"
			walk_t = 0.0
		return true
	var dur := 3.2
	var ph: float = clamp(walk_t / dur, 0.0, 1.0)
	var ease := ph * ph * (3.0 - 2.0 * ph)
	var a := walk_from if walk_state == "leaving" else walk_to
	var b := walk_to if walk_state == "leaving" else walk_from
	character.position = a.lerp(b, ease)
	character.position.y = abs(sin(walk_t * 7.0)) * 0.03
	var dir := (b - a).normalized()
	character.rotation.y = lerp_angle(character.rotation.y, atan2(dir.x, dir.z) + PI, 1.0 - exp(-delta * 4.0))
	# Dáng đi: chân tay vung ngược pha
	if skeleton:
		var sw := sin(walk_t * 7.0) * 26.0
		var walk_pose := {
			"J_Bip_L_UpperLeg": Vector3(sw, 0, 2), "J_Bip_R_UpperLeg": Vector3(-sw, 0, -2),
			"J_Bip_L_LowerLeg": Vector3(max(0.0, -sw) * 0.7, 0, 0), "J_Bip_R_LowerLeg": Vector3(max(0.0, sw) * 0.7, 0, 0),
			"J_Bip_L_UpperArm": Vector3(-sw * 0.6, 0, 62), "J_Bip_R_UpperArm": Vector3(sw * 0.6, 0, -62),
			"J_Bip_C_Spine": Vector3(3, 0, 0), "J_Bip_C_Head": Vector3(0, 0, 0),
		}
		var k := 1.0 - exp(-delta * 10.0)
		for bone_name in walk_pose:
			if bones.has(bone_name):
				var e: Vector3 = walk_pose[bone_name]
				var q := Quaternion.from_euler(Vector3(deg_to_rad(e.x), deg_to_rad(e.y), deg_to_rad(e.z)))
				var cur: Quaternion = pose_cur.get(bone_name, Quaternion.IDENTITY)
				cur = cur.slerp(q, k)
				pose_cur[bone_name] = cur
				skeleton.set_bone_pose_rotation(bones[bone_name], cur)
	if ph >= 1.0:
		if walk_state == "leaving":
			walk_state = "away"
			walk_t = 0.0
		else:
			walk_state = "idle"
			character.rotation.y = 0.0
			character.position = walk_from
			next_change = rng.randf_range(26.0, 48.0)
	return true

func _target_pose() -> Dictionary:
	# Tư thế đích theo hành động chờ; pha dùng sin để chuyển động mượt, không cứng.
	var ph: float = clamp(action_t / action_dur, 0.0, 1.0)
	var env := sin(ph * PI)  # vào/ra mềm
	var breath := sin(idle_t * 1.7) * 2.0
	var p := {
		"J_Bip_L_UpperArm": Vector3(0, 0, 68 + breath),
		"J_Bip_R_UpperArm": Vector3(0, 0, -68 - breath),
		"J_Bip_L_LowerArm": Vector3(-8, 0, 6),
		"J_Bip_R_LowerArm": Vector3(-8, 0, -6),
		"J_Bip_C_Head": Vector3(0, 0, 0),
		"J_Bip_C_Neck": Vector3(0, 0, 0),
		"J_Bip_C_Spine": Vector3(breath * 0.4, 0, 0),
		"J_Bip_C_Chest": Vector3(0, 0, 0),
		"J_Bip_L_Shoulder": Vector3(0, 0, 0),
		"J_Bip_R_Shoulder": Vector3(0, 0, 0),
		"J_Bip_L_UpperLeg": Vector3(0, 0, 2),
		"J_Bip_R_UpperLeg": Vector3(0, 0, -2),
		"J_Bip_L_LowerLeg": Vector3(0, 0, 0),
		"J_Bip_R_LowerLeg": Vector3(0, 0, 0),
	}
	match action_name:
		"look":
			var yaw := sin(ph * TAU * 1.5) * 34.0 * env
			p["J_Bip_C_Head"] = Vector3(2, yaw, sin(ph * TAU) * 4.0 * env)
			p["J_Bip_C_Neck"] = Vector3(0, yaw * 0.4, 0)
		"hakama":
			p["J_Bip_C_Spine"] = Vector3(16 * env, 0, 0)
			p["J_Bip_C_Head"] = Vector3(22 * env, 0, 0)
			p["J_Bip_L_UpperArm"] = Vector3(-38 * env, 0, 34)
			p["J_Bip_R_UpperArm"] = Vector3(-38 * env, 0, -34)
			p["J_Bip_L_LowerArm"] = Vector3(-20 - 14 * sin(ph * TAU * 2.0) * env, 0, 0)
			p["J_Bip_R_LowerArm"] = Vector3(-20 + 14 * sin(ph * TAU * 2.0) * env, 0, 0)
		"wipe":
			p["J_Bip_R_UpperArm"] = Vector3(-52 * env, 0, -18)
			p["J_Bip_R_LowerArm"] = Vector3(-24 * env, 0, 0)
			p["J_Bip_L_UpperArm"] = Vector3(-46 * env, 0, 22)
			p["J_Bip_L_LowerArm"] = Vector3((-30 - 26 * sin(ph * TAU * 3.0)) * env, 0, 0)
			p["J_Bip_C_Head"] = Vector3(16 * env, -8 * env, 0)
		"swing":
			var sw := sin(ph * TAU * 2.0) * env
			p["J_Bip_R_UpperArm"] = Vector3(-70 * env - 34 * sw, 0, -14)
			p["J_Bip_L_UpperArm"] = Vector3(-64 * env - 30 * sw, 0, 16)
			p["J_Bip_R_LowerArm"] = Vector3(-18 - 22 * sw, 0, 0)
			p["J_Bip_L_LowerArm"] = Vector3(-18 - 22 * sw, 0, 0)
			p["J_Bip_C_Spine"] = Vector3(6 * sw, 0, 0)
		"seiza":
			p["J_Bip_L_UpperLeg"] = Vector3(-82 * env, 0, 6)
			p["J_Bip_R_UpperLeg"] = Vector3(-82 * env, 0, -6)
			p["J_Bip_L_LowerLeg"] = Vector3(118 * env, 0, 0)
			p["J_Bip_R_LowerLeg"] = Vector3(118 * env, 0, 0)
			p["J_Bip_L_UpperArm"] = Vector3(-24 * env, 0, 40)
			p["J_Bip_R_UpperArm"] = Vector3(-24 * env, 0, -40)
			p["J_Bip_C_Head"] = Vector3(6 * env, 0, 0)
		"bow":
			p["J_Bip_C_Spine"] = Vector3(30 * env, 0, 0)
			p["J_Bip_C_Chest"] = Vector3(14 * env, 0, 0)
			p["J_Bip_C_Head"] = Vector3(10 * env, 0, 0)
			p["J_Bip_L_UpperArm"] = Vector3(0, 0, 58)
			p["J_Bip_R_UpperArm"] = Vector3(0, 0, -58)
		"shoulders":
			var roll := ph * TAU * 2.0
			p["J_Bip_L_Shoulder"] = Vector3(sin(roll) * 14 * env, 0, cos(roll) * 10 * env)
			p["J_Bip_R_Shoulder"] = Vector3(sin(roll + PI) * 14 * env, 0, -cos(roll + PI) * 10 * env)
			p["J_Bip_L_UpperArm"] = Vector3(sin(roll) * 12 * env, 0, 66)
			p["J_Bip_R_UpperArm"] = Vector3(sin(roll + PI) * 12 * env, 0, -66)
		"kote":
			p["J_Bip_L_UpperArm"] = Vector3(-44 * env, 0, 26)
			p["J_Bip_L_LowerArm"] = Vector3(-96 * env, 0, 0)
			p["J_Bip_C_Head"] = Vector3(20 * env, 14 * env, 6 * env)
			p["J_Bip_R_UpperArm"] = Vector3(-30 * env, 0, -30)
			p["J_Bip_R_LowerArm"] = Vector3(-52 * env, 0, 0)
		"admire":
			p["J_Bip_R_UpperArm"] = Vector3(-58 * env, 0, -20)
			p["J_Bip_R_LowerArm"] = Vector3(-38 * env, 0, 0)
			p["J_Bip_L_UpperArm"] = Vector3(-40 * env, 0, 30)
			p["J_Bip_L_LowerArm"] = Vector3(-64 * env, 0, 0)
			p["J_Bip_C_Head"] = Vector3(-8 * env, -12 * env, 5 * env)
	return p

func _update_idle(delta: float) -> void:
	action_t += delta
	if action_t >= action_dur:
		action_t = 0.0
		if forced_action != "":
			action_name = forced_action
			action_dur = 4.0
		else:
			var next: String = ACTIONS[rng.randi() % ACTIONS.size()]
			if next == action_name:
				next = "breath"
			action_name = next
			action_dur = rng.randf_range(2.6, 5.2)
	if skeleton == null:
		return
	var target := _target_pose()
	var k := 1.0 - exp(-delta * 5.5)
	for bone_name in target:
		if not bones.has(bone_name):
			continue
		var e: Vector3 = target[bone_name]
		var q := Quaternion.from_euler(Vector3(deg_to_rad(e.x), deg_to_rad(e.y), deg_to_rad(e.z)))
		var cur: Quaternion = pose_cur.get(bone_name, Quaternion.IDENTITY)
		cur = cur.slerp(q, k)
		pose_cur[bone_name] = cur
		skeleton.set_bone_pose_rotation(bones[bone_name], cur)
	# Seiza hạ thân, còn lại thở nhẹ
	var ph: float = clamp(action_t / action_dur, 0.0, 1.0)
	var drop: float = 0.52 * sin(ph * PI) if action_name == "seiza" else 0.0
	if character:
		character.position.y = -drop + sin(idle_t * 1.7) * 0.008

func _build_camera() -> void:
	cam_pivot = Node3D.new()
	cam_pivot.position = Vector3(0, 1.45, 0.4)
	add_child(cam_pivot)
	var cam := Camera3D.new()
	cam.position = Vector3(0.45, 0.35, 3.3)
	cam.fov = 46.0
	cam_pivot.add_child(cam)
	cam.look_at(Vector3(0, 1.25, 0.2), Vector3.UP)
	for arg in OS.get_cmdline_user_args():
		if arg == "--front":
			character.rotation.y = PI

		if arg == "--wardrobe" and wardrobe:
			wardrobe.visible = true
	cam.current = true

func _build_ui() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	var panel := PanelContainer.new()
	var sb := StyleBoxFlat.new()
	sb.bg_color = Color(0.05, 0.07, 0.13, 0.72)
	sb.corner_radius_top_left = 12
	sb.corner_radius_top_right = 12
	sb.corner_radius_bottom_left = 12
	sb.corner_radius_bottom_right = 12
	sb.content_margin_left = 16
	sb.content_margin_right = 16
	sb.content_margin_top = 10
	sb.content_margin_bottom = 10
	panel.add_theme_stylebox_override("panel", sb)
	panel.position = Vector2(14, 12)
	layer.add_child(panel)
	var vbox := VBoxContainer.new()
	panel.add_child(vbox)
	var title := Label.new()
	title.text = "Nhật ký Kendo · Kendo Diary"
	title.add_theme_font_size_override("font_size", 30)
	title.add_theme_color_override("font_color", Color(0.98, 0.95, 0.88))
	title.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.7))
	vbox.add_child(title)
	var sub := Label.new()
	sub.text = "Sảnh chính — keikogi chàm, hakama, bogu · kéo để xoay camera"
	sub.add_theme_font_size_override("font_size", 17)
	sub.add_theme_color_override("font_color", Color(0.90, 0.86, 0.76))
	vbox.add_child(sub)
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
		if r == "Phòng thay đồ":
			b.pressed.connect(func() -> void: wardrobe.visible = not wardrobe.visible)
		rooms.add_child(b)
	# Bảng phòng thay đồ: chọn tóc, bật/tắt bogu
	wardrobe = PanelContainer.new()
	wardrobe.add_theme_stylebox_override("panel", sb)
	wardrobe.set_anchors_preset(Control.PRESET_CENTER_RIGHT)
	wardrobe.position = Vector2(-305, -170)
	wardrobe.visible = false
	layer.add_child(wardrobe)
	var wv := VBoxContainer.new()
	wardrobe.add_child(wv)
	var wh := Label.new()
	wh.text = "Phòng thay đồ"
	wh.add_theme_font_size_override("font_size", 20)
	wh.add_theme_color_override("font_color", Color(0.98, 0.95, 0.88))
	wv.add_child(wh)
	for pair in [["goc", "Tóc gốc"], ["buoc", "Tóc buộc"], ["dung", "Tóc dựng"], ["ngan", "Tóc ngắn"]]:
		var hb := Button.new()
		hb.text = pair[1]
		hb.custom_minimum_size = Vector2(210, 42)
		var key: String = pair[0]
		hb.pressed.connect(func() -> void: set_hair(key))
		wv.add_child(hb)
	var bogu_btn := Button.new()
	bogu_btn.text = "Bogu: đang mặc"
	bogu_btn.custom_minimum_size = Vector2(210, 42)
	bogu_btn.pressed.connect(func() -> void:
		bogu.visible = not bogu.visible
		bogu_btn.text = "Bogu: đang mặc" if bogu.visible else "Bogu: đã tháo")
	wv.add_child(bogu_btn)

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
	var walking := _update_walk(delta)
	if not walking:
		_update_idle(delta)
	# Vải đung đưa theo mức vận động: thở nhẹ, vung/chỉnh hakama mạnh hơn, đi mạnh nhất
	var target_sway := 0.009
	if walking and walk_state != "away":
		target_sway = 0.034
	elif action_name in ["swing", "wipe", "hakama", "bow"]:
		target_sway = 0.024
	elif action_name in ["seiza", "kote", "admire", "shoulders"]:
		target_sway = 0.016
	sway_cur = lerpf(sway_cur, target_sway, 1.0 - exp(-delta * 2.6))
	for m in cloth_mats:
		(m as ShaderMaterial).set_shader_parameter("sway_amp", sway_cur)
	# Tay áo rủ theo khuỷu tay thật, luôn buông xuống như vải
	if skeleton and bogu and bogu.visible:
		for i in range(sleeve_nodes.size()):
			var side := "L" if i == 0 else "R"
			var bn := "J_Bip_" + side + "_LowerArm"
			if bones.has(bn):
				var world: Vector3 = (skeleton.global_transform * skeleton.get_bone_global_pose(bones[bn])).origin
				var local: Vector3 = bogu.to_local(world)
				var sl: Node3D = sleeve_nodes[i]
				sl.position = sl.position.lerp(local + Vector3(0, 0.05, 0.01), 1.0 - exp(-delta * 14.0))
				sl.rotation.z = sin(idle_t * 2.1 + float(i) * 2.4) * sway_cur * 1.1
				sl.rotation.x = cos(idle_t * 1.7 + float(i) * 1.9) * sway_cur * 0.8
	if skirt_node and skirt_node.visible:
		skirt_node.rotation.z = sin(idle_t * 1.9) * sway_cur * 0.55
		skirt_node.rotation.x = cos(idle_t * 1.55) * sway_cur * 0.40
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
			var delay := 2.5
			for a2 in OS.get_cmdline_user_args():
				if a2.begins_with("--shot-delay="):
					delay = float(a2.trim_prefix("--shot-delay="))
			await get_tree().create_timer(delay).timeout
			await RenderingServer.frame_post_draw
			var img := get_viewport().get_texture().get_image()
			img.save_png(path)
			print("SHOT_SAVED ", path, " ", img.get_size())
			get_tree().quit()

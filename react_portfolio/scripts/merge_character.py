import os
import bpy

PROJECT_ROOT = r"D:\Project\react-portfolio\react_portfolio"
ANIM_DIR = os.path.join(PROJECT_ROOT, "assets", "animations")
BACKUP_GLB = os.path.join(PROJECT_ROOT, "assets", "model", "Generator_3d-model_20261208132056.glb")
RAW_OUT_GLB = os.path.join(PROJECT_ROOT, "assets", "model", "developer_raw.glb")

BASE_ANIM = ("idle", "Breathing Idle.fbx")
EXTRA_ANIMS = [
    ("wave", "Waving.fbx"),
    ("walk", "Start Walking.fbx"),
    ("typing", "Typing.fbx"),
    ("point", "Pointing.fbx"),
    ("thumbs_up", "Standing Thumbs Up.fbx"),
]

# Target ~50k polys from 1M polys so web/mobile renders at 60fps without lag
DECIMATE_RATIO = 0.05


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def ensure_nla_track(armature, anim_name, action):
    if armature.animation_data is None:
        armature.animation_data_create()

    action.name = anim_name
    action.use_fake_user = True

    track = armature.animation_data.nla_tracks.new()
    track.name = anim_name
    start_frame = int(action.frame_range[0])
    strip = track.strips.new(anim_name, start_frame, action)
    strip.name = anim_name

    # Blender 4.4+/5.x slotted actions: bind slot to target armature if present
    if hasattr(action, "slots") and len(action.slots) > 0:
        target_slot = None
        for slot in action.slots:
            if slot.target_id_type == "OBJECT":
                target_slot = slot
                break
        if target_slot is not None and hasattr(strip, "action_slot"):
            strip.action_slot = target_slot


def apply_pbr_materials_from_backup(base_meshes):
    if not os.path.exists(BACKUP_GLB):
        print("WARN: Backup GLB not found, keeping FBX materials.")
        return

    before_objs = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=BACKUP_GLB)
    imported_objs = [o for o in bpy.data.objects if o not in before_objs]

    backup_mats = {}
    for obj in imported_objs:
        if obj.type == "MESH" and len(obj.data.materials) > 0:
            backup_mats[obj.name] = list(obj.data.materials)

    # Copy PBR materials (Base Color + Metallic/Roughness) onto base meshes
    first_backup_mats = next(iter(backup_mats.values()), [])
    for mesh_obj in base_meshes:
        mats_to_apply = backup_mats.get(mesh_obj.name, first_backup_mats)
        if mats_to_apply:
            mesh_obj.data.materials.clear()
            for mat in mats_to_apply:
                mesh_obj.data.materials.append(mat)
            print(f"Applied {len(mats_to_apply)} PBR material(s) from backup GLB to {mesh_obj.name}")

    for obj in imported_objs:
        data = obj.data
        bpy.data.objects.remove(obj, do_unlink=True)
        if isinstance(data, bpy.types.Mesh) and data.users == 0:
            bpy.data.meshes.remove(data)


def decimate_meshes(base_meshes, ratio):
    bpy.ops.object.select_all(action="DESELECT")
    for obj in base_meshes:
        poly_before = len(obj.data.polygons)
        if poly_before <= 60000:
            print(f"Mesh {obj.name} already lean ({poly_before} polys), skipping decimate.")
            continue

        bpy.context.view_layer.objects.active = obj
        obj.select_set(True)
        mod = obj.modifiers.new(name="WebDecimate", type="DECIMATE")
        mod.decimate_type = "COLLAPSE"
        mod.ratio = ratio
        mod.use_collapse_triangulate = True

        # Ensure Decimate runs before Armature if Armature modifier exists
        arm_idx = next((i for i, m in enumerate(obj.modifiers) if m.type == "ARMATURE"), None)
        if arm_idx is not None:
            bpy.ops.object.modifier_move_to_index(modifier=mod.name, index=0)

        bpy.ops.object.modifier_apply(modifier=mod.name)
        obj.select_set(False)
        print(f"Decimated {obj.name}: {poly_before} -> {len(obj.data.polygons)} polys")


def import_extra_animation(base_armature, anim_name, filename):
    fbx_path = os.path.join(ANIM_DIR, filename)
    if not os.path.exists(fbx_path):
        print(f"WARN: Missing animation file {fbx_path}")
        return

    before_objs = set(bpy.data.objects)
    before_actions = set(bpy.data.actions)

    bpy.ops.import_scene.fbx(filepath=fbx_path, use_anim=True)

    new_objs = [o for o in bpy.data.objects if o not in before_objs]
    new_actions = [a for a in bpy.data.actions if a not in before_actions]

    chosen_action = None
    for obj in new_objs:
        if obj.type == "ARMATURE" and obj.animation_data and obj.animation_data.action:
            chosen_action = obj.animation_data.action
            break
    if chosen_action is None and new_actions:
        chosen_action = new_actions[0]

    if chosen_action is not None:
        # Copy action cleanly if needed and attach to base armature NLA
        ensure_nla_track(base_armature, anim_name, chosen_action)
        print(f"Attached animation '{anim_name}' (frames {int(chosen_action.frame_range[0])}..{int(chosen_action.frame_range[1])})")
    else:
        print(f"WARN: No action found in {filename}")

    # Clean up duplicate imported mesh & armature objects
    for obj in new_objs:
        data = obj.data
        bpy.data.objects.remove(obj, do_unlink=True)
        if isinstance(data, bpy.types.Mesh) and data.users == 0:
            bpy.data.meshes.remove(data)
        elif isinstance(data, bpy.types.Armature) and data.users == 0:
            bpy.data.armatures.remove(data)


def main():
    clear_scene()

    base_name, base_file = BASE_ANIM
    base_path = os.path.join(ANIM_DIR, base_file)
    print(f"Importing base character: {base_path}")
    bpy.ops.import_scene.fbx(filepath=base_path, use_anim=True)

    base_armature = next((o for o in bpy.data.objects if o.type == "ARMATURE"), None)
    base_meshes = [o for o in bpy.data.objects if o.type == "MESH"]

    if base_armature is None:
        raise RuntimeError("No armature found in base FBX!")

    if base_armature.animation_data and base_armature.animation_data.action:
        base_action = base_armature.animation_data.action
        ensure_nla_track(base_armature, base_name, base_action)
        base_armature.animation_data.action = None
        print(f"Attached base animation '{base_name}' (frames {int(base_action.frame_range[0])}..{int(base_action.frame_range[1])})")

    # Replace FBX material with full PBR material (Base Color + Metallic/Roughness) from backup GLB
    apply_pbr_materials_from_backup(base_meshes)

    # Decimate 1M polys -> ~50k polys for smooth web performance
    decimate_meshes(base_meshes, DECIMATE_RATIO)

    # Import all extra animations onto the same base skeleton
    for anim_name, filename in EXTRA_ANIMS:
        import_extra_animation(base_armature, anim_name, filename)

    # Select only base armature + base meshes for export
    bpy.ops.object.select_all(action="DESELECT")
    base_armature.select_set(True)
    for m in base_meshes:
        m.select_set(True)
    bpy.context.view_layer.objects.active = base_armature

    os.makedirs(os.path.dirname(RAW_OUT_GLB), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=RAW_OUT_GLB,
        export_format="GLB",
        use_selection=True,
        export_animations=True,
        export_animation_mode="NLA_TRACKS",
        export_nla_strips=True,
        export_apply=False,
        export_skins=True,
        export_def_bones=True,
        export_yup=True,
    )

    total_polys = sum(len(m.data.polygons) for m in base_meshes)
    size_mb = os.path.getsize(RAW_OUT_GLB) / (1024 * 1024)
    print(f"EXPORT_DONE: path={RAW_OUT_GLB}, polys={total_polys}, size_mb={size_mb:.2f}")
    print("NLA_TRACKS:", [t.name for t in base_armature.animation_data.nla_tracks])


if __name__ == "__main__":
    main()

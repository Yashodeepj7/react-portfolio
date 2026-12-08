import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

/**
 * Add studio + neon purple/cyan rim lighting matching the portfolio palette.
 */
export function setupMascotLights(scene) {
  const hemi = new THREE.HemisphereLight(0xffffff, 0x1b1b2b, 1.35);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
  keyLight.position.set(2.5, 4.2, 3.8);
  scene.add(keyLight);

  const purpleRim = new THREE.PointLight(0xb84cff, 4.4, 12);
  purpleRim.position.set(2.4, 1.8, -1.6);
  scene.add(purpleRim);

  const cyanFill = new THREE.PointLight(0x00f6ff, 2.8, 10);
  cyanFill.position.set(-2.4, 1.1, 2.0);
  scene.add(cyanFill);
}

/**
 * Create a subtle neon ring base under the character's feet.
 */
export function createPlatformRing() {
  const ringGroup = new THREE.Group();

  const outer = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.014, 12, 48),
    new THREE.MeshBasicMaterial({
      color: 0xb84cff,
      transparent: true,
      opacity: 0.78,
    })
  );
  outer.rotation.x = Math.PI / 2;
  outer.position.y = 0.01;
  ringGroup.add(outer);

  const inner = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.009, 12, 48),
    new THREE.MeshBasicMaterial({
      color: 0x00f6ff,
      transparent: true,
      opacity: 0.6,
    })
  );
  inner.rotation.x = Math.PI / 2;
  inner.position.y = 0.015;
  ringGroup.add(inner);

  return { ringGroup, outer, inner };
}

/**
 * Compute posed world-space bounding box using SkinnedMesh deformed vertex positions.
 */
function computePosedBounds(root) {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3();
  const vertex = new THREE.Vector3();

  root.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry?.attributes?.position) return;

    const posAttr = obj.geometry.attributes.position;
    const step = Math.max(1, Math.floor(posAttr.count / 3500));

    for (let i = 0; i < posAttr.count; i += step) {
      if (obj.isSkinnedMesh && typeof obj.getVertexPosition === "function") {
        obj.getVertexPosition(i, vertex);
      } else {
        vertex.fromBufferAttribute(posAttr, i);
      }
      vertex.applyMatrix4(obj.matrixWorld);
      box.expandByPoint(vertex);
    }
  });

  return box;
}

/**
 * Load and normalize `/models/developer.glb` using its posed idle bounds so feet sit flush at y = 0.
 */
export function loadDeveloperGlb({ onProgress, onLoad, onError }) {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);

  loader.load(
    "/models/developer.glb",
    (gltf) => {
      const model = gltf.scene;
      const mixer = new THREE.AnimationMixer(model);
      const actions = {};
      gltf.animations.forEach((clip) => {
        actions[clip.name] = mixer.clipAction(clip);
      });

      // Evaluate initial idle frame so Mixamo hip/root offsets are included in bounds
      const refAction = actions.idle || Object.values(actions)[0];
      if (refAction) {
        refAction.play();
        mixer.update(0.02);
      }

      const posedBox = computePosedBounds(model);
      const posedSize = posedBox.getSize(new THREE.Vector3());
      const height = Math.max(posedSize.y, 0.0001);
      const targetHeight = 1.88;
      const scale = targetHeight / height;
      model.scale.setScalar(scale);

      if (refAction) {
        mixer.update(0);
      }

      const finalBox = computePosedBounds(model);
      const center = finalBox.getCenter(new THREE.Vector3());
      model.position.x -= center.x;
      model.position.z -= center.z;
      model.position.y -= finalBox.min.y;

      if (refAction) {
        refAction.stop();
      }

      onLoad?.({ model, mixer, actions });
    },
    (xhr) => {
      if (xhr.total > 0) {
        onProgress?.(Math.min(100, Math.round((xhr.loaded / xhr.total) * 100)));
      }
    },
    (err) => {
      onError?.(err);
    }
  );
}

/**
 * Dispose all geometries, materials, textures, and the WebGL renderer cleanly.
 */
export function disposeThreeScene(scene, renderer, container) {
  scene.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((mat) => {
        if (mat.map) mat.map.dispose();
        mat.dispose();
      });
    }
  });
  renderer.dispose();
  if (renderer.domElement.parentNode === container) {
    container.removeChild(renderer.domElement);
  }
}

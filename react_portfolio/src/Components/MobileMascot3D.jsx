import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { MdWavingHand } from "react-icons/md";
import { FiCode, FiMousePointer, FiThumbsUp } from "react-icons/fi";
import {
  createPlatformRing,
  disposeThreeScene,
  loadDeveloperGlb,
  setupMascotLights,
} from "./mascot/mascotScene";
import "./ScrollMascot3D.css";

const MOBILE_ANIMS = [
  { key: "wave", label: "Wave", icon: MdWavingHand },
  { key: "typing", label: "Code", icon: FiCode },
  { key: "point", label: "Point", icon: FiMousePointer },
  { key: "thumbs_up", label: "Connect", icon: FiThumbsUp },
];

/**
 * Lightweight inline 3D mascot for mobile/tablet Hero (< 992px) to prevent text overlap.
 */
export default function MobileMascot3D() {
  const mountRef = useRef(null);
  const actionsRef = useRef({});
  const currentRef = useRef(null);
  const [animIdx, setAnimIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const cycleAnimation = () => {
    const nextIdx = (animIdx + 1) % MOBILE_ANIMS.length;
    setAnimIdx(nextIdx);
    const nextKey = MOBILE_ANIMS[nextIdx].key;
    const nextAction = actionsRef.current[nextKey] || actionsRef.current.idle;
    if (!nextAction) return;

    nextAction.reset().play();
    if (currentRef.current && currentRef.current !== nextAction) {
      currentRef.current.crossFadeTo(nextAction, 0.25, true);
    }
    currentRef.current = nextAction;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 30);
    camera.position.set(0, 1.05, 3.6);
    camera.lookAt(0, 0.95, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    setupMascotLights(scene);
    const { ringGroup } = createPlatformRing();
    scene.add(ringGroup);

    let mixer = null;
    let isDisposed = false;
    let isVisible = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    loadDeveloperGlb({
      onLoad: ({ model, mixer: loadedMixer, actions }) => {
        if (isDisposed) return;
        mixer = loadedMixer;
        actionsRef.current = actions;
        scene.add(model);
        const start = actions.wave || actions.idle;
        if (start) {
          start.play();
          currentRef.current = start;
        }
        setLoaded(true);
      },
      onError: (err) => console.error("MobileMascot3D load error:", err),
    });

    const handleResize = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible || document.visibilityState === "hidden") return;
      const dt = Math.min(clock.getDelta(), 0.05);
      if (mixer) mixer.update(dt);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      disposeThreeScene(scene, renderer, container);
    };
  }, []);

  const CurrentAnimIcon = MOBILE_ANIMS[animIdx].icon;

  return (
    <div className="mobile-mascot-wrapper">
      <div ref={mountRef} className="mobile-mascot-canvas" />
      {loaded && (
        <button
          type="button"
          className="mobile-mascot-btn d-inline-flex align-items-center gap-2"
          onClick={cycleAnimation}
        >
          <CurrentAnimIcon />
          <span>{MOBILE_ANIMS[animIdx].label} • Tap to switch</span>
        </button>
      )}
    </div>
  );
}

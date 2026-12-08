import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { MdWavingHand } from "react-icons/md";
import { FiCode, FiMousePointer, FiThumbsUp } from "react-icons/fi";
import {
  createPlatformRing,
  disposeThreeScene,
  loadDeveloperGlb,
  setupMascotLights,
} from "./mascot/mascotScene";
import "./ScrollMascot3D.css";

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_LABELS = {
  home: { icon: MdWavingHand, text: "Welcome (Click to Wave)" },
  about: { icon: FiCode, text: "Building Full-Stack Apps" },
  works: { icon: FiMousePointer, text: "Check Out My Works" },
  contact: { icon: FiThumbsUp, text: "Let's Connect" },
};

const CHAPTER_POSE = {
  home: { xFrac: 0.44, y: -0.44, scale: 0.96, rotY: -0.18, anim: "wave" },
  about: { xFrac: 0.52, y: -0.42, scale: 0.92, rotY: -0.24, anim: "typing" },
  works: { xFrac: 0.86, y: -0.82, scale: 0.5, rotY: 0.08, anim: "point" },
  contact: { xFrac: 0.58, y: -0.42, scale: 0.88, rotY: -0.16, anim: "thumbs_up" },
};

/**
 * Desktop scroll-driven 3D Developer Mascot overlay synchronized with Lenis + GSAP ScrollTrigger.
 */
export default function ScrollMascot3D() {
  const containerRef = useRef(null);
  const switchAnimRef = useRef(null);
  const waveTimeoutRef = useRef(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [chapter, setChapter] = useState("home");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    // Smooth scroll via Lenis synced into GSAP ScrollTrigger
    let lenis = null;
    let lenisTick = null;
    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      lenisTick = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(lenisTick);
      gsap.ticker.lagSmoothing(0);
    }

    const scene = new THREE.Scene();
    const width = window.innerWidth;
    const height = window.innerHeight;
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 30);
    camera.position.set(0, 0.92, 5.15);
    camera.lookAt(0, 0.78, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    setupMascotLights(scene);

    const characterPivot = new THREE.Group();
    scene.add(characterPivot);

    const { ringGroup, outer, inner } = createPlatformRing();
    characterPivot.add(ringGroup);

    // Target state driven by ScrollTrigger chapters
    const stageState = {
      xFrac: CHAPTER_POSE.home.xFrac,
      y: CHAPTER_POSE.home.y,
      scale: CHAPTER_POSE.home.scale,
      rotY: CHAPTER_POSE.home.rotY,
    };

    let mixer = null;
    let actions = {};
    let currentAction = null;
    let activeChapter = "home";
    let scrollWalking = false;
    let scrollStopTimer = null;
    let isDisposed = false;

    const playClip = (name, fadeDuration = 0.28, timeScale = 1) => {
      const next = actions[name] || actions.idle;
      if (!next) return;
      if (next === currentAction) {
        next.setEffectiveTimeScale(timeScale);
        return;
      }

      next.reset().setEffectiveTimeScale(timeScale).setEffectiveWeight(1).play();
      if (currentAction) {
        currentAction.crossFadeTo(next, fadeDuration, true);
      }
      currentAction = next;
    };

    switchAnimRef.current = (clipName) => {
      playClip(clipName, 0.22);
    };

    const triggerHomeGreeting = () => {
      if (!actions.wave) return;
      playClip("wave", 0.22);
      clearTimeout(waveTimeoutRef.current);
      waveTimeoutRef.current = setTimeout(() => {
        if (!isDisposed && activeChapter === "home" && !scrollWalking) {
          playClip("idle", 0.45);
        }
      }, 3200);
    };

    loadDeveloperGlb({
      onProgress: (pct) => {
        if (!isDisposed) setLoadProgress(pct);
      },
      onLoad: ({ model, mixer: loadedMixer, actions: loadedActions }) => {
        if (isDisposed) return;
        mixer = loadedMixer;
        actions = loadedActions;
        characterPivot.add(model);
        setIsLoaded(true);
        triggerHomeGreeting();
      },
      onError: (err) => {
        console.error("ScrollMascot3D load error:", err);
      },
    });

    // Subtle pointer look bias
    const pointer = { x: 0 };
    const handlePointerMove = (e) => {
      pointer.x = THREE.MathUtils.clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // ScrollTrigger chapters tied to actual DOM sections
    const triggers = [];
    const enterChapter = (id) => {
      activeChapter = id;
      setChapter(id);
      const target = CHAPTER_POSE[id];

      gsap.to(stageState, {
        xFrac: target.xFrac,
        y: target.y,
        scale: target.scale,
        rotY: target.rotY,
        duration: prefersReducedMotion ? 0 : 0.9,
        ease: "power2.out",
        overwrite: "auto",
      });

      if (!scrollWalking) {
        if (id === "home") {
          triggerHomeGreeting();
        } else {
          clearTimeout(waveTimeoutRef.current);
          playClip(target.anim, 0.3);
        }
      }
    };

    const sectionOrder = ["home", "about", "works", "contact"];
    sectionOrder.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 58%",
        end: "bottom 42%",
        onEnter: () => enterChapter(id),
        onEnterBack: () => enterChapter(id),
      });
      triggers.push(st);
    });

    // Walk smoothly whenever the user scrolls through the page
    let walkDirectionTilt = 0;
    const velocityTrigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (prefersReducedMotion || !actions.walk) return;
        const rawVelocity = self.getVelocity();
        const speed = Math.abs(rawVelocity);
        if (speed > 90) {
          scrollWalking = true;
          walkDirectionTilt = rawVelocity > 0 ? 0.14 : -0.14;
          const walkSpeed = THREE.MathUtils.clamp(speed / 450, 0.9, 1.5);
          clearTimeout(waveTimeoutRef.current);
          playClip("walk", 0.2, walkSpeed);
          clearTimeout(scrollStopTimer);
          scrollStopTimer = setTimeout(() => {
            scrollWalking = false;
            walkDirectionTilt = 0;
            if (!isDisposed) {
              const targetAnim =
                activeChapter === "home" ? "idle" : CHAPTER_POSE[activeChapter].anim;
              playClip(targetAnim, 0.38, 1);
            }
          }, 380);
        }
      },
    });
    triggers.push(velocityTrigger);

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    // Refresh ScrollTrigger whenever async Projects/Certifications change page height
    let refreshTimer = null;
    const bodyResizeObserver = new ResizeObserver(() => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        if (!isDisposed) ScrollTrigger.refresh();
      }, 120);
    });
    bodyResizeObserver.observe(document.documentElement);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (document.visibilityState === "hidden") return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      if (mixer) mixer.update(dt);

      // Compute half-width at z=0 so character placement scales cleanly across desktop monitors
      const halfWidth =
        Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) *
        camera.position.z *
        camera.aspect;

      characterPivot.position.x = stageState.xFrac * halfWidth;
      characterPivot.position.y = stageState.y;
      characterPivot.scale.setScalar(stageState.scale);

      const lookOffset = prefersReducedMotion ? 0 : pointer.x * 0.12;
      characterPivot.rotation.y = THREE.MathUtils.lerp(
        characterPivot.rotation.y,
        stageState.rotY + lookOffset + walkDirectionTilt,
        dt * 5
      );

      if (!prefersReducedMotion) {
        outer.rotation.z = t * 0.45;
        inner.rotation.z = -t * 0.6;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(waveTimeoutRef.current);
      clearTimeout(scrollStopTimer);
      clearTimeout(refreshTimer);
      bodyResizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      triggers.forEach((st) => st.kill());
      if (lenisTick) gsap.ticker.remove(lenisTick);
      lenis?.destroy();
      disposeThreeScene(scene, renderer, container);
    };
  }, []);

  const handleBadgeClick = () => {
    switchAnimRef.current?.("wave");
    clearTimeout(waveTimeoutRef.current);
    waveTimeoutRef.current = setTimeout(() => {
      const fallback = chapter === "home" ? "idle" : CHAPTER_POSE[chapter].anim;
      switchAnimRef.current?.(fallback);
    }, 2600);
  };

  const activeChapterInfo = CHAPTER_LABELS[chapter] || CHAPTER_LABELS.home;
  const ActiveChapterIcon = activeChapterInfo.icon;

  return (
    <>
      <div className="scroll-mascot-layer" aria-hidden="true">
        <div ref={containerRef} className="scroll-mascot-canvas" />
      </div>

      {!isLoaded && (
        <div className="scroll-mascot-loader">
          Loading 3D Mascot... {loadProgress}%
        </div>
      )}

      {isLoaded && (
        <button
          type="button"
          className="scroll-mascot-badge"
          onClick={handleBadgeClick}
          title="Click to make the 3D developer wave"
        >
          <ActiveChapterIcon style={{ color: "#22d3ee", fontSize: "0.95rem" }} />
          <span>{activeChapterInfo.text}</span>
        </button>
      )}
    </>
  );
}

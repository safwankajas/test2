import React, { useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Avatar } from "../components";
import { loadWatchAnimation } from "../utils/watchAnimation";
import "./Abc.css";

const MODEL_NAMES = ["a.glb", "b.glb", "c.glb", "d.glb", "e.glb", "f.glb", "g.glb", "h.glb", "i.glb"];

const getCurrentModel = () => {
  const currentHour = new Date().getHours();
  const intervalLength = 24 / MODEL_NAMES.length;
  const intervalIndex = Math.floor(currentHour / intervalLength);
  return MODEL_NAMES[intervalIndex];
};

// Start downloading the active GLB and watch animation in parallel at module load
const initialModel = getCurrentModel();
useGLTF.preload(`/models/${initialModel}`);
loadWatchAnimation().catch(() => {});

function Exp({ isMobile, isDesktop, onReady }) {
  const [currentModel, setCurrentModel] = useState(initialModel);
  const manualModelRef = useRef(false);
  const avatarGroupRef = useRef();
  const controlsRef = useRef();
  const isDraggingRef = useRef(false);
  const swayTimeRef = useRef(0);
  const stableVhRef = useRef(
    typeof window !== "undefined" ? Math.max(window.innerHeight, 1) : 1
  );
  const { gl } = useThree();

  // Keep viewport height stable across mobile URL bar collapse/expand;
  // only update when width changes (orientation change / desktop resize).
  useEffect(() => {
    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        stableVhRef.current = Math.max(window.innerHeight, 1);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const setAvatarHover = (hovered) => {
    window.dispatchEvent(
      new CustomEvent("avatar-hover", { detail: hovered })
    );
  };

  useEffect(() => {
    return () => {
      window.dispatchEvent(
        new CustomEvent("avatar-hover", { detail: false })
      );
    };
  }, []);

  // Gentle idle left-right sway (±7 deg) + smooth scroll zoom into half-body portrait for Overview
  useFrame((state, delta) => {
    const group = avatarGroupRef.current;
    if (!group) return;
    const cam = state.camera;

    // On mobile/tablet (< lg), keep the 3D avatar strictly at Home framing (no idle sway
    // and no scroll-zoom into About so scrolling into About is completely glitch-free).
    if (!isDesktop) {
      group.rotation.y = 0;
      return;
    }

    const dt = Math.min(delta, 0.05);
    const vh = stableVhRef.current;
    // 0 = Home (full body), 1 = Overview (zoomed half-body portrait)
    const rawT = Math.min(Math.max(window.scrollY / vh, 0), 1);
    // Smooth ease-in-out curve
    const t = rawT * rawT * (3 - 2 * rawT);

    // On desktop, gently sway left-right (±7 deg) on Home and blend smoothly into
    // a slight 3/4 portrait look on Overview.
    if (!isDraggingRef.current && rawT < 0.15) {
      swayTimeRef.current += dt;
      const swayTarget = Math.sin(swayTimeRef.current * 0.6) * 0.12;
      group.rotation.y += (swayTarget - group.rotation.y) * Math.min(dt * 6, 1);
    } else if (rawT >= 0.15) {
      group.rotation.y += (-0.18 * t - group.rotation.y) * Math.min(dt * 6, 1);
    }

    // Smoothly zoom camera to a balanced medium chest-up portrait anchored cleanly
    // along the far-right edge beside the left-aligned flyer card (24px padding).
    if (!isDraggingRef.current || rawT > 0.05) {
      const targetRadius = 21 - 5.5 * t;  // 21 (full body) -> 15.5 (~13% smaller portrait)
      const targetY = 1.85 * t;           // lowers avatar slightly for clean breathing room below header
      const halfW =
        targetRadius * Math.tan((cam.fov * Math.PI) / 360) * cam.aspect;
      // Keep ~1.65 world units between avatar center and right viewport edge so the
      // portrait sits far right with ~24px breathing room across all desktop widths.
      const targetX = -Math.max(halfW - 1.65, 0) * t;

      const lerpFactor = Math.min(dt * 7, 1);
      const controls = controlsRef.current;

      if (controls) {
        const dTargetX = targetX - controls.target.x;
        const dTargetY = targetY - controls.target.y;
        const dx = cam.position.x - controls.target.x;
        const dz = cam.position.z - controls.target.z;
        const curRadius = Math.hypot(dx, dz) || 1;
        const dRadius = targetRadius - curRadius;
        const dCamY = targetY - cam.position.y;

        // Skip redundant OrbitControls updates once settled (huge win on iPhone Safari)
        const needsUpdate =
          Math.abs(dTargetX) > 0.002 ||
          Math.abs(dTargetY) > 0.002 ||
          Math.abs(dRadius) > 0.002 ||
          Math.abs(dCamY) > 0.002;

        if (needsUpdate) {
          controls.target.x += dTargetX * lerpFactor;
          controls.target.y += dTargetY * lerpFactor;

          const nextRadius = curRadius + dRadius * lerpFactor;
          const scale = nextRadius / curRadius;

          cam.position.x = controls.target.x + dx * scale;
          cam.position.z = controls.target.z + dz * scale;
          cam.position.y += dCamY * lerpFactor;
          controls.update();
        }
      }
    }
  });

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("avatar-model-changed", { detail: currentModel })
    );
  }, [currentModel]);

  useEffect(() => {
    const handleSelectModel = (event) => {
      const next = event?.detail;
      if (!next || !MODEL_NAMES.includes(next)) return;
      manualModelRef.current = true;
      useGLTF.preload(`/models/${next}`);
      setCurrentModel(next);
    };

    const handlePreloadModel = (event) => {
      const next = event?.detail;
      if (!next || !MODEL_NAMES.includes(next)) return;
      useGLTF.preload(`/models/${next}`);
    };

    window.addEventListener("select-avatar-model", handleSelectModel);
    window.addEventListener("preload-avatar-model", handlePreloadModel);
    return () => {
      window.removeEventListener("select-avatar-model", handleSelectModel);
      window.removeEventListener("preload-avatar-model", handlePreloadModel);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (manualModelRef.current) return;
      const nextModel = getCurrentModel();
      setCurrentModel((prev) => (prev === nextModel ? prev : nextModel));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // Keep vertical scrolling smooth on touch devices and allow touch rotation
  // only when the gesture starts inside the centered avatar box.
  useEffect(() => {
    const domElement = gl.domElement;
    const parent = domElement.parentElement;

    if (!parent) return;

    const handlePointerDownCapture = (event) => {
      if (event.pointerType !== "touch") return;

      const rect = domElement.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;

      const insideAvatarBox =
        relX >= 0.2 && relX <= 0.8 && relY >= 0.1 && relY <= 0.85;

      if (!insideAvatarBox) {
        event.stopPropagation();
      }
    };

    parent.addEventListener("pointerdown", handlePointerDownCapture, {
      capture: true,
    });
    return () => {
      parent.removeEventListener("pointerdown", handlePointerDownCapture, {
        capture: true,
      });
    };
  }, [gl]);

  return (
    <>
      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        target={[0, 0, 0]}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
        onStart={() => {
          isDraggingRef.current = true;
        }}
        onEnd={() => {
          isDraggingRef.current = false;
        }}
      />
      <ambientLight intensity={1.8} />
      <hemisphereLight intensity={1.2} color="#ffffff" groundColor="#3b2f63" />
      <directionalLight
        position={[5, 8, 10]}
        intensity={2.5}
      />
      <directionalLight
        position={[-5, 5, -5]}
        intensity={1.0}
        color="#c4b5fd"
      />
      <group
        ref={avatarGroupRef}
        scale={isMobile ? 4.0 : 4.5}
        position-y={isMobile ? -4.4 : -4.3}
      >
        {/* Invisible tightly-fitted hitbox around the 3D character so the rotate
            cursor only appears over the avatar itself, not empty Home background */}
        {!isMobile && (
          <mesh
            position={[0, 0.95, 0]}
            onPointerOver={() => setAvatarHover(true)}
            onPointerOut={() => setAvatarHover(false)}
          >
            <boxGeometry args={[0.74, 1.9, 0.5]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        )}
        {currentModel && (
          <Avatar
            modelFile={currentModel}
            isMobile={isMobile}
            key={currentModel}
            onReady={onReady}
          />
        )}
      </group>
    </>
  );
}

export default Exp;

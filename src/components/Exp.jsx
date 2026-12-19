import React, { useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, PointMaterial, Points, useGLTF } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";
import { Avatar } from "../components";
import { loadWatchAnimation } from "../utils/watchAnimation";
import "./Abc.css";

// Real 3D rotating starfield rendered inside the SINGLE avatar <Canvas> on mobile
// so iPhone Safari stays at 1 WebGL context (same 3D motion, zero scroll glitch!).
const MobileStars = () => {
  const ref = useRef();
  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(1800), { radius: 11 })
  );

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta / 12;
    ref.current.rotation.y -= delta / 18;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]} renderOrder={-1}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#f272c8"
          size={0.08}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.75}
        />
      </Points>
    </group>
  );
};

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

function Exp({ isMobile, onReady }) {
  const [currentModel, setCurrentModel] = useState(initialModel);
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

    const dt = Math.min(delta, 0.05);
    const vh = stableVhRef.current;
    // 0 = Home (full body), 1 = Overview (zoomed half-body portrait)
    const rawT = Math.min(Math.max(window.scrollY / vh, 0), 1);
    // Smooth ease-in-out curve
    const t = rawT * rawT * (3 - 2 * rawT);

    // Smoothly blend between gentle idle sway (±7 deg) and Overview 3/4 portrait
    // angle so scrolling back up past rawT = 0.15 never snaps rotation.
    if (!isDraggingRef.current && rawT < 0.15) {
      swayTimeRef.current += dt;
      const swayTarget = Math.sin(swayTimeRef.current * 0.6) * 0.12;
      group.rotation.y += (swayTarget - group.rotation.y) * Math.min(dt * 6, 1);
    } else if (rawT >= 0.15) {
      group.rotation.y += (-0.18 * t - group.rotation.y) * Math.min(dt * 6, 1);
    }

    // Smoothly zoom camera radius in to waist-up half portrait when scrolling into Overview
    // (preserving whatever angle the user rotated to on Home!)
    if (!isDraggingRef.current || rawT > 0.05) {
      const targetRadius = isMobile ? 21 - 4.0 * t : 21 - 5.0 * t;
      const targetY = isMobile ? 0.9 * t : 1.0 * t;
      const targetX = isMobile ? 0 : -1.2 * t; // shifts portrait slightly right on desktop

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
    const interval = setInterval(() => {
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
      {isMobile && <MobileStars />}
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

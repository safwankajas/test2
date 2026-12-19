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

function Exp({ isMobile, onReady }) {
  const [currentModel, setCurrentModel] = useState(initialModel);
  const avatarGroupRef = useRef();
  const isDraggingRef = useRef(false);
  const swayTimeRef = useRef(0);
  const { gl } = useThree();

  // Gentle idle left-right sway (±7 deg) that pauses smoothly while dragging
  useFrame((_, delta) => {
    const group = avatarGroupRef.current;
    if (!group || isDraggingRef.current) return;
    swayTimeRef.current += Math.min(delta, 0.1);
    group.rotation.y = Math.sin(swayTimeRef.current * 0.6) * 0.12;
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
    domElement.style.touchAction = "pan-y";

    if (!parent) return;

    const handlePointerDownCapture = (event) => {
      if (event.pointerType !== "touch") return;

      const rect = domElement.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;

      const insideAvatarBox =
        relX >= 0.25 && relX <= 0.75 && relY >= 0.15 && relY <= 0.9;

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
        castShadow
        shadow-mapSize={1024}
      />
      <directionalLight
        position={[-5, 5, -5]}
        intensity={1.0}
        color="#c4b5fd"
      />
      <group
        ref={avatarGroupRef}
        scale={isMobile ? 4 : 4.5}
        position-y={isMobile ? -6.5 : -4.3}
      >
        {currentModel && (
          <Avatar
            modelFile={currentModel}
            key={currentModel}
            onReady={onReady}
          />
        )}
      </group>
    </>
  );
}

export default Exp;

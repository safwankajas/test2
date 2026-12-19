import React, { useEffect, useState } from "react";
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

  useEffect(() => {
    const interval = setInterval(() => {
      const nextModel = getCurrentModel();
      setCurrentModel((prev) => (prev === nextModel ? prev : nextModel));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <OrbitControls
        enableZoom={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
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
      <group scale={isMobile ? 4 : 4.5} position-y={isMobile ? -6.5 : -4.3}>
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

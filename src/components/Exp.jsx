import React, { useEffect, useState } from "react";
import { OrbitControls } from "@react-three/drei";
import { Avatar } from "../components";
import "./Abc.css"; // Import your CSS file for styling

function Exp({ isMobile }) {
  const getCurrentModel = () => {
    const currentDate = new Date();
    const currentHour = currentDate.getHours();

    // Divide 24 hours into 9 intervals (0-2.67, 2.67-5.33, ..., 21.33-24)
    const intervalLength = 24 / 9;
    const intervalIndex = Math.floor(currentHour / intervalLength);

    // Map each interval to a model
    const modelNames = ["a.glb", "b.glb", "c.glb", "d.glb", "e.glb", "f.glb", "g.glb", "h.glb", "i.glb"];
    return modelNames[intervalIndex];
  };

  const [currentModel, setCurrentModel] = useState(getCurrentModel);

  useEffect(() => {
    const updateModelBasedOnTime = () => {
      setCurrentModel(getCurrentModel());
    };

    const interval = setInterval(updateModelBasedOnTime, 60000); // Check every minute
    updateModelBasedOnTime(); // Check immediately when the component mounts

    return () => clearInterval(interval); // Cleanup interval on component unmount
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
            key={currentModel} // Ensure the Avatar component reloads when the model changes
          />
        )}
      </group>
    </>
  );
}

export default Exp;

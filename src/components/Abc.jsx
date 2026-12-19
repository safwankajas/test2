import React, { Suspense, useCallback, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import CanvasLoader from "./Loader";
import Exp from "./Exp";
import "./Abc.css";

const SuspenseFallback = ({ onLoadingChange }) => {
  useEffect(() => {
    onLoadingChange(true);
    return () => onLoadingChange(false);
  }, [onLoadingChange]);

  return null;
};

const Abc = () => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 500px)").matches
      : false
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadingChange = useCallback((loading) => {
    setIsLoading(loading);
  }, []);

  const handleReady = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <div className='relative w-full h-full'>
      {isLoading && <CanvasLoader />}
      <Canvas
        shadows='percentage'
        dpr={[1, 2]}
        camera={{ position: [0, 0, 21], fov: 25 }}
        gl={{ preserveDrawingBuffer: true }}
        className='d'
      >
        <Suspense fallback={<SuspenseFallback onLoadingChange={handleLoadingChange} />}>
          <Exp isMobile={isMobile} onReady={handleReady} />
        </Suspense>

        <Preload all />
      </Canvas>
    </div>
  );
};

export default Abc;

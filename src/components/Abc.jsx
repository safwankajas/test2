import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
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
  const wrapperRef = useRef(null);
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

  // Stay fully interactive on Home, soften subtly behind Overview,
  // and fade out cleanly once scrolling past Overview into Experience.
  useEffect(() => {
    const updateScrollState = () => {
      const el = wrapperRef.current;
      if (!el) return;

      const vh = Math.max(window.innerHeight, 1);
      const y = window.scrollY;
      const ratio = y / vh;

      // Only allow dragging the 3D avatar while on Home
      // (set pointer-events on BOTH wrapper & parent? Parent is pointer-events-none,
      // wrapper flips to auto on Home so OrbitControls receives drag/touch!)
      el.style.pointerEvents = ratio < 0.55 ? "auto" : "none";

      // Opacity: 1 on Home -> softens in Overview -> starts hiding the exact moment
      // the service cards box (#about-services) enters the lower viewport and reaches the 3D avatar.
      const overviewTarget = isMobile ? 0.28 : 0.42;
      const baseOpacity =
        ratio <= 1 ? 1 - (1 - overviewTarget) * Math.min(Math.max(ratio, 0), 1) : overviewTarget;

      const servicesEl = document.getElementById("about-services");
      let opacity = baseOpacity;
      if (servicesEl) {
        const servicesTop = servicesEl.getBoundingClientRect().top;
        const fadeStart = vh * 0.9; // service cards start reaching the avatar
        const fadeEnd = vh * 0.45;  // fully hidden before cards take center screen
        if (servicesTop < fadeStart) {
          const fadeOut = Math.min(
            Math.max((servicesTop - fadeEnd) / (fadeStart - fadeEnd), 0),
            1
          );
          opacity = baseOpacity * fadeOut;
        }
      }

      el.style.opacity = opacity.toFixed(3);
      el.style.visibility = opacity <= 0.01 ? "hidden" : "visible";
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [isMobile]);

  return (
    <div ref={wrapperRef} className='relative w-full h-full will-change-[opacity]'>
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

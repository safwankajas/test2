import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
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
  const isActiveRef = useRef(true);
  const [isActive, setIsActive] = useState(true);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 500px)").matches
      : false
  );
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 1024px)").matches
      : true
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadingChange = useCallback((loading) => {
    setIsLoading(loading);
  }, []);

  const handleReady = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const mobileMq = window.matchMedia("(max-width: 500px)");
    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const handleMobileChange = (event) => setIsMobile(event.matches);
    const handleDesktopChange = (event) => setIsDesktop(event.matches);

    mobileMq.addEventListener("change", handleMobileChange);
    desktopMq.addEventListener("change", handleDesktopChange);
    return () => {
      mobileMq.removeEventListener("change", handleMobileChange);
      desktopMq.removeEventListener("change", handleDesktopChange);
    };
  }, []);

  // Stay fully interactive on Home, soften subtly behind Overview,
  // and fade out cleanly once scrolling past Overview into Experience.
  useEffect(() => {
    // Lock viewport height to width changes so mobile browser URL bar
    // collapse/expand never causes sudden opacity or zoom jumps.
    let stableVh = Math.max(window.innerHeight, 1);
    let lastWidth = window.innerWidth;

    const updateScrollState = () => {
      const el = wrapperRef.current;
      if (!el) return;

      const vh = stableVh;
      const y = Math.max(window.scrollY, 0);
      const ratio = y / vh;

      if (!isDesktop) {
        // On mobile/tablet (< lg), CSS positions the container `absolute top-0 h-[100svh]`
        // so it scrolls away natively with Home — never touches About. Just pause WebGL offscreen.
        el.style.transform = "";
        el.style.opacity = "1";
        el.style.pointerEvents = ratio < 0.55 ? "auto" : "none";

        const nextActive = y < vh * 1.05;
        if (nextActive !== isActiveRef.current) {
          isActiveRef.current = nextActive;
          setIsActive(nextActive);
        }
        return;
      }

      // Desktop (lg+): keep persistent fixed stage zooming behind Overview
      el.style.transform = "";

      // Only allow dragging the 3D avatar while on Home
      el.style.pointerEvents = ratio < 0.55 ? "auto" : "none";

      // Opacity: 1 on Home -> softens in Overview -> starts hiding the exact moment
      // the service cards box (#about-services) enters the lower viewport and reaches the 3D avatar.
      const overviewTarget = 0.42;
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

      // Keep the WebGL canvas composited with opacity (avoid toggling visibility: hidden).
      el.style.opacity = opacity.toFixed(3);

      // Pause the WebGL render loop completely once the avatar has faded out below
      // #about-services, keeping the model warm in memory so scrolling back up is instant
      // with zero reload and zero GPU competition while scrolling fast.
      const nextActive = opacity > 0.01;
      if (nextActive !== isActiveRef.current) {
        isActiveRef.current = nextActive;
        setIsActive(nextActive);
      }
    };

    const handleResize = () => {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        stableVh = Math.max(window.innerHeight, 1);
      }
      updateScrollState();
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", handleResize);
    };
  }, [isDesktop]);

  return (
    <div
      ref={wrapperRef}
      className='relative w-full h-full transform-gpu will-change-[opacity]'
    >
      {isLoading && <CanvasLoader />}
      <Canvas
        frameloop={isActive ? "always" : "never"}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 21], fov: 25 }}
        resize={{ scroll: false }}
        gl={{ powerPreference: "high-performance", antialias: true }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleContextLost = (event) => {
            event.preventDefault();
          };
          canvas.addEventListener("webglcontextlost", handleContextLost, false);
        }}
        className='d'
      >
        <Suspense fallback={<SuspenseFallback onLoadingChange={handleLoadingChange} />}>
          <Exp isMobile={isMobile} isDesktop={isDesktop} onReady={handleReady} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Abc;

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

      // Desktop (lg+): sticky container stays pinned from Home through AboutV2
      // and scrolls UP naturally with AboutV2 when entering Experience — never fades/hides.
      el.style.transform = "";
      el.style.opacity = "1";

      // Only allow dragging the 3D avatar while on Home
      el.style.pointerEvents = ratio < 0.55 ? "auto" : "none";

      // Pause the WebGL render loop only once the sticky container has actually
      // scrolled off the top of the viewport, keeping the model warm in memory so
      // scrolling back up shows it instantly in place.
      const nextActive = el.getBoundingClientRect().bottom > -40;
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

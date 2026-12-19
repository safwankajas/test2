import { useEffect, useState } from "react";

const MAX_WAIT_MS = 6000;
const HOLD_AT_100_MS = 220;
const FADE_DURATION_MS = 650;

const Preloader = () => {
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState("loading"); // 'loading' | 'fading' | 'done'

  useEffect(() => {
    let target = 18;
    let current = 0;
    let pageLoaded = document.readyState === "complete";
    let avatarReady = Boolean(window.__avatarReady);
    let finished = false;
    let rafId = null;
    let holdTimer = null;
    let doneTimer = null;
    let safetyTimer = null;
    const tickStart = performance.now();

    const finish = () => {
      if (finished) return;
      finished = true;
      target = 100;
    };

    const onWindowLoad = () => {
      pageLoaded = true;
      if (avatarReady) {
        finish();
      } else {
        target = Math.max(target, 92);
      }
    };

    const onAvatarReady = () => {
      avatarReady = true;
      window.__avatarReady = true;
      if (pageLoaded) {
        finish();
      } else {
        target = Math.max(target, 94);
      }
    };

    const animate = (now) => {
      const elapsed = now - tickStart;

      // Gradually advance target while assets download so the bar feels alive
      if (!finished) {
        const cap = pageLoaded ? 92 : 82;
        const gentleTarget = Math.min(cap, 18 + elapsed * 0.032);
        if (gentleTarget > target) target = gentleTarget;
      }

      const speed = finished ? 0.24 : 0.085;
      current += (target - current) * speed;

      if (finished && current >= 99.3) {
        current = 100;
        setPercent(100);
        holdTimer = window.setTimeout(() => {
          setPhase("fading");
          doneTimer = window.setTimeout(() => {
            setPhase("done");
          }, FADE_DURATION_MS);
        }, HOLD_AT_100_MS);
        return;
      }

      setPercent(Math.min(Math.round(current), 99));
      rafId = window.requestAnimationFrame(animate);
    };

    if (pageLoaded && avatarReady) {
      finish();
    } else {
      if (!pageLoaded) {
        window.addEventListener("load", onWindowLoad, { once: true });
      }
      if (!avatarReady) {
        window.addEventListener("avatar-ready", onAvatarReady, { once: true });
      }
    }

    // Never trap a visitor on a slow/offline connection
    safetyTimer = window.setTimeout(() => {
      finish();
    }, MAX_WAIT_MS);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (holdTimer !== null) window.clearTimeout(holdTimer);
      if (doneTimer !== null) window.clearTimeout(doneTimer);
      if (safetyTimer !== null) window.clearTimeout(safetyTimer);
      window.removeEventListener("load", onWindowLoad);
      window.removeEventListener("avatar-ready", onAvatarReady);
    };
  }, []);

  if (phase === "done") return null;

  const isFading = phase === "fading";
  const clamped = Math.min(Math.max(percent, 0), 100);

  return (
    <div
      aria-hidden='true'
      style={{
        opacity: isFading ? 0 : 1,
        transform: isFading ? "scale(1.025)" : "scale(1)",
        transition: `opacity ${FADE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${FADE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
        backgroundColor: "#050816",
        backgroundImage:
          "radial-gradient(rgba(196, 181, 253, 0.16) 1px, transparent 1px)",
        backgroundSize: "14px 14px",
      }}
      className={`fixed inset-0 z-[9990] flex flex-col items-center justify-center px-6 select-none ${
        isFading ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Soft atmospheric center glow matching portfolio theme */}
      <div
        className='pointer-events-none absolute inset-0'
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(145, 94, 255, 0.14) 0%, rgba(5, 8, 22, 0.72) 55%, rgba(5, 8, 22, 0.96) 100%)",
        }}
      />

      {/* Minimalist floating pixel square indicator (echoes editorial loader ref) */}
      <div
        className='absolute top-[16%] left-[12%] sm:left-[18%] w-3 h-3 sm:w-3.5 sm:h-3.5 bg-[#c4b5fd] shadow-[0_0_16px_rgba(145,94,255,0.75)] transition-transform duration-300 ease-out'
        style={{
          transform: `translate3d(${clamped * 0.45}px, ${Math.sin(clamped * 0.12) * 14}px, 0)`,
        }}
      />

      {/* Center kinetic loader row: play chevron · square progress box · percentage */}
      <div className='relative z-10 flex items-center gap-6 sm:gap-10'>
        {/* Subtle play-arrow tile */}
        <span className='w-9 h-8 sm:w-10 sm:h-9 rounded-[4px] bg-white/[0.06] border border-white/15 flex items-center justify-center text-white/85'>
          <svg
            viewBox='0 0 12 12'
            fill='currentColor'
            className='w-2.5 h-2.5 ml-0.5'
          >
            <polygon points='2,1 11,6 2,11' />
          </svg>
        </span>

        {/* Square frame with sweeping thick progress fill */}
        <div className='relative w-16 h-16 sm:w-20 sm:h-20 border border-white/55 bg-[#09061b]/70 shadow-[0_0_32px_rgba(145,94,255,0.2)]'>
          {/* Inner clipped gradient sweep filling left -> right */}
          <div className='absolute inset-0 overflow-hidden'>
            <div
              className='h-full bg-gradient-to-b from-[#38bdf8] via-[#00cea8] to-[#915eff] transition-[width] duration-150 ease-out'
              style={{ width: `${clamped}%`, opacity: 0.18 }}
            />
          </div>
          {/* Crisp moving vertical bar poking cleanly past top/bottom border */}
          <div
            className='absolute -top-[4px] -bottom-[4px] w-[7px] sm:w-[9px] bg-white shadow-[0_0_18px_rgba(196,181,253,0.9)] transition-[left] duration-150 ease-out'
            style={{
              left: `calc(${clamped}% - ${clamped > 50 ? 7 : 2}px)`,
            }}
          />
        </div>

        {/* Crisp tabular percentage counter */}
        <span
          className='text-white font-bold tabular-nums text-[22px] sm:text-[28px] tracking-wider min-w-[66px] sm:min-w-[82px]'
          style={{ fontFamily: "'Pixelify Sans', monospace" }}
        >
          {String(clamped).padStart(2, "0")}%
        </span>
      </div>

      {/* Subtle brand footer inside preloader */}
      <div className='relative z-10 mt-10 flex flex-col items-center gap-1.5'>
        <p className='text-[11px] font-bold uppercase tracking-[0.28em] text-white/80'>
          Safwan Kajas
        </p>
        <p className='text-[10px] uppercase tracking-[0.22em] text-[#c4b5fd]/65'>
          {clamped >= 100 ? "Ready" : "Loading experience"}
        </p>
      </div>
    </div>
  );
};

export default Preloader;

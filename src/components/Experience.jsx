import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
} from "framer-motion";
import { styles } from "../style";
import { experiences, profileInfo } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const extractStartYear = (dateStr = "") => {
  const match = dateStr.match(/\b(19|20)\d{2}\b/);
  return match ? match[0] : "";
};

const getOffsetTopRelativeTo = (el, ancestor) => {
  let top = 0;
  let cur = el;
  while (cur && cur !== ancestor) {
    top += cur.offsetTop;
    cur = cur.offsetParent;
  }
  return top;
};

// Build a smooth C1 curved SVG path in exact pixel coordinates passing through
// every milestone node (x, y) and ENDING EXACTLY at the final node (no extra tail).
const buildCurvePath = (points, isDesktop) => {
  if (!points.length) return { d: "", segments: [] };

  const startX = isDesktop ? points[0].x * 0.56 : 26;
  const segments = [];
  let d = `M ${startX.toFixed(1)} 0`;

  let prevX = startX;
  let prevY = 0;

  points.forEach((pt, idx) => {
    const dy = pt.y - prevY;
    let c1x;
    let c1y;
    let c2x;
    let c2y;

    if (idx === 0) {
      c1x = prevX;
      c1y = prevY + dy * 0.5;
      c2x = pt.x;
      c2y = pt.y - dy * 0.5;
    } else if (isDesktop) {
      const swing = idx % 2 === 1 ? -110 : 90;
      c1x = Math.max(24, prevX + swing);
      c1y = prevY + dy * 0.35;
      c2x = Math.max(24, pt.x + swing * 0.65);
      c2y = pt.y - dy * 0.35;
    } else {
      const swing = idx % 2 === 1 ? -24 : 20;
      c1x = Math.max(10, Math.min(50, prevX + swing));
      c1y = prevY + dy * 0.36;
      c2x = Math.max(10, Math.min(50, pt.x + swing * 0.55));
      c2y = pt.y - dy * 0.36;
    }

    const segD = `M ${prevX.toFixed(1)} ${prevY.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
    segments.push(segD);

    prevX = pt.x;
    prevY = pt.y;
  });

  return { d, segments };
};

// Compute exact pixel arc-length fraction where the curve hits each node
const measureNodeFractions = (segments) => {
  if (!segments.length || typeof document === "undefined") return [];
  const ns = "http://www.w3.org/2000/svg";
  const pathEl = document.createElementNS(ns, "path");

  const cumulative = [];
  let total = 0;
  for (const segD of segments) {
    pathEl.setAttribute("d", segD);
    total += pathEl.getTotalLength();
    cumulative.push(total);
  }
  if (total <= 0) return segments.map((_, i) => (i + 1) / segments.length);
  return cumulative.map((len) => len / total);
};

const LINE_COMPLETE = 0.76;

// Continuously scroll-driven multi-layer orbital node (zero React re-renders!)
const MilestoneNode = ({ x, y, year, activeColor, progress, trigger, isDesktop }) => {
  const scrollTrigger = trigger * LINE_COMPLETE;
  const start = Math.max(0, scrollTrigger - 0.045);
  const peak = Math.min(1, scrollTrigger + 0.03);
  const settle = Math.min(1, scrollTrigger + 0.11);

  const ringScale = useTransform(progress, [start, peak, settle], [0.78, 1.08, 1]);
  const glowOpacity = useTransform(progress, [start, peak], [0, 1]);
  const pulseScale = useTransform(progress, [start, peak, settle], [0.65, 1.45, 1.18]);
  const pulseOpacity = useTransform(progress, [start, peak, settle], [0, 0.55, 0.22]);
  const coreScale = useTransform(progress, [start, peak], [0.4, 1]);
  const yearOpacity = useTransform(progress, [start, settle], [0.22, 1]);
  const yearX = useTransform(progress, [start, settle], [-10, 0]);

  return (
    <div
      style={{ left: `${x}px`, top: `${y}px` }}
      className='absolute -translate-x-1/2 -translate-y-1/2 flex items-center pointer-events-none z-10'
    >
      {/* Large editorial year marker (desktop) */}
      {isDesktop && (
        <motion.span
          style={{ opacity: yearOpacity, x: yearX }}
          className='absolute right-11 lg:right-14 font-light tracking-[-0.03em] text-[42px] lg:text-[58px] leading-none text-white select-none tabular-nums whitespace-nowrap will-change-[transform,opacity]'
        >
          {year}
        </motion.span>
      )}

      {/* Smooth scroll-linked outer aura bloom */}
      <motion.span
        aria-hidden='true'
        style={{
          scale: pulseScale,
          opacity: pulseOpacity,
          borderColor: activeColor,
          boxShadow: `0 0 24px ${activeColor}66`,
        }}
        className={`absolute rounded-full border will-change-[transform,opacity] ${
          isDesktop ? "w-12 h-12" : "w-8 h-8"
        }`}
      />

      {/* Base hollow orbital track ring (always visible so upcoming stops feel grounded) */}
      <motion.span
        style={{ scale: ringScale }}
        className={`relative rounded-full border-[1.5px] border-[#c4b5fd]/25 bg-[#07061a]/90 flex items-center justify-center will-change-transform ${
          isDesktop ? "w-10 h-10 lg:w-11 lg:h-11" : "w-6 h-6"
        }`}
      >
        {/* Active lit ring overlay fading smoothly in as the line reaches this dot */}
        <motion.span
          aria-hidden='true'
          style={{
            opacity: glowOpacity,
            borderColor: activeColor,
            boxShadow: `0 0 22px ${activeColor}99, inset 0 0 10px ${activeColor}44`,
          }}
          className='absolute -inset-[1.5px] rounded-full border-[1.5px] will-change-[opacity]'
        />

        {/* Crisp inner dark bezel */}
        <span
          className={`relative rounded-full bg-[#050816] flex items-center justify-center ${
            isDesktop ? "w-6 h-6" : "w-3.5 h-3.5"
          }`}
        >
          {/* Dimmed resting center dot */}
          <span
            className={`absolute rounded-full bg-[#c4b5fd]/25 ${
              isDesktop ? "w-1.5 h-1.5" : "w-1 h-1"
            }`}
          />
          {/* Glowing gem core fading smoothly in */}
          <motion.span
            style={{
              opacity: glowOpacity,
              scale: coreScale,
              background: `radial-gradient(circle at 35% 35%, #ffffff 0%, ${activeColor} 58%, ${activeColor}cc 100%)`,
              boxShadow: `0 0 12px ${activeColor}`,
            }}
            className={`relative rounded-full will-change-[transform,opacity] ${
              isDesktop ? "w-3.5 h-3.5" : "w-2.5 h-2.5"
            }`}
          />
        </span>
      </motion.span>
    </div>
  );
};

// Continuously scroll-driven card: completely invisible before the curve
// reaches its dot, then glides smoothly into place (zero binary pop!)
const MilestoneCard = ({ milestone, index, progress, trigger, setAnchorRef }) => {
  // Exact moment the curve touches this node, mapped onto [0, LINE_COMPLETE]
  // so every card — including the final one — gets the exact same smooth glide!
  const scrollTrigger = trigger * LINE_COMPLETE;
  const start = Math.max(0, scrollTrigger - 0.01);
  const end = Math.min(1, scrollTrigger + 0.13);

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const x = useTransform(progress, [start, end], [28, 0]);
  const y = useTransform(progress, [start, end], [10, 0]);
  const scale = useTransform(progress, [start, end], [0.96, 1]);
  const pointerEvents = useTransform(progress, (v) =>
    v >= scrollTrigger + 0.02 ? "auto" : "none"
  );

  return (
    <motion.article
      style={{ opacity, x, y, scale, pointerEvents }}
      className='glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6 lg:p-7 relative will-change-[transform,opacity]'
    >
      <div className='flex items-start gap-4'>
        {/* Anchor ref lets the SVG curve node lock directly to this badge center */}
        <div
          ref={setAnchorRef}
          className='w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center flex-shrink-0 border border-[#915eff]/30 shadow-[0_10px_28px_rgba(145,94,255,0.2)]'
          style={{ background: milestone.iconBg }}
        >
          <span className='text-sm sm:text-base font-black tracking-tight text-white'>
            {milestone.monogram}
          </span>
        </div>

        <div className='min-w-0 flex-1'>
          <div className='flex flex-wrap items-center gap-2 mb-1'>
            <span className='md:hidden text-xs font-black tracking-wider text-[#c4b5fd] tabular-nums'>
              {milestone.year}
            </span>
            <span className='text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#00cea8]'>
              {milestone.date}
            </span>
            <span className='text-[10px] font-semibold uppercase tracking-[0.16em] px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-secondary'>
              {milestone.kind}
            </span>
          </div>

          <h3 className='text-white font-bold text-[18px] sm:text-[21px] leading-snug tracking-tight'>
            {milestone.title}
          </h3>
          <p className='text-[#c4b5fd] font-semibold text-[13.5px] sm:text-[15px] mt-0.5'>
            {milestone.org}
          </p>
          {milestone.client && (
            <p className='text-secondary/85 text-[12px] sm:text-[13px] mt-0.5'>
              Client: {milestone.client}
            </p>
          )}
        </div>
      </div>

      {milestone.points?.length > 0 && (
        <ul className='mt-4 pt-3.5 border-t border-white/10 space-y-2'>
          {milestone.points.map((point, idx) => (
            <li
              key={`milestone-${index}-pt-${idx}`}
              className='flex items-start gap-2.5 text-secondary text-[13px] sm:text-[13.5px] leading-relaxed'
            >
              <span className='mt-[7px] w-1.5 h-1.5 rounded-full bg-[#915eff] flex-shrink-0' />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.article>
  );
};

const Experience = () => {
  const timelineRef = useRef(null);
  const trackRef = useRef(null);
  const activePathRef = useRef(null);
  const glowPathRef = useRef(null);
  const anchorRefs = useRef([]);
  const totalLenRef = useRef(0);

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 768px)").matches
      : true
  );
  const [geometry, setGeometry] = useState({
    width: 300,
    height: 800,
    points: [],
    d: "",
    nodeFractions: [],
  });

  // Chronological milestones: Education (2018) -> TCS (2023) -> Blackrooksoft (2026)
  const milestones = useMemo(() => {
    const alumni = profileInfo.alumniOf;
    const chronologicalExp = [...experiences].reverse();
    return [
      ...(alumni
        ? [
            {
              year: extractStartYear(alumni.years),
              date: alumni.years,
              kind: "Education",
              title: `${alumni.degree}: ${alumni.branch}`,
              org: alumni.name,
              monogram: "B.T",
              iconBg: "linear-gradient(145deg, #2563eb 0%, #4f46e5 100%)",
              dotColor: "#38bdf8",
              points: [
                `Graduated with ${alumni.cgpa}.`,
                "Built strong foundations in data structures, software engineering, and web technologies.",
              ],
            },
          ]
        : []),
      ...chronologicalExp.map((exp, idx) => ({
        year: extractStartYear(exp.date),
        date: exp.date,
        kind: idx === chronologicalExp.length - 1 ? "Current" : "Experience",
        title: exp.title,
        org: exp.company_name,
        client: exp.client,
        monogram: exp.monogram || "FE",
        iconBg:
          idx === chronologicalExp.length - 1
            ? "linear-gradient(145deg, #915eff 0%, #6d28d9 100%)"
            : "linear-gradient(145deg, #0f766e 0%, #0ea5e9 100%)",
        dotColor: idx === chronologicalExp.length - 1 ? "#915eff" : "#00cea8",
        points: exp.points,
      })),
    ];
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const measureGeometry = useCallback(() => {
    const trackEl = trackRef.current;
    const containerEl = timelineRef.current;
    if (!trackEl || !containerEl) return;

    // Read breakpoint live so mobile <-> desktop switches never mix old/new coordinates
    const desktopNow = window.matchMedia("(min-width: 768px)").matches;
    const width = Math.max(trackEl.clientWidth, 40);
    const height = Math.max(trackEl.clientHeight, 100);

    const points = milestones.map((_, idx) => {
      const anchor = anchorRefs.current[idx];
      if (!anchor) {
        return {
          x: desktopNow ? width * 0.58 : 28,
          y: ((idx + 0.5) / milestones.length) * height,
        };
      }
      // Use layout offsetTop instead of getBoundingClientRect() so active
      // Framer Motion transforms (y / scale) never skew node coordinates.
      const centerY =
        getOffsetTopRelativeTo(anchor, containerEl) + anchor.offsetHeight / 2;
      const x = desktopNow
        ? idx === 0
          ? width * 0.62
          : idx % 2 === 1
            ? width * 0.5
            : width * 0.64
        : idx === 0
          ? 34
          : idx % 2 === 1
            ? 24
            : 32;
      return { x, y: Math.max(24, Math.min(height - 16, centerY)) };
    });

    const { d, segments } = buildCurvePath(points, desktopNow);
    const nodeFractions = measureNodeFractions(segments);

    setGeometry({ width, height, points, d, nodeFractions });
  }, [milestones]);

  useEffect(() => {
    let raf1 = null;
    let raf2 = null;
    const scheduleMeasure = () => {
      if (raf1 !== null) window.cancelAnimationFrame(raf1);
      if (raf2 !== null) window.cancelAnimationFrame(raf2);
      // Wait for CSS grid reflow across mobile <-> desktop switches to settle
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(measureGeometry);
      });
    };

    scheduleMeasure();
    window.addEventListener("resize", scheduleMeasure);
    window.addEventListener("orientationchange", scheduleMeasure);

    const container = timelineRef.current;
    let ro = null;
    if (container && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(scheduleMeasure);
      ro.observe(container);
    }

    return () => {
      if (raf1 !== null) window.cancelAnimationFrame(raf1);
      if (raf2 !== null) window.cancelAnimationFrame(raf2);
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("orientationchange", scheduleMeasure);
      if (ro) ro.disconnect();
    };
  }, [measureGeometry, isDesktop]);

  // Direct live getBoundingClientRect() progress (immune to Framer Motion
  // useScroll({ target }) stale cached offsets after mobile <-> desktop resize!)
  const rawProgress = useMotionValue(0);

  const smoothProgress = useSpring(rawProgress, {
    stiffness: 68,
    damping: 24,
    mass: 0.45,
    restDelta: 0.0005,
  });

  const computeProgress = useCallback(() => {
    const el = timelineRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const vh = Math.max(window.innerHeight, 1);
    // progress = 0 when top of timeline reaches 80% of viewport
    // progress = 1 when bottom of timeline reaches 88% of viewport
    const startY = vh * 0.8;
    const endY = vh * 0.88 - rect.height;
    const total = startY - endY;
    const next = total > 0 ? Math.min(Math.max((startY - rect.top) / total, 0), 1) : 0;
    rawProgress.set(next);
    return next;
  }, [rawProgress]);

  const applyPathOffset = useCallback((rawVal) => {
    const p = Math.min(Math.max(rawVal / LINE_COMPLETE, 0), 1);
    const len = totalLenRef.current;
    if (len <= 0) return;
    const offset = `${len * (1 - p)}`;
    if (activePathRef.current) activePathRef.current.style.strokeDashoffset = offset;
    if (glowPathRef.current) glowPathRef.current.style.strokeDashoffset = offset;
  }, []);

  // Keep progress accurate on scroll, resize, and orientation change
  useEffect(() => {
    const onScroll = () => {
      computeProgress();
    };
    const onResize = () => {
      const next = computeProgress();
      smoothProgress.jump(next);
      applyPathOffset(next);
    };

    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [computeProgress, smoothProgress, applyPathOffset]);

  // Measure real SVG pixel length & apply current progress immediately
  // (prevents flashing blank/stale stroke when resizing mobile <-> desktop).
  useEffect(() => {
    const pathEl = activePathRef.current;
    const glowEl = glowPathRef.current;
    if (!pathEl || !geometry.d) return;
    const len = pathEl.getTotalLength();
    totalLenRef.current = len;
    pathEl.style.strokeDasharray = `${len}`;
    if (glowEl) {
      glowEl.style.strokeDasharray = `${len}`;
    }
    const next = computeProgress();
    smoothProgress.jump(next);
    applyPathOffset(next);
  }, [geometry.d, computeProgress, applyPathOffset, smoothProgress]);

  useMotionValueEvent(smoothProgress, "change", applyPathOffset);

  // Sync spring cleanly after a viewport breakpoint switch
  useEffect(() => {
    let raf1 = null;
    let raf2 = null;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        const next = computeProgress();
        smoothProgress.jump(next);
        applyPathOffset(next);
      });
    });
    return () => {
      if (raf1 !== null) window.cancelAnimationFrame(raf1);
      if (raf2 !== null) window.cancelAnimationFrame(raf2);
    };
  }, [isDesktop, computeProgress, smoothProgress, applyPathOffset]);

  const setAnchorRef = (idx) => (el) => {
    anchorRefs.current[idx] = el;
  };

  return (
    <div className='relative'>
      {/* Subtle architectural graph-paper grid backdrop fading cleanly at edges */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10 opacity-70'
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(145, 94, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(145, 94, 255, 0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at 50% 50%, #000 52%, transparent 94%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 50%, #000 52%, transparent 94%)",
        }}
      />

      <motion.div
        variants={textVariant()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true }}
      >
        <p className={styles.sectionSubText}>{profileInfo.workSubtitle}</p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>
          {profileInfo.workTitle}
        </h2>
      </motion.div>

      <div
        ref={timelineRef}
        className='relative mt-12 sm:mt-16 grid grid-cols-[54px_1fr] md:grid-cols-[minmax(280px,42%)_1fr] gap-3 md:gap-8 lg:gap-10'
      >
        {/* Left pixel-accurate curved SVG track (ends cleanly at final dot!) */}
        <div ref={trackRef} className='relative'>
          {geometry.d && (
            <svg
              width={geometry.width}
              height={geometry.height}
              viewBox={`0 0 ${geometry.width} ${geometry.height}`}
              aria-hidden='true'
              className='w-full h-full overflow-visible block'
            >
              <defs>
                <linearGradient
                  id='journey-curve-grad'
                  x1='0%'
                  y1='0%'
                  x2='0%'
                  y2='100%'
                >
                  <stop offset='0%' stopColor='#38bdf8' />
                  <stop offset='50%' stopColor='#00cea8' />
                  <stop offset='100%' stopColor='#915eff' />
                </linearGradient>
              </defs>

              {/* Subtle guide track ending cleanly at final node */}
              <path
                d={geometry.d}
                fill='none'
                stroke='rgba(145, 94, 255, 0.16)'
                strokeWidth={isDesktop ? 2 : 1.75}
                strokeLinecap='round'
              />

              {/* Soft fast fake-glow stroke (zero expensive SVG Gaussian blur filter!) */}
              <path
                ref={glowPathRef}
                d={geometry.d}
                fill='none'
                stroke='url(#journey-curve-grad)'
                strokeWidth={isDesktop ? 10 : 7}
                strokeOpacity={0.18}
                strokeLinecap='round'
              />

              {/* Crisp animated gradient core stroke */}
              <path
                ref={activePathRef}
                d={geometry.d}
                fill='none'
                stroke='url(#journey-curve-grad)'
                strokeWidth={isDesktop ? 3 : 2.25}
                strokeLinecap='round'
              />
            </svg>
          )}

          {geometry.points.map((pt, idx) => {
            const milestone = milestones[idx];
            if (!milestone) return null;
            const trigger =
              geometry.nodeFractions[idx] ??
              (idx + 1) / Math.max(milestones.length, 1);
            return (
              <MilestoneNode
                key={`node-${milestone.year}-${idx}`}
                x={pt.x}
                y={pt.y}
                year={milestone.year}
                activeColor={milestone.dotColor}
                progress={smoothProgress}
                trigger={trigger}
                isDesktop={isDesktop}
              />
            );
          })}
        </div>

        {/* Right milestone cards — smoothly glide in right as the curve hits each dot */}
        <div className='flex flex-col gap-8 sm:gap-10 md:gap-14 lg:gap-16 py-2'>
          {milestones.map((milestone, idx) => {
            const trigger =
              geometry.nodeFractions[idx] ??
              (idx + 1) / Math.max(milestones.length, 1);
            return (
              <MilestoneCard
                key={`card-${milestone.year}-${idx}`}
                milestone={milestone}
                index={idx}
                progress={smoothProgress}
                trigger={trigger}
                setAnchorRef={setAnchorRef(idx)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Experience, "work");

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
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
      const swing = idx % 2 === 1 ? -96 : 82;
      c1x = Math.max(24, prevX + swing);
      c1y = prevY + dy * 0.35;
      c2x = Math.max(24, pt.x + swing * 0.65);
      c2y = pt.y - dy * 0.35;
    } else {
      const swing = idx % 2 === 1 ? -22 : 18;
      c1x = Math.max(10, Math.min(48, prevX + swing));
      c1y = prevY + dy * 0.36;
      c2x = Math.max(10, Math.min(48, pt.x + swing * 0.55));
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

const LINE_COMPLETE = 0.78;

// Continuously scroll-driven multi-layer orbital node (zero React re-renders!)
const MilestoneNode = ({ x, y, year, activeColor, progress, trigger, isDesktop }) => {
  const scrollTrigger = trigger * LINE_COMPLETE;
  const start = Math.max(0, scrollTrigger - 0.05);
  const peak = Math.min(1, scrollTrigger + 0.03);
  const settle = Math.min(1, scrollTrigger + 0.11);

  const ringScale = useTransform(progress, [start, peak, settle], [0.78, 1.08, 1]);
  const glowOpacity = useTransform(progress, [start, peak], [0, 1]);
  const pulseScale = useTransform(progress, [start, peak, settle], [0.65, 1.42, 1.16]);
  const pulseOpacity = useTransform(progress, [start, peak, settle], [0, 0.55, 0.22]);
  const coreScale = useTransform(progress, [start, peak], [0.4, 1]);
  const yearOpacity = useTransform(progress, [start, settle], [0.22, 1]);
  const yearX = useTransform(progress, [start, settle], [-10, 0]);

  return (
    <div
      style={{ left: `${x}px`, top: `${y}px` }}
      className='absolute -translate-x-1/2 -translate-y-1/2 flex items-center pointer-events-none z-10'
    >
      {isDesktop && (
        <motion.span
          style={{ opacity: yearOpacity, x: yearX }}
          className='absolute right-11 lg:right-14 font-light tracking-[-0.03em] text-[42px] lg:text-[56px] leading-none text-white select-none tabular-nums whitespace-nowrap will-change-[transform,opacity]'
        >
          {year}
        </motion.span>
      )}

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

      <motion.span
        style={{ scale: ringScale }}
        className={`relative rounded-full border-[1.5px] border-[#c4b5fd]/25 bg-[#07061a]/90 flex items-center justify-center will-change-transform ${
          isDesktop ? "w-10 h-10 lg:w-11 lg:h-11" : "w-6 h-6"
        }`}
      >
        <motion.span
          aria-hidden='true'
          style={{
            opacity: glowOpacity,
            borderColor: activeColor,
            boxShadow: `0 0 22px ${activeColor}99, inset 0 0 10px ${activeColor}44`,
          }}
          className='absolute -inset-[1.5px] rounded-full border-[1.5px] will-change-[opacity]'
        />
        <span
          className={`relative rounded-full bg-[#050816] flex items-center justify-center ${
            isDesktop ? "w-6 h-6" : "w-3.5 h-3.5"
          }`}
        >
          <span
            className={`absolute rounded-full bg-[#c4b5fd]/25 ${
              isDesktop ? "w-1.5 h-1.5" : "w-1 h-1"
            }`}
          />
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

// Sleek uniform compact milestone card — click to open full details modal!
const MilestoneCard = ({ milestone, progress, trigger, setAnchorRef, onOpen }) => {
  const scrollTrigger = trigger * LINE_COMPLETE;
  const start = Math.max(0, scrollTrigger - 0.02);
  const end = Math.min(1, scrollTrigger + 0.13);

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const x = useTransform(progress, [start, end], [24, 0]);
  const scale = useTransform(progress, [start, end], [0.97, 1]);
  const pointerEvents = useTransform(progress, (v) =>
    v >= scrollTrigger - 0.01 ? "auto" : "none"
  );

  return (
    <motion.button
      type='button'
      onClick={onOpen}
      style={{ opacity, x, scale, pointerEvents }}
      className='w-full min-w-0 overflow-hidden text-left glass-panel glass-panel-hover rounded-2xl p-4 sm:p-5 lg:p-6 relative group cursor-pointer will-change-[transform,opacity]'
    >
      <div className='flex items-center gap-3.5 sm:gap-4'>
        <div
          ref={setAnchorRef}
          className='w-11 h-11 sm:w-13 sm:h-13 rounded-2xl flex items-center justify-center flex-shrink-0 border border-[#915eff]/30 shadow-[0_10px_24px_rgba(145,94,255,0.2)]'
          style={{ background: milestone.iconBg }}
        >
          <span className='text-xs sm:text-sm font-black tracking-tight text-white'>
            {milestone.monogram}
          </span>
        </div>

        <div className='min-w-0 flex-1'>
          <div className='flex flex-wrap items-center gap-x-2 gap-y-1 mb-0.5'>
            <span className='md:hidden text-[11px] font-black tracking-wider text-[#c4b5fd] tabular-nums'>
              {milestone.year}
            </span>
            <span className='text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#00cea8]'>
              {milestone.date}
            </span>
            <span className='text-[9.5px] font-semibold uppercase tracking-[0.14em] px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-secondary'>
              {milestone.kind}
            </span>
          </div>

          <h3 className='text-white font-bold text-[15.5px] sm:text-[19px] leading-snug tracking-tight sm:truncate group-hover:text-[#c4b5fd] transition-colors'>
            {milestone.title}
          </h3>
          <div className='mt-0.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1'>
            <p className='text-secondary/90 text-[12px] sm:text-[13.5px] min-w-0 sm:truncate'>
              {milestone.org}
            </p>
            <span className='inline-flex items-center gap-1 text-[11px] font-semibold text-[#c4b5fd] group-hover:text-white transition-colors flex-shrink-0'>
              Read more
              <span
                aria-hidden='true'
                className='transition-transform group-hover:translate-x-0.5'
              >
                →
              </span>
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
};

// Portal modal showing complete milestone details with prev/next switcher
const MilestoneModal = ({ milestones, activeIndex, onClose, onSelect }) => {
  const milestone = activeIndex !== null ? milestones[activeIndex] : null;

  useEffect(() => {
    if (!milestone) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [milestone, onClose]);

  const [isMobileModal, setIsMobileModal] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 639px)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const onChange = (e) => setIsMobileModal(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {milestone && (
        <motion.div
          role='dialog'
          aria-modal='true'
          aria-labelledby='milestone-modal-title'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className='fixed inset-0 z-[9995] bg-[#050816]/80 backdrop-blur-md p-0 sm:p-6 flex items-end sm:items-center justify-center'
        >
          <motion.div
            initial={
              isMobileModal
                ? { opacity: 1, y: "100%" }
                : { opacity: 0, y: 20, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              isMobileModal
                ? { opacity: 1, y: "100%" }
                : { opacity: 0, y: 12, scale: 0.96 }
            }
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className='relative w-full sm:max-w-xl h-[78dvh] sm:h-[520px] max-h-[85vh] flex flex-col overflow-hidden rounded-t-3xl rounded-b-none sm:rounded-3xl bg-[#0e0b22]/95 border-t border-x sm:border border-[#915eff]/35 shadow-[0_32px_90px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)]'
          >
            {/* Mobile bottom-sheet grab handle */}
            <div className='sm:hidden flex-shrink-0 pt-3 pb-1 flex justify-center'>
              <span className='w-10 h-1 rounded-full bg-white/25' />
            </div>

            {/* Fixed Header */}
            <div className='flex-shrink-0 flex items-start justify-between gap-4 p-5 pt-3 sm:p-7 sm:pb-4 pb-4 border-b border-white/10'>
              <div className='flex items-start gap-4 min-w-0'>
                <div
                  className='w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/20 shadow-[0_12px_28px_rgba(145,94,255,0.3)]'
                  style={{ background: milestone.iconBg }}
                >
                  <span className='text-sm sm:text-base font-black text-white'>
                    {milestone.monogram}
                  </span>
                </div>

                <div className='min-w-0'>
                  <div className='flex flex-wrap items-center gap-2 mb-1'>
                    <span className='text-xs font-black text-[#c4b5fd] tabular-nums'>
                      {milestone.year}
                    </span>
                    <span className='text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#00cea8]'>
                      {milestone.date}
                    </span>
                    <span className='text-[9.5px] font-semibold uppercase tracking-[0.14em] px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-secondary'>
                      {milestone.kind}
                    </span>
                  </div>
                  <h3
                    id='milestone-modal-title'
                    className='text-white font-bold text-lg sm:text-2xl leading-snug tracking-tight'
                  >
                    {milestone.title}
                  </h3>
                  <p className='text-[#c4b5fd] font-semibold text-sm sm:text-[15px] mt-0.5'>
                    {milestone.org}
                  </p>
                  {milestone.client && (
                    <p className='text-secondary/85 text-xs sm:text-[13px] mt-0.5'>
                      Client: {milestone.client}
                    </p>
                  )}
                </div>
              </div>

              <button
                type='button'
                onClick={onClose}
                aria-label='Close details'
                className='w-8 h-8 rounded-full bg-white/[0.07] hover:bg-white/20 border border-white/15 text-white/90 text-xs flex items-center justify-center flex-shrink-0 cursor-pointer transition-colors'
              >
                ✕
              </button>
            </div>

            {/* Scrollable Body Content */}
            <div className='flex-1 min-h-0 overflow-y-auto px-5 sm:px-7 py-5'>
              {milestone.points?.length > 0 && (
                <ul className='space-y-3'>
                  {milestone.points.map((point, idx) => (
                    <li
                      key={`modal-pt-${idx}`}
                      className='flex items-start gap-3 text-secondary/95 text-[13.5px] sm:text-[14.5px] leading-relaxed'
                    >
                      <span
                        style={{ backgroundColor: milestone.dotColor }}
                        className='mt-[8px] w-1.5 h-1.5 rounded-full flex-shrink-0'
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Fixed Footer */}
            <div className='flex-shrink-0 px-5 sm:px-7 py-4 border-t border-white/10 bg-[#0b081b]/70 flex items-center justify-between gap-3'>
              <button
                type='button'
                disabled={activeIndex <= 0}
                onClick={() => onSelect(activeIndex - 1)}
                className='px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/15 disabled:opacity-30 disabled:pointer-events-none border border-white/10 text-xs font-semibold text-white cursor-pointer transition-colors'
              >
                ← Previous
              </button>
              <span className='text-[11px] font-semibold text-secondary/75 tabular-nums'>
                {activeIndex + 1} / {milestones.length}
              </span>
              <button
                type='button'
                disabled={activeIndex >= milestones.length - 1}
                onClick={() => onSelect(activeIndex + 1)}
                className='px-3.5 py-1.5 rounded-full bg-[#915eff]/20 hover:bg-[#915eff] disabled:opacity-30 disabled:pointer-events-none border border-[#915eff]/40 text-xs font-semibold text-white cursor-pointer transition-colors'
              >
                Next →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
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
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [geometry, setGeometry] = useState({
    width: 300,
    height: 460,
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
      const centerY =
        getOffsetTopRelativeTo(anchor, containerEl) + anchor.offsetHeight / 2;
      const x = desktopNow
        ? idx === 0
          ? width * 0.62
          : idx % 2 === 1
            ? width * 0.5
            : width * 0.64
        : idx === 0
          ? 28
          : idx % 2 === 1
            ? 18
            : 26;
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
    const startY = vh * 0.82;
    const endY = vh * 0.72 - rect.height;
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

  useEffect(() => {
    const onScroll = () => computeProgress();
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
      {/* Subtle architectural graph-paper grid backdrop */}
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
        <p className='mt-2.5 text-secondary/80 text-sm'>
          Click any milestone to read full details.
        </p>
      </motion.div>

      <div
        ref={timelineRef}
        className='relative mt-10 sm:mt-14 grid grid-cols-[44px_minmax(0,1fr)] md:grid-cols-[minmax(260px,40%)_minmax(0,1fr)] gap-2.5 md:gap-8 lg:gap-10 w-full min-w-0'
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

              <path
                d={geometry.d}
                fill='none'
                stroke='rgba(145, 94, 255, 0.16)'
                strokeWidth={isDesktop ? 2 : 1.75}
                strokeLinecap='round'
              />
              <path
                ref={glowPathRef}
                d={geometry.d}
                fill='none'
                stroke='url(#journey-curve-grad)'
                strokeWidth={isDesktop ? 10 : 7}
                strokeOpacity={0.18}
                strokeLinecap='round'
              />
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

        {/* Uniform compact heading cards — click any card or "Read more" for modal */}
        <div className='min-w-0 flex flex-col gap-6 sm:gap-8 md:gap-12 py-3'>
          {milestones.map((milestone, idx) => {
            const trigger =
              geometry.nodeFractions[idx] ??
              (idx + 1) / Math.max(milestones.length, 1);
            return (
              <MilestoneCard
                key={`card-${milestone.year}-${idx}`}
                milestone={milestone}
                progress={smoothProgress}
                trigger={trigger}
                setAnchorRef={setAnchorRef(idx)}
                onOpen={() => setSelectedIdx(idx)}
              />
            );
          })}
        </div>
      </div>

      <MilestoneModal
        milestones={milestones}
        activeIndex={selectedIdx}
        onClose={() => setSelectedIdx(null)}
        onSelect={setSelectedIdx}
      />
    </div>
  );
};

export default SectionWrapper(Experience, "work");

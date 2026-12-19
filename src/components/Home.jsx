import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  siteInfo,
  profileInfo,
  socialLinks,
} from "../constants";

const getGreetingInfo = () => {
  const now = new Date();
  const hour = now.getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const dateStr = now.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
  const timeStr = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return { greeting, dateStr, timeStr };
};

const QUICK_RAIL = [
  {
    id: "about",
    label: "About",
    href: "#about",
    bg: "linear-gradient(145deg, #5b54f0 0%, #2563eb 100%)",
    glow: "rgba(79, 70, 229, 0.45)",
    orbitPos: "top-[24%] left-3 sm:top-[22%] sm:left-[10%] lg:top-[19%] lg:left-[14%] xl:left-[18%]",
    floatDelay: 0,
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.9' strokeLinecap='round' strokeLinejoin='round' className='w-5 h-5 text-white'>
        <circle cx='12' cy='8' r='4' />
        <path d='M4 20c0-4 3.6-7 8-7s8 3 8 7' />
      </svg>
    ),
  },
  {
    id: "work",
    label: "Experience",
    href: "#work",
    bg: "linear-gradient(145deg, #a855f7 0%, #7c3aed 100%)",
    glow: "rgba(147, 51, 234, 0.45)",
    orbitPos: "top-[42%] left-2 sm:top-[38%] sm:left-[5%] lg:top-[32%] lg:left-[6%] xl:left-[10%]",
    floatDelay: 0.35,
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.9' strokeLinecap='round' strokeLinejoin='round' className='w-5 h-5 text-white'>
        <rect x='3' y='7' width='18' height='13' rx='2' />
        <path d='M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' />
      </svg>
    ),
  },
  /* Hidden while Projects section is temporarily disabled
  {
    id: "projects",
    label: "Projects",
    href: "#projects",
    bg: "rgba(18, 15, 42, 0.85)",
    border: "1px solid rgba(255, 255, 255, 0.16)",
    glow: "rgba(0, 206, 168, 0.3)",
    orbitPos: "top-[60%] left-3 sm:top-[55%] sm:left-[5%] lg:top-[47%] lg:left-[3%] xl:left-[7%]",
    floatDelay: 0.7,
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='#00cea8' strokeWidth='1.9' strokeLinecap='round' strokeLinejoin='round' className='w-5 h-5'>
        <rect x='3' y='3' width='7' height='7' rx='1.5' />
        <rect x='14' y='3' width='7' height='7' rx='1.5' />
        <rect x='3' y='14' width='7' height='7' rx='1.5' />
        <rect x='14' y='14' width='7' height='7' rx='1.5' />
      </svg>
    ),
  },
  */
  {
    id: "tech",
    label: "Skills",
    href: "#tech",
    bg: "rgba(18, 15, 42, 0.85)",
    border: "1px solid rgba(255, 255, 255, 0.16)",
    glow: "rgba(56, 189, 248, 0.28)",
    orbitPos: "top-[28%] right-3 sm:top-[28%] sm:right-[10%] lg:right-auto lg:top-[62%] lg:left-[6%] xl:left-[10%]",
    floatDelay: 1.05,
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='#38bdf8' strokeWidth='1.9' strokeLinecap='round' strokeLinejoin='round' className='w-5 h-5'>
        <polyline points='16 18 22 12 16 6' />
        <polyline points='8 6 2 12 8 18' />
      </svg>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    href: "#contact",
    bg: "rgba(255, 255, 255, 0.09)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    glow: "rgba(244, 114, 182, 0.24)",
    orbitPos: "top-[46%] right-2 sm:top-[46%] sm:right-[5%] lg:right-auto lg:top-[76%] lg:left-[14%] xl:left-[18%]",
    floatDelay: 1.4,
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='#f472b6' strokeWidth='1.9' strokeLinecap='round' strokeLinejoin='round' className='w-5 h-5'>
        <rect x='3' y='5' width='18' height='14' rx='2' />
        <path d='m3 7 9 6 9-6' />
      </svg>
    ),
  },
  {
    id: "resume",
    label: "Resume",
    href: siteInfo.resumePath,
    bg: "rgba(255, 255, 255, 0.09)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    glow: "rgba(196, 181, 253, 0.25)",
    orbitPos: "top-[64%] right-3 sm:top-[64%] sm:right-[8%] lg:right-auto lg:top-[83%] lg:left-[25%] xl:left-[28%]",
    floatDelay: 1.75,
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='#c4b5fd' strokeWidth='1.9' strokeLinecap='round' strokeLinejoin='round' className='w-5 h-5'>
        <path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
        <polyline points='14 2 14 8 20 8' />
        <line x1='8' y1='13' x2='16' y2='13' />
        <line x1='8' y1='17' x2='13' y2='17' />
      </svg>
    ),
  },
];

const SOCIAL_META = {
  github: {
    handle: "@safwankajas",
    accent: "#e2e8f0",
    bg: "rgba(255,255,255,0.08)",
    icon: (
      <svg viewBox='0 0 24 24' fill='currentColor' className='w-4 h-4'>
        <path d='M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z' />
      </svg>
    ),
  },
  linkedin: {
    handle: "in/safwankajas",
    accent: "#38bdf8",
    bg: "rgba(14,165,233,0.16)",
    icon: (
      <svg viewBox='0 0 24 24' fill='currentColor' className='w-4 h-4'>
        <path d='M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z' />
      </svg>
    ),
  },
  instagram: {
    handle: "@safwankajas",
    accent: "#f472b6",
    bg: "linear-gradient(135deg, rgba(236,72,153,0.22), rgba(145,94,255,0.22))",
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='w-4 h-4'>
        <rect x='3' y='3' width='18' height='18' rx='5' />
        <circle cx='12' cy='12' r='4' />
        <circle cx='17.5' cy='6.5' r='1' fill='currentColor' stroke='none' />
      </svg>
    ),
  },
};

const GLASS_CARD =
  "rounded-2xl bg-[#915eff]/[0.06] backdrop-blur-md border border-[#915eff]/22 shadow-[0_16px_40px_rgba(5,8,22,0.35),inset_0_1px_0_rgba(196,181,253,0.18)]";

const Home = () => {
  const heroRef = useRef(null);
  const [clockInfo, setClockInfo] = useState(getGreetingInfo);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setClockInfo(getGreetingInfo()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  const leftColX = useTransform(smooth, [0, 1], [0, -48]);
  const rightColX = useTransform(smooth, [0, 1], [0, 48]);
  const colsY = useTransform(smooth, [0, 1], [0, -32]);
  const circleScale = useTransform(smooth, [0, 1], [1, 1.12]);
  const circleOpacity = useTransform(smooth, [0, 0.9], [1, 0.35]);
  const hintOpacity = useTransform(smooth, [0, 0.12], [1, 0]);
  const mobileTopY = useTransform(smooth, [0, 0.6], [0, -28]);
  const mobileOpacity = useTransform(smooth, [0, 0.55], [1, 0]);
  const mobileLeftX = useTransform(smooth, [0, 0.6], [0, -36]);
  const mobileRightX = useTransform(smooth, [0, 0.6], [0, 36]);
  const mobileBottomY = useTransform(smooth, [0, 0.6], [0, -40]);

  return (
    <section
      ref={heroRef}
      className='relative w-full h-[100svh] mx-auto overflow-hidden'
    >
      {/* Ambient studio halo glow */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 z-0'
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(145, 94, 255, 0.24) 0%, rgba(0, 206, 168, 0.06) 36%, rgba(5, 8, 22, 0) 68%)",
        }}
      />

      {/* Minimal top status bar (desktop lg+ only; mobile uses poster-card header) */}
      <div className='hidden lg:flex pointer-events-none select-none absolute top-6 inset-x-0 z-[18] max-w-[1440px] mx-auto px-12 items-center justify-between text-xs text-secondary/90 tracking-wide'>
        <div className='flex items-center gap-1.5'>
          <span className='font-semibold text-white/95'>{clockInfo.greeting}</span>
          <span className='opacity-55'>· {clockInfo.dateStr}</span>
        </div>
        <div className='flex items-center gap-3'>
          <span className='inline-flex items-center gap-1.5 opacity-80'>
            <span className='inline-block w-1.5 h-1.5 rounded-full bg-[#00cea8] animate-pulse' />
            {profileInfo.location.city}, {profileInfo.location.country}
          </span>
          <span className='tabular-nums font-semibold text-white/90 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md'>
            {clockInfo.timeStr}
          </span>
        </div>
      </div>

      {/* MOBILE POSTER-CARD FRAME (inspired by luxury editorial poster ref) */}
      <div
        aria-hidden='true'
        className='lg:hidden pointer-events-none absolute inset-x-3 top-3 bottom-3 z-0 rounded-[32px] overflow-hidden border border-[#915eff]/25 bg-[#915eff]/[0.05] shadow-[0_24px_60px_rgba(5,8,22,0.55),inset_0_1px_0_rgba(196,181,253,0.22)]'
      >
        {/* Top atmospheric glow behind giant display word */}
        <div
          className='absolute inset-0'
          style={{
            background:
              "radial-gradient(ellipse at 50% 24%, rgba(145, 94, 255, 0.34) 0%, rgba(0, 206, 168, 0.08) 42%, rgba(5, 8, 22, 0.15) 75%)",
          }}
        />
        {/* Bold pixel-arcade stacked SVG poster (KAJ / AS) behind the 3D avatar */}
        <div
          aria-hidden='true'
          className='absolute inset-x-2 top-12 bottom-[28%] flex flex-col justify-between gap-2 select-none overflow-hidden'
        >
          <svg
            viewBox='0 0 100 100'
            preserveAspectRatio='none'
            className='w-full flex-1'
          >
            <text
              x='50'
              y='90'
              textAnchor='middle'
              textLength='98'
              lengthAdjust='spacingAndGlyphs'
              fill='rgba(145, 94, 255, 0.92)'
              fontFamily="'Pixelify Sans', monospace"
              fontWeight='700'
              fontSize='116'
            >
              {siteInfo.lastName.slice(0, 3).toUpperCase()}
            </text>
          </svg>
          <svg
            viewBox='0 0 100 100'
            preserveAspectRatio='none'
            className='w-full flex-1'
          >
            <text
              x='50'
              y='90'
              textAnchor='middle'
              textLength='98'
              lengthAdjust='spacingAndGlyphs'
              fill='rgba(167, 139, 250, 0.88)'
              fontFamily="'Pixelify Sans', monospace"
              fontWeight='700'
              fontSize='116'
            >
              {siteInfo.lastName.slice(3).toUpperCase()}
            </text>
          </svg>
        </div>
      </div>

      {/* Centered concentric studio halo stage (desktop lg+ only) */}
      <motion.div
        aria-hidden='true'
        style={{ scale: circleScale, opacity: circleOpacity }}
        className='hidden lg:flex pointer-events-none absolute inset-0 z-0 items-center justify-center pt-6'
      >
        <div className='relative w-[290px] h-[290px] xs:w-[320px] xs:h-[320px] sm:w-[420px] sm:h-[420px] lg:w-[490px] lg:h-[490px] rounded-full bg-[#915eff]/[0.04] backdrop-blur-[2px] border border-[#915eff]/22 shadow-[0_0_95px_rgba(145,94,255,0.2)]'>
          <div className='absolute -inset-5 sm:-inset-9 rounded-full border border-[#915eff]/15' />
          <div className='absolute inset-4 rounded-full border border-white/[0.07]' />
          <div
            className='absolute -inset-[1px] rounded-full animate-[spin_28s_linear_infinite]'
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, rgba(145, 94, 255, 0.65) 42deg, rgba(0, 206, 168, 0.4) 72deg, transparent 112deg, transparent 360deg)",
              WebkitMask:
                "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px))",
            }}
          />
          <div className='absolute -bottom-5 left-1/2 -translate-x-1/2 w-[58%] h-7 rounded-full bg-[#915eff]/25 blur-xl' />
        </div>
      </motion.div>

      {/* Live interactive 3D Avatar is mounted as a persistent fixed stage in App.jsx
          so it smoothly zooms into a half-body portrait when scrolling into Overview */}

      {/* DESKTOP / TABLET Overlay (lg+: curved floating badges around left of avatar, modular boxes right) */}
      <div className='pointer-events-none absolute inset-0 z-[15] max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-end'>
        {/* Curved floating squircle icon badges surrounding the 3D avatar (desktop lg+ only) */}
        <nav
          aria-label='Portfolio quick navigation'
          className='hidden lg:block pointer-events-none absolute inset-0'
        >
          {QUICK_RAIL.map((item, idx) => (
            <motion.div
              key={`lg-${item.id}`}
              initial={{ opacity: 0, scale: 0.78 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.55,
                delay: 0.07 * idx,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ x: leftColX, y: colsY }}
              className={`hidden lg:block absolute pointer-events-auto ${item.orbitPos}`}
            >
              <motion.a
                href={item.href}
                aria-label={item.label}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: item.floatDelay,
                }}
                className='flex flex-col items-center gap-1.5 group'
              >
                <span
                  data-cursor-snap=''
                  className='w-12 h-12 xl:w-[54px] xl:h-[54px] rounded-[16px] flex items-center justify-center backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1'
                  style={{
                    background: item.bg,
                    border: item.border || "1px solid rgba(255,255,255,0.16)",
                    boxShadow: `0 12px 28px ${item.glow}, inset 0 1px 0 rgba(255,255,255,0.22)`,
                  }}
                >
                  {item.icon}
                </span>
                <span className='text-[10.5px] font-medium text-secondary/85 group-hover:text-white transition-colors tracking-wide'>
                  {item.label}
                </span>
              </motion.a>
            </motion.div>
          ))}
        </nav>

        {/* RIGHT: Modular floating separate glass boxes */}
        <motion.div
          style={{ x: rightColX, y: colsY }}
          className='pointer-events-auto hidden lg:flex flex-col gap-3 w-[275px] xl:w-[305px]'
        >
          {/* Box 1: Greeting */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`p-5 ${GLASS_CARD}`}
          >
            <p className='text-[10px] font-bold uppercase tracking-[0.22em] text-[#00cea8] mb-1.5'>
              Developer DNA
            </p>
            <h1 className='text-white font-black text-[28px] xl:text-[32px] leading-[1.06] tracking-[-0.03em]'>
              <span className='font-medium text-white/85'>Hello, </span>
              <span className='bg-gradient-to-r from-[#915eff] to-[#c4b5fd] bg-clip-text text-transparent'>
                {siteInfo.shortName}
              </span>
            </h1>
            <p className='mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-medium text-secondary'>
              <span className='inline-block w-1.5 h-1.5 rounded-full bg-[#00cea8] animate-pulse' />
              {profileInfo.jobTitle}
            </p>
          </motion.div>

          {/* Box 2: Single glass box with divided social icons */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`grid grid-cols-3 divide-x divide-white/10 overflow-hidden ${GLASS_CARD}`}
          >
            {socialLinks.map((social) => {
              const meta = SOCIAL_META[social.id];
              if (!meta) return null;
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={social.label}
                  title={social.label}
                  className='py-3.5 flex items-center justify-center hover:bg-white/[0.06] transition-colors group'
                  style={{ color: meta.accent }}
                >
                  <span className='block scale-125 transition-transform group-hover:scale-[1.4]'>
                    {meta.icon}
                  </span>
                </a>
              );
            })}
          </motion.div>

          {/* Box 3: Concise bio card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={`px-5 py-4 ${GLASS_CARD}`}
          >
            <p className='text-secondary/90 text-[12px] leading-relaxed'>
              {profileInfo.heroTagline}. Building fast, interactive products with React, Node.js, and Three.js.
            </p>
          </motion.div>

          {/* Box 4: Standalone action buttons */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className='flex items-center gap-2.5'
          >
            <a
              href='#work'
              className='flex-1 text-center py-2.5 px-4 rounded-2xl bg-[#915eff] hover:bg-[#7c4dff] text-white text-xs font-semibold transition-all shadow-[0_10px_26px_rgba(145,94,255,0.4)] hover:-translate-y-0.5'
            >
              Explore Work
            </a>
            <a
              href={siteInfo.resumePath}
              className={`py-2.5 px-5 rounded-2xl text-white text-xs font-semibold transition-all hover:border-white/25 hover:-translate-y-0.5 ${GLASS_CARD}`}
            >
              Resume
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* MOBILE POSTER-CARD BOTTOM SCRIM (z-[14] sits in front of the Home-only 3D avatar
          so its lower legs dissolve smoothly behind the Safwan Kajas text & controls) */}
      <div
        aria-hidden='true'
        className='lg:hidden pointer-events-none absolute inset-x-0 bottom-0 h-[44%] z-[14] bg-gradient-to-t from-[#050816] via-[#050816]/85 to-transparent'
      />

      {/* Mobile magazine-style 3-part top header strip inside poster card */}
      <motion.div
        style={{ y: mobileTopY, opacity: mobileOpacity }}
        className='lg:hidden pointer-events-none select-none absolute top-6 inset-x-7 z-[16] flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white/75 will-change-transform'
      >
        <span>VOL.01</span>
        <span className='text-[#c4b5fd]'>{siteInfo.shortName}</span>
        <span className='tabular-nums'>{clockInfo.timeStr}</span>
      </motion.div>

      {/* Mobile poster-card bottom content (drifts & fades smoothly on scroll) */}
      <div className='lg:hidden pointer-events-auto absolute inset-x-3 bottom-3 z-[16] p-6 pb-7 flex items-end justify-between gap-4'>
        <motion.div
          style={{ x: mobileLeftX, y: mobileBottomY, opacity: mobileOpacity }}
          className='min-w-0 drop-shadow-[0_4px_18px_rgba(5,8,22,0.95)] will-change-transform'
        >
          <p className='text-white font-bold text-[28px] xs:text-[32px] leading-[1.08] tracking-[-0.02em]'>
            {siteInfo.name}
          </p>
          <p className='mt-1.5 text-white/75 text-[12.5px] leading-[1.45] max-w-[230px]'>
            {profileInfo.jobTitle} · Building 3D visuals, user interfaces &amp; web apps.
          </p>
          <div className='mt-3.5 inline-flex items-center divide-x divide-white/15 rounded-xl bg-[#915eff]/[0.08] border border-[#915eff]/25 backdrop-blur-md overflow-hidden'>
            {socialLinks.map((social) => {
              const meta = SOCIAL_META[social.id];
              if (!meta) return null;
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={social.label}
                  className='px-3.5 py-2 flex items-center justify-center active:bg-white/10 transition-colors'
                  style={{ color: meta.accent }}
                >
                  {meta.icon}
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Interactive quick-menu button (toggles About / Experience / Projects / Skills / Contact / Resume) */}
        <motion.div
          style={{ x: mobileRightX, y: mobileBottomY, opacity: mobileOpacity }}
          className='relative flex-shrink-0 will-change-transform'
        >
          <AnimatePresence>
            {mobileMenuOpen && (
              <>
                {/* Tap-outside backdrop to close */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className='fixed inset-0 z-10'
                />
                {/* Pop-up glass menu */}
                <motion.nav
                  aria-label='Mobile quick navigation'
                  initial={{ opacity: 0, y: 12, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.94 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className='absolute bottom-16 right-0 z-20 w-[196px] p-2 rounded-2xl bg-[#0e0b22]/90 backdrop-blur-xl border border-[#915eff]/30 shadow-[0_20px_50px_rgba(5,8,22,0.75),inset_0_1px_0_rgba(196,181,253,0.2)] flex flex-col gap-1'
                >
                  {QUICK_RAIL.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className='flex items-center gap-3 px-2.5 py-2 rounded-xl text-white/90 hover:bg-white/10 active:bg-white/15 transition-colors'
                    >
                      <span
                        className='w-8 h-8 rounded-[10px] flex items-center justify-center flex-shrink-0 scale-90'
                        style={{
                          background: item.bg,
                          border: item.border || "1px solid rgba(255,255,255,0.16)",
                        }}
                      >
                        {item.icon}
                      </span>
                      <span className='text-[13px] font-medium tracking-wide'>
                        {item.label}
                      </span>
                    </a>
                  ))}
                </motion.nav>
              </>
            )}
          </AnimatePresence>

          <button
            type='button'
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className='relative z-20 w-12 h-12 rounded-full bg-white/90 text-[#050816] flex items-center justify-center shadow-[0_10px_28px_rgba(145,94,255,0.45)] active:scale-90 transition-transform cursor-pointer'
          >
            <svg
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2.2'
              strokeLinecap='round'
              strokeLinejoin='round'
              className={`w-5 h-5 transition-transform duration-200 ${
                mobileMenuOpen ? "rotate-90" : ""
              }`}
            >
              {mobileMenuOpen ? (
                <>
                  <line x1='6' y1='6' x2='18' y2='18' />
                  <line x1='18' y1='6' x2='6' y2='18' />
                </>
              ) : (
                <>
                  <rect x='4' y='4' width='6.5' height='6.5' rx='1.8' />
                  <rect x='13.5' y='4' width='6.5' height='6.5' rx='1.8' />
                  <rect x='4' y='13.5' width='6.5' height='6.5' rx='1.8' />
                  <rect x='13.5' y='13.5' width='6.5' height='6.5' rx='1.8' />
                </>
              )}
            </svg>
          </button>
        </motion.div>
      </div>

      {/* Desktop bottom center subtle hint */}
      <motion.div
        aria-hidden='true'
        style={{ opacity: hintOpacity }}
        className='hidden lg:flex pointer-events-none select-none absolute bottom-5 inset-x-0 z-[15] justify-center'
      >
        <div className='flex items-center gap-2 text-[10.5px] uppercase tracking-[0.22em] text-secondary/65'>
          <span>Drag avatar to rotate</span>
          <span className='text-[#915eff]'>•</span>
          <span>Scroll down</span>
        </div>
      </motion.div>
    </section>
  );
};

export default Home;

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  siteInfo,
  profileInfo,
  socialLinks,
} from "../constants";
import SkeletonImg from "./SkeletonImg";
import { ArrowUpRight, ArrowRight } from "./ArrowIcon";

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
    glow: "rgba(99, 102, 241, 0.48)",
    orbitPos: "top-[24%] left-3 sm:top-[22%] sm:left-[10%] lg:top-[16%] lg:left-[17%] xl:left-[20%]",
    floatDelay: 0,
    iconSrc: "/icons/about.png",
  },
  {
    id: "work",
    label: "Experience",
    href: "#work",
    glow: "rgba(168, 85, 247, 0.48)",
    orbitPos: "top-[42%] left-2 sm:top-[38%] sm:left-[5%] lg:top-[32%] lg:left-[8.5%] xl:left-[11.5%]",
    floatDelay: 0.35,
    iconSrc: "/icons/experience.png",
  },
  {
    id: "tech",
    label: "Skills",
    href: "#tech",
    glow: "rgba(251, 146, 60, 0.42)",
    orbitPos: "top-[28%] right-3 sm:top-[28%] sm:right-[10%] lg:right-auto lg:top-[48%] lg:left-[5%] xl:left-[8%]",
    floatDelay: 0.7,
    iconSrc: "/icons/skills.png",
  },
  {
    id: "contact",
    label: "Contact",
    href: "#contact",
    glow: "rgba(244, 114, 182, 0.48)",
    orbitPos: "top-[46%] right-2 sm:top-[46%] sm:right-[5%] lg:right-auto lg:top-[64%] lg:left-[8.5%] xl:left-[11.5%]",
    floatDelay: 1.05,
    iconSrc: "/icons/contact.png",
  },
  {
    id: "resume",
    label: "Resume",
    href: siteInfo.resumePath,
    glow: "rgba(45, 212, 191, 0.44)",
    orbitPos: "top-[64%] right-3 sm:top-[64%] sm:right-[8%] lg:right-auto lg:top-[79.5%] lg:left-[17%] xl:left-[20%]",
    floatDelay: 1.4,
    iconSrc: "/icons/resume.png",
  },
];

const SOCIAL_META = {
  github: {
    handle: "@safwankajas",
    iconSrc: "/icons/github.png",
  },
  linkedin: {
    handle: "in/safwankajas",
    iconSrc: "/icons/linkedin.png",
  },
  instagram: {
    handle: "@safwankajas",
    iconSrc: "/icons/instagram.png",
  },
};

const AVATAR_ROSTER = [
  { file: "a.glb", label: "Gray Hoodie", thumb: "/icons/avatars/a.png" },
  { file: "b.glb", label: "Holo White", thumb: "/icons/avatars/b.png" },
  { file: "c.glb", label: "Holo Black", thumb: "/icons/avatars/c.png" },
  { file: "d.glb", label: "Resort Shirt", thumb: "/icons/avatars/d.png" },
  { file: "e.glb", label: "Zip Jacket", thumb: "/icons/avatars/e.png" },
  { file: "f.glb", label: "Slate Crew", thumb: "/icons/avatars/f.png" },
  { file: "g.glb", label: "Classic White", thumb: "/icons/avatars/g.png" },
  { file: "h.glb", label: "Plum Hoodie", thumb: "/icons/avatars/h.png" },
  { file: "i.glb", label: "Cyber Puffer", thumb: "/icons/avatars/i.png" },
];

const GLASS_CARD =
  "rounded-2xl bg-[#915eff]/[0.06] backdrop-blur-md border border-[#915eff]/22 shadow-[0_16px_40px_rgba(5,8,22,0.35),inset_0_1px_0_rgba(196,181,253,0.18)]";

const Home = () => {
  const heroRef = useRef(null);
  const [clockInfo, setClockInfo] = useState(getGreetingInfo);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileLookOpen, setMobileLookOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState(() => {
    const idx = Math.floor(new Date().getHours() / (24 / AVATAR_ROSTER.length));
    return AVATAR_ROSTER[idx]?.file || "a.glb";
  });

  useEffect(() => {
    const id = window.setInterval(() => setClockInfo(getGreetingInfo()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onModelChanged = (e) => {
      if (e?.detail) setSelectedModel(e.detail);
    };
    window.addEventListener("avatar-model-changed", onModelChanged);
    return () => window.removeEventListener("avatar-model-changed", onModelChanged);
  }, []);

  const selectAvatarModel = (file) => {
    setSelectedModel(file);
    window.dispatchEvent(new CustomEvent("select-avatar-model", { detail: file }));
  };

  const stepAvatarModel = (dir) => {
    const curIdx = AVATAR_ROSTER.findIndex((m) => m.file === selectedModel);
    const nextIdx =
      ((curIdx === -1 ? 0 : curIdx) + dir + AVATAR_ROSTER.length) %
      AVATAR_ROSTER.length;
    selectAvatarModel(AVATAR_ROSTER[nextIdx].file);
  };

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

      {/* Centered concentric studio halo stage + giant Hero name behind 3D avatar (desktop lg+ only) */}
      <motion.div
        aria-hidden='true'
        style={{ scale: circleScale, opacity: circleOpacity }}
        className='hidden lg:flex pointer-events-none select-none absolute inset-0 z-0 items-center justify-center pt-6'
      >
        {/* Giant bold Hero-Select display name directly behind the live 3D character */}
        <p className='absolute inset-x-0 top-[47%] -translate-y-1/2 text-center font-black tracking-[-0.04em] leading-none whitespace-nowrap text-[clamp(76px,10.5vw,164px)] text-white/[0.16] drop-shadow-[0_0_60px_rgba(145,94,255,0.22)]'>
          {siteInfo.name}
        </p>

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
                  className='relative w-[68px] h-[68px] xl:w-[76px] xl:h-[76px] rounded-[22px] flex items-center justify-center transition-transform duration-300 group-hover:scale-115 group-hover:-translate-y-1.5'
                >
                  {/* Soft ambient colored halo behind floating 3D clay sculpture */}
                  <span
                    aria-hidden='true'
                    className='pointer-events-none absolute inset-1.5 rounded-full blur-xl opacity-55 group-hover:opacity-90 transition-opacity duration-300'
                    style={{ backgroundColor: item.glow }}
                  />
                  <SkeletonImg
                    src={item.iconSrc}
                    alt={item.label}
                    width={76}
                    height={76}
                    wrapperClassName='relative z-10 w-full h-full'
                    skeletonClassName='rounded-[22px]'
                    className='w-full h-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)] select-none'
                  />
                </span>
                <span className='text-[11px] font-semibold text-white/85 group-hover:text-white transition-colors tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]'>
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
                  className='py-2.5 flex items-center justify-center hover:bg-white/[0.06] transition-colors group'
                >
                  <SkeletonImg
                    src={meta.iconSrc}
                    width={32}
                    height={32}
                    wrapperClassName='w-8 h-8'
                    skeletonClassName='rounded-xl'
                    className='w-8 h-8 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-115'
                  />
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
              className='btn-3d btn-3d-violet flex-1 py-3 px-4 text-xs'
            >
              Explore Work
              <span className='btn-3d-icon' aria-hidden='true'><ArrowRight /></span>
            </a>
            <a
              href={siteInfo.resumePath}
              className='btn-3d btn-3d-dark py-3 px-4 text-xs'
            >
              Resume
              <span className='btn-3d-icon' aria-hidden='true'><ArrowUpRight /></span>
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
      <div className='lg:hidden pointer-events-auto absolute inset-x-3 bottom-3 z-[16] px-5 pt-4 pb-6 flex items-end justify-between gap-4'>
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
                  className='px-3 py-1.5 flex items-center justify-center active:bg-white/10 transition-colors'
                >
                  <SkeletonImg
                    src={meta.iconSrc}
                    width={24}
                    height={24}
                    wrapperClassName='w-6 h-6'
                    skeletonClassName='rounded-lg'
                    className='w-6 h-6 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]'
                  />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Right mobile controls: compact current-character picker + 3D menu button */}
        <motion.div
          style={{ x: mobileRightX, y: mobileBottomY, opacity: mobileOpacity }}
          className='relative flex-shrink-0 flex flex-col items-center gap-3 will-change-transform'
        >
          {/* Current character circular button — click to expand all 9 looks */}
          <div className='relative'>
            <AnimatePresence>
              {mobileLookOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setMobileLookOpen(false)}
                    className='fixed inset-0 z-10'
                  />
                  <motion.div
                    aria-label='Choose character look'
                    initial={{ opacity: 0, y: 12, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.94 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className='absolute bottom-14 right-0 z-20 w-[238px] p-3 rounded-2xl bg-[#0e0b22]/95 backdrop-blur-xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.16)]'
                  >
                    <div className='flex items-center justify-between mb-2.5 px-0.5'>
                      <span className='text-[10px] font-bold uppercase tracking-[0.2em] text-secondary/80'>
                        Choose Look
                      </span>
                      <button
                        type='button'
                        onClick={() => setMobileLookOpen(false)}
                        aria-label='Close look picker'
                        className='w-6 h-6 rounded-full bg-white/10 text-white/85 text-[10px] flex items-center justify-center'
                      >
                        ✕
                      </button>
                    </div>
                    <div className='grid grid-cols-3 gap-2'>
                      {AVATAR_ROSTER.map((item) => {
                        const isActive = item.file === selectedModel;
                        return (
                          <button
                            key={`mob-grid-${item.file}`}
                            type='button'
                            onClick={() => {
                              selectAvatarModel(item.file);
                              setMobileLookOpen(false);
                            }}
                            aria-pressed={isActive}
                            className={`flex flex-col items-center gap-1 p-1.5 rounded-xl border transition-all active:scale-95 ${
                              isActive
                                ? "bg-white/12 border-white/75 shadow-[0_0_14px_rgba(167,139,250,0.45)]"
                                : "bg-white/[0.04] border-white/10"
                            }`}
                          >
                            <SkeletonImg
                              src={item.thumb}
                              alt={item.label}
                              width={48}
                              height={48}
                              wrapperClassName='w-12 h-12 rounded-full overflow-hidden'
                              skeletonClassName='rounded-full'
                              className='w-full h-full rounded-full object-cover object-top'
                            />
                            <span className='text-[9px] font-semibold text-white/90 truncate max-w-full leading-none'>
                              {item.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <button
              type='button'
              onClick={() => {
                setMobileMenuOpen(false);
                setMobileLookOpen((prev) => !prev);
              }}
              aria-label={mobileLookOpen ? "Close character picker" : "Change character look"}
              aria-expanded={mobileLookOpen}
              className='relative z-20 w-12 h-12 rounded-full ring-2 ring-white/85 shadow-[0_8px_22px_rgba(145,94,255,0.45)] active:scale-90 transition-transform cursor-pointer'
            >
              <SkeletonImg
                src={
                  AVATAR_ROSTER.find((m) => m.file === selectedModel)?.thumb ||
                  "/icons/avatars/a.png"
                }
                alt='Current look'
                width={48}
                height={48}
                wrapperClassName='w-full h-full rounded-full overflow-hidden'
                skeletonClassName='rounded-full'
                className='w-full h-full rounded-full object-cover object-top'
              />
              <span
                aria-hidden='true'
                className='absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-white text-[#050816] text-[9px] font-black flex items-center justify-center shadow'
              >
                {mobileLookOpen ? "✕" : "+"}
              </span>
            </button>
          </div>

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
                      <SkeletonImg
                        src={item.iconSrc}
                        width={32}
                        height={32}
                        wrapperClassName='w-8 h-8 flex-shrink-0'
                        skeletonClassName='rounded-xl'
                        className='w-8 h-8 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]'
                      />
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
            onClick={() => {
              setMobileLookOpen(false);
              setMobileMenuOpen((prev) => !prev);
            }}
            className='relative z-20 w-14 h-14 rounded-2xl flex items-center justify-center active:scale-90 transition-transform cursor-pointer'
          >
            {mobileMenuOpen ? (
              <span className='w-12 h-12 rounded-full bg-white/95 text-[#050816] flex items-center justify-center shadow-[0_10px_28px_rgba(145,94,255,0.45)]'>
                <svg
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2.4'
                  strokeLinecap='round'
                  className='w-5 h-5'
                >
                  <line x1='6' y1='6' x2='18' y2='18' />
                  <line x1='18' y1='6' x2='6' y2='18' />
                </svg>
              </span>
            ) : (
              <SkeletonImg
                src='/icons/menu.png'
                alt='Menu'
                width={56}
                height={56}
                wrapperClassName='w-14 h-14'
                skeletonClassName='rounded-2xl'
                className='w-14 h-14 object-contain drop-shadow-[0_10px_22px_rgba(145,94,255,0.45)]'
              />
            )}
          </button>
        </motion.div>
      </div>

      {/* Desktop Hero Character / Outfit Selector Dock with real 3D portrait thumbnails */}
      <motion.div
        style={{ opacity: hintOpacity }}
        className='hidden lg:flex pointer-events-auto absolute bottom-5 inset-x-0 z-[16] flex-col items-center gap-2.5'
      >
        <div className='flex items-center gap-2 px-2.5 py-2 rounded-full bg-[#090a1a]/62 backdrop-blur-xl border border-white/14 shadow-[0_18px_44px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.16)]'>
          <button
            type='button'
            onClick={() => stepAvatarModel(-1)}
            aria-label='Previous character look'
            className='w-8 h-8 rounded-full bg-white/[0.07] hover:bg-white/20 border border-white/15 text-white text-sm flex items-center justify-center cursor-pointer transition-colors flex-shrink-0'
          >
            ‹
          </button>

          <div className='flex items-center gap-2'>
            {AVATAR_ROSTER.map((item) => {
              const isActive = item.file === selectedModel;
              return (
                <button
                  key={item.file}
                  type='button'
                  data-no-cursor-snap=''
                  title={item.label}
                  onClick={() => selectAvatarModel(item.file)}
                  onMouseEnter={() =>
                    window.dispatchEvent(
                      new CustomEvent("preload-avatar-model", {
                        detail: item.file,
                      })
                    )
                  }
                  aria-label={`Select ${item.label}`}
                  aria-pressed={isActive}
                  className={`relative rounded-full cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none ${
                    isActive
                      ? "-translate-y-2.5 mx-1 w-12 h-12 ring-[2.5px] ring-white shadow-[0_0_24px_rgba(167,139,250,0.68),0_12px_24px_rgba(0,0,0,0.6)] z-10"
                      : "w-9 h-9 ring-1 ring-white/25 hover:ring-white/70 hover:-translate-y-1 opacity-75 hover:opacity-100"
                  }`}
                >
                  <SkeletonImg
                    src={item.thumb}
                    alt={item.label}
                    width={48}
                    height={48}
                    wrapperClassName='w-full h-full rounded-full overflow-hidden'
                    skeletonClassName='rounded-full'
                    className='w-full h-full rounded-full object-cover object-top select-none'
                  />
                  {isActive && (
                    <span
                      aria-hidden='true'
                      className='absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white text-[#050816] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.6)]'
                    >
                      <span className='w-1.5 h-1.5 rounded-full bg-[#7c3aed]' />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type='button'
            onClick={() => stepAvatarModel(1)}
            aria-label='Next character look'
            className='w-8 h-8 rounded-full bg-white/[0.07] hover:bg-white/20 border border-white/15 text-white text-sm flex items-center justify-center cursor-pointer transition-colors flex-shrink-0'
          >
            ›
          </button>
        </div>

        <div className='pointer-events-none select-none flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-secondary/75'>
          <span className='px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-white font-bold tracking-[0.14em]'>
            {AVATAR_ROSTER.find((m) => m.file === selectedModel)?.label || "Outfit"}
          </span>
          <span className='text-[#915eff]'>•</span>
          <span>Drag avatar to rotate</span>
        </div>
      </motion.div>
    </section>
  );
};

export default Home;

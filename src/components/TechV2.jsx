import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import MarqueePkg from "react-fast-marquee";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import { technologies, skillGroups } from "../constants";
import { styles } from "../style";
import { renderSkillIcon } from "./SkillIcon";

const Marquee = MarqueePkg?.default ?? MarqueePkg;

const FOLDER_THEMES = [
  {
    id: "violet",
    back: "linear-gradient(145deg, #4c1d95 0%, #2e1065 100%)",
    front: "linear-gradient(155deg, rgba(167, 139, 250, 0.38) 0%, rgba(124, 58, 237, 0.28) 55%, rgba(76, 29, 149, 0.42) 100%)",
    border: "rgba(196, 181, 253, 0.55)",
    glow: "rgba(145, 94, 255, 0.45)",
    accent: "#c4b5fd",
    pillBg: "rgba(145, 94, 255, 0.16)",
    pillBorder: "rgba(196, 181, 253, 0.35)",
    cardTint: "linear-gradient(160deg, #ede9fe 0%, #c4b5fd 100%)",
    tag: "#frontend",
  },
  {
    id: "emerald",
    back: "linear-gradient(145deg, #065f46 0%, #022c22 100%)",
    front: "linear-gradient(155deg, rgba(52, 211, 153, 0.34) 0%, rgba(16, 185, 129, 0.24) 55%, rgba(6, 78, 59, 0.42) 100%)",
    border: "rgba(110, 231, 183, 0.52)",
    glow: "rgba(0, 206, 168, 0.42)",
    accent: "#6ee7b7",
    pillBg: "rgba(0, 206, 168, 0.14)",
    pillBorder: "rgba(110, 231, 183, 0.34)",
    cardTint: "linear-gradient(160deg, #d1fae5 0%, #6ee7b7 100%)",
    tag: "#state-data",
  },
  {
    id: "ocean",
    back: "linear-gradient(145deg, #1e3a8a 0%, #0f172a 100%)",
    front: "linear-gradient(155deg, rgba(96, 165, 250, 0.36) 0%, rgba(37, 99, 235, 0.24) 55%, rgba(30, 58, 138, 0.44) 100%)",
    border: "rgba(147, 197, 253, 0.52)",
    glow: "rgba(56, 189, 248, 0.42)",
    accent: "#93c5fd",
    pillBg: "rgba(56, 189, 248, 0.14)",
    pillBorder: "rgba(147, 197, 253, 0.36)",
    cardTint: "linear-gradient(160deg, #dbeafe 0%, #93c5fd 100%)",
    tag: "#backend",
  },
  {
    id: "magenta",
    back: "linear-gradient(145deg, #831843 0%, #3b0764 100%)",
    front: "linear-gradient(155deg, rgba(244, 114, 182, 0.34) 0%, rgba(192, 38, 211, 0.22) 55%, rgba(88, 28, 135, 0.44) 100%)",
    border: "rgba(249, 168, 212, 0.52)",
    glow: "rgba(236, 72, 153, 0.4)",
    accent: "#f9a8d4",
    pillBg: "rgba(244, 114, 182, 0.14)",
    pillBorder: "rgba(249, 168, 212, 0.36)",
    cardTint: "linear-gradient(160deg, #fce7f3 0%, #f9a8d4 100%)",
    tag: "#devops",
  },
];

const normalize = (s = "") => s.toLowerCase().replace(/[^a-z0-9]/g, "");

// Compact sleek translucent glass folder — fits cleanly 4-across on both mobile & desktop
const GlassFolderCard = ({ group, theme, isOpen, onToggle, iconLookup }) => {
  const previewItems = group.items.slice(0, 3);
  const shortLabel =
    group.category.includes("Testing")
      ? "DevOps"
      : group.category.includes("Backend")
        ? "Backend"
        : group.category.includes("State")
          ? "State"
          : group.category;

  return (
    <motion.button
      type='button'
      onClick={onToggle}
      aria-label={`Open ${group.category} folder`}
      aria-expanded={isOpen}
      whileTap={{ scale: 0.95 }}
      style={{ perspective: "850px" }}
      className='group relative w-full pt-4 sm:pt-6 text-left focus:outline-none cursor-pointer select-none'
    >
      {/* Subtle bottom color bloom */}
      <div
        aria-hidden='true'
        style={{ background: theme.glow }}
        className={`pointer-events-none absolute inset-x-2 sm:inset-x-6 bottom-0.5 sm:bottom-1 h-7 sm:h-10 rounded-full blur-[16px] sm:blur-[22px] transition-opacity duration-500 ${
          isOpen ? "opacity-85" : "opacity-25 group-hover:opacity-60"
        }`}
      />

      <div className='relative h-[74px] sm:h-[118px] lg:h-[124px] w-full'>
        {/* Back folder plate + tab */}
        <div
          style={{ background: theme.back, borderColor: theme.border }}
          className='absolute inset-0 rounded-[12px] sm:rounded-[18px] border border-white/15 shadow-[0_10px_22px_rgba(0,0,0,0.45)]'
        >
          <span
            style={{ background: theme.back, borderColor: theme.border }}
            className='absolute -top-2 sm:-top-3 left-0 w-[44%] h-3 sm:h-5 rounded-t-[7px] sm:rounded-t-[11px] rounded-br-sm sm:rounded-br-md border-t border-l border-r border-white/15'
          />
        </div>

        {/* 3 compact peeking cards fanned inside */}
        <div className='pointer-events-none absolute inset-x-1 sm:inset-x-3 top-1 sm:top-1.5 bottom-2 sm:bottom-3 flex items-start justify-center'>
          {previewItems.map((item, i) => {
            const matchedIcon = iconLookup.get(normalize(item));
            const baseTransform =
              i === 0
                ? isOpen
                  ? "translate(-14px, -16px) rotate(-14deg)"
                  : "translate(-9px, -3px) rotate(-7deg)"
                : i === 1
                  ? isOpen
                    ? "translate(0px, -20px) rotate(0deg)"
                    : "translate(0px, -7px) rotate(0deg)"
                  : isOpen
                    ? "translate(14px, -15px) rotate(14deg)"
                    : "translate(9px, -2px) rotate(7deg)";

            return (
              <div
                key={item}
                style={{
                  background: theme.cardTint,
                  transform: baseTransform,
                  zIndex: i === 1 ? 3 : 2,
                }}
                className={`absolute top-0.5 sm:top-1 w-[34px] h-[38px] sm:w-[62px] sm:h-[68px] rounded-[7px] sm:rounded-[11px] p-1 sm:p-2 shadow-[0_6px_14px_rgba(0,0,0,0.35)] border border-white/80 flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  !isOpen
                    ? i === 0
                      ? "sm:group-hover:-translate-x-6 sm:group-hover:-translate-y-5 sm:group-hover:-rotate-12"
                      : i === 1
                        ? "sm:group-hover:-translate-y-7"
                        : "sm:group-hover:translate-x-6 sm:group-hover:-translate-y-5 sm:group-hover:rotate-12"
                    : ""
                }`}
              >
                {renderSkillIcon(item, matchedIcon, "w-3 h-3 sm:w-4 sm:h-4")}
                <span className='hidden sm:block text-[8px] font-black text-[#0f172a] leading-none truncate'>
                  {item}
                </span>
              </div>
            );
          })}
        </div>

        {/* Frosted-glass front flap */}
        <div
          style={{
            background: theme.front,
            borderColor: theme.border,
            transformOrigin: "bottom center",
            transform: isOpen ? "rotateX(-24deg) translateY(1px)" : "rotateX(0deg)",
            boxShadow:
              "0 12px 24px rgba(0,0,0,0.42), inset 0 1.5px 0 rgba(255,255,255,0.42), inset 0 -6px 14px rgba(0,0,0,0.16)",
          }}
          className={`absolute inset-x-0 bottom-0 h-[80%] sm:h-[82%] z-10 rounded-[12px] sm:rounded-[18px] rounded-tr-[9px] sm:rounded-tr-[12px] border backdrop-blur-md px-2 py-1.5 sm:px-3.5 sm:py-3 flex flex-col justify-between overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            !isOpen ? "sm:group-hover:[transform:rotateX(-14deg)]" : ""
          }`}
        >
          <div
            aria-hidden='true'
            className='pointer-events-none absolute -top-6 -left-6 w-20 sm:w-28 h-24 sm:h-36 bg-gradient-to-br from-white/28 via-white/5 to-transparent rotate-12'
          />

          <div className='relative z-10 flex items-center justify-between gap-1'>
            <span className='hidden sm:inline text-[9px] font-bold uppercase tracking-[0.18em] text-white/80'>
              {theme.tag}
            </span>
            <span className='ml-auto px-1 sm:px-1.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[8px] sm:text-[9.5px] font-bold text-white tabular-nums leading-none'>
              {group.items.length}
            </span>
          </div>

          <div className='relative z-10 flex items-end justify-between gap-1'>
            <h3 className='text-white font-black text-[10.5px] sm:text-[15px] leading-tight tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] truncate'>
              <span className='sm:hidden'>{shortLabel}</span>
              <span className='hidden sm:inline'>{group.category}</span>
            </h3>
            <span
              aria-hidden='true'
              className={`hidden sm:inline text-white/85 text-xs flex-shrink-0 transition-transform duration-300 ${
                isOpen ? "rotate-90" : "group-hover:translate-x-0.5"
              }`}
            >
              →
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
};

const AllSkillsModal = ({ isOpen, onClose, initialCategory, iconLookup }) => {
  const [filter, setFilter] = useState(initialCategory ?? "all");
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

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (typeof document === "undefined") return null;

  const totalSkills = skillGroups.reduce((n, g) => n + g.items.length, 0);
  const visibleGroups =
    filter === "all"
      ? skillGroups.map((g, idx) => ({ g, theme: FOLDER_THEMES[idx % FOLDER_THEMES.length] }))
      : skillGroups
          .map((g, idx) => ({ g, theme: FOLDER_THEMES[idx % FOLDER_THEMES.length] }))
          .filter(({ g }) => g.category === filter);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role='dialog'
          aria-modal='true'
          aria-labelledby='all-skills-modal-title'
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
            className='relative w-full sm:max-w-3xl h-[80dvh] sm:h-[580px] max-h-[85vh] flex flex-col overflow-hidden rounded-t-3xl rounded-b-none sm:rounded-3xl bg-[#0e0b22]/95 border-t border-x sm:border border-[#915eff]/35 shadow-[0_32px_90px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,255,255,0.14)]'
          >
            {/* Mobile bottom-sheet grab handle */}
            <div className='sm:hidden flex-shrink-0 pt-3 pb-1 flex justify-center'>
              <span className='w-10 h-1 rounded-full bg-white/25' />
            </div>

            {/* Fixed Header + Category Filter Pills */}
            <div className='flex-shrink-0 p-5 pt-3 sm:p-7 sm:pb-4 pb-4 border-b border-white/10 space-y-4'>
              <div className='flex items-start justify-between gap-4'>
                <div>
                  <p className='text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#00cea8]'>
                    Complete Toolkit · {totalSkills} Skills
                  </p>
                  <h3
                    id='all-skills-modal-title'
                    className='text-white font-black text-2xl sm:text-[26px] tracking-tight mt-0.5'
                  >
                    All Skills &amp; Technologies
                  </h3>
                </div>
                <button
                  type='button'
                  onClick={onClose}
                  aria-label='Close skills modal'
                  className='w-8 h-8 rounded-full bg-white/[0.07] hover:bg-white/20 border border-white/15 text-white/90 text-xs flex items-center justify-center flex-shrink-0 cursor-pointer transition-colors'
                >
                  ✕
                </button>
              </div>

              <div className='flex flex-wrap gap-1.5'>
                <button
                  type='button'
                  onClick={() => setFilter("all")}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                    filter === "all"
                      ? "bg-[#915eff] border-[#c4b5fd]/60 text-white"
                      : "bg-white/[0.05] border-white/10 text-secondary hover:text-white"
                  }`}
                >
                  All ({totalSkills})
                </button>
                {skillGroups.map((g, idx) => {
                  const theme = FOLDER_THEMES[idx % FOLDER_THEMES.length];
                  const active = filter === g.category;
                  return (
                    <button
                      key={g.category}
                      type='button'
                      onClick={() => setFilter(g.category)}
                      style={
                        active
                          ? {
                              background: theme.pillBg,
                              borderColor: theme.pillBorder,
                              color: "#ffffff",
                            }
                          : undefined
                      }
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-all ${
                        active
                          ? ""
                          : "bg-white/[0.05] border-white/10 text-secondary hover:text-white"
                      }`}
                    >
                      {g.category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className='flex-1 min-h-0 overflow-y-auto px-5 sm:px-7 py-5 space-y-6'>
              {visibleGroups.map(({ g, theme }) => (
                <div key={g.category}>
                  <div className='flex items-center gap-2 mb-3'>
                    <span
                      style={{ backgroundColor: theme.accent }}
                      className='w-2 h-2 rounded-full'
                    />
                    <h4 className='text-white font-bold text-sm sm:text-[15px] tracking-tight'>
                      {g.category}
                    </h4>
                    <span className='text-[10.5px] text-secondary/70 tabular-nums'>
                      ({g.items.length})
                    </span>
                  </div>

                  <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5'>
                    {g.items.map((item) => {
                      const pngIcon = iconLookup.get(normalize(item));
                      return (
                        <div
                          key={item}
                          style={{
                            background: theme.pillBg,
                            borderColor: theme.pillBorder,
                          }}
                          className='rounded-xl border px-3 py-2.5 flex items-center gap-2.5 hover:brightness-125 transition-all min-w-0'
                        >
                          <span className='flex-shrink-0'>
                            {renderSkillIcon(item, pngIcon, "w-5 h-5")}
                          </span>
                          <span className='text-white text-xs font-semibold truncate'>
                            {item}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Fixed Footer */}
            <div className='flex-shrink-0 px-5 sm:px-7 py-3.5 border-t border-white/10 bg-[#0b081b]/70 flex items-center justify-between'>
              <span className='text-[11px] text-secondary/75'>
                Press <kbd className='px-1.5 py-0.5 rounded bg-white/10 text-white/90 text-[10px]'>Esc</kbd> to close
              </span>
              <button
                type='button'
                onClick={onClose}
                className='px-4 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/20 border border-white/15 text-xs font-semibold text-white cursor-pointer transition-colors'
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

const TechV2 = () => {
  // Start closed so the compact glass folders stay clean & uncluttered on load
  const [openIndex, setOpenIndex] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const iconLookup = useMemo(() => {
    const map = new Map();
    technologies.forEach((tech) => {
      const key = normalize(tech.name);
      map.set(key, tech.icon);
      if (key === "reactjs") map.set("react", tech.icon);
      if (key === "nodejs") map.set("node", tech.icon);
      if (key === "reduxtoolkit") map.set("redux", tech.icon);
      if (key === "tailwindcss") map.set("tailwind", tech.icon);
      if (key === "html5") map.set("html", tech.icon);
      if (key === "css3") map.set("css", tech.icon);
    });
    return map;
  }, []);

  const activeGroup = openIndex !== null ? skillGroups[openIndex] : null;
  const activeTheme =
    openIndex !== null ? FOLDER_THEMES[openIndex % FOLDER_THEMES.length] : null;

  return (
    <>
      <motion.div variants={textVariant()} className='text-center max-w-xl mx-auto'>
        <p className={styles.sectionSubText}>MY TOOLKIT</p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>Technologies.</h2>
        <p className='mt-2.5 text-secondary text-sm'>
          Click any folder to peek inside.
        </p>
      </motion.div>

      {/* FIXED-HEIGHT UNIFIED MARQUEE DISPLAY ABOVE FOLDERS:
          - Nothing selected -> normal scrolling tech icon marquee
          - Any folder selected -> same smooth marquee movement, filtered to that folder! */}
      <motion.div
        variants={fadeIn("", "", 0.1, 0.7)}
        style={
          activeTheme
            ? {
                borderColor: activeTheme.pillBorder,
                boxShadow: `0 18px 44px rgba(5, 8, 22, 0.55), 0 0 32px ${activeTheme.glow.replace("0.4", "0.14")}`,
              }
            : undefined
        }
        className='relative mt-9 glass-panel rounded-3xl h-[136px] sm:h-[146px] flex items-center overflow-hidden transition-[border-color,box-shadow] duration-300'
      >
        {/* Top bar inside fixed display: active folder pill (if filtered) + "View all" modal trigger */}
        <div className='absolute top-2.5 inset-x-4 z-20 flex items-center justify-between gap-2 pointer-events-none'>
          <div>
            <AnimatePresence>
              {activeGroup && activeTheme && (
                <motion.span
                  key={`badge-${activeGroup.category}`}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    background: activeTheme.pillBg,
                    borderColor: activeTheme.pillBorder,
                    color: activeTheme.accent,
                  }}
                  className='inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[9.5px] font-bold uppercase tracking-[0.18em] backdrop-blur-md'
                >
                  <span
                    style={{ backgroundColor: activeTheme.accent }}
                    className='w-1.5 h-1.5 rounded-full'
                  />
                  {activeGroup.category}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className='flex items-center gap-1.5 pointer-events-auto'>
            {activeGroup && (
              <button
                type='button'
                onClick={() => setOpenIndex(null)}
                className='inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.08] hover:bg-white/20 border border-white/15 text-white/90 text-[10px] font-semibold cursor-pointer transition-colors backdrop-blur-md'
              >
                All ✕
              </button>
            )}
            <button
              type='button'
              onClick={() => setModalOpen(true)}
              className='inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#915eff]/20 hover:bg-[#915eff] border border-[#c4b5fd]/35 text-[#e9d5ff] hover:text-white text-[10px] font-semibold cursor-pointer transition-colors backdrop-blur-md'
            >
              View all ↗
            </button>
          </div>
        </div>

        <AnimatePresence mode='wait'>
          <motion.div
            key={activeGroup ? activeGroup.category : "all-tech"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className='w-full pt-4'
          >
            <Marquee
              gradient={true}
              gradientColor='rgb(11, 9, 28)'
              gradientWidth={64}
              pauseOnHover={true}
              speed={40}
            >
              <div className='flex items-center gap-4 sm:gap-6 px-3'>
                {(activeGroup
                  ? activeGroup.items.map((name) => ({
                      name,
                      icon: iconLookup.get(normalize(name)) || null,
                    }))
                  : technologies
                ).map((tech) => (
                  <div
                    key={tech.name}
                    style={
                      activeTheme
                        ? {
                            background: activeTheme.pillBg,
                            borderColor: activeTheme.pillBorder,
                          }
                        : undefined
                    }
                    className='flex flex-col items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#915eff]/[0.06] border border-[#915eff]/20 hover:border-[#915eff]/50 transition-all min-w-[92px] sm:min-w-[104px] h-[82px] sm:h-[88px]'
                  >
                    {renderSkillIcon(tech.name, tech.icon, "w-8 h-8 sm:w-9 sm:h-9")}
                    <span className='text-[10.5px] sm:text-[11px] font-medium text-white/90 whitespace-nowrap'>
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </Marquee>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* All 4 compact translucent glass folders ALWAYS in ONE single horizontal row (mobile + desktop!) */}
      <div className='mt-6 sm:mt-8 max-w-4xl mx-auto grid grid-cols-4 gap-2 sm:gap-5'>
        {skillGroups.map((group, idx) => {
          const theme = FOLDER_THEMES[idx % FOLDER_THEMES.length];
          const isOpen = openIndex === idx;
          return (
            <GlassFolderCard
              key={group.category}
              group={group}
              theme={theme}
              isOpen={isOpen}
              iconLookup={iconLookup}
              onToggle={() =>
                setOpenIndex((prev) => (prev === idx ? null : idx))
              }
            />
          );
        })}
      </div>

      <AllSkillsModal
        key={modalOpen ? activeGroup?.category ?? "all" : "closed"}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialCategory={activeGroup?.category ?? "all"}
        iconLookup={iconLookup}
      />
    </>
  );
};

export default SectionWrapper(TechV2, "tech");

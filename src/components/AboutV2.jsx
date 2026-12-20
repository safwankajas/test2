import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { styles } from "../style";
import {
  services,
  profileInfo,
  awards,
  certifications,
  siteInfo,
} from "../constants";
import { textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import { ArrowUpRight } from "./ArrowIcon";

const AboutV2 = () => {
  // null = shows default bold poster headline; number = shows that tab's content right inside the poster
  const [selectedIndex, setSelectedIndex] = useState(null);
  const totalAwards = useMemo(
    () => awards.reduce((sum, a) => sum + a.count, 0),
    []
  );

  const tabs = useMemo(
    () => [
      {
        id: "about",
        stripLabel: "ABOUT ME",
        kicker: "Profile · Overview",
        title: `${siteInfo.name} — ${profileInfo.jobTitle}`,
        renderBody: () => (
          <div className='space-y-4'>
            <div className='flex items-center gap-3.5'>
              <img
                src='/icon-192.png'
                alt={siteInfo.name}
                width={56}
                height={56}
                className='w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover border-2 border-[#090814]/15 flex-shrink-0'
              />
              <div className='min-w-0'>
                <p className='text-[#090814]/65 text-[10.5px] font-extrabold uppercase tracking-[0.18em]'>
                  {profileInfo.currentCompany} · {profileInfo.experienceYears} Yrs Experience
                </p>
                <p className='text-[#090814] font-bold text-sm sm:text-[15px]'>
                  {profileInfo.location.label}
                </p>
              </div>
            </div>
            <p className='text-[#090814]/82 text-[12.5px] sm:text-[13.5px] leading-relaxed'>
              {profileInfo.aboutBio}
            </p>
            <div className='flex flex-wrap gap-2.5'>
              <span className='btn-3d btn-3d-dark px-3.5 py-2 text-[11px] pointer-events-none'>
                <span className='text-[#e8ff47]'>{profileInfo.experienceYears} Years</span>
              </span>
              <span className='btn-3d btn-3d-neon px-3.5 py-2 text-[11px] pointer-events-none'>
                {totalAwards} Awards
              </span>
              <span className='pill-card pill-card-light px-3.5 py-2 text-[#090814] text-[11px] font-bold'>
                {certifications.length} Certifications
              </span>
            </div>
          </div>
        ),
      },
      {
        id: "svc-0",
        stripLabel: "REACT / NEXT",
        kicker: "Service · 01",
        title: services[0]?.title || "React.js & Next.js Engineering",
        renderBody: () => (
          <div className='space-y-4'>
            <p className='text-[#090814]/82 text-[13.5px] sm:text-[15px] leading-relaxed max-w-xl'>
              Production-grade single-page apps, SSR/SSG platforms, and high-traffic e-commerce storefronts built with React.js, Next.js, TypeScript, and modern Vite toolchains.
            </p>
            <div className='flex flex-wrap gap-2'>
              {["React.js", "Next.js", "TypeScript", "Vite", "SSR / SSG"].map((tag) => (
                <span key={tag} className='px-3 py-1.5 rounded-lg bg-[#090814] text-white text-xs font-bold'>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ),
      },
      {
        id: "svc-1",
        stripLabel: "DESIGN UI",
        kicker: "Service · 02",
        title: services[1]?.title || "Design Systems & Responsive UI",
        renderBody: () => (
          <div className='space-y-4'>
            <p className='text-[#090814]/82 text-[13.5px] sm:text-[15px] leading-relaxed max-w-xl'>
              Reusable accessible component libraries, responsive mobile-first layouts, Tailwind CSS &amp; Material UI systems, plus smooth Framer Motion &amp; interactive 3D visuals.
            </p>
            <div className='flex flex-wrap gap-2'>
              {["Tailwind CSS", "Material UI", "Design Systems", "Framer Motion", "Three.js"].map((tag) => (
                <span key={tag} className='px-3 py-1.5 rounded-lg bg-[#090814] text-white text-xs font-bold'>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ),
      },
      {
        id: "svc-2",
        stripLabel: "MICRO FE",
        kicker: "Service · 03",
        title: services[2]?.title || "Micro Frontends & API Integration",
        renderBody: () => (
          <div className='space-y-4'>
            <p className='text-[#090814]/82 text-[13.5px] sm:text-[15px] leading-relaxed max-w-xl'>
              Scalable Module Federation micro-frontend architecture paired with resilient GraphQL &amp; REST integrations using React Query, Redux Toolkit, and type-safe Zod validation.
            </p>
            <div className='flex flex-wrap gap-2'>
              {["Module Federation", "GraphQL", "REST APIs", "React Query", "Redux Toolkit", "Zod"].map((tag) => (
                <span key={tag} className='px-3 py-1.5 rounded-lg bg-[#090814] text-white text-xs font-bold'>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ),
      },
      {
        id: "svc-3",
        stripLabel: "SEO & AI",
        kicker: "Service · 04",
        title: services[3]?.title || "Performance, SEO & AI Workflows",
        renderBody: () => (
          <div className='space-y-4'>
            <p className='text-[#090814]/82 text-[13.5px] sm:text-[15px] leading-relaxed max-w-xl'>
              Core Web Vitals tuning, structured SEO metadata, Redis &amp; Akamai CDN caching strategies, automated testing, and AI-assisted delivery using GitHub Copilot, Claude, and GPT.
            </p>
            <div className='flex flex-wrap gap-2'>
              {["Core Web Vitals", "SEO", "Redis", "Akamai CDN", "Jest", "AI Workflows"].map((tag) => (
                <span key={tag} className='px-3 py-1.5 rounded-lg bg-[#090814] text-[#e8ff47] text-xs font-bold'>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ),
      },
      {
        id: "awards",
        stripLabel: `AWARDS (${totalAwards})`,
        kicker: "Recognition",
        title: `Awards & Honors (${totalAwards})`,
        renderBody: () => (
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            {awards.map((award, i) => (
              <div
                key={award.title}
                className={`pill-card ${i % 2 === 0 ? "pill-card-charcoal" : "pill-card-violet"} px-4 py-3 flex items-center justify-between gap-3`}
              >
                <span className='text-white font-bold text-xs sm:text-sm leading-snug'>
                  {award.title}
                </span>
                <span className='btn-3d btn-3d-neon px-3 py-1.5 text-xs font-black tabular-nums flex-shrink-0 pointer-events-none'>
                  ×{award.count}
                </span>
              </div>
            ))}
          </div>
        ),
      },
      {
        id: "certs",
        stripLabel: `CERTS (${certifications.length})`,
        kicker: "Credentials",
        title: "Certifications & Education",
        renderBody: () => (
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className='pill-card pill-card-light px-4 py-3 flex flex-col justify-between gap-0.5'
              >
                <span className='text-[#090814] text-xs sm:text-[13px] font-bold leading-snug'>
                  {cert.name}
                </span>
                <span className='text-[10px] font-bold uppercase tracking-wider text-[#090814]/55'>
                  {cert.issuer}
                </span>
              </div>
            ))}
            {profileInfo.alumniOf && (
              <div className='sm:col-span-2 pill-card pill-card-charcoal text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2'>
                <span className='text-xs sm:text-[13px] font-bold'>
                  {profileInfo.alumniOf.degree}: {profileInfo.alumniOf.branch} — {profileInfo.alumniOf.name}
                </span>
                <span className='btn-3d btn-3d-neon px-3 py-1.5 text-[10.5px] font-black uppercase tracking-wider pointer-events-none'>
                  {profileInfo.alumniOf.cgpa}
                </span>
              </div>
            )}
          </div>
        ),
      },
      {
        id: "resume",
        stripLabel: "RESUME",
        kicker: "Quick Links",
        title: "Connect & Resume",
        renderBody: () => (
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            <a
              href={siteInfo.resumePath}
              className='sm:col-span-2 pill-card pill-card-charcoal flex items-center justify-between gap-3 px-4 py-3.5 text-white'
            >
              <span className='font-black text-sm'>Open Full Resume</span>
              <span className='btn-3d btn-3d-neon px-3.5 py-2 text-xs'>
                <span className='btn-3d-icon' aria-hidden='true'><ArrowUpRight /></span>
                View
              </span>
            </a>
            <a
              href={`mailto:${profileInfo.publicEmail}`}
              className='pill-card pill-card-violet flex items-center justify-between gap-2 px-4 py-3 text-white min-w-0'
            >
              <span className='truncate text-xs sm:text-sm font-bold'>{profileInfo.publicEmail}</span>
              <span className='btn-3d btn-3d-teal px-3 py-1.5 text-[11px] flex-shrink-0'>
                <span className='btn-3d-icon' aria-hidden='true'>→</span>
              </span>
            </a>
            {profileInfo.whatsappUrl && (
              <a
                href={profileInfo.whatsappUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='pill-card pill-card-teal flex items-center justify-between gap-2 px-4 py-3 text-white min-w-0'
              >
                <span className='truncate text-xs sm:text-sm font-bold'>{profileInfo.whatsappNumber}</span>
                <span className='btn-3d btn-3d-green px-3 py-1.5 text-[11px] flex-shrink-0'>
                  <span className='btn-3d-icon' aria-hidden='true'><ArrowUpRight /></span>
                  Chat
                </span>
              </a>
            )}
          </div>
        ),
      },
    ],
    [totalAwards]
  );

  const activeTab = selectedIndex !== null ? tabs[selectedIndex] : null;

  return (
    <div>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>{profileInfo.aboutSubtitle}</p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>
          {profileInfo.aboutTitle}
        </h2>
      </motion.div>

      {/* EDITORIAL TEAR-OFF FLYER CARD — flush left (24px padding) with locked max height */}
      <div id='about-services' className='mt-10 sm:mt-12 w-full lg:w-[58%] xl:w-[66%] 2xl:w-[70%] max-w-[1260px] lg:mx-0 mx-auto'>
        <div className='relative drop-shadow-[0_32px_70px_rgba(0,0,0,0.65)]'>
          {/* MAIN UPPER POSTER SHEET (tall locked height so all tabs fit without inner scrolling) */}
          <div className='relative rounded-t-[26px] sm:rounded-t-[32px] bg-[#f4f2ec] text-[#090814] px-5 sm:px-11 pt-5 sm:pt-8 pb-5 sm:pb-8 h-[600px] sm:h-[520px] flex flex-col justify-between overflow-hidden'>
            {/* Subtle paper grain texture */}
            <div
              aria-hidden='true'
              className='pointer-events-none absolute inset-0 opacity-[0.04]'
              style={{
                backgroundImage:
                  "radial-gradient(#090814 0.7px, transparent 0.7px)",
                backgroundSize: "6px 6px",
              }}
            />

            {/* Signature circular thumb punch-notch on right edge */}
            <span
              aria-hidden='true'
              className='pointer-events-none hidden sm:block absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#050816]'
            />

            <AnimatePresence mode='wait'>
              {activeTab ? (
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className='relative z-10 flex-1 min-h-0 flex flex-col justify-between gap-3 sm:gap-4'
                >
                  {/* Top inline header + Back / Close button */}
                  <div className='flex-shrink-0 flex items-start justify-between gap-3'>
                    <div className='min-w-0'>
                      <span className='inline-block px-2.5 py-0.5 bg-[#e8ff47] text-[#090814] text-[10px] font-black uppercase tracking-[0.2em]'>
                        {activeTab.kicker}
                      </span>
                      <h3 className='mt-2 font-black uppercase tracking-[-0.03em] leading-[1.04] text-[20px] xs:text-[23px] sm:text-[34px] text-[#090814]'>
                        {activeTab.title}
                      </h3>
                    </div>

                    <button
                      type='button'
                      onClick={() => setSelectedIndex(null)}
                      aria-label='Back to overview poster'
                      className='btn-3d btn-3d-dark flex-shrink-0 px-3.5 py-2 text-[11px]'
                    >
                      <span>Back</span>
                      <span className='btn-3d-icon' aria-hidden='true'>✕</span>
                    </button>
                  </div>

                  {/* Active tab rich details */}
                  <div className='flex-1 min-h-0 overflow-y-auto pr-1'>
                    {activeTab.renderBody()}
                  </div>

                  {/* Mini inline prev/next footer inside the flyer (always visible!) */}
                  <div className='flex-shrink-0 pt-3 border-t border-[#090814]/12 flex items-center justify-between text-[11px] font-bold'>
                    <button
                      type='button'
                      onClick={() =>
                        setSelectedIndex(
                          selectedIndex > 0 ? selectedIndex - 1 : tabs.length - 1
                        )
                      }
                      className='btn-3d btn-3d-dark px-3 py-1.5 text-[11px]'
                    >
                      <span className='btn-3d-icon' aria-hidden='true'>←</span>
                      Prev
                    </button>
                    <span className='text-[#090814]/55 tabular-nums font-extrabold'>
                      {selectedIndex + 1} / {tabs.length}
                    </span>
                    <button
                      type='button'
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % tabs.length)
                      }
                      className='btn-3d btn-3d-neon px-3 py-1.5 text-[11px]'
                    >
                      Next
                      <span className='btn-3d-icon' aria-hidden='true'>→</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key='default-poster'
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className='relative z-10 flex-1 flex flex-col justify-between'
                >
                  {/* Top micro editorial metadata row */}
                  <div className='flex items-start justify-between gap-4 text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#090814]/80 leading-snug'>
                    <div>
                      <p>Frontend</p>
                      <p>React · Next.js</p>
                      <p>3D Web UI</p>
                      <p>AI Workflows</p>
                      <span className='mt-2.5 block w-10 h-1 bg-[#d9f93d]' />
                    </div>

                    <div className='text-right'>
                      <p>{profileInfo.currentCompany}</p>
                      <p>
                        {profileInfo.location.city}, {profileInfo.location.country}
                      </p>
                      <p>{profileInfo.experienceYears} Yrs Experience</p>
                      <span className='mt-2.5 ml-auto block w-10 h-1 bg-[#d9f93d]' />
                    </div>
                  </div>

                  {/* Creative middle band — zine stamp, clickable stats & floating 3D clay stickers */}
                  <div className='my-auto py-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6'>
                    {/* Left: open-to-work stamp + clickable editorial stat tiles */}
                    <div className='space-y-3'>
                      <span className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#090814] text-[#e8ff47] text-[9.5px] font-black uppercase tracking-[0.2em] -rotate-1 shadow-[3px_3px_0_rgba(9,8,20,0.16)]'>
                        <span className='w-1.5 h-1.5 rounded-full bg-[#e8ff47] animate-pulse' />
                        Available for Impact · {new Date().getFullYear()}
                      </span>

                      <div className='flex items-stretch gap-2 sm:gap-2.5'>
                        {[
                          { value: profileInfo.experienceYears, label: "Yrs Exp", tabIdx: 0 },
                          { value: `${totalAwards}`, label: "Awards", tabIdx: 5 },
                          { value: `${certifications.length}`, label: "Certs", tabIdx: 6 },
                        ].map((stat, sIdx) => (
                          <button
                            key={stat.label}
                            type='button'
                            onClick={() => setSelectedIndex(stat.tabIdx)}
                            className={`px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl border-[1.5px] border-[#090814]/85 text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#090814] ${
                              sIdx === 1
                                ? "bg-[#e8ff47] text-[#090814]"
                                : "bg-white text-[#090814]"
                            }`}
                          >
                            <span className='block font-black text-lg sm:text-xl leading-none tabular-nums'>
                              {stat.value}
                            </span>
                            <span className='mt-0.5 block text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#090814]/65'>
                              {stat.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Right: spinning studio seal + floating 3D clay icon sticker cluster */}
                    <div className='relative flex items-center justify-center self-end sm:self-center w-[196px] h-[118px] sm:w-[235px] sm:h-[138px] flex-shrink-0 select-none'>
                      {/* Spinning editorial ink seal */}
                      <motion.svg
                        viewBox='0 0 120 120'
                        aria-hidden='true'
                        animate={{ rotate: 360 }}
                        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                        className='absolute right-1 top-1/2 -translate-y-1/2 w-[112px] h-[112px] sm:w-[132px] sm:h-[132px] text-[#090814]/18'
                      >
                        <defs>
                          <path
                            id='about-seal-ring'
                            d='M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0'
                          />
                        </defs>
                        <circle cx='60' cy='60' r='55' fill='none' stroke='currentColor' strokeWidth='1.2' strokeDasharray='4 4' />
                        <text fill='#090814' fillOpacity='0.55' fontSize='9.2' fontWeight='800' letterSpacing='3.2'>
                          <textPath href='#about-seal-ring'>
                            FRONTEND · REACT · 3D UI · AI ·
                          </textPath>
                        </text>
                        <circle cx='60' cy='60' r='7' fill='#e8ff47' stroke='#090814' strokeWidth='1.5' />
                      </motion.svg>

                      {/* Floating 3D clay stickers reusing cached /icons/*.png */}
                      <motion.img
                        src='/icons/experience.png'
                        alt=''
                        width={62}
                        height={62}
                        loading='eager'
                        decoding='async'
                        animate={{ y: [0, -5, 0], rotate: [-10, -6, -10] }}
                        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                        className='absolute left-0 bottom-2 w-14 h-14 sm:w-16 sm:h-16 object-contain drop-shadow-[0_10px_14px_rgba(9,8,20,0.28)]'
                      />
                      <motion.img
                        src='/icons/skills.png'
                        alt=''
                        width={76}
                        height={76}
                        loading='eager'
                        decoding='async'
                        animate={{ y: [0, -7, 0], rotate: [4, 8, 4] }}
                        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                        className='absolute left-12 top-0 w-16 h-16 sm:w-[76px] sm:h-[76px] object-contain z-10 drop-shadow-[0_12px_18px_rgba(9,8,20,0.34)]'
                      />
                      <motion.img
                        src='/icons/resume.png'
                        alt=''
                        width={58}
                        height={58}
                        loading='eager'
                        decoding='async'
                        animate={{ y: [0, -4, 0], rotate: [10, 6, 10] }}
                        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                        className='absolute right-1 bottom-0 w-13 h-13 sm:w-[60px] sm:h-[60px] object-contain drop-shadow-[0_10px_14px_rgba(9,8,20,0.26)]'
                      />
                    </div>
                  </div>

                  {/* Bold Brutalist Display Headline with electric marker highlight */}
                  <div>
                    <h3 className='font-black uppercase tracking-[-0.04em] leading-[0.9] text-[36px] xs:text-[44px] sm:text-[62px] md:text-[68px] text-[#090814]'>
                      <span className='block'>Build What</span>
                      <span className='block'>Your Product</span>
                      <span className='relative inline-block mt-0.5'>
                        <span
                          aria-hidden='true'
                          className='absolute -inset-x-1.5 bottom-[4%] h-[42%] bg-[#e8ff47] -z-0'
                        />
                        <span className='relative z-10'>Needs.</span>
                      </span>
                    </h3>

                    <p className='mt-4 text-[12.5px] sm:text-[13.5px] font-medium text-[#090814]/75 max-w-lg leading-relaxed'>
                      Click any tab below to display details right here — profile, services, awards, certifications &amp; resume.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* PERFORATED TEAR LINE with punch holes */}
          <div
            aria-hidden='true'
            className='relative h-0 border-t-2 border-dashed border-[#050816]/80 bg-[#f4f2ec]'
          >
            <div className='absolute inset-x-0 -top-2 flex justify-between px-0 pointer-events-none'>
              {Array.from({ length: tabs.length + 1 }).map((_, idx) => (
                <span
                  key={`hole-${idx}`}
                  className={`rounded-full bg-[#050816] ${
                    idx === 0 || idx === tabs.length
                      ? "w-3.5 h-3.5 -mx-1.5"
                      : "w-3 h-3"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* TEAR-OFF VERTICAL PULL TABS — crisp aligned pull-down with zero overlap */}
          <div className='grid grid-cols-8 gap-0'>
            {tabs.map((tab, idx) => {
              const isSelected = selectedIndex === idx;
              const isFirst = idx === 0;
              const isLast = idx === tabs.length - 1;

              return (
                <motion.button
                  key={tab.id}
                  type='button'
                  data-no-cursor-snap=''
                  onClick={() =>
                    setSelectedIndex((prev) => (prev === idx ? null : idx))
                  }
                  aria-expanded={isSelected}
                  aria-label={`Show ${tab.stripLabel}`}
                  animate={{
                    y: isSelected ? 12 : 0,
                  }}
                  whileHover={{ y: isSelected ? 14 : 6 }}
                  whileTap={{ y: 15, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  style={{
                    transformOrigin: "top center",
                    backgroundColor: isSelected ? "#e8ff47" : "#f4f2ec",
                  }}
                  className={`relative h-[118px] xs:h-[136px] sm:h-[172px] rounded-b-[12px] sm:rounded-b-[16px] flex items-center justify-center cursor-pointer border-r border-dashed border-[#050816]/40 last:border-r-0 transition-colors duration-200 hover:bg-[#e8ff47] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#090814] ${
                    isFirst ? "rounded-bl-[16px] sm:rounded-bl-[20px]" : ""
                  } ${
                    isLast ? "rounded-br-[16px] sm:rounded-br-[20px]" : ""
                  } ${
                    isSelected
                      ? "z-10 shadow-[0_14px_24px_rgba(232,255,71,0.32),0_4px_0_rgba(9,8,20,0.85)]"
                      : "z-0 shadow-[0_10px_18px_rgba(0,0,0,0.28)]"
                  }`}
                >
                  <span
                    className='text-[#090814] font-black uppercase tracking-[0.11em] text-[8.5px] xs:text-[9.5px] sm:text-[12px] whitespace-nowrap select-none'
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                  >
                    {tab.stripLabel}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(
  AboutV2,
  "about",
  `${styles.paddingY} px-6 w-full relative z-10`
);

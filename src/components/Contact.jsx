import { motion } from "framer-motion";

import { styles } from "../style";
import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";
import { profileInfo, siteInfo, socialLinks } from "../constants";

const SOCIAL_STYLES = {
  github: "hover:border-white/40 hover:text-white",
  linkedin: "hover:border-[#38bdf8]/50 hover:text-[#38bdf8]",
  instagram: "hover:border-[#f472b6]/50 hover:text-[#f472b6]",
};

const Contact = () => {
  return (
    <motion.div
      variants={fadeIn("up", "tween", 0.1, 0.7)}
      className='glass-panel rounded-3xl p-7 sm:p-10 lg:p-12 max-w-4xl mx-auto'
    >
      <div className='grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center'>
        <div className='md:col-span-6'>
          <p className={styles.sectionSubText}>{profileInfo.contactSubtitle}</p>
          <h2 className={`${styles.sectionHeadText} mt-2`}>
            {profileInfo.contactTitle}
          </h2>
          <p className='mt-4 text-secondary text-[14.5px] sm:text-[15.5px] leading-relaxed'>
            Have a project in mind, a role to discuss, or just want to say hi?
            Reach out directly via email or social.
          </p>

          {/* Social buttons + Resume */}
          <div className='mt-7 flex flex-wrap gap-2.5'>
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target='_blank'
                rel='noopener noreferrer'
                className={`px-4 py-2 rounded-full bg-white/[0.05] border border-white/10 text-secondary text-xs font-semibold transition-all ${
                  SOCIAL_STYLES[link.id] || "hover:text-white"
                }`}
              >
                {link.label} ↗
              </a>
            ))}
            <a
              href={siteInfo.resumePath}
              className='px-4 py-2 rounded-full bg-[#915eff]/15 border border-[#915eff]/35 text-[#c4b5fd] hover:bg-[#915eff] hover:text-white text-xs font-semibold transition-all'
            >
              Resume
            </a>
          </div>
        </div>

        <div className='md:col-span-6 space-y-4'>
          <a
            href={`mailto:${profileInfo.publicEmail}`}
            className='flex items-center gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#915eff]/40 transition-colors group'
          >
            <span className='w-11 h-11 rounded-xl bg-[#915eff]/15 text-[#c4b5fd] flex items-center justify-center flex-shrink-0'>
              <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='w-5 h-5'>
                <rect x='3' y='5' width='18' height='14' rx='2' />
                <path d='m3 7 9 6 9-6' />
              </svg>
            </span>
            <div className='min-w-0'>
              <p className='text-[10.5px] uppercase tracking-[0.18em] text-secondary/70'>Email</p>
              <p className='text-white text-sm font-medium truncate group-hover:text-[#c4b5fd] transition-colors'>
                {profileInfo.publicEmail}
              </p>
            </div>
          </a>

          <a
            href={profileInfo.whatsappUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#25D366]/50 transition-colors group'
          >
            <span className='w-11 h-11 rounded-xl bg-[#25D366]/15 text-[#25D366] flex items-center justify-center flex-shrink-0'>
              <svg viewBox='0 0 24 24' fill='currentColor' className='w-5 h-5'>
                <path d='M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.9 11.9 0 0 0 5.81 1.48h.01c6.58 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.49-8.41ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.84 9.84 0 0 1-1.51-5.24c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.84-9.91 9.84Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z' />
              </svg>
            </span>
            <div className='min-w-0'>
              <p className='text-[10.5px] uppercase tracking-[0.18em] text-secondary/70'>WhatsApp</p>
              <p className='text-white text-sm font-medium group-hover:text-[#25D366] transition-colors'>
                {profileInfo.whatsappNumber}
              </p>
            </div>
          </a>

          <div className='flex items-center gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10'>
            <span className='w-11 h-11 rounded-xl bg-[#00cea8]/15 text-[#00cea8] flex items-center justify-center flex-shrink-0'>
              <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='w-5 h-5'>
                <path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z' />
                <circle cx='12' cy='10' r='3' />
              </svg>
            </span>
            <div className='min-w-0'>
              <p className='text-[10.5px] uppercase tracking-[0.18em] text-secondary/70'>Location</p>
              <p className='text-white text-sm font-medium'>
                {profileInfo.location.label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SectionWrapper(Contact, "contact");

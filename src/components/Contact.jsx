import { motion } from "framer-motion";

import { styles } from "../style";
import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";
import { profileInfo, siteInfo, socialLinks } from "../constants";
import SkeletonImg from "./SkeletonImg";
import { ArrowUpRight } from "./ArrowIcon";

const SOCIAL_ICONS = {
  github: "/icons/github.png",
  linkedin: "/icons/linkedin.png",
  instagram: "/icons/instagram.png",
};

const Contact = () => {
  return (
    <motion.div
      variants={fadeIn("up", "tween", 0.1, 0.7)}
      className='glass-panel rounded-3xl p-6 sm:p-10 lg:p-12 max-w-5xl mx-auto'
    >
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center'>
        <div className='lg:col-span-5'>
          <p className={styles.sectionSubText}>{profileInfo.contactSubtitle}</p>
          <h2 className={`${styles.sectionHeadText} mt-2`}>
            {profileInfo.contactTitle}
          </h2>
          <p className='mt-4 text-secondary text-[14.5px] sm:text-[15.5px] leading-relaxed'>
            Have a project in mind, a role to discuss, or just want to say hi?
            Reach out directly via email or social.
          </p>

          {/* Smoked glass pill social buttons + Resume with 3D clay icons */}
          <div className='mt-7 flex flex-wrap gap-2.5'>
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target='_blank'
                rel='noopener noreferrer'
                className='btn-3d btn-3d-dark pl-2 pr-4 py-1.5 text-xs gap-2 group'
              >
                {SOCIAL_ICONS[link.id] ? (
                  <SkeletonImg
                    src={SOCIAL_ICONS[link.id]}
                    width={24}
                    height={24}
                    wrapperClassName='w-6 h-6 flex-shrink-0'
                    skeletonClassName='rounded-lg'
                    className='w-6 h-6 object-contain drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-110'
                  />
                ) : (
                  <span className='btn-3d-icon' aria-hidden='true'><ArrowUpRight /></span>
                )}
                <span>{link.label}</span>
              </a>
            ))}
            <a
              href={siteInfo.resumePath}
              className='btn-3d btn-3d-violet pl-2 pr-4 py-1.5 text-xs gap-2 group'
            >
              <SkeletonImg
                src='/icons/resume.png'
                width={24}
                height={24}
                wrapperClassName='w-6 h-6 flex-shrink-0'
                skeletonClassName='rounded-lg'
                className='w-6 h-6 object-contain drop-shadow-[0_3px_6px_rgba(0,0,0,0.3)] transition-transform duration-200 group-hover:scale-110'
              />
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div className='lg:col-span-7 space-y-4'>
          <a
            href={`mailto:${profileInfo.publicEmail}`}
            className='pill-card pill-card-charcoal flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 group'
          >
            <span className='w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center flex-shrink-0'>
              <SkeletonImg
                src='/icons/contact.png'
                width={56}
                height={56}
                wrapperClassName='w-full h-full'
                skeletonClassName='rounded-2xl'
                className='w-full h-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.5)] transition-transform duration-200 group-hover:scale-110'
              />
            </span>
            <div className='min-w-0 flex-1'>
              <p className='text-[10px] uppercase tracking-[0.18em] text-secondary/75 font-semibold'>Email</p>
              <p className='text-white text-xs sm:text-sm font-medium truncate'>
                {profileInfo.publicEmail}
              </p>
            </div>
            <span className='btn-3d btn-3d-dark px-3 py-2 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs flex-shrink-0'>
              <span className='hidden xs:inline'>Mail</span>
              <span className='btn-3d-icon' aria-hidden='true'><ArrowUpRight /></span>
            </span>
          </a>

          <a
            href={profileInfo.whatsappUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='pill-card pill-card-charcoal flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 group'
          >
            <span className='w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center flex-shrink-0'>
              <SkeletonImg
                src='/icons/whatsapp.png'
                width={56}
                height={56}
                wrapperClassName='w-full h-full'
                skeletonClassName='rounded-2xl'
                className='w-full h-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.5)] transition-transform duration-200 group-hover:scale-110'
              />
            </span>
            <div className='min-w-0 flex-1'>
              <p className='text-[10px] uppercase tracking-[0.18em] text-secondary/75 font-semibold'>WhatsApp</p>
              <p className='text-white text-xs sm:text-sm font-medium truncate'>
                {profileInfo.whatsappNumber}
              </p>
            </div>
            <span className='btn-3d btn-3d-dark px-3 py-2 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs flex-shrink-0'>
              <span className='hidden xs:inline'>Chat</span>
              <span className='btn-3d-icon' aria-hidden='true'><ArrowUpRight /></span>
            </span>
          </a>

          <div className='pill-card pill-card-charcoal flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 group'>
            <span className='w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center flex-shrink-0'>
              <SkeletonImg
                src='/icons/location.png'
                width={56}
                height={56}
                wrapperClassName='w-full h-full'
                skeletonClassName='rounded-2xl'
                className='w-full h-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.5)] transition-transform duration-200 group-hover:scale-110'
              />
            </span>
            <div className='min-w-0 flex-1'>
              <p className='text-[10px] uppercase tracking-[0.18em] text-secondary/75 font-semibold'>Location</p>
              <p className='text-white text-xs sm:text-sm font-medium truncate'>
                {profileInfo.location.label}
              </p>
            </div>
            <span className='text-[10.5px] font-semibold tracking-wider text-secondary/75 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 flex-shrink-0'>
              IST
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SectionWrapper(Contact, "contact");

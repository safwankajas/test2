import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { styles } from "../style";
import {
  services,
  profileInfo,
  awards,
  certifications,
} from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";

const ServiceCard = ({ index, title, icon }) => {
  return (
    <Tilt
      tiltMaxAngleX={14}
      tiltMaxAngleY={14}
      scale={1.02}
      transitionSpeed={450}
      className='w-full'
    >
      <motion.div
        variants={fadeIn("up", "spring", 0.1 * index, 0.6)}
        className='glass-panel glass-panel-hover rounded-2xl p-6 min-h-[190px] sm:min-h-[210px] flex flex-col justify-between gap-5 group'
      >
        <div className='w-14 h-14 rounded-2xl bg-[#915eff]/10 border border-[#915eff]/25 flex items-center justify-center group-hover:bg-[#915eff]/20 transition-colors'>
          <img
            src={icon}
            alt={`${title} icon`}
            loading='eager'
            className='h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110'
          />
        </div>
        <div>
          <p className='text-[10px] uppercase tracking-[0.2em] text-secondary/60 mb-1'>
            0{index + 1}
          </p>
          <h3 className='text-white text-[16px] sm:text-[18px] font-bold leading-snug'>
            {title}
          </h3>
        </div>
      </motion.div>
    </Tilt>
  );
};

const About = () => {
  const totalAwards = awards.reduce((sum, a) => sum + a.count, 0);
  const highlights = [
    { value: profileInfo.experienceYears, label: "Years Exp", color: "text-white" },
    { value: `${totalAwards}`, label: "Awards", color: "text-[#915eff]" },
    { value: `${certifications.length}`, label: "Certs", color: "text-[#00cea8]" },
  ];

  return (
    <>
      <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-8'>
        <div className='max-w-2xl'>
          <motion.div variants={textVariant()}>
            <p className={styles.sectionSubText}>{profileInfo.aboutSubtitle}</p>
            <h2 className={`${styles.sectionHeadText} mt-2`}>
              {profileInfo.aboutTitle}
            </h2>
          </motion.div>

          <motion.p
            variants={fadeIn("", "", 0.1, 0.8)}
            className='mt-5 text-secondary text-[15px] sm:text-[17px] leading-[1.8]'
          >
            {profileInfo.aboutBio}
          </motion.p>
        </div>

        {/* Sleek Bento stat cluster */}
        <motion.div
          variants={fadeIn("up", "tween", 0.15, 0.7)}
          className='grid grid-cols-3 gap-3 sm:gap-4 w-full lg:w-[340px] flex-shrink-0'
        >
          {highlights.map((stat) => (
            <div
              key={stat.label}
              className='glass-panel rounded-2xl p-4 flex flex-col justify-between'
            >
              <span className={`font-black text-2xl sm:text-3xl tracking-tight ${stat.color}`}>
                {stat.value}
              </span>
              <span className='text-[11px] uppercase tracking-[0.16em] text-secondary/75 mt-1'>
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Responsive service grid */}
      <div
        id='about-services'
        className='mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6'
      >
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>

      {/* Awards & Certifications Bento Row */}
      <div className='mt-8 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6'>
        <motion.div
          variants={fadeIn("up", "tween", 0.1, 0.7)}
          className='glass-panel rounded-2xl p-6'
        >
          <p className='text-[10px] font-bold uppercase tracking-[0.22em] text-[#00cea8] mb-3'>
            Recognition
          </p>
          <h3 className='text-white font-bold text-lg mb-4'>Awards ({totalAwards})</h3>
          <div className='grid grid-cols-2 gap-2.5'>
            {awards.map((award) => (
              <div
                key={award.title}
                className='rounded-xl bg-[#915eff]/[0.06] border border-[#915eff]/20 p-3 flex items-center justify-between gap-2'
              >
                <span className='text-xs text-white/90 font-medium leading-tight'>
                  {award.title}
                </span>
                <span className='text-sm font-black text-[#c4b5fd] flex-shrink-0'>
                  ×{award.count}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={fadeIn("up", "tween", 0.15, 0.7)}
          className='glass-panel rounded-2xl p-6'
        >
          <p className='text-[10px] font-bold uppercase tracking-[0.22em] text-[#915eff] mb-3'>
            Credentials
          </p>
          <h3 className='text-white font-bold text-lg mb-4'>Certifications</h3>
          <ul className='space-y-2.5'>
            {certifications.map((cert) => (
              <li
                key={cert.name}
                className='rounded-xl bg-[#915eff]/[0.05] border border-[#915eff]/15 px-3.5 py-2.5 flex items-center justify-between gap-3'
              >
                <span className='text-xs sm:text-[13px] font-medium text-white/90'>
                  {cert.name}
                </span>
                <span className='text-[10px] uppercase tracking-wider text-secondary flex-shrink-0'>
                  {cert.issuer}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");

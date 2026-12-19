import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { styles } from "../style";
import { services, profileInfo, technologies, experiences, projects } from "../constants";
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
        <div className='w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center group-hover:bg-[#915eff]/15 group-hover:border-[#915eff]/35 transition-colors'>
          <img
            src={icon}
            alt={`${title} icon`}
            loading='lazy'
            className='h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110'
          />
        </div>
        <div>
          <p className='text-[10px] uppercase tracking-[0.2em] text-secondary/60 mb-1'>
            0{index + 1}
          </p>
          <h3 className='text-white text-[18px] font-bold leading-snug'>
            {title}
          </h3>
        </div>
      </motion.div>
    </Tilt>
  );
};

const About = () => {
  const highlights = [
    { value: `${technologies.length}+`, label: "Technologies", color: "text-white" },
    { value: `${experiences.length}+`, label: "Roles", color: "text-[#915eff]" },
    { value: `${projects.length}`, label: "Live Projects", color: "text-[#00cea8]" },
    { value: profileInfo.alumniOf.cgpa.split("/")[0], label: "B.Tech CGPA", color: "text-[#c4b5fd]" },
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
          className='grid grid-cols-2 gap-3 sm:gap-4 w-full lg:w-[340px] flex-shrink-0'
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

      {/* Responsive service grid (visible on BOTH mobile and desktop!) */}
      <div className='mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");

import React from "react";
import { motion } from "framer-motion";
import MarqueePkg from "react-fast-marquee";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import { technologies, skillGroups } from "../constants";
import { styles } from "../style";

const Marquee = MarqueePkg?.default ?? MarqueePkg;

const Tech = () => {
  return (
    <>
      <motion.div variants={textVariant()} className='text-center max-w-xl mx-auto'>
        <p className={styles.sectionSubText}>MY TOOLKIT</p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>
          Technologies.
        </h2>
      </motion.div>

      <motion.div
        variants={fadeIn("", "", 0.1, 0.8)}
        className='mt-12 glass-panel rounded-3xl py-6 sm:py-8 overflow-hidden'
      >
        <Marquee
          gradient={true}
          gradientColor='rgb(11, 9, 28)'
          gradientWidth={80}
          pauseOnHover={true}
          speed={42}
        >
          <div className='flex items-center gap-6 sm:gap-8 px-4'>
            {technologies.map((tech) => (
              <div
                key={tech.name}
                className='flex flex-col items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#915eff]/[0.06] border border-[#915eff]/20 hover:border-[#915eff]/50 hover:bg-[#915eff]/[0.12] transition-all min-w-[96px] sm:min-w-[108px]'
              >
                <img
                  className='w-11 h-11 sm:w-12 sm:h-12 object-contain'
                  src={tech.icon}
                  alt={tech.name}
                  title={tech.name}
                  loading='eager'
                />
                <span className='text-[11px] font-medium text-secondary whitespace-nowrap'>
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </Marquee>
      </motion.div>

      {/* Categorized full skill matrix from resume */}
      <div className='mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
        {skillGroups.map((group) => (
          <motion.div
            key={group.category}
            variants={fadeIn("up", "tween", 0.1, 0.6)}
            className='glass-panel rounded-2xl p-5'
          >
            <h3 className='text-[11px] font-bold uppercase tracking-[0.2em] text-[#00cea8] mb-3'>
              {group.category}
            </h3>
            <div className='flex flex-wrap gap-1.5'>
              {group.items.map((item) => (
                <span
                  key={item}
                  className='px-2.5 py-1 rounded-lg bg-[#915eff]/[0.08] border border-[#915eff]/20 text-[11.5px] font-medium text-white/90'
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");

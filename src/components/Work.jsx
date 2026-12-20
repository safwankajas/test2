import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { styles } from "../style";
import { SectionWrapper } from "../hoc";
import { ArrowUpRight } from "./ArrowIcon";
import { projects, profileInfo } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  badge,
  monogram,
  accent,
  description,
  tags,
  image,
  source_code_link,
}) => {
  return (
    <motion.article
      variants={fadeIn("up", "spring", index * 0.12, 0.65)}
      className='h-full'
    >
      <Tilt
        tiltMaxAngleX={10}
        tiltMaxAngleY={10}
        scale={1.015}
        transitionSpeed={450}
        className='h-full'
      >
        <a
          href={source_code_link}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={`View ${name}`}
          className='glass-panel glass-panel-hover rounded-3xl p-5 flex flex-col h-full group'
        >
          <div
            className={`relative w-full h-[200px] sm:h-[220px] rounded-2xl overflow-hidden border border-[#915eff]/20 bg-gradient-to-br ${
              accent || "from-[#151030] to-[#0e0b22]"
            }`}
          >
            {image ? (
              <img
                className='w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105'
                src={image}
                alt={`${name} project preview`}
                loading='eager'
              />
            ) : (
              <div className='w-full h-full flex flex-col items-center justify-center p-6 text-center'>
                <span className='font-black text-5xl sm:text-6xl tracking-tighter text-white/90 group-hover:scale-110 transition-transform duration-500'>
                  {monogram}
                </span>
                <span className='mt-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#c4b5fd]'>
                  Enterprise Web Platform
                </span>
              </div>
            )}
            <div className='absolute inset-0 bg-gradient-to-t from-[#050816]/70 via-transparent to-transparent' />
            {badge && (
              <span className='absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0e0b22]/75 backdrop-blur-md border border-[#915eff]/25 text-[10px] font-bold uppercase tracking-wider text-[#c4b5fd]'>
                {badge}
              </span>
            )}
            <span className='absolute top-3 right-3 px-3 py-1 rounded-full bg-[#0e0b22]/75 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white flex items-center gap-1 group-hover:bg-[#915eff] group-hover:border-[#915eff] transition-colors'>
              Live
              <ArrowUpRight className='w-3.5 h-3.5' />
            </span>
          </div>

          <div className='mt-5 flex-1 flex flex-col'>
            <h3 className='text-white font-bold text-[21px] tracking-tight group-hover:text-[#c4b5fd] transition-colors'>
              {name}
            </h3>
            <p className='mt-2 text-secondary text-[13.5px] sm:text-[14px] leading-relaxed flex-1'>
              {description}
            </p>
            <div className='mt-4 pt-3 border-t border-[#915eff]/15 flex flex-wrap gap-1.5'>
              {tags.map((tag) => (
                <span
                  key={tag.name}
                  className={`text-[11.5px] font-medium px-2.5 py-0.5 rounded-full bg-[#915eff]/[0.06] border border-[#915eff]/20 ${tag.color}`}
                >
                  #{tag.name}
                </span>
              ))}
            </div>
          </div>
        </a>
      </Tilt>
    </motion.article>
  );
};

const Work = () => {
  return (
    <>
      <motion.div
        variants={textVariant()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true }}
      >
        <p className={styles.sectionSubText}>{profileInfo.projectsSubtitle}</p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>
          {profileInfo.projectsTitle}
        </h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 0.7)}
        className='mt-4 text-secondary text-[15px] sm:text-[17px] max-w-3xl leading-[1.8]'
      >
        {profileInfo.projectsIntro}
      </motion.p>

      <div className='mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8'>
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${project.name}`}
            index={index}
            {...project}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Work, "projects");

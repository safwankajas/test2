import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import { styles } from '../style';
import { SectionWrapper } from '../hoc';
import { github } from '../assets';
import { projects, profileInfo } from "../constants"
import { fadeIn, textVariant } from '../utils/motion';

const ProjectCard = ({ index, name, description, tags, image, source_code_link }) => {
  return (
    <motion.article
      variants={fadeIn("up", "spring", index * 0.7, 3)}
    >
      <Tilt
        tiltMaxAngleX={45}
        tiltMaxAngleY={45}
        scale={1}
        transitionSpeed={450}
        className="flex rounded-2xl justify-center items-center green-pink-gradient p-[1.5px] sm:w-[360px] w-full cursor-pointer"
      >
        <a
          href={source_code_link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${name} project`}
          className='hover:animate-pulse p-5 rounded-2xl w-full bg-tertiary block'
        >
          <div className='relative w-full h-[230px]'>
            <img
              className='w-full h-full object-cover rounded-2xl'
              src={image}
              alt={`${name} project preview`}
              loading='lazy'
            />
            <div className='absolute inset-0 flex justify-end m-3 card-img_hover'>
              <div className='relative black-gradient w-10 h-10 rounded-full flex justify-center items-center'>
                <span className="absolute inline-flex h-2/4 w-2/4 rounded-full bg-secondary opacity-75"></span>
                <img src={github} alt="" aria-hidden="true" className='relative inline-flex w-1/2 h-1/2' />
              </div>
            </div>
          </div>
          <div className='mt-5'>
            <h3 className='text-white font-bold text-[24px]'>{name}</h3>
            <p className='mt-2 text-secondary text-[14px]'>{description}</p>
          </div>
          <div className='mt-4 flex flex-wrap gap-2'>
            {tags.map((tag) => (
              <span key={tag.name} className={`text-[14px] ${tag.color}`}>
                #{tag.name}
              </span>
            ))}
          </div>
        </a>
      </Tilt>
    </motion.article>
  )
}

const Work = () => {
  return (
    <>
      <motion.div 
      variants={textVariant()}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true,}}
      >
        <p className={`${styles.sectionSubText} `}>{profileInfo.projectsSubtitle}</p>
        <h2 className={`${styles.sectionHeadText}  `}>{profileInfo.projectsTitle}</h2>
      </motion.div>
      <div className=' w-full flex'>
        <motion.p
           variants={textVariant()}
          className=' mt-3 text-secondary text-[17px] max-w-3xl leading-[30px] '>
          {profileInfo.projectsIntro}
        </motion.p>
      </div>
      <div className='mt-20 flex flex-wrap gap-7'>
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${index}`}
            index={index}
            {...project}
          />
        )
        )
        }
      </div>

    </>
  )
}

export default SectionWrapper(Work, "projects")
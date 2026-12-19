import React from 'react'
import Tilt from 'react-parallax-tilt';
import {motion} from 'framer-motion';
import { styles } from '../style';
import {services, profileInfo} from "../constants";
import {fadeIn,textVariant} from "../utils/motion";
import {SectionWrapper} from "../hoc";

const ServiceCard=({index,title,icon}) => {
return (
  <Tilt
    className="xs:w-[250px] w-full"
    tiltMaxAngleX={45}
    tiltMaxAngleY={45}
    scale={1}
    transitionSpeed={450}
  >
    <motion.div 
    variants={fadeIn("right","spring",.5*index,.75)}
    className='  w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
    <div 
    className='  cursor-pointer group  hover:animate-pulse bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
    >
      <img src={icon} alt={`${title} icon`} loading='lazy' className=' group-hover:animate-spin h-16 w-16 object-contain' />
    <h3 className=' text-white text-[20px] font-bold text-center '>{title}</h3>
    </div>
    

    </motion.div>

  </Tilt>
)
}

const About = () => {
  return (
    <>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} `}>{profileInfo.aboutSubtitle}</p>
      <h2 className={`${styles.sectionHeadText}  `}>{profileInfo.aboutTitle}</h2>
    </motion.div>
    <motion.p 
    className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
    variants={fadeIn("","",.1,1)}>
    {profileInfo.aboutBio}
    </motion.p>

    <div className='sm:flex  hidden mt-20  flex-wrap gap-10'>
      {services.map((service,index)=>
      (
        <ServiceCard key={service.title} index={index} {...service} />
      ))}
    </div>
    </>
    
  )
}

export default SectionWrapper(About,"about") 
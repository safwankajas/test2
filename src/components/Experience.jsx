import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";
import "react-vertical-timeline-component/style.min.css";
import { styles } from "../style";
import { experiences, profileInfo } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: "rgba(145, 94, 255, 0.06)",
        color: "#fff",
      }}
      date={experience.date}
      dateClassName='text-secondary/90 font-medium'
      iconStyle={{ background: experience.iconBg || "#151030" }}
      icon={
        <div className='flex justify-center items-center w-full h-full'>
          {experience.icon ? (
            <img
              className='w-[62%] h-[62%] object-contain'
              src={experience.icon}
              alt={experience.company_name}
              loading='lazy'
            />
          ) : (
            <span className='text-[11px] font-black tracking-tight text-white'>
              {experience.monogram}
            </span>
          )}
        </div>
      }
    >
      <div>
        <span className='inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#00cea8] mb-1.5'>
          {experience.date}
        </span>
        <h3 className='text-white text-[20px] sm:text-[22px] font-bold leading-snug'>
          {experience.title}
        </h3>
        <p
          style={{ margin: "4px 0 0" }}
          className='text-[#c4b5fd] text-[14px] sm:text-[15px] font-semibold'
        >
          {experience.company_name}
        </p>
        {experience.client && (
          <p
            style={{ margin: "2px 0 0" }}
            className='text-secondary/85 text-[12px] sm:text-[13px]'
          >
            Client: {experience.client}
          </p>
        )}
      </div>

      <ul className='mt-4 list-disc ml-4 space-y-2'>
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className='text-secondary text-[13.5px] sm:text-[14px] leading-relaxed pl-1'
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  return (
    <>
      <motion.div
        variants={textVariant()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true }}
      >
        <p className={styles.sectionSubText}>{profileInfo.workSubtitle}</p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>
          {profileInfo.workTitle}
        </h2>
      </motion.div>

      <div className='mt-12 sm:mt-16 flex flex-col'>
        <VerticalTimeline
          animate={true}
          lineColor='rgba(145, 94, 255, 0.35)'
        >
          {experiences.map((experience, index) => (
            <ExperienceCard key={`${experience.company_name}-${index}`} experience={experience} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");

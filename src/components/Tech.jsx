import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";
import MarqueePkg from "react-fast-marquee";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const Marquee = MarqueePkg?.default ?? MarqueePkg;

const Tech = () => {
  return (
    <motion.div
      variants={fadeIn("","",.1,1)}
    >
      <h2 className="sr-only">Technologies and Skills</h2>
      <Marquee
        gradient={true}
        gradientColor="rgb(5, 8, 22)"
        gradientWidth={200}
        pauseOnClick={true}
        speed={50}
      >
        <div className="flex items-center h-28 gap-10">
          {technologies.map((tech) => (
            <img
              key={tech.name}
              className="animate-pulse w-20 h-20 object-contain rounded-full"
              src={tech.icon}
              alt={tech.name}
              title={tech.name}
              loading="lazy"
            />
          ))}
        </div>
      </Marquee>
    </motion.div>
  );
};

export default SectionWrapper(Tech, "tech");

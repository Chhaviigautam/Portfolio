"use client";
import React from "react";
import * as motion from "motion/react-client";
import { easeOut } from "motion";

const TechUsed = ({ tech, id }) => {
  return (
    <motion.div
      initial={{
        x: 10 + id * 2,
        opacity: 0,
      }}
      animate={{
        x: 0,
        opacity: 1,
      }}
      transition={{
        delay: id * 0.05,
        ease: easeOut,
        duration: 0.3,
      }}
      exit={{
        opacity: 0,
      }}
      className="
        group relative
        px-3 py-1.5
        text-xs font-medium
        bg-white/80 dark:bg-black/30
        border border-black/20 dark:border-white/20
        text-black/70 dark:text-white/70
        rounded-lg
        hover:bg-black dark:hover:bg-white
        hover:text-white dark:hover:text-black
        hover:border-black dark:hover:border-white
        hover:scale-105 hover:shadow-md
        transition-all duration-300
        cursor-default
        backdrop-blur-sm
      "
    >
      {tech}
    </motion.div>
  );
};

export default TechUsed;

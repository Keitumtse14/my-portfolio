"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

interface ProjectViewButtonProps {
  href: string;
}

export default function ProjectViewButton({ href }: ProjectViewButtonProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View project in a new tab"
      className="
        flex
        items-center
        gap-1
        uppercase
        text-right
        select-none
        hover:text-accent
        focus-visible:outline-2
        focus-visible:outline-offset-4
        cursor-pointer
      "
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      animate="rest"
    >
      <span>View Project</span>

      <motion.span
        variants={{
          rest: {
            opacity: 0,
            x: -5,
            y: 5,
          },
          hover: {
            opacity: 1,
            x: 0,
            y: 0,
          },
        }}
        transition={{
          duration: 0.3,
          ease: "easeOut",
        }}
      >
        <ArrowUpRight size={18} />
      </motion.span>
    </motion.a>
  );
}

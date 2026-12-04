"use client";

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      className="
        w-full
        min-h-[85svh]
        flex
        flex-col
        justify-center
        py-20
        sm:py-24
        md:py-28
        lg:py-32
        overflow-hidden
      "
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="w-full"
      >
        <h1
          className="
            max-w-[12ch]
            text-[clamp(2.75rem,8vw,9rem)]
            font-bold
            leading-[0.95]
            tracking-tight
            uppercase
            text-foreground
            wrap-break-word"
        >
          Keitumetse Modipa
        </h1>

        <h2
          className="
            text-accent
            text-sm
            sm:text-lg
            md:text-2xl
            lg:text-3xl
            pt-5
            sm:pt-6
            md:pt-8
            font-light
            tracking-wide
          "
        >
          FRONT END WEB DEVELOPER
        </h2>

        <h3
          className="
            text-accent
            pt-4
            pb-8
            text-[9px]
            min-[375px]:text-[10px]
            sm:text-xs
            md:text-sm
            tracking-[0.12em]
            sm:tracking-[0.2em]
          "
        >
          REACT <span className="px-1">·</span>
          NEXTJS <span className="px-1">·</span>
          TYPESCRIPT
        </h3>

        <motion.a
          href="#work"
          whileHover={{ x: 6 }}
          whileTap={{ scale: 0.97 }}
          className="
            inline-flex
            items-center
            min-h-11
            text-accent
            hover:text-foreground
            transition-colors
            tracking-widest
            font-medium
            underline
            underline-offset-4
            text-xs
            sm:text-sm
            md:text-base
          "
        >
          VIEW WORK →
        </motion.a>
      </motion.div>
    </section>
  );
}

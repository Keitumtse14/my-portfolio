"use client";

import { motion, type Variants } from "motion/react";
import Image from "next/image";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const socials = [
  {
    title: "Email me",
    description: "Let's get in touch",
    href: "mailto:keitumetse.modipa.dev@gmail.com",
    logo: "/icons/gmail.svg",
  },
  {
    title: "My code",
    description: "Explore my repositories",
    href: "https://github.com/Keitumtse14",
    logo: "/icons/github.svg",
  },
  {
    title: "My designs",
    description: "Explore my creative work",
    href: "https://www.figma.com/design/Q1YIlmFgG3dYVLXhVzX5BN/Portfolio?node-id=0-1&t=EfNufqIXr2nSxjUI-1",
    logo: "/icons/figma.svg",
  },
];

export default function Socials() {
  return (
    <section className="mt-24 sm:mt-40 lg:mt-92" id="socials">
      <motion.h2
        className="
          pt-6
          uppercase
          tracking-tight
          font-bold
          text-[clamp(2.5rem,7vw,3.75rem)]
        "
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        03 - Socials
      </motion.h2>

      <div className="pt-20 sm:pt-28 lg:pt-40">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {socials.map((social) => (
            <motion.a
              key={social.title}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={social.title}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.97 }}
              className="
                group relative
                flex
                min-h-64
                sm:min-h-72
                lg:min-h-80
                flex-col
                justify-between
                overflow-hidden
                border-2
                p-6
                sm:p-8
                uppercase
                transition-colors
                duration-300
                hover:bg-zinc-950
                hover:text-white
              "
            >
              {/* Background brand icon */}
              {social.logo && (
                <Image
                  src={social.logo}
                  alt=""
                  aria-hidden="true"
                  width={180}
                  height={180}
                  className={`
                    pointer-events-none
                    absolute
                    -right-6
                    -top-6
                    h-36
                    w-36
                    sm:h-44
                    sm:w-44
                    object-contain
                    opacity-20
                    transition-all
                    duration-500
                    group-hover:scale-110
                    group-hover:opacity-40
                    ${social.title === "My code" ? "brightness-0 invert" : ""}
                  `}
                />
              )}

              <div className="relative z-10 flex items-start justify-between"></div>

              <div className="relative z-10">
                <p className="mb-3 text-xs tracking-widest opacity-50">
                  {social.description}
                </p>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {social.title}
                </h3>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

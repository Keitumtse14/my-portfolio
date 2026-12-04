"use client";

import { motion } from "motion/react";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
];

export default function NavbarBottom() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="
        w-full
        pt-20
        sm:pt-8
        md:pt-10
        flex
        flex-col
        gap-6
        sm:gap-8
      "
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4">
        {/* Logo */}
        <a
          href="#top"
          aria-label="Keitumetse Modipa home"
          className="
            uppercase
            tracking-tight
            font-semibold
            text-sm
            sm:text-base
            md:text-lg
            select-none
          "
        >
          Keitumetse Modipa
        </a>

        {/* Tagline */}
        <div
          className="
            text-right
            uppercase
            text-[9px]
            sm:text-[10px]
            md:text-xs
            tracking-[0.12em]
            sm:tracking-[0.15em]
            leading-relaxed
            text-muted
          "
        >
          <span className="block">Building</span>
          <span className="block">Digital Experiences</span>
        </div>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Main navigation"
        className="
          flex
          items-center
          justify-end
          gap-6
          sm:gap-8
          md:gap-10
          uppercase
          text-xs
          sm:text-sm
          tracking-widest
        "
      >
        {navLinks.map((link, index) => (
          <motion.a
            key={link.label}
            href={link.href}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.2 + index * 0.1,
              duration: 0.4,
            }}
            whileHover={{ y: -3 }}
            className="
              relative
              py-2
              text-muted
              hover:text-foreground
              transition-colors
              duration-300
            "
          >
            {link.label}
          </motion.a>
        ))}
      </nav>
    </motion.header>
  );
}

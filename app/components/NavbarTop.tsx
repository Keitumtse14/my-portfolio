"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { name: "Work", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Socials", href: "#socials" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function NavbarTop() {
  const reduceMotion = useReducedMotion();

  const [activeSection, setActiveSection] = useState("");
  const [hoveredItem, setHoveredItem] = useState("");

  // Track active section
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.href.slice(1)),
    ).filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => {
      observer.observe(section);
    });
  }, []);

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        ease: EASE,
      }}
      className="sticky top-0 z-50 w-full border-b border-b-muted bg-background/80 backdrop-blur-md"
    >
      <div
        className="
        mx-auto
        flex
        max-w-7xl
        flex-col
        items-start
        justify-between
        gap-6
        px-5
        py-5
        sm:flex-row
        sm:items-center
        sm:gap-0
        sm:px-6
        md:px-10
        md:py-8
      "
      >
        {/* Brand */}
        <a
          href="#top"
          className="text-sm font-medium uppercase tracking-widest transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 md:text-base"
          aria-label="Back to top"
        >
          Keitumetse Modipa
        </a>

        {/* Navigation */}
        <motion.nav
          aria-label="Main navigation"
          className="flex w-full select-none justify-center gap-4 text-right sm:w-auto sm:justify-end"
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.1,
                delayChildren: reduceMotion ? 0 : 0.3,
              },
            },
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            const isHovered = hoveredItem === item.href;

            return (
              <motion.a
                key={item.name}
                href={item.href}
                variants={{
                  hidden: { opacity: 0, y: -8 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  ease: EASE,
                }}
                onHoverStart={() => setHoveredItem(item.href)}
                onHoverEnd={() => setHoveredItem("")}
                onFocus={() => setHoveredItem(item.href)}
                onBlur={() => setHoveredItem("")}
                aria-current={isActive ? "location" : undefined}
                className="group relative text-[10px] uppercase tracking-[0.2em] focus-visible:outline-2 focus-visible:outline-offset-4 md:text-xs sm:text-sm"
              >
                {item.name}

                {/* Active / Hover underline */}
                <motion.span
                  animate={{
                    scaleX: isActive || isHovered ? 1 : 0,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                    ease: EASE,
                  }}
                  className="absolute -bottom-1 left-0 h-px w-full origin-left bg-current"
                />
              </motion.a>
            );
          })}
        </motion.nav>
      </div>
    </motion.header>
  );
}

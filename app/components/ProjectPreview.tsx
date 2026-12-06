"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface ProjectPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  title: string;
}

export default function ProjectPreview({
  isOpen,
  onClose,
  url,
  title,
}: ProjectPreviewProps) {
  const [mounted, setMounted] = useState(false);

  // Wait until the browser mounts the component
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle body scroll and Escape key
  useEffect(() => {
    if (!mounted || !isOpen) return;

    document.body.style.overflow = "hidden";

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [mounted, isOpen, onClose]);

  // Prevent server-side document access
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="
            fixed
            inset-0
            z-9999
            flex
            items-center
            justify-center
            p-2
            sm:p-6
            lg:p-10
          "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="
              absolute
              inset-0
              bg-black/85
              backdrop-blur-xl
            "
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Portal window */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} live preview`}
            className="
              relative
              z-10
              w-full
              max-w-[1500px]
              h-[94dvh]
              sm:h-[90dvh]
              bg-neutral-950
              border
              border-white/15
              rounded-lg
              sm:rounded-xl
              overflow-hidden
              shadow-[0_0_100px_rgba(0,0,0,0.6)]
            "
            initial={{
              opacity: 0,
              scale: 0.82,
              y: 60,
              borderRadius: "24px",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              borderRadius: "12px",
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
              y: 30,
            }}
            transition={{
              duration: 0.55,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {/* Header */}
            <div
              className="
                h-12
                sm:h-14
                flex
                items-center
                justify-between
                px-4
                sm:px-6
                border-b
                border-white/10
                bg-neutral-950
              "
            >
              <div className="flex items-center gap-3">
                {/* Window controls */}
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                </div>

                <span
                  className="
                    text-xs
                    font-bold
                    tracking-[0.2em]
                    text-white
                  "
                >
                  {title}
                </span>
              </div>

              {/* Header actions */}
              <div className="flex items-center gap-4">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    hidden
                    sm:block
                    text-[10px]
                    tracking-widest
                    text-white/50
                    hover:text-white
                    transition-colors
                  "
                >
                  OPEN EXTERNALLY ↗
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project preview"
                  className="
                    text-2xl
                    leading-none
                    text-white/60
                    hover:text-white
                    transition-colors
                  "
                >
                  ×
                </button>
              </div>
            </div>

            {/* Live application */}
            <iframe
              src={url}
              title={`${title} application`}
              className="
                w-full
                h-[calc(100%-3rem)]
                sm:h-[calc(100%-3.5rem)]
                bg-white
                border-0
              "
              allow="clipboard-read; clipboard-write"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

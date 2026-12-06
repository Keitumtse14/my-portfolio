"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface ProjectCardPreviewProps {
  project: "nexus" | "grid" | "stack" | "atmos";
  url: string;
  title: string;
  image: string;
  alt: string;
  onClick: () => void;
}

export default function ProjectCardPreview({
  project,
  url,
  title,
  image,
  alt,
  onClick,
}: ProjectCardPreviewProps) {
  const [canEmbed, setCanEmbed] = useState(false);
  const [frameLoaded, setFrameLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    fetch(`/api/project-embed?project=${project}`)
      .then((response) => {
        if (!response.ok) throw new Error("Preview availability check failed");
        return response.json() as Promise<{ embeddable: boolean }>;
      })
      .then(({ embeddable }) => {
        if (active) setCanEmbed(embeddable);
      })
      .catch(() => {
        // Keep the supplied project image when the check cannot be completed.
        if (active) setCanEmbed(false);
      });

    return () => {
      active = false;
    };
  }, [project]);

  return (
    <div className="w-full min-w-0">
      <button
        type="button"
        onClick={onClick}
        aria-label={`Open ${title} project in a new tab`}
        className="
          relative block w-full aspect-video overflow-hidden rounded-sm
          cursor-pointer group bg-neutral-950 text-left
        "
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {canEmbed && (
          <iframe
            src={url}
            title={`${title} live application preview`}
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setFrameLoaded(true)}
            onError={() => setFrameLoaded(false)}
            className={`pointer-events-none absolute inset-0 h-full w-full border-0 bg-white transition-opacity duration-500 ${frameLoaded ? "opacity-100" : "opacity-0"}`}
          />
        )}

        <div
          className="
            absolute inset-0 flex items-center justify-center
            bg-black/0 transition-all duration-500
            group-hover:bg-black/40
          "
        >
          <span
            className="
              translate-y-3 border border-white/70 px-6 py-3
              text-xs tracking-[0.25em] text-white opacity-0
              transition-all duration-500
              group-hover:translate-y-0 group-hover:opacity-100
            "
          >
            ENTER {title.toUpperCase()} ↗
          </span>
        </div>
      </button>
    </div>
  );
}

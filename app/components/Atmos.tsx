"use client";

import Image from "next/image";
import { useState } from "react";
import ProjectPreview from "./ProjectPreview";
import ProjectVisitButton from "./ProjectViewButton";

export default function Atmos() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <>
      <section
        className="
          grid grid-cols-1 lg:grid-cols-2
          gap-8 lg:gap-12
          mt-24 sm:mt-36 lg:mt-60
          border-b-2 border-accent
          rounded-b-md pb-6
        "
      >
        {/* Project details */}
        <div
          className="
            flex flex-col justify-between
            gap-8 p-4 sm:p-6 min-w-0
          "
        >
          <div>
            <div className="font-bold pb-6 sm:pb-8">04</div>

            <h3
              className="
                text-[clamp(2.5rem,7vw,3.75rem)]
                font-bold pb-6 sm:pb-8
                uppercase leading-none
              "
            >
              Atmos
            </h3>

            <p
              className="
                text-lg sm:text-xl md:text-2xl
                pb-4 max-w-md
              "
            >
              Real-time weather forecasting app
            </p>

            <p
              className="
                text-[10px] min-[375px]:text-xs
                sm:text-sm tracking-wide
                leading-relaxed text-accent
              "
            >
              REACT · VITE · TANSTACK QUERY · LOCAL PERSISTENCE
            </p>
          </div>

          {/* Year and visit button */}
          <div
            className="
              flex items-center justify-between
              lg:items-end gap-4
            "
          >
            <div className="font-bold text-sm sm:text-base">2026</div>
            <ProjectVisitButton href="https://weather-app-black-seven-30.vercel.app/" />{" "}
          </div>
        </div>

        {/* Project image */}
        <div className="w-full min-w-0">
          <button
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            aria-label="Enter ATMOS project"
            className="
              relative block w-full aspect-video
              overflow-hidden rounded-sm
              cursor-pointer group
            "
          >
            <Image
              src="/atmos-app-project.jpg"
              alt="Atmos weather forecasting application preview"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="
                object-cover transition-transform
                duration-700 group-hover:scale-105
              "
            />

            {/* Hover overlay */}
            <div
              className="
                absolute inset-0 bg-black/0
                group-hover:bg-black/40
                transition-all duration-500
                flex items-center justify-center
              "
            >
              <span
                className="
                  text-white text-xs tracking-[0.25em]
                  border border-white/70 px-6 py-3
                  opacity-0 translate-y-3
                  group-hover:opacity-100
                  group-hover:translate-y-0
                  transition-all duration-500
                "
              >
                ENTER ATMOS ↗
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* ATMOS portal */}
      <ProjectPreview
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        url="https://weather-app-black-seven-30.vercel.app/"
        title="ATMOS"
      />
    </>
  );
}

"use client";

import { useState } from "react";
import ProjectPreview from "./ProjectPreview";
import ProjectCardPreview from "./ProjectCardPreview";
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

        {/* Live project preview with the existing image as a fallback */}
        <ProjectCardPreview
          project="atmos"
          url="https://weather-app-black-seven-30.vercel.app/"
          title="ATMOS"
          image="/atmos-app-project.jpg"
          alt="Atmos weather forecasting application preview"
          onClick={() => setIsPreviewOpen(true)}
        />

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

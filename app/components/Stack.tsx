"use client";

import { useState } from "react";
import ProjectPreview from "./ProjectPreview";
import ProjectCardPreview from "./ProjectCardPreview";
import ProjectViewButton from "./ProjectViewButton";

export default function Stack() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <>
      <section
        className="
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-8
          lg:gap-12
          mt-24
          sm:mt-36
          lg:mt-60
          border-b-2
          border-accent
          rounded-b-md
          pb-6
        "
      >
        {/* Project details */}
        <div
          className="
            flex
            flex-col
            justify-between
            gap-8
            p-4
            sm:p-6
            min-w-0
          "
        >
          <div>
            <div className="font-bold pb-6 sm:pb-8">03</div>

            <h3
              className="
                text-[clamp(2.5rem,7vw,3.75rem)]
                font-bold
                pb-6
                sm:pb-8
                uppercase
                leading-none
              "
            >
              STACK
            </h3>

            <p
              className="
                text-lg
                sm:text-xl
                md:text-2xl
                pb-4
                max-w-md
              "
            >
              Interactive data structures platform
            </p>

            <div className="space-y-2 text-accent">
              <p
                className="
                  text-[10px]
                  min-[375px]:text-xs
                  sm:text-sm
                  tracking-wide
                  leading-relaxed
                "
              >
                REACT · VITE · TANSTACK QUERY
              </p>

              <p
                className="
                  text-[10px]
                  min-[375px]:text-xs
                  sm:text-sm
                  tracking-wide
                  leading-relaxed
                "
              >
                DATA STRUCTURES · LOCAL PERSISTENCE
              </p>
            </div>
          </div>

          {/* Year and visit button */}
          <div
            className="
              flex
              items-center
              justify-between
              lg:items-end
              gap-4
            "
          >
            <div className="font-bold text-sm sm:text-base">2026</div>
            <ProjectViewButton href="https://dsa-app-tau.vercel.app/" />{" "}
          </div>
        </div>

        {/* Live project preview with the existing image as a fallback */}
        <ProjectCardPreview
          project="stack"
          url="https://dsa-app-tau.vercel.app/"
          title="STACK"
          image="/stack-app-project.jpg"
          alt="STACK interactive data structures platform preview"
          onClick={() => setIsPreviewOpen(true)}
        />

      </section>

      {/* STACK portal preview */}
      <ProjectPreview
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        url="https://dsa-app-tau.vercel.app/"
        title="STACK"
      />
    </>
  );
}

"use client";

import { useState } from "react";
import ProjectPreview from "./ProjectPreview";
import ProjectCardPreview from "./ProjectCardPreview";
import ProjectViewButton from "./ProjectViewButton";

export default function Nexus() {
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
            <div className="font-bold pb-6 sm:pb-8">01</div>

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
              NEXUS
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
              Team collaboration platform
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
                NEXT.JS · TYPESCRIPT · REACT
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
                REAL-TIME · PRODUCT ARCHITECTURE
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
            <ProjectViewButton href="https://nexus-chat-brown-iota.vercel.app/" />{" "}
          </div>
        </div>

        {/* Live project preview with the existing image as a fallback */}
        <ProjectCardPreview
          project="nexus"
          url="https://nexus-chat-brown-iota.vercel.app/"
          title="NEXUS"
          image="/nexus-chat-project.jpg"
          alt="NEXUS team collaboration platform preview"
          onClick={() => setIsPreviewOpen(true)}
        />

      </section>

      {/* NEXUS portal preview */}
      <ProjectPreview
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        url="https://nexus-chat-brown-iota.vercel.app/"
        title="NEXUS"
      />
    </>
  );
}

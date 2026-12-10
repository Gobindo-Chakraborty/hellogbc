import FrontendIcon from "@/components/icons/FrontendIcon";
import BackendIcon from "@/components/icons/BackendIcon";
import OtherToolsIcon from "@/components/icons/OtherToolsIcon";
import Technology from "@/components/ui/Technology";

import HTML from "@/components/icons/HTML";
import CSS from "@/components/icons/CSS";
import JavaScript from "@/components/icons/JavaScript";
import TypeScript from "@/components/icons/TypeScript";
import TailwindCSS from "@/components/icons/TailwindCSS";
import React from "@/components/icons/React";
import NextJS from "@/components/icons/NextJS";
import Git from "@/components/icons/Git";
import VScode from "@/components/icons/VScode";
import Figma from "@/components/icons/Figma";
import Photoshop from "@/components/icons/Photoshop";
import Illustrator from "@/components/icons/Illustrator";
import NodeJS from "@/components/icons/NodeJS";
import ExpressJS from "@/components/icons/ExpressJS";
import MongoDB from "@/components/icons/MongoDB";
import Docker from "@/components/icons/Docker";
import Jest from "@/components/icons/Jest";
import Vitest from "@/components/icons/Vitest";

export default function Skills() {
  return (
    <section
      className="mx-auto w-11/12 scroll-mt-25 max-sm:max-w-116.5 sm:w-10/12"
      id="skills"
    >
      <p className="text-light-blue text-[clamp(13px,5vw,20px)] uppercase sm:text-[20px]">
        Skills
      </p>
      <h2 className="text-light-text mt-2.5 text-[clamp(15px,4.5vw,24px)] font-bold sm:text-[28px] lg:text-[clamp(15px,2vw,28px)]">
        Technologies and tools I work with
      </h2>
      <p className="text-primary-text mt-3.75 leading-[150%] sm:text-[20px] lg:max-w-149 lg:max-2xl:text-[1rem]">
        Beyond coding, I work with tools like Figma and Adobe software to create
        better user experiences and visual designs.
      </p>
      <div className="mt-10 sm:mt-15 lg:max-2xl:mt-10">
        <div className="flex gap-2.5 sm:gap-4.5">
          <div className="bg-bright-light-bg flex h-12.5 w-13 shrink-0 items-center justify-center rounded-[10px] sm:h-15.5 sm:w-16.25 sm:rounded-[15px]">
            <FrontendIcon className="text-primary-text h-auto w-6.5 sm:w-8.25" />
          </div>
          <div>
            <h3 className="text-light-text text-[13px] font-semibold sm:text-[17px]">
              Frontend
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2.5 sm:mt-3 sm:gap-3">
              <Technology Path={HTML} name="HTML" aria-label="HTML" />
              <Technology Path={CSS} name="CSS" aria-label="CSS" />
              <Technology
                Path={JavaScript}
                name="JavaScript"
                aria-label="JavaScript"
              />
              <Technology
                Path={TypeScript}
                name="TypeScript"
                aria-label="TypeScript"
              />
              <Technology
                Path={TailwindCSS}
                name="TailwindCSS"
                aria-label="TailwindCSS"
              />
              <Technology Path={React} name="React" aria-label="React" />
              <Technology Path={NextJS} name="NextJS" aria-label="NextJS" />
            </div>
          </div>
        </div>

        <div className="mt-8.75 flex gap-2.5 sm:mt-15 sm:gap-4.5 lg:mt-7.5">
          <div className="bg-bright-light-bg flex h-12.5 w-13 shrink-0 items-center justify-center rounded-[10px] sm:h-15.5 sm:w-16.25 sm:rounded-[15px]">
            <BackendIcon className="text-primary-text h-6.25 w-auto sm:h-7.75" />
          </div>
          <div>
            <h3 className="text-light-text text-[13px] font-semibold sm:text-[17px]">
              Backend & Database
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2.5 sm:mt-3 sm:gap-3">
              <Technology Path={NodeJS} name="NodeJS" aria-label="NodeJS" />
              <Technology
                Path={ExpressJS}
                name="ExpressJS"
                aria-label="ExpressJS"
              />
              <Technology Path={MongoDB} name="MongoDB" aria-label="MongoDB" />
            </div>
          </div>
        </div>

        <div className="mt-8.75 flex gap-2.5 sm:mt-15 sm:gap-4.5 lg:mt-7.5">
          <div className="bg-bright-light-bg flex h-12.5 w-13 shrink-0 items-center justify-center rounded-[10px] sm:h-15.5 sm:w-16.25 sm:rounded-[15px]">
            <OtherToolsIcon className="text-primary-text h-auto w-5.75 sm:w-7" />
          </div>
          <div>
            <h3 className="text-light-text text-[13px] font-semibold sm:text-[17px]">
              Tools & Others
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2.5 sm:mt-3 sm:gap-3">
              <Technology
                Path={Git}
                name="Git & GitHub"
                aria-label="Git & GitHub"
              />
              <Technology Path={Figma} name="Figma" aria-label="Figma" />
              <Technology Path={VScode} name="VScode" aria-label="VScode" />
              <Technology Path={Docker} name="Docker" aria-label="Docker" />
              <Technology
                Path={Photoshop}
                name="Photoshop"
                aria-label="Photoshop"
              />
              <Technology
                Path={Illustrator}
                name="Illustrator"
                aria-label="Illustrator"
              />
              <Technology Path={Jest} name="Jest" aria-label="Jest" />
              <Technology Path={Vitest} name="Vitest" aria-label="Vitest" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

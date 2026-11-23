import PauseIcon from "@/components/icons/PauseIcon";
import WebDevIcon from "@/components/icons/WebDevIcon";
import ArrowRight from "@/components/icons/ArrowRight";
import Image from "next/image";
import Link from "next/link";
import React from "@/components/icons/React";
import NextJSCircle from "@/components/icons/NextJSCircle";
import NodeJSCircle from "@/components/icons/NodeJSCircle";
import MongoDBCircle from "@/components/icons/MongoDBCircle";

export default function Hero() {
  return (
    <section
      className="mx-auto mt-12.5 w-11/12 max-w-290.25 pt-12.5 sm:mt-20 sm:pt-16"
      id="home"
    >
      <div className="flex items-end gap-15">
        <div className="relative mx-auto w-11/12 max-w-116.5">
          <div className="bg-gradient-blur absolute -z-10 mt-[53.87%] h-[67.53%] min-w-full rounded-full blur-[100px]"></div>
          <Image
            className="bg-primary-bg"
            src="/assets/images/gbc-profile.png"
            alt="GBC Profile Picture"
            width={1231}
            height={1152}
          />
        </div>

        <div className="mx-auto mt-12.5 w-11/12 pl-0.5 sm:w-auto">
          <p className="text-light-blue text-xl font-medium sm:text-2xl">
            Hello, I’m
          </p>
          <h1 className="text-light-text mt-5 text-2xl font-semibold sm:text-5xl">
            Gobindo Chakraborty
          </h1>
          <p className="text-light-blue-soft mt-5 flex items-center gap-2 text-xl font-medium sm:text-2xl">
            <WebDevIcon className="h-6.75 w-6.75" />
            Web Developer
          </p>
          <p className="mt-5 max-w-158.75 text-xl leading-[150%] font-medium sm:text-2xl">
            I’m a frontend-focused web developer passionate about creating
            modern, responsive, and user-friendly experiences. I also explore
            full-stack development, UI design in Figma, and digital creativity.
          </p>

          <div className="mt-8.75 flex gap-2.5 sm:gap-6.25">
            <Link
              href="#about"
              className="bg-light-blue flex items-center gap-1.5 rounded-xl px-3 py-2.5 sm:gap-4.25 sm:rounded-[20px] sm:px-7.25 sm:py-4.25"
            >
              <PauseIcon className="text-light-text h-4.5 w-4.5 sm:h-6.5 sm:w-6.5" />
              <span className="text-secondary-bg text-[10px] font-semibold sm:text-[17px]">
                Watch Introduction
              </span>
            </Link>

            <Link
              href="#projects"
              className="border-light-blue flex items-center gap-1.25 rounded-xl border-2 px-5 py-3.5 sm:gap-2.25 sm:rounded-[20px] sm:px-11.75 sm:py-4.75"
            >
              <span className="text-primary-text text-[10px] font-semibold sm:text-[17px]">
                View My Projects
              </span>
              <ArrowRight className="text-light-blue h-auto w-2.5 sm:w-3.25" />
            </Link>
          </div>

          <div className="mt-8.75 flex gap-5 sm:mt-12.5 sm:gap-15">
            <div className="flex items-center gap-1.25 sm:gap-2.5">
              <React className="h-3.75 w-3.75 sm:h-7 sm:w-7" />
              <span className="text-[10px] font-normal sm:text-[13px]">
                React
              </span>
            </div>
            <div className="flex items-center gap-1.25 sm:gap-2.5">
              <NextJSCircle className="h-3.75 w-3.75 sm:h-7 sm:w-7" />
              <span className="text-[10px] font-normal sm:text-[13px]">
                Next.js
              </span>
            </div>
            <div className="flex items-center gap-1.25 sm:gap-2.5">
              <NodeJSCircle className="h-3.75 w-3.75 sm:h-7 sm:w-7" />
              <span className="text-[10px] font-normal sm:text-[13px]">
                Node.js
              </span>
            </div>
            <div className="flex items-center gap-1.25 sm:gap-2.5">
              <MongoDBCircle className="h-3.75 w-3.75 sm:h-7 sm:w-7" />
              <span className="text-[10px] font-normal sm:text-[13px]">
                MongoDB
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-secondary-border mx-auto mt-12.5 w-11/12 rounded-[10px] border border-l-5 py-4.25 pr-1.75 pl-4.5 sm:mt-17.5 sm:w-full sm:py-5.75 sm:pr-4 sm:pl-7.5">
        <p className="text-secondary-text text-[13px] leading-[150%] sm:text-[20px]">
          I’ve an 18 letters long name and it’s hard to spell. But you can call
          me <span className="text-status-text font-bold">Gobi</span> or in
          short GBC. And I’ve no logo, so I used a Question mark with 3 dots
          representing GBC.
        </p>
      </div>
    </section>
  );
}

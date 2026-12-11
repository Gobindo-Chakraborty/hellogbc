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
      className="mx-auto mt-12.5 w-11/12 scroll-mt-25 pt-12.5 sm:mt-6.25 sm:w-10/12 sm:pt-16 md:mt-12.5 lg:mt-10 lg:w-11/12 lg:max-w-251 2xl:mt-20 2xl:max-w-290.25"
      id="home"
    >
      <div className="lg:flex lg:items-end lg:justify-center lg:gap-10.5 2xl:gap-15">
        <div className="relative mx-auto max-w-116.5 shrink-0 sm:mx-0 sm:w-73.5 md:w-92 lg:w-94.5 2xl:w-116.5">
          <div className="bg-gradient-blur absolute -z-10 mt-[53.87%] h-[67.53%] min-w-full rounded-full blur-[100px]"></div>
          <Image
            className="from-profile-bg-top to-profile-bg-bottom bg-linear-to-b"
            src="/assets/images/gbc-profile.png"
            alt="GBC Profile Picture"
            width={1231}
            height={1152}
          />
        </div>

        <div className="mx-auto mt-12.5 pl-0.5 max-sm:max-w-116.5 sm:mt-10.25 sm:w-auto md:mt-15.5 lg:mx-0 lg:mt-0">
          <p className="text-light-blue text-[clamp(1.25rem,5vw,1.5rem)] leading-[135%] font-medium">
            Hello, I’m
          </p>
          <h1 className="text-light-text mt-5 text-[clamp(1.5rem,8vw,2.5625rem)] leading-[135%] font-semibold md:text-5xl lg:max-2xl:text-[2.25rem]">
            Gobindo Chakraborty
          </h1>
          <p className="text-light-blue-soft mt-5 flex items-center gap-2 text-[clamp(1.25rem,5vw,1.5rem)] leading-[135%] font-medium">
            <WebDevIcon className="h-6.75 w-6.75" />
            Web Developer
          </p>
          <p className="mt-5 text-[clamp(1.25rem,5vw,1.5rem)] leading-[150%] font-medium lg:max-w-145.5 lg:max-2xl:text-[1.25rem] 2xl:max-w-158.75">
            I’m a frontend-focused web developer passionate about creating
            modern, responsive, and user-friendly experiences. I also explore
            full-stack development, UI design in Figma, and digital creativity.
          </p>

          <div className="mt-8.75 flex flex-col gap-6.25 sm:flex-row lg:max-2xl:mt-5">
            <Link
              href="#about"
              className="bg-light-blue flex w-full items-center justify-center gap-2.5 rounded-full px-1 py-2.5 max-sm:h-14 sm:max-w-64.5 sm:gap-4.25 2xl:py-3.75"
            >
              <PauseIcon className="text-pause-icon h-4.5 w-auto shrink-0 sm:h-5" />
              <span className="text-secondary-bg text-[17px] font-semibold">
                Watch Introduction
              </span>
            </Link>

            <Link
              href="#projects"
              className="border-light-blue flex w-full items-center justify-center gap-2.25 rounded-full border-2 px-1 py-2.5 max-sm:h-14 sm:max-w-64.5 2xl:py-3.75"
            >
              <span className="text-header-text text-[17px] font-semibold">
                View My Projects
              </span>
              <ArrowRight className="text-light-blue h-auto w-2.5 shrink-0 sm:w-3.25" />
            </Link>
          </div>

          <div className="xs:justify-between mt-[clamp(35px,8vw,50px)] flex w-full max-w-130 gap-5 max-lg:flex-wrap sm:mt-12.5 lg:max-2xl:mt-5">
            <div className="flex items-center gap-[0.385em] sm:gap-2.5">
              <React className="h-auto w-[clamp(15px,4vw,28px)]" />
              <span className="text-hero-icon-text text-[clamp(10px,3vw,13px)] font-normal">
                React
              </span>
            </div>
            <div className="flex items-center gap-[0.385em] sm:gap-2.5">
              <NextJSCircle className="h-auto w-[clamp(15px,4vw,28px)]" />
              <span className="text-hero-icon-text text-[clamp(10px,3vw,13px)] font-normal">
                Next.js
              </span>
            </div>
            <div className="flex items-center gap-[0.385em] sm:gap-2.5">
              <NodeJSCircle className="h-auto w-[clamp(15px,4vw,28px)]" />
              <span className="text-hero-icon-text text-[clamp(10px,3vw,13px)] font-normal">
                Node.js
              </span>
            </div>
            <div className="flex items-center gap-[0.385em] sm:gap-2.5">
              <MongoDBCircle className="h-auto w-[clamp(15px,4vw,28px)]" />
              <span className="text-hero-icon-text text-[clamp(10px,3vw,13px)] font-normal">
                MongoDB
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-secondary-border bg-notice-bg mx-auto mt-[clamp(50px,10vw,70px)] rounded-[10px] border border-l-5 py-4.25 pr-1.75 pl-4.5 max-sm:max-w-116.5 sm:w-full sm:py-5.75 sm:pr-4 sm:pl-7.5 lg:max-2xl:mt-14.5">
        <p className="text-secondary-text text-[clamp(0.8125rem,3vw,1.25rem)] leading-[150%]">
          I’ve an 18 letters long name and it’s hard to spell. But you can call
          me <span className="text-status-text font-bold">Gobi</span> or in
          short GBC. And I’ve no logo, so I used a Question mark with 3 dots
          representing GBC.
        </p>
      </div>
    </section>
  );
}

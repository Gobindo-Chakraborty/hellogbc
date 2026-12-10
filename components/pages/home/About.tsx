import ArrowRight from "@/components/icons/ArrowRight";
import Link from "next/link";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto w-11/12 scroll-mt-25 max-sm:max-w-116.5 sm:w-10/12"
    >
      <p className="text-light-blue text-[clamp(13px,5vw,20px)] uppercase">
        About Me
      </p>
      <h2 className="text-light-text mt-2.5 text-[clamp(15px,4.5vw,24px)] leading-[150%] font-bold sm:text-[clamp(24px,4vw,38px)] lg:text-[clamp(15px,2vw,38px)] 2xl:whitespace-nowrap">
        My Journey & Perspective - Unfiltered
      </h2>
      <p className="text-primary-text mt-3.75 leading-[150%] sm:text-[20px] lg:max-w-158.25 lg:max-2xl:text-[1rem]">
        I specialize in building responsive, clean, and interactive user
        interfaces using modern web technologies. While frontend is my strongest
        area, I also have experience with full-stack development and enjoy
        learning how complete systems work.
      </p>
      <video
        controls
        playsInline
        preload="none"
        poster="/assets/images/gbc-thumbnail.jpg"
        className="mt-10 aspect-video w-full rounded-[7px] sm:mt-12.5 sm:rounded-xl lg:max-w-153.25"
      >
        <source src="/assets/videos/gbc-intro.mp4" type="video/mp4" />
        Your browser does not support the video element.
      </video>
      <p className="text-primary-text mt-2.5 text-[clamp(13px,5vw,20px)] leading-[150%] sm:mt-7.5 lg:max-2xl:text-[1rem]">
        A web developer from - Cumilla, Bangladesh
      </p>
      <div className="mt-6.25 flex flex-col items-center gap-12.5 sm:mt-7.5 sm:flex-row sm:gap-17.5">
        <button
          type="button"
          className="border-light-blue flex cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 py-4 pr-4.25 pl-5.25 max-sm:w-full sm:px-10.75 sm:py-4.75 lg:max-2xl:px-7 lg:max-2xl:py-3"
        >
          <span className="text-primary-text text-[clamp(10px,4vw,17px)] font-semibold">
            Download Resume
          </span>
          <ArrowRight className="text-light-blue h-auto w-3.25 shrink-0 rotate-90" />
        </button>

        <Link
          className="text-light-blue text-[clamp(10px,4vw,17px)] font-semibold"
          href="/about"
        >
          More Info...
        </Link>
      </div>
    </section>
  );
}

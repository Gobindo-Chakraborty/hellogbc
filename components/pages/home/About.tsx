import ArrowRight from "@/components/icons/ArrowRight";
import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="mx-auto w-11/12 scroll-mt-24">
      <p className="text-light-blue text-[13px] uppercase sm:text-[20px]">
        About Me
      </p>
      <h2 className="text-light-text mt-2.5 text-[15px] leading-[150%] font-bold whitespace-nowrap sm:text-[38px]">
        My Journey & Perspective - Unfiltered
      </h2>
      <p className="text-primary-text mt-3.75 max-w-158.25 leading-[150%] sm:text-[20px]">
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
        className="mt-10 aspect-video w-full max-w-153.25 rounded-[7px] sm:mt-12.5 sm:rounded-xl"
      >
        <source src="/assets/videos/gbc-intro.mp4" type="video/mp4" />
        Your browser does not support the video element.
      </video>
      <p className="text-primary-text mt-2.5 text-[13px] leading-[150%] sm:mt-7.5 sm:text-[20px]">
        A web developer from - Cumilla, Bangladesh
      </p>
      <div className="mt-6.25 flex items-center gap-12.5 sm:mt-7.5 sm:gap-17.5">
        <button
          type="button"
          className="border-light-blue flex cursor-pointer items-center gap-1.25 rounded-xl border-2 py-4 pr-4.25 pl-5.25 sm:gap-2.5 sm:rounded-[20px] sm:px-10.75 sm:py-4.75"
        >
          <span className="text-primary-text text-[10px] font-semibold sm:text-[17px]">
            Download Resume
          </span>
          <ArrowRight className="text-light-blue h-auto w-2.5 rotate-90 sm:w-3.25" />
        </button>

        <Link
          className="text-light-blue text-[10px] font-semibold sm:text-[17px]"
          href="/about"
        >
          More Info...
        </Link>
      </div>
    </section>
  );
}

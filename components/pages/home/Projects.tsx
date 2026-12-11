import ArrowRight from "@/components/icons/ArrowRight";
import Link from "next/link";
import Project from "@/components/ui/Project";

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto mt-25 w-11/12 max-w-379 scroll-mt-25 max-sm:max-w-116.5 sm:w-10/12 lg:w-11/12 2xl:mt-50"
    >
      <div className="relative">
        <div>
          <p className="text-light-blue text-[clamp(13px,5vw,20px)] uppercase">
            My Projects
          </p>
          <h2 className="text-light-text mt-2.5 text-[24px] font-bold sm:text-[38px]">
            Real-World Projects
          </h2>
          <p className="mt-3.75 max-w-175.5 leading-[150%] sm:text-xl">
            A selection of websites and applications I’ve built. Each project
            helped me improve my skills and grow as a developer.
          </p>
        </div>

        <Link
          href="/projects"
          className="absolute top-0 right-0 mt-1 flex shrink-0 items-center gap-1.25 sm:gap-3 lg:mt-15.5"
        >
          <span className="text-light-blue text-[13px] sm:text-base">
            View All Projects
          </span>
          <ArrowRight className="text-light-blue h-auto w-2.5 sm:w-3.25" />
        </Link>
      </div>

      <div className="mx-auto mt-10 grid w-full gap-10 sm:mt-15 sm:grid-cols-[repeat(auto-fit,minmax(240px,1fr))] sm:gap-x-5 sm:gap-y-12 md:grid-cols-[repeat(auto-fit,minmax(303px,1fr))] xl:grid-cols-[repeat(auto-fit,minmax(350px,1fr))] 2xl:grid-cols-[repeat(auto-fit,minmax(400px,1fr))] 2xl:gap-x-8 2xl:gap-y-17.5">
        {<Project limit={6} />}
      </div>
    </section>
  );
}

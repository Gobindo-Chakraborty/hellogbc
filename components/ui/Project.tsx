import ArrowRight from "@/components/icons/ArrowRight";
import Link from "next/link";
import { projects } from "@/data/projects";
import Image from "next/image";
import GithubFill from "@/components/icons/GithubFill";

type ProjectProps = {
  limit?: number;
};

export default function Project({ limit }: ProjectProps) {
  const displayedProjects = limit ? projects.slice(0, limit) : projects;

  return displayedProjects.map((project) => (
    <div
      key={project.title}
      className="border-secondary-border bg-secondary-bg grid max-w-121 grid-rows-[auto_1fr_auto] gap-5 rounded-[10px] border-2 px-2.75 pt-2.5 pb-3.75 sm:gap-5 2xl:px-6 2xl:pt-3.25 2xl:pb-6.5"
    >
      <Image
        className="rounded-[7px]"
        src={project.image}
        width={1200}
        height={630}
        alt={project.imageAlt}
      />
      <div className="flex flex-1 flex-col gap-3 2xl:ml-2.5">
        <h3 className="">
          <span className="text-secondary-text text-[clamp(13px,4.5vw,20px)] sm:text-[13px] 2xl:text-[20px]">
            {project.type}
          </span>{" "}
          :{" "}
          <span className="text-light-text text-[clamp(16px,5.5vw,24px)] font-semibold sm:text-[16px] 2xl:text-[24px]">
            {project.title}
          </span>
        </h3>
        <Link
          className="text-secondary-text text-[clamp(15px,5vw,20px)] hover:underline sm:text-[15px] 2xl:text-[20px]"
          href={project.liveUrl}
          target="_blank"
        >
          {project.urlText}
        </Link>
        <div className="flex items-start gap-7.5">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => {
              return (
                <span
                  className="text-light-blue-soft bg-soft-light-bg border-secondary-border xs:px-2.75 xs:py-1.5 rounded-full border px-2 py-1 text-[clamp(10px,3vw,15px)] font-bold sm:px-2 sm:py-1 sm:text-[10px] lg:border-2 lg:px-4 lg:py-2 2xl:text-[15px]"
                  key={tech}
                >
                  {tech}
                </span>
              );
            })}
          </div>
          <span className="text-status-text shrink-0 pt-1.25 text-[clamp(10px,3vw,15px)] font-bold sm:text-[10px] lg:pt-2.5 2xl:text-[15px]">
            {project.status}
          </span>
        </div>
      </div>

      <div className="flex flex-1 items-center gap-12.5 pt-2 sm:gap-8 lg:ml-2.5 lg:gap-18.25">
        <a
          className="text-light-blue-soft flex items-center gap-1.25 md:gap-2"
          href={project.liveUrl}
          target="_blank"
        >
          <span className="xs:text-[15px] shrink-0 text-[13px] font-bold sm:text-[13px] 2xl:text-[15px]">
            Live Site
          </span>
          <ArrowRight className="h-auto w-2.5 shrink-0 md:w-3.25" />
        </a>

        <a
          className="text-secondary-text flex items-center gap-1.25 md:gap-2"
          href={project.githubUrl}
          target="_blank"
        >
          <GithubFill className="h-auto w-4 shrink-0 md:w-5.25" />
          <span className="xs:text-[15px] shrink-0 text-[13px] font-bold sm:text-[13px] 2xl:text-[15px]">
            Source Code
          </span>
        </a>
      </div>
    </div>
  ));
}

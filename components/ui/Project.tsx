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
      className="border-secondary-border bg-secondary-bg flex max-w-121 flex-col rounded-[10px] border-2 px-2.75 pt-2.5 pb-3.75 sm:px-6 sm:pt-3.25 sm:pb-6.5"
    >
      <Image
        className="rounded-[7px]"
        src={project.image}
        width={1200}
        height={630}
        alt={project.imageAlt}
      />
      <div className="mt-5 flex flex-col gap-5 sm:mt-6.25 sm:ml-2.5">
        <h3 className="">
          <span className="text-secondary-text text-[13px] sm:text-[20px]">
            {project.type}
          </span>{" "}
          :{" "}
          <span className="text-light-text text-[16px] font-semibold sm:text-[24px]">
            {project.title}
          </span>
        </h3>
        <Link
          className="text-secondary-text text-[15px] hover:underline sm:text-[20px]"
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
                  className="text-light-blue-soft bg-soft-light-bg border-secondary-border rounded-full border px-2 py-1 text-[10px] font-bold sm:border-2 sm:px-4 sm:py-2 sm:text-[15px]"
                  key={tech}
                >
                  {tech}
                </span>
              );
            })}
          </div>
          <span className="text-status-text shrink-0 pt-1.25 text-[10px] font-bold sm:pt-2.5 sm:text-[15px]">
            {project.status}
          </span>
        </div>
      </div>

      <div className="mt-auto flex items-center gap-12.5 pt-7.5 sm:ml-2.5 sm:gap-18.25">
        <a
          className="text-light-blue-soft flex items-center gap-1.25 sm:gap-2"
          href={project.liveUrl}
          target="_blank"
        >
          <span className="text-[13px] font-bold sm:text-[15px]">
            Live Site
          </span>
          <ArrowRight className="h-auto w-2.5 sm:w-3.25" />
        </a>

        <a
          className="text-secondary-text flex items-center gap-1.25 sm:gap-2"
          href={project.githubUrl}
          target="_blank"
        >
          <GithubFill className="h-auto w-4 sm:w-5.25" />
          <span className="text-[13px] font-bold sm:text-[15px]">
            Source Code
          </span>
        </a>
      </div>
    </div>
  ));
}

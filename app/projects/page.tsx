import FilterIcon from "@/components/icons/FilterIcon";
import Project from "@/components/ui/Project";

export default function ProjectPage() {
  return (
    <section className="mx-auto mt-12.5 mb-20 w-11/12 max-w-379 scroll-mt-25 pt-12.5 max-sm:max-w-116.5 sm:mt-15 sm:mb-39 sm:w-10/12 md:mt-16 lg:mt-17 lg:w-11/12 2xl:mt-20 2xl:mb-43 2xl:pt-27.5">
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

        <div className="group absolute top-0 right-0 mt-1 h-max w-max lg:mt-15.5">
          <button
            type="button"
            className="flex shrink-0 cursor-pointer items-center gap-1.25 sm:gap-2.5 sm:pb-3.25"
          >
            <span className="text-light-blue text-[13px] sm:text-base">
              Filter Categories
            </span>
            <FilterIcon className="text-light-blue h-auto w-4 shrink-0 sm:w-5.25" />
          </button>

          <div className="bg-secondary-bg border-secondary-border absolute right-0 hidden w-max rounded-[10px] border-2 p-3.75 leading-[100%] shadow-[-3px_3px_4px_0px_rgba(9,38,65,0.4)] group-focus-within:block group-hover:block sm:p-5 sm:shadow-[-7px_7px_4px_0px_rgba(9,38,65,0.4)]">
            <h3 className="text-[14px] font-bold sm:text-[20px]">
              Total ( <span className="text-light-blue">7</span> )
            </h3>

            <label className="mt-3.75 ml-3.75 block cursor-pointer text-[14px] font-semibold sm:mt-5 sm:ml-5 sm:text-[20px]">
              <input
                className="accent-primary-text cursor-pointer"
                type="checkbox"
                name="categories"
                id="categories"
                defaultChecked
              />
              <span className="ml-1.75 sm:ml-2.5">Websites</span> ({" "}
              <span className="text-light-blue">7</span> )
            </label>

            <div className="mt-3.75 ml-6.25 flex flex-col gap-3.75 sm:mt-5 sm:ml-10">
              <label className="cursor-pointer text-[14px] sm:text-[20px]">
                <input
                  className="accent-primary-text cursor-pointer"
                  type="checkbox"
                  name="categories"
                  id="categories"
                />
                <span className="ml-1.75 sm:ml-2.5">Portfolio</span> ({" "}
                <span className="text-light-blue">4</span> )
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 grid w-full gap-10 sm:mt-15 sm:grid-cols-[repeat(auto-fit,minmax(240px,1fr))] sm:gap-x-5 sm:gap-y-12 md:grid-cols-[repeat(auto-fit,minmax(303px,1fr))] xl:grid-cols-[repeat(auto-fit,minmax(350px,1fr))] 2xl:grid-cols-[repeat(auto-fit,minmax(400px,1fr))] 2xl:gap-x-8 2xl:gap-y-17.5">
        {<Project />}
      </div>
    </section>
  );
}

import Hero from "@/components/pages/home/Hero";
import Projects from "@/components/pages/home/Projects";
import About from "@/components/pages/home/About";
import Skills from "@/components/pages/home/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <div className="mx-auto mt-25 mb-24.25 flex max-w-379 flex-col gap-25 sm:mb-22 lg:w-11/12 lg:flex-row lg:gap-10 xl:gap-17 2xl:mt-50 2xl:gap-25">
        <About />
        <div className="bg-secondary-border hidden w-px self-stretch lg:block" />
        <Skills />
      </div>
    </>
  );
}

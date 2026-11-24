import Hero from "@/components/pages/home/Hero";
import Projects from "@/components/pages/home/Projects";
import About from "@/components/pages/home/About";
import Skills from "@/components/pages/home/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <div className="mx-auto mt-20 mb-24.25 flex max-w-379 flex-col gap-25 sm:mt-50 sm:mb-22 sm:flex-row">
        <About />
        <div className="bg-secondary-border hidden w-px self-stretch sm:block" />
        <Skills />
      </div>
    </>
  );
}

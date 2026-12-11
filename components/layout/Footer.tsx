import Link from "next/link";

import Github from "@/components/icons/Github";
import Linkedin from "@/components/icons/Linkedin";
import Twitter from "@/components/icons/Twitter";

export default function Footer() {
  return (
    <footer className="bg-secondary-darker-bg border-secondary-border text-header-text w-full border-t-2">
      <div className="mx-auto mt-10.25 mb-10 grid w-11/12 max-w-384 grid-cols-1 items-center gap-7 text-center sm:gap-9 md:mt-10.5 md:mb-11 md:grid-cols-3">
        <p className="md:justify-self-start">
          &copy; <span className="font-bold">GBC</span> - 2026
        </p>

        <nav className="md:justify-self-center md:max-lg:-translate-x-20">
          <ul className="flex justify-center gap-5">
            <li>
              <a
                href="https://github.com/Gobindo-Chakraborty"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-blue-soft"
              >
                <Github className="h-6 w-auto -translate-y-0.5" />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/gobindo-chakraborty"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-blue-soft"
              >
                <Linkedin className="h-5 w-auto" />
              </a>
            </li>
            <li>
              <a
                href="https://x.com/hellogbc723"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-blue-soft"
              >
                <Twitter className="h-5 w-auto" />
              </a>
            </li>
          </ul>
        </nav>

        <nav className="md:justify-self-end">
          <ul className="flex justify-center gap-[clamp(20px,7vw,30px)] lg:gap-10.75">
            <li>
              <Link className="hover:underline" href="/#home">
                Home
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/#projects">
                Projects
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/#about">
                About
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/#skills">
                Skills
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

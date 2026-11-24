import Link from "next/link";

import Github from "@/components/icons/Github";
import Linkedin from "@/components/icons/Linkedin";
import Twitter from "@/components/icons/Twitter";

export default function Footer() {
  return (
    <footer className="bg-secondary-darker-bg border-secondary-border w-full border-t-2">
      <div className="mx-auto mt-10.25 mb-10 grid w-11/12 max-w-384 grid-cols-1 items-center gap-5 text-center sm:mt-10.5 sm:mb-11 sm:grid-cols-3">
        <p className="sm:justify-self-start">
          &copy; <span className="font-bold">GBC</span> - 2026
        </p>

        <nav className="sm:justify-self-center">
          <ul className="flex justify-center gap-5 sm:gap-4.5">
            <li>
              <a
                href="https://github.com/Gobindo-Chakraborty"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-blue-soft"
              >
                <Github className="h-5.5 w-auto sm:h-6" />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/gobindo-chakraborty"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-blue-soft"
              >
                <Linkedin className="h-4 w-auto sm:h-5" />
              </a>
            </li>
            <li>
              <a
                href="https://x.com/hellogbc723"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-blue-soft"
              >
                <Twitter className="h-4.25 w-auto sm:h-5" />
              </a>
            </li>
          </ul>
        </nav>

        <nav className="sm:justify-self-end">
          <ul className="flex justify-center gap-5 text-[12px] sm:gap-10.75 sm:text-base">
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

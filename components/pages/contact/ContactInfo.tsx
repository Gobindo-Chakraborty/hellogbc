import GithubFill from "@/components/icons/GithubFill";
import LinkedinFill from "@/components/icons/LinkedinFill";
import LocationFill from "@/components/icons/LocationFill";
import MailFill from "@/components/icons/MailFill";

export default function ContactInfo() {
  return (
    <section className="pl-1.25 sm:pl-0 lg:max-xl:max-w-190 xl:max-2xl:mt-10.25">
      <h2 className="text-light-text text-[clamp(24px,8vw,38px)] font-bold whitespace-nowrap sm:text-[38px]">
        Let’s Work <span className="text-light-blue">Together</span>
      </h2>
      <ul className="mt-10 flex flex-col gap-7.5 sm:mt-12.5 sm:gap-10 lg:max-xl:flex-row lg:max-xl:flex-wrap">
        <li className="flex items-start gap-3 sm:gap-6.25">
          <div className="bg-darker-blue-bg border-bright-light-border flex h-10.5 w-10.5 items-center justify-center rounded-lg border sm:h-14.25 sm:w-14.25 sm:rounded-[15px]">
            <MailFill className="text-light-blue-soft h-auto w-4.75 sm:w-6.25" />
          </div>
          <div className="flex flex-col gap-1.25 sm:gap-1.75">
            <p className="text-light-blue-soft leading-[100%] font-medium">
              Email
            </p>
            <a
              className="text-primary-text text-[clamp(12px,3.8vw,16px)] font-medium"
              href="mailto:gobindochakraborty108@gmail.com"
            >
              gobindochakraborty108@gmail.com
            </a>
            <p className="text-secondary-text text-[clamp(10px,2.8vw,14px)] sm:-mt-0.5">
              (Usually replies within 24 hours)
            </p>
          </div>
        </li>

        <li className="flex items-start gap-3 sm:gap-6.25">
          <div className="bg-darker-blue-bg border-bright-light-border flex h-10.5 w-10.5 items-center justify-center rounded-lg border sm:h-14.25 sm:w-14.25 sm:rounded-[15px]">
            <LocationFill className="text-light-blue-soft h-auto w-4 sm:w-5" />
          </div>
          <div className="flex flex-col gap-1.25 sm:gap-1.75">
            <p className="text-light-blue-soft leading-[100%] font-medium">
              Location
            </p>
            <p className="text-primary-text text-[clamp(12px,3.8vw,16px)] font-medium">
              Cumilla, Bangladesh
            </p>
            <p className="text-secondary-text text-[clamp(10px,2.8vw,14px)] sm:-mt-0.5">
              Open to remote work
            </p>
          </div>
        </li>

        <li className="flex items-start gap-3 sm:gap-6.25">
          <div className="bg-darker-blue-bg border-bright-light-border flex h-10.5 w-10.5 items-center justify-center rounded-lg border sm:h-14.25 sm:w-14.25 sm:rounded-[15px]">
            <LinkedinFill className="text-light-blue-soft h-auto w-4.5 sm:w-6.25" />
          </div>
          <div className="flex flex-col gap-1.25 sm:gap-1.75">
            <p className="text-light-blue-soft leading-[100%] font-medium">
              LinkedIn
            </p>
            <a
              className="text-primary-text text-[clamp(12px,3.8vw,16px)] font-medium"
              href="https://www.linkedin.com/in/gobindo-chakraborty"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/gobindo-chakraborty
            </a>
          </div>
        </li>

        <li className="flex items-start gap-3 sm:gap-6.25">
          <div className="bg-darker-blue-bg border-bright-light-border flex h-10.5 w-10.5 items-center justify-center rounded-lg border sm:h-14.25 sm:w-14.25 sm:rounded-[15px]">
            <GithubFill className="text-light-blue-soft h-auto w-5.5 sm:w-6.5" />
          </div>
          <div className="flex flex-col gap-1.25 sm:gap-1.75">
            <p className="text-light-blue-soft leading-[100%] font-medium">
              GitHub
            </p>
            <a
              className="text-primary-text text-[clamp(12px,3.8vw,16px)] font-medium"
              href="https://github.com/Gobindo-Chakraborty"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/Gobindo-Chakraborty
            </a>
          </div>
        </li>
      </ul>
    </section>
  );
}

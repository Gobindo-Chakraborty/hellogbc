"use client";

import { sendEmail } from "@/app/actions/send-email";

import MailIcon from "@/components/icons/MailIcon";
import MessageIcon from "@/components/icons/MessageIcon";
import ProfileIcon from "@/components/icons/ProfileIcon";
import SendIcon from "@/components/icons/SendIcon";

export default function ContactForm() {
  return (
    <section className="w-full max-w-204.75">
      <form
        className="bg-secondary-bg border-bright-light-border rounded-[10px] border px-3.75 pt-5 pb-7.5 sm:rounded-[20px] sm:px-11.25 sm:pt-12 sm:pb-12"
        action={sendEmail}
      >
        <div className="flex gap-3.75 sm:gap-6.25">
          <SendIcon className="text-light-blue-soft h-max w-[clamp(26px,9vw,41px)] shrink-0" />
          <div className="flex flex-col gap-2.5">
            <h2 className="text-light-text text-[clamp(20px,7vw,30px)] font-semibold sm:text-[30px]">
              Send a Message
            </h2>
            <p className="mr-6 max-w-115.5 text-[clamp(12px,4vw,17px)] leading-[150%] sm:text-[17px]">
              Tell me about your project, opportunity, or just say hello. I’ll
              get back to you as soon as I can.
            </p>
          </div>
        </div>

        <div className="mt-7.5 flex flex-col gap-7.5 sm:mt-8 sm:gap-7.75">
          <div className="flex flex-col gap-2">
            <label
              className="text-[15px] font-medium sm:text-[18px]"
              htmlFor="name"
            >
              Your Name
            </label>
            <div className="bg-primary-bg border-bright-light-border flex items-center gap-3.75 rounded-[10px] border p-4.25 sm:gap-5 sm:rounded-[15px] sm:px-5.5 sm:py-5.25">
              <ProfileIcon className="text-light-blue-soft h-4 w-auto shrink-0 sm:h-5.5" />
              <input
                className="placeholder:text-secondary-text text-light-text w-full text-[15px] leading-[100%] outline-none placeholder:text-base placeholder:text-[15px] placeholder:leading-[100%] sm:text-base"
                type="text"
                name="name"
                id="name"
                placeholder="Enter your name"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              className="text-[15px] font-medium sm:text-[18px]"
              htmlFor="email"
            >
              Email Address
            </label>
            <div className="bg-primary-bg border-bright-light-border flex items-center gap-3.75 rounded-[10px] border p-4.25 sm:gap-5 sm:rounded-[15px] sm:px-5.5 sm:py-5.25">
              <MailIcon className="text-light-blue-soft h-4 w-auto shrink-0 sm:h-5.5" />
              <input
                className="placeholder:text-secondary-text text-light-text w-full text-[15px] leading-[100%] outline-none placeholder:text-base placeholder:text-[15px] placeholder:leading-[100%] sm:text-base"
                type="email"
                name="email"
                id="email"
                placeholder="Enter your email address"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              className="text-[15px] font-medium sm:text-[18px]"
              htmlFor="message"
            >
              Message
            </label>
            <div className="bg-primary-bg border-bright-light-border flex items-center gap-3.75 rounded-[10px] border p-4.25 sm:gap-5 sm:rounded-[15px] sm:px-5.5 sm:py-5.25">
              <MessageIcon className="text-light-blue-soft h-4 w-auto shrink-0 self-start sm:h-5.5" />
              <textarea
                className="placeholder:text-secondary-text text-light-text -mt-0.75 w-full resize-none overflow-hidden text-[15px] leading-[150%] outline-none placeholder:text-base placeholder:text-[15px] placeholder:leading-[150%] sm:text-base"
                rows={6}
                name="message"
                id="message"
                placeholder="Write your message here..."
                required
                onChange={(e) => {
                  e.currentTarget.style.height = "auto";
                  e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`;
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            className="text-primary-bg bg-light-blue flex cursor-pointer items-center justify-center gap-2.5 rounded-full py-4.25 sm:gap-4"
          >
            <SendIcon className="h-auto w-4.5 sm:w-5.5" />
            <span className="font-bold sm:text-[20px]">Send</span>
          </button>
        </div>
      </form>
    </section>
  );
}

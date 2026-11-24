"use client";

import BackToTopIcon from "@/components/icons/BackToTopIcon";

export default function BackToTop() {
  return (
    <div className="fixed bottom-10 z-10 w-full sm:bottom-22.5">
      <div className="relative mx-auto w-11/12 max-w-384">
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
          className="border-secondary-border bg-primary-bg/50 absolute right-0 bottom-0 cursor-pointer rounded-[3px] border"
        >
          <BackToTopIcon className="text-secondary-text mx-2 my-3 h-auto w-4.25 sm:mx-3 sm:my-4.25 sm:w-5.5" />
        </button>
      </div>
    </div>
  );
}

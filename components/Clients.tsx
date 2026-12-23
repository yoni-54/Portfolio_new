import React from "react";
import { InfiniteMovingCards } from "./ui/InfiniteMovingCards";
import { techStack, testimonials } from "@/data";
const Clients = () => {
  return (
    <div className="py-20" id="testimonials">
      <h1 className="heading">
        Kind words from
        <span className="heading-accent"> satisfied clients & employers</span>
      </h1>
      <div className="flex flex-col items-center max-lg:mt-10">
        <InfiniteMovingCards
          items={testimonials}
          direction="right"
          speed="slow"
        />

        <div className="mt-16">
          <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">
            My <span className="heading-accent">tech stack</span>
          </h2>
          <div className="scroller relative z-20 w-screen overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
            <ul
              aria-label="Technologies in my tech stack"
              className="flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4 animate-scroll hover:[animation-play-state:paused]"
            >
              {[...techStack, ...techStack].map((technology, index) => (
                <li
                  key={`${technology.id}-${index}`}
                  aria-hidden={index >= techStack.length}
                  className="flex w-40 shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-800 bg-[rgb(4,7,29)] px-5 py-6 text-center shadow-lg shadow-slate-950/20 md:w-48"
                >
                  <img
                    src={technology.img}
                    alt=""
                    aria-hidden="true"
                    className="h-9 w-9 shrink-0 object-contain"
                  />
                  <span className="text-sm font-medium text-purple md:text-base">
                    {technology.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clients;

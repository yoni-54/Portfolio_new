import React from "react";
import { InfiniteMovingCards } from "./ui/InfiniteMovingCards";
import { techStack, testimonials } from "@/data";
const Clients = () => {
  return (
    <div className="py-20" id="testimonials">
      <h1 className="heading">
        Kind words from
        <span className="text-purple"> satisfied clients & employers</span>
      </h1>
      <div className="flex flex-col items-center max-lg:mt-10">
        <InfiniteMovingCards
          items={testimonials}
          direction="right"
          speed="slow"
        />

        <div className="mt-16">
          <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">
            My <span className="text-purple">tech stack</span>
          </h2>
          <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3 md:gap-4">
            {techStack.map((technology) => (
              <li
                key={technology.id}
                className="flex items-center gap-3 rounded-full border border-purple/30 bg-slate-950/60 px-5 py-3 text-sm font-medium text-purple shadow-sm shadow-purple/10 transition-colors hover:border-purple hover:bg-purple/10 md:text-base"
              >
                <img
                  src={technology.img}
                  alt=""
                  aria-hidden="true"
                  className="h-7 w-7 shrink-0 object-contain"
                />
                <span>{technology.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Clients;

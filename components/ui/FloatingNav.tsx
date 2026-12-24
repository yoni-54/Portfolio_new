"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const [activeLink, setActiveLink] = useState(navItems[0]?.link ?? "");

  useEffect(() => {
    const updateActiveLink = () => {
      const sections = navItems
        .map((item) => document.querySelector(item.link))
        .filter((section): section is Element => section !== null);

      const activeSection = [...sections].reverse().find((section) => {
        const top = section.getBoundingClientRect().top;
        return top <= window.innerHeight * 0.35;
      });

      setActiveLink(
        activeSection
          ? `#${activeSection.id}`
          : navItems[0]?.link ?? "",
      );
    };

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("resize", updateActiveLink);

    return () => {
      window.removeEventListener("scroll", updateActiveLink);
      window.removeEventListener("resize", updateActiveLink);
    };
  }, [navItems]);

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "fixed left-1/2 top-4 z-[5000] -translate-x-1/2 rounded-full border border-white/40 bg-slate-950/75 px-2 py-2 shadow-[0_12px_40px_rgba(15,23,42,0.28)] backdrop-blur-xl sm:px-3",
        className,
      )}
    >
      <ul className="flex items-center gap-1 sm:gap-2">
        {navItems.map((navItem) => {
          const isActive = activeLink === navItem.link;

          return (
            <li key={navItem.link}>
              <Link
                href={navItem.link}
                title={navItem.name}
                onClick={() => setActiveLink(navItem.link)}
                className={cn(
                  "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-200 sm:px-4",
                  isActive
                    ? "bg-white/15 text-white shadow-inner"
                    : "text-slate-200 hover:bg-white/10 hover:text-white",
                )}
              >
                <span className="text-base" aria-hidden="true">
                  {navItem.icon}
                </span>
                <span className="hidden sm:inline">{navItem.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

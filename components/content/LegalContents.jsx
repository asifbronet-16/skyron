"use client";

import { useEffect, useState } from "react";

// A section counts as "on screen" once its heading has scrolled up past this
// line, just below the fixed header.
const READ_LINE = 160;

/**
 * The contents list beside a legal page, with the section being read
 * highlighted as the page scrolls. `sections`: [{ id, label }], where each id
 * is a heading's id on the page.
 */
export default function LegalContents({ sections }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const headings = sections.map((section) => document.getElementById(section.id)).filter(Boolean);
    let frame = 0;

    const update = () => {
      frame = 0;
      let current = headings[0];
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= READ_LINE) current = heading;
      }
      // At the very bottom, short last sections never reach the line.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = headings[headings.length - 1];
      if (current) setActive(current.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  return (
    <ol className="mt-4 space-y-1 border-l border-white/10">
      {sections.map((section) => {
        const isActive = section.id === active;
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={isActive ? "true" : undefined}
              className={`relative -ml-px block rounded-r-lg py-1.5 pl-4 pr-2 text-sm leading-snug transition-colors duration-300 ${
                // Colour, not weight: bold text is wider and would re-wrap
                // long names like "10. International Data Transfers".
                isActive
                  ? "bg-linear-to-r from-violet-500/20 to-transparent text-white"
                  : "text-white/55 hover:text-white"
              }`}
            >
              {/* the bar on the list's left edge */}
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-0.5 rounded-full bg-linear-to-b from-violet-400 via-fuchsia-400 to-sky-400 transition-opacity duration-300 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
              {section.label}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

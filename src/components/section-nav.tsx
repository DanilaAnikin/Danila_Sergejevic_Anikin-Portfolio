"use client";

import { useEffect, useState } from "react";

/** In-page navigation that marks the section crossing the middle of the viewport. */
export function SectionNav({ label, links }: { label: string; links: Array<{ id: string; label: string }> }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  return (
    <nav aria-label={label} className="section-nav">
      <ul>
        {links.map((link) => (
          <li key={link.id}>
            <a href={`#${link.id}`} aria-current={current === link.id ? "location" : undefined}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

"use client";

import { useEffect, useRef } from "react";
import type { StackLayer } from "@/content/types";

/** Layers of one machine, listed top-down; they assemble bottom-up on first view. */
export function Stack({ caption, layers }: { caption: string; layers: StackLayer[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const figure = ref.current;
    if (!figure || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        figure.dataset.on = "";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -30% 0px" },
    );

    figure.dataset.armed = "";
    observer.observe(figure);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="stack" ref={ref}>
      <ol>
        {layers.map((layer, index) => (
          <li
            key={layer.label}
            data-gate={layer.gate || undefined}
            style={{ "--order": layers.length - 1 - index } as React.CSSProperties}
          >
            <span className="stack-label">{layer.label}</span>
            <ul className="stack-items">
              {layer.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

"use client";

import { useEffect, useRef } from "react";
import type { FlowStep } from "@/content/types";

const STEP_MS = 260;

/**
 * A pipeline drawn as an ordered list, so it reflows and reads without CSS or
 * JavaScript. When scripting is available, a packet walks down the rail as the
 * steps scroll into view.
 */
export function Flow({ caption, legend, steps }: { caption: string; legend: string; steps: FlowStep[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const hasGate = steps.some((step) => step.gate);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(track.querySelectorAll<HTMLElement>(".flow-step"));
    let shown = -1;
    let target = -1;
    let timer: number | undefined;

    // Centre of a step's marker, relative to the track.
    const markerY = (item: HTMLElement) => {
      const marker = getComputedStyle(item, "::before");
      return item.offsetTop + parseFloat(marker.top) + parseFloat(marker.height) / 2;
    };

    const place = () => {
      track.style.setProperty("--start", `${markerY(items[0])}px`);
      if (shown >= 0) track.style.setProperty("--packet", `${markerY(items[shown])}px`);
    };

    const advance = () => {
      if (shown >= target) {
        timer = undefined;
        return;
      }
      shown += 1;
      items[shown].dataset.on = "";
      place();
      timer = window.setTimeout(advance, STEP_MS);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          target = Math.max(target, items.indexOf(entry.target as HTMLElement));
          observer.unobserve(entry.target);
        }
        if (timer === undefined) advance();
      },
      { rootMargin: "0px 0px -38% 0px" },
    );

    track.dataset.armed = "";
    place();
    items.forEach((item) => observer.observe(item));
    const resize = new ResizeObserver(place);
    resize.observe(track);

    return () => {
      observer.disconnect();
      resize.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <figure className="flow">
      <div className="flow-track" ref={trackRef}>
        <span className="flow-fill" aria-hidden="true" />
        <span className="flow-packet" aria-hidden="true" />
        <ol>
          {steps.map((step) => (
            <li key={step.label} className="flow-step" data-gate={step.gate || undefined} data-many={step.many || undefined}>
              <span className="flow-label">
                {step.label}
                {step.many ? <span className="flow-many"> ×N</span> : null}
              </span>
              <span className="flow-note">{step.note}</span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption>
        {caption}
        {hasGate ? ` ${legend}` : null}
      </figcaption>
    </figure>
  );
}

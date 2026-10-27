"use client";

import { useEffect } from "react";

/**
 * Every featured project is a scene with its own colours. Without JavaScript
 * each scene paints its own background. With it, the whole page takes the
 * colours of the scene crossing the middle of the viewport and blends between
 * them (see --page-* in globals.css), and each scene's title rises in once.
 */
export function Scenes() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    const crossing = new Set<Element>();

    const current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) crossing.add(entry.target);
          else crossing.delete(entry.target);
        }
        const scene = scenes.find((element) => crossing.has(element));
        if (scene) root.dataset.scene = scene.dataset.scene;
        else delete root.dataset.scene;
      },
      { rootMargin: "-48% 0px -51% 0px" },
    );

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.on = "";
          reveal.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -22% 0px" },
    );

    root.dataset.scenes = "";
    for (const scene of scenes) {
      current.observe(scene);
      reveal.observe(scene);
    }

    return () => {
      current.disconnect();
      reveal.disconnect();
      delete root.dataset.scenes;
      delete root.dataset.scene;
    };
  }, []);

  return null;
}

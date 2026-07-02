"use client";

import { useEffect } from "react";

const TARGETS = [
  ".logoStrip",
  ".sectionHeader",
  ".stickyCard",
  ".flowGrid article",
  ".bentoCard",
  ".hackathonGrid article",
  ".testimonialGrid article",
  ".sponsorPanel",
  ".storySection article",
  ".contactLinks a",
].join(",");

export default function ScrollAnimations() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    document.documentElement.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );

    elements.forEach((element, index) => {
      element.classList.add("scroll-animate");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 45}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}

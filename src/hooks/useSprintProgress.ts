"use client";

import { useEffect, useState } from "react";
import { sprintStages } from "@/lib/content";

export function useSprintProgress(sectionIds: string[]) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const updateActive = () => {
      const trigger = window.innerHeight * 0.35;
      let nextIndex = 0;

      for (let i = 0; i < elements.length; i++) {
        const rect = elements[i].getBoundingClientRect();
        if (rect.top <= trigger) {
          nextIndex = i;
        }
      }

      setActiveIndex(nextIndex);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [sectionIds]);

  return sprintStages[activeIndex] ?? sprintStages[0];
}

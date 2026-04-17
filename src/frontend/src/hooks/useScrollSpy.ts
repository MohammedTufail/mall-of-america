import { useEffect, useState } from "react";
import type { SectionId } from "../types";

export function useScrollSpy(
  sectionIds: SectionId[],
  rootMargin = "-40% 0px -40% 0px",
): SectionId | null {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionId);
          }
        }
      },
      { rootMargin, threshold: 0 },
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    for (const el of elements) observer.observe(el);

    return () => {
      for (const el of elements) observer.unobserve(el);
    };
  }, [sectionIds, rootMargin]);

  return activeSection;
}

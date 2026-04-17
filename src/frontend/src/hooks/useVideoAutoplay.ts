import { useEffect } from "react";
import type { RefObject } from "react";

export function useVideoAutoplay(
  videoRef: RefObject<HTMLVideoElement | null>,
  options: IntersectionObserverInit = { threshold: 0.3 },
) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay may be blocked by browser policy — silent fail
          });
        } else {
          video.pause();
        }
      }
    }, options);

    observer.observe(video);

    return () => {
      observer.unobserve(video);
    };
  }, [videoRef, options]);
}

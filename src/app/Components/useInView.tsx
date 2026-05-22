"use client";
import { useState, useEffect } from "react";

function useInView(
  ref: React.RefObject<Element | null>,
  threshold: number = 0.3,
  forceUpdate?: boolean,
  once: boolean = true // ✅ NEW: observe only once if true
) {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting;

        if (isVisible) {
          setIsInView(true);
          if (once) {
            observer.unobserve(entry.target); // ✅ stop observing after first true
          }
        } else if (!once) {
          setIsInView(false);
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, threshold, forceUpdate, once]); // ✅ now watches `once`

  return isInView;
}

export default useInView;

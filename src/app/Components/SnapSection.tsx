"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger, ScrollToPlugin } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const useScrollSnap = (
  activeIndex: number,
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>
) => {
  const sectionsRef = useRef<HTMLElement[]>([]);
  let scrollTween = useRef<gsap.core.Tween | null>(null);
  let touchStartY = useRef(0);
  let touchEndY = useRef(0);

  useEffect(() => {
    sectionsRef.current = Array.from(
      document.querySelectorAll(".snap-section")
    );

    if (sectionsRef.current.length > 0) {
      gsap.set(sectionsRef.current[0], { autoAlpha: 1 });
    }

    const savedIndex = sessionStorage.getItem("activeIndex");
    if (savedIndex) {
      setActiveIndex(Number(savedIndex));
    }
  }, []);

  function goToSection(i: number) {
    sessionStorage.setItem("activeIndex", String(i));
    scrollTween.current = gsap.to(window, {
      scrollTo: { y: i * window.innerHeight, autoKill: false },
      duration: 0.8,
      onComplete: () => (scrollTween.current = null),
      overwrite: true,
    });
  }

  useEffect(() => {
    if (!sectionsRef.current.length) return;

    sectionsRef.current.forEach((panel, i) => {
      ScrollTrigger.create({
        trigger: panel,
        start: "top bottom-=2",
        end: () => "+=" + (window.innerHeight * 2 - 4),
        onToggle: (self) =>
          self.isActive && !scrollTween.current && goToSection(i),
      });
    });

    // Prevent scrolling when tweening
    const cancelWhenTweening = (e: Event) => {
      if (scrollTween.current) e.preventDefault();
    };

    // Handle touch scrolling on mobile
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      touchEndY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = () => {
      const deltaY = touchStartY.current - touchEndY.current;
      if (Math.abs(deltaY) > 50) {
        // Determine scroll direction
        if (deltaY > 0 && activeIndex < sectionsRef.current.length - 1) {
          // Scroll down
          goToSection(activeIndex + 1);
        } else if (deltaY < 0 && activeIndex > 0) {
          // Scroll up
          goToSection(activeIndex - 1);
        }
      }
    };

    window.addEventListener("wheel", cancelWhenTweening, { passive: false });
    window.addEventListener("scroll", cancelWhenTweening, { passive: false });

    // Add mobile touch event listeners
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", cancelWhenTweening);
      window.removeEventListener("scroll", cancelWhenTweening);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [activeIndex]);
};

export default useScrollSnap;

"use client";

import gsap from "gsap";
import { useEffect } from "react";

export const WebUxCarousel = () => {
  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1 });
    tl
      .to(".moving-container", { transform: "translateY(-25%)" }, 1)
      .to('.hero-bg-1', { opacity: 0 }, 1)
      .to('.hero-bg-2', { opacity: 1 }, 1)
      .to(".moving-container", { transform: "translateY(-50%)" }, 2)
      .to('.hero-bg-2', { opacity: 0 }, 2)
      .to('.hero-bg-3', { opacity: 1 }, 2)
      .to(".moving-container", { transform: "translateY(-75%)" }, 3)
      .to('.hero-bg-3', { opacity: 0 }, 3)
      .to('.hero-bg-1', { opacity: 1 }, 3)
  }, []);

  useEffect(() => {
    gsap.to(".text-carousel", {
      opacity: 0,
      scrollTrigger: {
        trigger: ".hero-section",
        start: "bottom bottom",
        end: "bottom 90%",
        scrub: true,
      },
    });
  }, []);

  return (
    <>
      <div className="text-carousel relative h-[50dvh] w-full z-50 overflow-hidden">
        <span className="absolute h-full left-0 bottom-0 w-full hero-bg-1 brightness-[1.1] after:absolute after:inset-0 after:w-full after:h-full after:bg-gradient-to-b after:from-[#66857A00] after:via-[#b4ebd7]/40 after:to-[#b4ebd7]/70 after:left-0 after:brightness-[0.3] xl:after:opacity-80"></span>
        <span className="opacity-0 h-full absolute left-0 bottom-0 w-full hero-bg-2 brightness-[1.1] after:absolute after:inset-0 after:w-full after:h-full after:bg-gradient-to-b after:from-[#83668500] after:via-[#ebb4e8]/40 after:to-[#ebb4e8]/70 after:left-0 after:brightness-[0.3] xl:after:opacity-80"></span>
        <span className="opacity-0 h-full absolute left-0 bottom-0 w-full hero-bg-3 brightness-[1.1] after:absolute after:inset-0 after:w-full after:h-full after:bg-gradient-to-b after:from-[#66857A00] after:via-[#EBE9B4]/40 after:to-[#EBE9B4]/70 after:left-0 after:brightness-[0.3] xl:after:opacity-80"></span>
      </div>
    </>
  );
};

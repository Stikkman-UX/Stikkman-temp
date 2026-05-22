"use client";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

export const ScrollDefaultsConfig = () => {
  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.defaults({
    scroller: ".scroller-container",
  });

  return null;
};

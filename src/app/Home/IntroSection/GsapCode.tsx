"use client";
import { useEffect } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import "./InfoSection.css";

gsap.registerPlugin(ScrollTrigger);

const GsapCode = () => {
  useEffect(() => {
    let mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(min-width: 360px) and (max-width: 500px)",
        isTabStart: "(min-width: 501px) and (max-width: 767px)",
        isTabEnd: "(min-width: 768px) and (max-width: 1023px)",
        isDesktopStart: "(min-width: 1024px) and (max-width: 1279px)",
        isDesktopEnd: "(min-width: 1280px)",
      },
      (context) => {
        const conditions = context.conditions || {};
        const isMobile = conditions.isMobile ?? false;
        const isTabStart = conditions.isTabStart ?? false;
        const isTabEnd = conditions.isTabEnd ?? false;
        const isDesktopStart = conditions.isDesktopStart ?? false;
        const isDesktopEnd = conditions.isDesktopEnd ?? false;

        const svgAnimation = gsap.timeline({
          scrollTrigger: {
            trigger: ".intro-text",
            start: isDesktopStart
              ? "top 45%"
              : isDesktopEnd
              ? "top 70%"
              : isTabStart
              ? "top 50%"
              : isTabEnd
              ? "top 50%"
              : "top 50%",
            end: isDesktopStart
              ? "top 20%"
              : isDesktopEnd
              ? "top 35%"
              : isTabStart
              ? "top 25%"
              : isTabEnd
              ? "top 20%"
              : "top 20%",
            scrub: true,
            // markers: true,
          },
        });

        svgAnimation.to(
          "#intro-svg",
          {
            rotate: isDesktopEnd ? 0 : "-5deg",
            right: 0,
            bottom: isDesktopEnd ? '-0px' : (isTabStart ? 0 : '40px'),
          },
          0
        );

        // Animate fill color change
        svgAnimation.to(
          "#intro-svg path",
          {
            fill: "#856BBB",
          },
          0
        );

        svgAnimation.to(
          "#filter0_d_935_200731 feColorMatrix",
          { attr: { values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" } },
          0
        );
      }
    );
  }, []);

  //intro 'brand and experinces' text animation
  useEffect(() => {
    let mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(min-width: 360px) and (max-width: 767px)",
        isTablet: "(min-width: 768px) and (max-width: 1279px)",
        isDesktop: "(min-width: 1280px)",
      },
      (context) => {
        const conditions = context.conditions || {};
        const isMobile = conditions.isMobile ?? false;
        const isTablet = conditions.isTablet ?? false;

        gsap.set("#text-area span", {
          y: -400,
          opacity: 0,
        });

        gsap.to("#text-area span", {
          scrollTrigger: {
            trigger: "#second-section",
            start: isMobile ? "top 75%" : isTablet ? "top 60%" : "top 60%",
            end: isMobile ? "top 45%" : "top 30%",
            scrub: true,
            // markers: true
          },
          y: 0,
          opacity: 1,
          duration: 1.3,
          ease: "power2.out",
          stagger: 0.8,
        });

        gsap.to(".intro-text", {
          opacity: 1,
          scrollTrigger: {
            trigger: ".intro-section",
            start: "top 70%",
            end: "top 30%",
            scrub: true,
            // markers: true,
          },
        });
      }
    );
  }, []);

  //10+ tag text animation
  useEffect(() => {
    let mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(min-width: 360px) and (max-width: 767px)",
        isTablet: "(min-width: 768px) and (max-width: 1279px)",
        isDesktop: "(min-width: 1280px)",
      },
      (context) => {
        const conditions = context.conditions || {};
        const isMobile = conditions.isMobile ?? false;
        const isTabStart = conditions.isTabStart ?? false;
        const isTabEnd = conditions.isTabEnd ?? false;
        const isDesktopStart = conditions.isDesktopStart ?? false;
        const isDesktopEnd = conditions.isDesktop ?? false;

        gsap.set(".status-section > section", { opacity: 0, y: -50 });

        gsap.to(".status-section > section", {
          scrollTrigger: {
            trigger: "#second-section",
            start:
              isDesktopStart || isDesktopEnd
                ? "top 10%"
                : isTabStart
                ? "top 15%"
                : isTabEnd
                ? "top 15%"
                : "top 20%",
            end:
              isDesktopStart || isDesktopEnd
                ? "top top"
                : isTabStart
                ? "top top"
                : isTabEnd
                ? "top top"
                : "top 10%",
            // markers: true,
            scrub: true,
          },
          opacity: 1,
          y: 0,
          duration: 1.3,
          ease: "power2.out",
          stagger: 0.8,
        });
      }
    );
  }, []);
  return null;
};

export default GsapCode;

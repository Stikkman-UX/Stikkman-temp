"use client";
import { useEffect, useState } from "react";
import gsap from "gsap";

import DesktopVide from "./DesktopVide";
import "./styles.css";
import TrackedAsset from "@/app/TrackedAsset";

export const TestHero = () => {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    setIsMobile(window.innerWidth < 640);
  }, []);

  const mm = gsap.matchMedia();

  useEffect(() => {
    mm.add(
      {
        isMobile: "(min-width: 360px) and (max-width: 640px)",
        isTablet: "(min-width: 641px) and (max-width: 1279px)",
        isDesktop: "(min-width: 1280px)",
      },
      (context) => {
        const conditions = context.conditions || {};
        const isMobile = conditions.isMobile ?? false;
        setTimeout(() => {
          gsap.set(".video-parent", {
            position: "relative",
            transform: "translateY(30%)",
          });
        }, 0);
        //setting initial hero section height
        gsap.set(".video-parent", {
          position: "relative",
          transform: "translateY(30%)",
        });
        gsap.set(".hero-main-video", { bottom: isMobile ? "37%" : "27%" });
        const scaleTrigger = {
          trigger: "#second-section",
          start: "top 40%",
          end: "top 10%",
          scrub: true,
          // markers: true,
        };
        // top gradient fade out
        gsap.to(".top-white-gradient", {
          opacity: 0,
          scrollTrigger: scaleTrigger,
        });
      }
    );
    //cleanup function
    () => {
      gsap.killTweensOf(".video-parent");
      gsap.killTweensOf(".hero-main-video");
      gsap.killTweensOf(".stagger-text");
      gsap.killTweensOf(".moving-container");
      gsap.killTweensOf(".strike-line");
      gsap.killTweensOf(".strike-text");
    };
  }, []);

  return (
    //h-[92vh] sm:h-[300vh]
    <div
      className={`hero-section relative w-full flex flex-col sm:flex-row justify-center gap-[10%] sm:items-start bg-white z-20 ${isMobile ? "h-[92vh] " : "h-[220vh] "} `}
    >
      {/* top gradient */}
      <div className="top-white-gradient pointer-events-none fixed top-0 w-full h-40 bg-gradient-to-b from-white to-white/0 z-30"></div>
      {/* hero text */}
      <div className="sm:absolute sm:top-52 hero-text w-11/12 sm:w-full text-start sm:text-center select-none z-40 mx-auto pt-20 sm:pt-0 sm:mx-0">
        <h1 className="lowercase w-full text-[rgba(58,40,97,0.82)] text-[32px] sm:text-[48px] md:text-[55px] leading-[108%] font-cabinet-medium xl:text-[82px] tracking-tight">
          <span className="stagger-text">Not</span>{" "}
          <span className="stagger-text">Jacks</span>{" "}
          <span className="stagger-text">of</span>{" "}
          <span className="stagger-text">all</span>{" "}
          <span className="stagger-text">trades,</span>{" "}
          <span className="stagger-text">but</span>
        </h1>
        <h2 className="h-14 sm:h-20 xl:h-24 flex sm:justify-center lowercase text-[rgba(58,40,97,1)] font-cabinet-bold text-[32px] sm:text-[48px] md:text-[55px] font-semibold pointer-events-none drop-shadow-[0_0_3.6px_#E9E7EE] xl:text-[82px] xl:leading-[99px]">
          <span className="stagger-text pr-2.5 sm:pr-4">master</span>{" "}
          <span className="stagger-text">of</span>
          <div className="text-carousel inline-block h-full text-start overflow-hidden xl:leading-[90px] ms-2.5 sm:ms-5 pr-2 sm:pr-4">
            <div className="relative lg:pt-0.5">
              <div className="strike-text absolute top-0 left-0 w-fit whitespace-nowrap">
                <span>
                  <span className="stagger-text">some</span>{" "}
                  <span className="stagger-text">things!</span>
                </span>
                <div className="strike-line absolute left-0 top-1/2 -translate-y-1/2 w-0 h-1 sm:h-1.5 xl:h-3 bg-[rgba(58,40,97,1)] mt-0.5 sm:mt-1 z-20"></div>
              </div>
              <div className="moving-container translate-y-1/4 flex flex-col gap-2">
                <span>UX UI Design</span>
                <span>Product Dev</span>
                <span>AI Planning</span>
                <span>UX UI Design</span>
              </div>
            </div>
          </div>
        </h2>
      </div>
      <div className="hero-white-gradient absolute top-0 w-full h-[420px] sm:h-[500px] bg-[linear-gradient(180deg,rgba(255,255,255,1)_70%,rgba(255,255,255,0))] z-20"></div>
      {isMobile ? (
        <video
          className="sm:hidden w-full min-h-[300px] object-cover z-20"
          autoPlay
          muted
          playsInline
          loop
          poster="hero-frame-m.png"
        >
          <source src="/landing/hero/showreel-m.webm" type="video/webm" />
          <source src="/landing/hero/showreel-m.mp4" type="video/mp4" />
        </video>
      ) : (
        <DesktopVide />
      )}
    </div>
  );
};

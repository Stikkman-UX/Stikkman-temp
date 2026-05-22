"use client";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import "./styles.css";
import TrackedAsset from "@/app/TrackedAsset";

const DesktopVide = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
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
        const isTablet = conditions.isTablet ?? false;
        const isDesktop = conditions.isDesktop ?? false;
        setTimeout(() => {
          gsap.set(".video-parent", {
            position: "relative",
            transform: "translateY(30%)",
          });
        }, 50);
        //setting initial hero section height
        gsap.set(".hero-section", { height: isMobile ? "92vh" : "220vh" });
        gsap.set(".video-parent", {
          position: "relative",
          transform: "translateY(30%)",
        });
        gsap.set(".hero-main-video", { bottom: isMobile ? "37%" : "27%" });
        const scaleTrigger = {
          trigger: ".video-scale",
          start: "top 30%",
          end: "bottom top",
          scrub: true,
          // markers: true,
        };
        // top gradient fade out
        gsap.to(".top-white-gradient", {
          opacity: 0,
          scrollTrigger: scaleTrigger,
        });
        //hero text fade out
        if (!isMobile) {
          gsap.to(".hero-text", {
            opacity: 0,
            scrollTrigger: {
              trigger: ".hero-text",
              start: "top 10%",
              // markers: true,
              toggleActions: "play none none reverse",
            },
          });
        }
        //video parent pinned
        gsap.to(".video-parent", {
          scrollTrigger: {
            trigger: ".video-parent",
            start: "bottom bottom",
            endTrigger: ".hero-section",
            end: "bottom bottom",
            // pin: true,
            onEnter: () => {
              gsap.set(".video-parent", {
                position: "fixed",
                transform: "translateY(0)",
              });
            },
            onEnterBack: () => {
              // console.log('entered')
              gsap.set(".video-parent", {
                position: "fixed",
                transform: "translateY(0)",
              });
            },
            onLeave: () => {
              gsap.set(".video-parent", { position: "absolute", bottom: 0 });
            },
            onLeaveBack: () => {
              gsap.set(".video-parent", {
                position: "relative",
                transform: "translateY(30%)",
              });
            },
            // markers: true,
          },
        });
        gsap.to(".video-scale", {
          scale: 2,
          scrollTrigger: {
            trigger: ".video-parent",
            start: "top 30%",
            end: "bottom top",
            scrub: true,
            // markers: true,
          },
        });
        const heroMainVideo = document.querySelector(
          ".hero-main-video"
        ) as HTMLDivElement;
        //main video blend change
        gsap.to(heroMainVideo, {
          scrollTrigger: {
            trigger: ".video-parent",
            start: "top 27%",
            end: "bottom top",
            // markers: true,
            onEnter: () => {
              heroMainVideo.classList.add("blend-class");
              heroMainVideo.classList.remove("animate-custom-bounce");
              if (videoRef.current) videoRef.current.pause();
            },
            onLeaveBack: () => {
              heroMainVideo.classList.remove("blend-class");
              heroMainVideo.classList.add("animate-custom-bounce");
              if (videoRef.current) {
                videoRef.current.currentTime = 0;
                videoRef.current.play();
              }
            },
          },
        });
        //main video full width and height
        gsap.to(heroMainVideo, {
          width: "100%",
          height: "100%",
          borderRadius: 0,
          scrollTrigger: {
            trigger: ".video-parent",
            start: isMobile ? "top 12%" : "top 27%",
            end: "bottom 20%",
            scrub: true,
            // markers: true,
          },
        });
        //main video bottom to 0
        gsap.to(heroMainVideo, {
          bottom: 0,
          scrollTrigger: {
            trigger: ".hero-text",
            start: "top 20%",
            endTrigger: ".video-parent",
            end: "bottom 20%",
            // markers: true,
            scrub: true,
          },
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
    <div className="hidden sm:flex video-parent w-full h-[100vh] justify-center overflow-hidden">
      <TrackedAsset type="video">
        <video
          ref={videoRef}
          className="hero-video video-scale w-full h-[80dvh] sm:h-auto object-cover z-10"
          src="/landing/hero/hero-bgeffect.webm"
          controls={false}
          playsInline
          autoPlay
          muted
          loop
        />
      </TrackedAsset>
      <TrackedAsset type="video">
        <video
          className="hero-video hero-main-video pointer-events-none absolute hero-video-small w-[56dvw] sm:w-60 h-[56dvw] sm:h-60 rounded-full object-cover mix-blend-multiply animate-custom-bounce z-30"
          src="/landing/hero/showreel.webm"
          controls={false}
          playsInline
          autoPlay
          muted
          loop
        />
      </TrackedAsset>
    </div>
  );
};

export default DesktopVide;

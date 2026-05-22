"use client";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import StikkmanLogo from "./Components/Header/subcomponents/StikkmanLogo";
import { initLenis } from "./Components/Lenis/ScrollManager";
import gsap from "gsap";
import GlobalLoader from "./Components/GlobalLoader";
export const LoadingScreen = () => {
  const [loading, setLoading] = useState(true);
  const prevPath = useRef("/");
  const path = usePathname();
  const isFirstMount = useRef(true);

  function startHeroTextAnimation() {
    isFirstMount.current = false;
    const mm = gsap.matchMedia();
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
        if (path === "/") {
          //hero text stagger animation
          gsap.to(".stagger-text", {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            onComplete: () => {
              // removing "some" text
              setTimeout(() => {
                const tl = gsap.timeline();
                tl.to(".strike-line", {
                  width: "100%",
                  duration: 0.5,
                })
                  .to(
                    ".strike-text",
                    {
                      transform: "translateY(-100px)",
                      onComplete: () => {
                        document.querySelector(".strike-text")?.remove();
                      },
                    },
                    1
                  )
                  .to(
                    ".moving-container",
                    {
                      transform: "translateY(0)",
                      onComplete: () => {
                        const tl2 = gsap.timeline({ repeat: -1 });
                        tl2
                          .to(
                            ".moving-container",
                            {
                              transform: isMobile
                                ? "translateY(-25.5%)"
                                : "translateY(-25%)",
                            },
                            2
                          )
                          .to(
                            ".moving-container",
                            {
                              transform:
                                isMobile || isTablet
                                  ? "translateY(-51.5%)"
                                  : "translateY(-50%)",
                            },
                            4
                          )
                          .to(
                            ".moving-container",
                            {
                              transform: "translateY(-76.5%)",
                            },
                            6
                          );
                      },
                    },
                    1
                  );
              }, 700);
            },
          });
        }
      }
    );
  }

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    // Prevent scroll via wheel
    window.addEventListener("wheel", preventScroll, { passive: false });
    // Prevent scroll via touch
    window.addEventListener("touchmove", preventScroll, { passive: false });
    function preventScroll(e: WheelEvent | TouchEvent) {
      e.preventDefault();
    }
    const handleLoad = () => {
      setTimeout(
        () => {
          setLoading(false);
          html.style.overflow = "auto";
          body.style.overflow = "auto";
          window.removeEventListener("wheel", preventScroll);
          window.removeEventListener("touchmove", preventScroll);
          initLenis();
          startHeroTextAnimation();
        },
        isFirstMount.current ? 0 : 0
      );
    };
    if (prevPath.current !== path) {
      setLoading(true);
      handleLoad();
    } else {
      if (document.readyState === "complete") handleLoad();
      else window.addEventListener("load", handleLoad);
    }
    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, [path]);

  if (loading) {
    return (
      <div className="fixed inset-0 w-full h-full bg-white z-[9999]">
        <GlobalLoader />
      </div>
    );
  }
};

"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

import BlueGradientText from "@/app/Components/BlueGradientText";
import WhiteGradientText from "@/app/Components/WhiteGradientText";

import Button from "@/app/Components/Button";

gsap.registerPlugin(ScrollTrigger);

const CollabSection = () => {
  useEffect(() => {
    gsap.set(".collab-section .logo", {
      top: "-120px",
      left: "50%",
    });
    gsap.set(".collab-section .logo-container", {
      overflow: "hidden",
    });

    gsap.to(".collab-section .logo", {
      scrollTrigger: {
        trigger: ".collab-section",
        start: "top 100%",
        end: "bottom 0%",
        scrub: true,
      },
      y: "130vh",
    });

    gsap.to(".collab-section .logo-container", {
      overflow: "visible",
      scrollTrigger: {
        trigger: ".collab-section",
        start: "top 10%",
        end: "bottom 100%",
        scrub: true,
      },
    });

    gsap.to(".collab-section .logo", {
      opacity: 0,
      scrollTrigger: {
        trigger: ".collab-section",
        start: "bottom 50%",
        end: "bottom 0%",
        scrub: true,
      },
    });
  }, []);

  return (
    <div className="collab-section h-fit pt-10 lg:pb-20 z-10">
      <div className="w-[calc(100%-60px)] sm:w-[calc(100%-80px)] max-w-[1260px] mx-auto h-[200px] sm:h-[300px] lg:h-[362px] bg-black rounded-xl lg:rounded-3xl overflow-hidden relative">
        <video
          autoPlay
          muted
          loop
          controls={false}
          playsInline
          src="/landing/collab/collab.mp4"
          className="w-full h-1/2 sm:h-full object-cover"
        ></video>

        <section className="absolute inset-0 px-10 flex flex-col gap-6 sm:gap-0 sm:flex-row justify-end sm:justify-between items-center text-center sm:text-start pb-10 sm:pb-0">
          <div>
            <WhiteGradientText text="Ready to Transform your digital experience?" />

            <BlueGradientText
              text="Let’s Collab!"
              className="block mt-3 text-xl sm:text-2xl xl:text-4xl !font-bold "
            />
          </div>

          <Button
            href="/contactus"
            ripple
            className="lg:h-[75px] gap-0 sm:gap-2 px-6 sm:px-8 py-0.5 sm:py-[18px] whitespace-nowrap rounded-[1580px] "
            iconClassName="basis-3.5 h-4 lg:basis-8 lg:h-8"
            buttonTextClassName="text-xs sm:text-lg lg:text-[25px] font-semibold leading-[37px] "
          >
            Let's Talk
          </Button>
        </section>
      </div>
    </div>
  );
};

export default CollabSection;

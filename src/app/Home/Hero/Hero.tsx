"use client";
import Image from "next/image";
import { useEffect } from "react";
import gsap from "gsap";
import { WebUxCarousel } from "./subcomponents/webuxcarousel";

import squareImage from "./assets/image 1.png";
import "./styles.css";

const Hero = () => {
  useEffect(() => {
    gsap.to(".scrolldown-indicator", {
      opacity: 0,
      scrollTrigger: {
        trigger: ".hero-section",
        start: "bottom bottom",
        end: "bottom 90%",
        scrub: true,
      },
    });
  }, []);

  return (//bg-[linear-gradient(180deg,rgba(255,255,255,1)_80%,rgba(255,255,255,0)_100%)]
    <div
      id="first-section"
      className="hero-section relative w-dvw h-dvh flex flex-col justify-center items-center text-center"
    >
      <div className="z-20 select-none">
        <h1 className="lowercase text-[#CBCBCB] text-[40px] sm:text-[48px] md:text-[55px] leading-[108%] font-cabinet-medium xl:w-[1100px] xl:text-[100px] tracking-tight ">
          Not Jacks <span className="block">of All Trades, But</span>
        </h1>

        <h2 className="lowercase text-[#E9E7EE] font-cabinet-bold text-[40px] sm:text-[48px] md:text-[55px] leading-[99%] font-semibold pointer-events-none drop-shadow-[0_0_3.6px_#E9E7EE] xl:text-[100px] ">
          Master of some!
        </h2>
        {/* webux carousel */}
        <div className="text-carousel w-full h-[26px] sm:h-8 xl:h-10 overflow-hidden mt-6 z-50">
          <div className="moving-container font-cabinet-medium flex flex-col gap-2 font-extrabold sm:text-base xl:text-lg pb-2">
            <span className="text-xl sm:text-2xl xl:text-4xl leading-[107%] text-center text-[#B4EBD7] text-opacity-60">
              saas
            </span>
            <span className="text-xl sm:text-2xl xl:text-4xl leading-[107%] text-center text-[#EBB4E8] text-opacity-60">
              front end engineering
            </span>
            <span className="text-xl sm:text-2xl xl:text-4xl leading-[107%] text-center text-[#EBE9B4] text-opacity-60">
              web ux
            </span>
            <span className="text-xl sm:text-2xl xl:text-4xl leading-[107%] text-center text-[#B4EBD7] text-opacity-60">
              saas
            </span>
          </div>
        </div>
      </div>
{/* 
      <div className="w-full absolute left-0 bottom-0 z-50">
        <WebUxCarousel />
      </div> */}

      <Image
        priority
        fetchPriority="high"
        loading="eager"
        src={squareImage}
        alt="Background"
        className="absolute inset-0 h-dvh object-cover pointer-events-none brightness-[1] opacity-80 blur-sm"
      />

      {/* bottom gradient */}
      <div className="z-20 absolute bottom-[-25vh] h-[45vh] w-[120%] bg-gradient-to-br from-[#1f152fdb] to-[#362750] blur-2xl xl:h-[40vh] xl:bottom-[-15vh]"></div>

      {/* Arrow mark */}
      <div
        style={{ background: "#3a2a50" }}
        className="scrolldown-indicator w-[41px] h-[21px] z-50 flex justify-center items-center rounded-[40px] absolute bottom-5 overflow-hidden xl:w-[77px] xl:h-[40px]"
      >
        <div
          style={{ background: "#3a2a50" }}
          className="absolute w-[95%] h-[89%] rounded-[40px] flex justify-center items-center z-10"
        >
          <svg
            width="15"
            height="10"
            className="z-10 w-[6px] h-[3px] xl:w-[15px] lg:h-[10px] "
            viewBox="0 0 15 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              id="Vector"
              d="M13.5051 2.0141L7.50921 8.01L1.51331 2.0141"
              stroke="#F2F2F2"
              strokeWidth="2.24846"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[15px] h-[97px] bg-white blur-sm rounded-[40px] animate-rotate"></div> */}
      </div>

      {/* squares background */}
      <Image
        priority
        fetchPriority="high"
        loading="eager" 
        src="/landing/hero/blur-bg.png"
        alt="Background effect"
        fill
        className="absolute -top-40 inset-0 opacity-60 z-10 pointer-events-none"
      />
    </div>
  );
};

export default Hero;


//hero text
{/* <div className="-translate-y-10 z-10">
<h1 className="lowercase text-[40px] sm:text-[48px] md:text-[55px] leading-[108%] font-cabinet-medium text-[#CBCBCB] xl:w-[1100px] xl:text-[100px] tracking-tight ">
  Not Jacks <span className="block">of All Trades, But</span>
</h1>

<h2 className="lowercase text-[40px] sm:text-[48px] md:text-[55px] leading-[99%] font-semibold text-[#E9E7EE] pointer-events-none drop-shadow-[0_0_3.6px_#EBEBEB] xl:text-[100px] ">
  Master of some!
</h2>
<div className="text-carousel w-full h-[26px] sm:h-8 xl:h-10 overflow-hidden mt-6 z-50">
  <div className="moving-container font-cabinet-medium flex flex-col gap-2 font-extrabold sm:text-base xl:text-lg pb-2">
    <span className="text-xl sm:text-2xl xl:text-4xl leading-[107%] text-center text-[#B4EBD7] text-opacity-60">
      saas
    </span>
    <span className="text-xl sm:text-2xl xl:text-4xl leading-[107%] text-center text-[#EBB4E8] text-opacity-60">
      front end engineering
    </span>
    <span className="text-xl sm:text-2xl xl:text-4xl leading-[107%] text-center text-[#EBE9B4] text-opacity-60">
      web ux
    </span>
    <span className="text-xl sm:text-2xl xl:text-4xl leading-[107%] text-center text-[#B4EBD7] text-opacity-60">
      saas
    </span>
  </div>
</div>
</div> */}
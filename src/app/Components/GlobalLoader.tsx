"use client";

import Image from "next/image";
import { useEffect } from "react";
import gsap from "gsap";

const GlobalLoader = () => {
  useEffect(() => {
    const tl2 = gsap.timeline({ repeat: -1, repeatDelay: 0 });
    tl2
      .to(
        ".moving-container-1",
        {
          transform: "translateY(-28%)",
        },
        1
      )
      .to(
        ".moving-container-1",
        {
          transform: "translateY(-54%)",
        },
        2
      )
      .to(
        ".moving-container-1",
        {
          transform: "translateY(-78%)",
        },
        3
      )

      //   This has to run simuntaneously with the top animation
      .to(
        ".item2",
        {
          opacity: 1,
          duration: 0.25,
          ease: "power1.out",
        },
        1
      )

      // Fade in item3 at 2s
      .to(
        ".item3",
        {
          opacity: 1,
          duration: 0.25,
          ease: "power1.out",
        },
        2
      )

      .to(
        [".item2", ".item3"],
        {
          opacity: 0,
          duration: 0.25,
          ease: "power1.in",
        },
        3
      );
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col justify-center items-center ">
      <div className="loader-animated-logo flex flex-col-reverse justify-center items-center">
        <div className="relative h-[4rem] w-20">
          <div className="fade-child">
            <Image
        priority
        fetchPriority="high"
        loading="eager"
              src="/Ellipse 1.svg"
              alt="Ellipse 1"
              className="object-cover w-full h-full"
              width={500}
              height={500}
            />
          </div>
        </div>
        <div className="item2 relative opacity-0 -bottom-3 h-10 w-20">
          <div className="fade-child">
            <Image
        priority
        fetchPriority="high"
        loading="eager"
              src="/Ellipse 2.svg"
              alt="Ellipse 2"
              className="object-cover w-full h-full"
              width={500}
              height={500}
            />
          </div>
        </div>
        <div className="item3 relative opacity-0 bottom-[-29px] h-[18px] w-10">
          <div className="fade-child">
            <Image
        priority
        fetchPriority="high"
        loading="eager"
              src="/Ellipse 3.svg"
              alt="Ellipse 3"
              className="object-cover w-full h-full"
              width={500}
              height={500}
            />
          </div>
        </div>
      </div>

      <div className="mt-10 relative h-10 overflow-hidden ">
        <div className="moving-container-1 flex flex-col justify-center items-center gap-2 text-[32px] font-cabinet-medium text-[rgba(58,40,97,1)] ">
          <span>dwell</span>
          <span>design</span>
          <span>disrupt</span>
          <span>dwell</span>
        </div>
      </div>
    </div>
  );
};

export default GlobalLoader;

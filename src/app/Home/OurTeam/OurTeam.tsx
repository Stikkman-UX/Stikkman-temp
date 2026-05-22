"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

import gsap from "gsap";

import { TeamCarousel } from "./subcomponents/teamcarousel";
import GlowText from "@/app/Components/GlowText";
import Button from "@/app/Components/Button";

const data = [
  <div className="rounded-xl overflow-hidden h-full w-[213px] ">
    <Image
        priority
        fetchPriority="high"
        loading="eager"
      src="/landing/teams/test/v1.png"
      alt="Logo1"
      width={5000}
      height={5000}
      className="object-cover h-full w-full "
    />
  </div>,
  <div className="rounded-xl overflow-hidden h-[204px] w-[322px] ">
    <Image
        priority
        fetchPriority="high"
        loading="eager"
      src={"/landing/teams/test/h1.png"}
      alt="Logo1"
      width={5000}
      height={5000}
      className="object-cover h-full w-[332px] "
    />
  </div>,
  <div className="rounded-xl overflow-hidden h-full w-[213px] ">
    <Image
        priority
        fetchPriority="high"
        loading="eager"
      src={"/landing/teams/test/v2.png"}
      alt="Logo1"
      width={5000}
      height={5000}
      className="object-cover h-full w-full "
    />
  </div>,
  <div className="rounded-xl overflow-hidden h-[204px] w-[322px] ">
    <Image
        priority
        fetchPriority="high"
        loading="eager"
      src={"/landing/teams/test/h2.png"}
      alt="Logo1"
      width={5000}
      height={5000}
      className="object-cover h-full w-[332px] "
    />
  </div>,
  <div className="rounded-xl overflow-hidden h-full w-[213px] ">
    <Image
        priority
        fetchPriority="high"
        loading="eager"
      src={"/landing/teams/test/v3.png"}
      alt="Logo1"
      width={5000}
      height={5000}
      className="object-cover h-full w-full "
    />
  </div>,
];

const data2 = [
  <div className="rounded-xl overflow-hidden h-[204px] w-[322px] ">
    <Image
        priority
        fetchPriority="high"
        loading="eager"
      src={"/landing/teams/test/h3.png"}
      alt="Logo1"
      width={5000}
      height={5000}
      className="object-cover h-full w-[332px] "
    />
  </div>,
  <div className="rounded-xl overflow-hidden h-[204px] w-[322px] ">
    <Image
        priority
        fetchPriority="high"
        loading="eager"
      src={"/landing/teams/test/v4.png"}
      alt="Logo1"
      width={5000}
      height={5000}
      className="object-cover h-full w-[332px] "
    />
  </div>,
  <div className="rounded-xl overflow-hidden h-full w-[213px] ">
    <Image
        priority
        fetchPriority="high"
        loading="eager"
      src={"/landing/teams/test/h4.png"}
      alt="Logo1"
      width={5000}
      height={5000}
      className="object-cover h-full w-full "
    />
  </div>,
  <div className="rounded-xl overflow-hidden h-full w-[213px] ">
    <Image
        priority
        fetchPriority="high"
        loading="eager"
      src={"/landing/teams/test/v5.png"}
      alt="Logo1"
      width={5000}
      height={5000}
      className="object-cover h-full w-full "
    />
  </div>,
  <div className="rounded-xl overflow-hidden h-full w-[213px] ">
    <Image
        priority
        fetchPriority="high"
        loading="eager"
      src={"/landing/teams/test/h5.png"}
      alt="Logo1"
      width={5000}
      height={5000}
      className="object-cover h-full w-full "
    />
  </div>,
];

const OurTeam = () => {
  const [resumeAnimation, setresumeAnimation] = useState(true);

  useEffect(() => {
    let mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(max-width: 1280px)",
        isDesktop: "(min-width: 1280px)",
      },
      (context) => {
        const conditions = context.conditions || {};
        const isMobile = conditions.isMobile ?? false;

        const scrollTrigger = {
          trigger: "#our-team",
          start: "top bottom ",
          end: isMobile ? "top 30%" : "top 18%",
          scrub: true,
          once: true,
        };
        gsap.set(".carousel-container .logos #listing-logos", {
          transform: isMobile ? "translateX(-80%)" : "translateX(-60%)",
        });

        gsap.to(".carousel-container .logos #listing-logos", {
          transform: "translateX(-50%)",
          scrollTrigger,
          onComplete: () => setresumeAnimation(false),
        });
      }
    );
  }, []);

  return (
    <div
      id="our-team"
      className="team-section overflow-x-hidden pb-60 mt-[100px] flex flex-col items-center relative "
    >
      <div className="carousel-container w-full mt-12 h-fit z-0 flex flex-col gap-12 ">
        <TeamCarousel paused={resumeAnimation} data={data} />
        <TeamCarousel paused={resumeAnimation} data={data2} />
      </div>

      {/* <div className="absolute bottom-0 left-0 w-full h-4/6 bg-[linear-gradient(359.39deg,#392b55_63.09%,#2C253D00_106.13%)] z-10"></div> */}

      <div className="absolute bottom-0 left-0 w-full h-[60%] bg-[linear-gradient(359.39deg,rgba(54,35,82,1)_63.09%,#2C253D00_106.13%)] z-10"></div>
      <div className="absolute bottom-0 left-0 w-full h-[60%] bg-[linear-gradient(90deg,rgba(32,8,48,1)_0%,rgba(54,35,82,0)_50%,rgba(54,35,82,0)_100%)] z-20"></div>

      <div className="absolute bottom-20 w-[328px] sm:w-[550px] md:w-[750px] xl:w-[740px] flex flex-col items-center gap-4 text-[#C0C0C0] text-3xl md:text-4xl xl:text-[46px] text-center mx-auto z-20 lowercase">
        <p className="font-cabinet-medium leading-[115%]">
          lean team. mean minds.<br/>
          <GlowText
            text="Relentlessly "
            className="text-3xl md:text-4xl xl:text-[46px] leading-[115%] font-bold xl:hidden "
          />
          <GlowText
            text="User-Focused."
            className="text-3xl block md:text-4xl xl:text-[46px] leading-[115%] font-bold xl:hidden "
          />
          <GlowText
            text="Relentlessly User-Focused."
            className="hidden xl:inline text-3xl md:text-4xl xl:text-[46px] leading-[115%] font-bold "
          />
        </p>

        <p className="text-sm md:text-base xl:text-[22px] font-cabinet-normal leading-[134%] text-[rgba(192,192,192,1)]">
          We’re a tight-knit crew of UX strategists, designers, psychologists, and developers — combining behavioral science with creative execution to solve complex UX challenges.
        </p>

        <Button
          href="aboutus"
          withoutIcon
          whiteButton
          className="mt-[20px] w-full rounded-[26px] px-5 py-2 h-[35px] mx-auto md:w-max "
          buttonTextClassName="text-[12px] sm:text-[18px] whitespace-nowrap leading-[12px] font-cabinet-bold "
          iconClassName="basis-3.5 shrink-0 h-[14px] "
        >
          about us
        </Button>
      </div>
    </div>
  );
};

export default OurTeam;

// @ts-nocheck
"use client";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/all";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";

import WhiteGradientText from "@/app/Components/WhiteGradientText";
import BlueGradientText from "@/app/Components/BlueGradientText";
import Button from "@/app/Components/Button";
import "./styles.css";
import GlowText from "@/app/Components/GlowText";
import LockedModal from "@/app/Components/LockedModal";
import { TestSlide } from "./subcomponents/testslide";
import { getLenis } from "@/app/Components/Lenis/ScrollManager";

gsap.registerPlugin(ScrollTrigger);

const SlideSection = () => {
  const mm = gsap.matchMedia();
  const swiperRef = useRef<typeof Swiper | null>(null);
  const lenis = getLenis();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    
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
        const isDesktop = conditions.isDesktop ?? false;
        
        // const horizontalCarousel = document.querySelector('.hc-container') as HTMLDivElement;
        // const horizontalContent = document.querySelector('.hc-content') as HTMLDivElement;
        // const x = horizontalContent.scrollWidth - horizontalCarousel.clientWidth + (isMobile ? 40 : 64);

        // const slide1 = document.querySelector('.hc-slide-1 > div') as HTMLDivElement;
        // gsap.to(
        //   '.hc-slide-1',
        //   {
        //     width: '160px',
        //     duration: 1,
        //     scrollTrigger: {
        //       trigger: '.hc-slide-1',
        //       start: 'top -50%',
        //       end: `-=${x * 4}`,
        //       toggleActions: 'play none none reverse',
        //       onEnter: () => slide1.style.opacity = 0,
        //       onLeaveBack: () => slide1.style.opacity = 1,
        //       // markers: true,
        //     }
        //   }
        // );
        // const slide2 = document.querySelector('.hc-slide-2 > div') as HTMLDivElement;
        // gsap.to(
        //   '.hc-slide-2',
        //   {
        //     width: 'auto',
        //     duration: 1,
        //     scrollTrigger: {
        //       trigger: '.hc-slide-2',
        //       start: 'top -50%',
        //       end: `top -200%`,
        //       toggleActions: 'play reverse play reverse',
        //       onEnter: () => slide2.style.opacity = 1,
        //       onEnterBack: () => slide2.style.opacity = 1,
        //       onLeave: () => slide2.style.opacity = 0,
        //       onLeaveBack: () => slide2.style.opacity = 0,
        //       // markers: true,
        //     }
        //   }
        // );
        // const slide3 = document.querySelector('.hc-slide-3 > div') as HTMLDivElement;
        // gsap.to(
        //   '.hc-slide-3',
        //   {
        //     width: 'auto',
        //     duration: 1,
        //     scrollTrigger: {
        //       trigger: '.hc-slide-3',
        //       start: `top -200%`,
        //       end: `top -400%`,
        //       toggleActions: 'play reverse play reverse',
        //       onEnter: () => slide3.style.opacity = 1,
        //       onEnterBack: () => slide3.style.opacity = 1,
        //       onLeave: () => slide3.style.opacity = 0,
        //       onLeaveBack: () => slide3.style.opacity = 0,
        //       // markers: true,
        //     }
        //   }
        // );
        // const slide4 = document.querySelector('.hc-slide-4 > div') as HTMLDivElement;
        // gsap.to(
        //   '.hc-slide-4',
        //   {
        //     width: 'auto',
        //     duration: 1,
        //     scrollTrigger: {
        //       trigger: '.hc-slide-4',
        //       start: 'top -400%',
        //       end: 'top -600%',
        //       toggleActions: 'play none none reverse',
        //       onEnter: () => slide4.style.opacity = 1,
        //       onLeaveBack: () => slide4.style.opacity = 0,
        //       // markers: true,
        //     }
        //   }
        // );
      }
    );

    //pin component on screen
    ScrollTrigger.create({
      trigger: '.hc-parent',
      start: 'top top',
      markers: true,
      onEnter: () => {
        lenis?.stop();
        
      }
    });

  }, [])

  return (
    <>
      <section className="hc-parent relative overflow-hidden">
        <div className="hc-container flex flex-col gap-4 md:gap-10 h-screen justify-center items-center overflow-hidden duration-700">
          <div className="flex justify-center items-center gap-2 py-4">
            <p className="text-3xl md:text-4xl xl:text-[46px] font-cabinet-normal font-medium text-[#DEDEDE] ">
              our
            </p>
            <GlowText
              text="projects!"
              className="text-3xl md:text-4xl xl:text-[46px] font-extrabold"
            />
          </div>
          <div className="hc-content w-full h-fit md:h-[500px] snap-x snap-mandatory flex gap-6 px-10 sm:px-16 overflow-x-scroll">
            <TestSlide
            id="hc-slide-1"
            logoSrc="/landing/carousel/logo-1.png"
            details={{
              title: "landing page concept redesign, aimed to increase conversion, for",
              highlight: "India's largest insurtech company"
            }}
            images={[
              "/landing/carousel/psm-1.png",
              "/landing/carousel/ps-1.png",
            ]}
            tags={['concept project']}
            backgroundColor="bg-[#f2cccc]"
            />
            <TestSlide
            id="hc-slide-2"
            logoSrc="/landing/carousel/logo-2.png"
            details={{
              title: "Garuda Aerospace - website revamp for India's best drone manufacturing company,",
              highlight: "backed by M.S. Dhoni"
            }}
            images={[
              "/landing/carousel/psm-2.png",
              "/landing/carousel/ps-2.png",
            ]}
            tags={[<>in collaboration with <a className="underline text-[#392b55]" target="_blank" href="https://bigbrandtheory.in/">BBT Mumbai</a></>]}
            backgroundColor="bg-[#cddeed]"
            />
            <TestSlide
            id="hc-slide-3"
            logoSrc="/landing/carousel/logo-3.png"
            details={{
              title: "Bharat Parenterals Limited - B2B web experience redesign for a",
              highlight: "publicly listed big pharma company."
            }}
            images={[
              "/landing/carousel/psm-3.png",
              "/landing/carousel/ps-3.png",
            ]}
            backgroundColor="bg-[rgb(244,237,217)]"
            />
            <TestSlide
            id="hc-slide-4"
            logoSrc="/landing/carousel/logo-4.png"
            details={{
              title: "Feedback Speaks - mobile-first UX design for an upcoming SaaS product aimed to",
              highlight: "revolutionize feedback culture in corporates"
            }}
            images={[
              "/landing/carousel/psm-4.png",
              "/landing/carousel/ps-4.png",
            ]}
            backgroundColor="bg-[rgb(214,206,232)]"
            />
          </div>
        </div>
      </section>
    </>
  )
};

export default SlideSection;

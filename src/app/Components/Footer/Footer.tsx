"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Button from "../Button";

import textImage from "./assets/Vector.png";
import logo from "./assets/1.svg";
// import logo from "./assets/white-logo.png";
import Link from "next/link";
import { title } from "process";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const pathname = usePathname();

  useEffect(() => {
    // 1. ScrollTrigger setup
    const scrollTrigger = {
      trigger: ".footer-comp",
      start: "top 80%",
      end: "bottom bottom",
      scrub: true,
    };

    // 2. MatchMedia-based responsive animation setup
    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(min-width: 360px) and (max-width: 767px)",
        isTabletStart: "(min-width: 768px) and (max-width: 1023px)",
        isTabletEnd: "(min-width: 1024px) and (max-width: 1279px)",
        isDesktop: "(min-width: 1280px)",
      },
      (context) => {
        const { conditions = {} } = context;
        const isMobile = conditions.isMobile;
        const isTabletStart = conditions.isTabletStart;
        const isTabletEnd = conditions.isTabletEnd;

        gsap.set(".footer-logo", {
          top: 55,
        });

        gsap.to(".footer-logo", {
          width: isMobile
            ? 520
            : isTabletStart || isTabletEnd
              ? "900px"
              : "800px",
          height: isMobile
            ? 500
            : isTabletStart || isTabletEnd
              ? "800px"
              : "700px",
          top: 96,
          right: isMobile ? "-50px" : "0%",
          rotateX: isMobile || isTabletStart || isTabletEnd ? "38deg" : "47deg",
          rotateY: isMobile || isTabletStart || isTabletEnd ? "46deg" : "35deg",
          rotateZ: "30deg",
          duration: 1.5,
          delay: 1,
          scrollTrigger,
        });

        gsap.to(".scrollup-text", {
          transform: "translateY(0)",
          duration: 1.5,
          delay: 1,
          scrollTrigger,
        });

        gsap.to(".stikkman-text", {
          transform: "translateY(0)",
          duration: 1.5,
          delay: 1,
          scrollTrigger,
        });

        gsap.to(".height-extend", {
          height: "21px",
          duration: 1.5,
          delay: 1,
          scrollTrigger,
        });

        gsap.to(".movedown-container", {
          transform: "translateY(0)",
          duration: 1.5,
          delay: 1,
          scrollTrigger,
        });
      }
    );

    // 3. ResizeObserver to refresh ScrollTrigger when dynamic sections change
    const targets = document.querySelectorAll(".dynamic-section");
    let resizeObserver: ResizeObserver | null = null;

    if (targets.length && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        ScrollTrigger.refresh();
      });
      targets.forEach((target) => resizeObserver!.observe(target));
    }

    // 4. Force refresh to fix layout shift issues
    setTimeout(() => ScrollTrigger.refresh(), 200);

    // 5. Cleanup
    return () => {
      mm.revert(); // kill matchMedia animations
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [pathname]);


  const links = [
    {
      title: "Linkedin",
      link: "https://www.linkedin.com/company/stikkmanux/"
    },
    {
      title: "Behance",
      link: "https://www.behance.net/stikkmanux"
    },
    {
      title: "Medium",
      link: "https://medium.com/@stikkmanux"
    },
    {
      title: "Instagram",
      link: "https://www.instagram.com/stikkmanux/"
    },
    {
      title: "X.com",
      link: "https://x.com/StikkmanUX"
    },
    {
      title: "Dribble",
      link: "https://dribbble.com/stikkmanux"
    }
  ]

  return (
    <>
      <div className="footer-comp overflow-hidden px-4 pt-16 pb-28 flex flex-col items-center relative z-50 md:px-0 md:mx-10 md:pb-40 lg:pt-[160px] lg:pb-52 xl:px-24 max-w-[1440px] xl:mx-auto lowercase">
        <section className="w-full flex flex-col xl:flex-row gap-10 sm:gap-7 xl:gap-0 xl:justify-between">
          <section className="flex flex-col justify-between z-20">
            <div className="text-2xl xl:text-3xl font-cabinet-medium text-[#E3E3E3] overflow-hidden">
              <div className="scrollup-text translate-y-[150px]">
                <span className="text-[17px] leading-5 font-cabinet-medium xl:text-2xl xl:leading-7 ">
                  Got An Idea? <br /> Let’s craft brilliance together!
                </span>
                <Button
                  whiteButton
                  className="scrollup-text rounded-[26px] mt-6 px-[18px] py-2"
                  iconClassName="basis-3.5 h-3.5 "
                  buttonTextClassName="text-[12px] sm:text-[18px] whitespace-nowrap font-cabinet-bold leading-[17px] "
                  href="/contactus"
                >
                  contact us
                </Button>
              </div>
            </div>

            <section className="movedown-container hidden sm:block h-10 -translate-y-14 py-2.5 z-20 xl:mt-52 ">
              <div className="height-extend h-0 flex gap-5 xl:gap-7 ">
                {
                  links.map((i, idx) => (
                    <a href={i.link} key={idx} target="_blank" className="text-base leading-[19px] font-cabinet-normal text-[#E3E3E3] ">
                      {i.title}
                    </a>

                  ))
                }
              </div>

              {/* <div className="height-extend h-0 flex gap-5 xl:gap-7 ">
              <a
                // href={"/aboutus"}
                onClick={displayModal}
                className="cursor-pointer text-base leading-[19px] font-cabinet-normal text-[#E3E3E3] "
              >
                About Us
              </a>
              <a
                // href={"/casestudy/garuda"}
                onClick={displayModal}
                className="cursor-pointer text-base leading-[19px] font-cabinet-normal text-[#E3E3E3] "
              >
                Garuda
              </a>
            </div> */}
            </section>
          </section>

          <section className="w-[306px] z-20 overflow-y-hidden xl:h-max xl:mt-[53px] ">
            <div className="scrollup-text flex flex-col gap-8 translate-y-full ">
              <section>
                <div className="text-sm xl:text-[15px] leading-[18px] font-cabinet-normal text-[#CDCDCDB0] ">
                  for business
                </div>
                <a href="mailto:sayhello@Stikkmanux.com" className="mt-1 text-sm xl:text-base leading-[19px] font-cabinet-normal text-[#F2F2F2] ">
                  sayhello@Stikkmanux.com
                </a>
              </section>

              <section>
                <div className="text-sm xl:text-[15px] leading-[18px] font-cabinet-normal text-[#CDCDCDB0] ">
                  for jobs
                </div>
                <a href="mailto:jobs@Stikkmanux.com" className="mt-1 text-sm xl:text-base leading-[19px] font-cabinet-normal text-[#F2F2F2] ">
                  jobs@Stikkmanux.com
                </a>
              </section>

              <section>
                <div className="text-sm xl:text-[15px] leading-4 font-cabinet-normal text-[#CDCDCDB0] ">
                  office
                </div>
                <div className="mt-1 text-sm xl:text-base leading-4 font-cabinet-normal text-[#F2F2F2] ">
                  Bangalore
                </div>
                <div className="mt-2 text-sm xl:text-base leading-4 font-cabinet-normal text-[#F2F2F2] ">
                  8th Floor, The Estate, Dickenson Rd, Yellappa Garden, Yellappa
                  Chetty Layout, Sivanchetti Gardens, Bengaluru, Karnataka 560042
                </div>
              </section>
            </div>
          </section>

          <section className="movedown-container overflow-hidden sm:hidden h-10 z-20">
            <div className="height-extend h-0 flex gap-5 xl:gap-7 overflow-hidden">
              {
                links.map((i, idx) => (

                  <a href={i.link} target="_blank" key={idx} className="text-sm leading-[19px] font-cabinet-normal text-[#E3E3E3] ">
                    {i.title}
                  </a>
                ))
              }
            </div>

            {/* <div className="height-extend h-0 flex gap-5 xl:gap-7">
            <a
              // href={"/aboutus"}
                onClick={displayModal}
              className="cursor-pointer text-sm leading-[19px] font-cabinet-normal text-[#E3E3E3] "
            >
              About Us
            </a>
            <a
              // href={"/casestudy/garuda"}
                onClick={displayModal}
              className="cursor-pointer text-sm leading-[19px] font-cabinet-normal text-[#E3E3E3] "
            >
              Garuda
            </a>
          </div> */}
          </section>
        </section>

        <div className="footer-logo absolute right-1/2 translate-x-1/2 w-[200px] h-[200px] flex items-center perspective-container z-10 md:w-max xl:left-1/2 xl:-translate-x-1/2 xl:w-[400px] xl:h-[300px]">
          <Image
            priority
            fetchPriority="high"
            loading="eager"
            src={logo}
            fill
            alt="Stikkman"
            className="object-cover"
          />
        </div>

        <Image
          priority
          fetchPriority="high"
          loading="eager"
          src={textImage}
          alt="Text Logo"
          className="stikkman-text absolute left-4 w-[calc(100%-32px)] translate-y-full bottom-5 object-cover z-10 md:left-0 md:w-full xl:left-24 xl:w-[calc(100%-192px)] max-w-[1260px] xl:h-auto max-h-44 "
        />
      </div>
    </>
  );
};

export default Footer;

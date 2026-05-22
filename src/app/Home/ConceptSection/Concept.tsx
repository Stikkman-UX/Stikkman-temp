"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import Button from "@/app/Components/Button";
import useInView from "@/app/Components/useInView";
import { destroyLenis, initLenis } from "@/app/Components/Lenis/ScrollManager";

import { DetailSvg } from "../Audit/subcomponents/detailsvg";
import TrackedAsset from "@/app/TrackedAsset";
import "./styles.css";

const Concept = () => {
  const [concept, setConcept] = useState("research");
  const [headingTextHeight, setHeadingTextHeight] = useState(80);
  const textRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef(null);
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);
  const [isPurpleText, setIsPurpleText] = useState(false);
  const firstTimeoutComplete = useRef(false);

  const isInView = useInView(containerRef, 0.3, false, false);

  //handling lenis when entering concept section
  useEffect(() => {
    function handleLenis() {
      if (isInView) { 
        destroyLenis();
      } else {
        initLenis();
      } 
    }
    if(firstTimeoutComplete.current) {
      handleLenis();
    }else{
      setTimeout(() => {
        handleLenis();
        firstTimeoutComplete.current = true;
      }, 4000);
    }
  }, [isInView]);

  // snapping code;
  useEffect(() => {
    const isMobile = window.innerWidth < 1280;
    let touchStartY = 0;
    let touchEndY = 0;

    const handleWheel = (e: WheelEvent): void => {
      if (isScrolling.current || !containerRef.current) return;

      const direction: "down" | "up" = e.deltaY > 0 ? "down" : "up";
      handleScrollSnap(direction);
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndY = e.changedTouches[0].clientY;

      const diff = touchStartY - touchEndY;
      if (Math.abs(diff) < 20) return; // small swipe, ignore

      const direction: "down" | "up" = diff > 0 ? "down" : "up";
      handleScrollSnap(direction);
    };

    const handleScrollSnap = (direction: "down" | "up") => {
      if (isScrolling.current || !containerRef.current) return;

      const container: HTMLDivElement = containerRef.current;
      const scrollTop: number = window.scrollY;
      const containerTop: number = container.offsetTop;
      const isContainerAtTop: boolean = scrollTop - containerTop > 20;

      const rect = container.getBoundingClientRect();
      const isContainerVisible: boolean =
        rect.bottom > 0 && rect.top < window.innerHeight;

      if (!isContainerAtTop || !isContainerVisible) return;

      const mid: number = window.innerHeight / 2;
      const refs = [section1Ref, section2Ref];

      const activeIndex: number = refs.findIndex((ref) => {
        const rect = ref.current?.getBoundingClientRect();
        return rect !== undefined && rect.top <= mid && rect.bottom >= mid;
      });

      if (direction === "down" && activeIndex === 0 && section2Ref.current) {
        isScrolling.current = true;
        const rect = section2Ref.current.getBoundingClientRect();
        const targetY: number =
          rect.top + window.scrollY + (isMobile ? 150 : 90);

        window.scrollTo({
          top: targetY,
          behavior: "smooth",
        });
      } else if (
        direction === "up" &&
        activeIndex === 1 &&
        section1Ref.current
      ) {
        isScrolling.current = true;
        const rect = section1Ref.current.getBoundingClientRect();
        const targetY: number =
          rect.top + window.scrollY - (isMobile ? 150 : 180);

        window.scrollTo({
          top: targetY,
          behavior: "smooth",
        });
      } else {
        return;
      }

      setTimeout(() => {
        isScrolling.current = false;
      }, 1000);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    if (isMobile) {
      window.addEventListener("touchstart", handleTouchStart, {
        passive: true,
      });
      window.addEventListener("touchend", handleTouchEnd, { passive: true });
    }

    return () => {
      window.removeEventListener("wheel", handleWheel);
      if (isMobile) {
        window.removeEventListener("touchstart", handleTouchStart);
        window.removeEventListener("touchend", handleTouchEnd);
      }
    };
  }, []);

  useEffect(() => {
    if (textRef.current) setHeadingTextHeight(textRef.current.clientHeight);
  }, []);

  // Gsap code
  useEffect(() => {
    const mm = gsap.matchMedia();

    const context = mm.add(
      {
        isMobile: "(min-width: 360px) and (max-width: 767px)",
        isTablet: "(min-width: 768px) and (max-width: 1279px)",
        isDesktopStart: "(min-width: 1280px) and (max-width: 1440px)",
        isDesktopEnd: "(min-width: 1441px)",
      },
      (context) => {
        const { isMobile, isTablet, isDesktopStart, isDesktopEnd } = context.conditions || {};

        gsap.set([".item-1", ".item-2"], { clearProps: "all" });

        gsap.to(".item-1", {
          opacity: 0,
          scale: 0.8,
          y: 100,
          duration: 2,
          scrollTrigger: {
            trigger: ".item-1",
            start: "top top",
            end: (isDesktopStart || isDesktopEnd) ? "bottom 70%" : "bottom 65%",
            scrub: true,
            onEnterBack: () => setConcept("research"),
          },
        });

        gsap.from(".item-2", {
          opacity: 0,
          scale: 0.8,
          y: -200,
          duration: 2,
          scrollTrigger: {
            trigger: ".item-2",
            start: "top 70%",
            end: "top center",
            scrub: true,
            onEnter: () => setConcept("design"),
            onEnterBack: () => setConcept("design"),
          },
        });

        //title text pinning
        gsap.to(
          '.pin-text',
          {
            scrollTrigger: {
              trigger: '.pin-text',
              start: isTablet ? 'top 15%' : (isDesktopStart ? 'top 15%' : (isDesktopEnd ? 'top 16%' : 'top 10%')),
              endTrigger: '.concept-section',
              end: isDesktopStart ? 'bottom 95%' : (isDesktopEnd ? 'bottom bottom' : 'bottom 92%'),
              pin: true,
              pinSpacing: false,
              // markers: true,
            }
          }
        )
        //background color change on scroll
        const masterParent = document.querySelector('.grand-parent-div') as HTMLDivElement;
        gsap.to(
          '.concept-section',
          {
            scrollTrigger: {
              trigger: '.concept-section',
              start: isMobile ? 'top 40%' : 'top 70%',
              end: isMobile ? 'bottom 25%' : 'bottom 150px',
              // markers: true,
              onEnter: () => {
                setIsPurpleText(true);
                masterParent.style.background = '#f3f4f6';
              },
              onLeave: () => {
                setIsPurpleText(false);
                masterParent.style.backgroundImage = 'linear-gradient(90deg,rgba(32,8,48,1) 0%,rgba(54,35,82,1) 50%,rgba(54,35,82,1) 100%)';
              },
              onEnterBack: () => {
                setIsPurpleText(true);
                masterParent.style.background = '#f3f4f6';
              },
              onLeaveBack: () => {
                setIsPurpleText(false);
                masterParent.style.backgroundImage = 'linear-gradient(90deg,rgba(32,8,48,1) 0%,rgba(54,35,82,1) 50%,rgba(54,35,82,1) 100%)';
              }
            }
          }
        )
      }
    );
    

    return () => {
      context.revert();
    };
  }, []);

  //Scrolling Text animation
  useEffect(() => {
    gsap.to(".floating-text", {
      y: concept === "design" ? "-100%" : "0%",
      duration: 0.5,
      ease: "power1.out",
    });
  }, [concept]);

  const DetailTag = ({ title }: { title: string }) => {
    return (
      <div className="w-full flex gap-3 lg:justify-start justify-center items-center lowercase">
        <DetailSvg />
        <span
          className={`text-[18px] text-center lg:text-start font-medium leading-[18px] white-background-text-section ${ isPurpleText ? 'text-[#392b55]' : 'text-[rgba(221,221,221,1)]' }`}
        >
          {title}
        </span>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="concept-section w-full scroll-smooth snap-mandatory snap-y relative mt-24 md:mt-0 xl:mt-10 px-4 md:mx-auto md:px-10 xl:px-[90px] max-w-[1440px] overflow-hidden"
    >
      {/* Floating Text */}
      <section
        style={{ inset: "auto" }}
        className="pin-text w-full absolute top-0 md:top-32 mx-auto "
      >
        <div
          className={`white-background-text-section concept-section-text lowercase text-3xl md:mx-auto md:w-[700px] md:text-4xl xl:text-[46px] font-cabinet-medium leading-10 lg:leading-[56px] text-center z-20 duration-500 ${isPurpleText ? "text-[#392b55]" : "text-[rgba(221,221,221,1)]"}`}
        >
          <p className="leading-7 md:leading-10" ref={textRef}>
            Services : <br />
            <span className="h-10 inline-flex overflow-hidden lg:h-14">
              <span className="floating-text h-10 inline-flex flex-col items-center lowercase text-3xl md:text-4xl xl:text-[46px] font-cabinet-medium md:font-cabinet-bold leading-10 lg:leading-[56px] lg:font-cabinet-extrabold lg:h-14 text-center z-20 ">
                <span>Web-UX</span>
                <span>Product Design & Dev</span>
              </span>
            </span>
          </p>
        </div>
      </section>

      {/* Page 1 */}
      <div
        ref={section1Ref}
        style={{
          paddingTop: `calc(${headingTextHeight}px + 72px)`,
        }}
        className={`item-1 white-background-text-section ${isPurpleText ? "text-[#392b55]" : "text-[rgba(221,221,221,1)]"} md:h-dvh flex flex-col justify-end md:flex-row md:justify-between items-center gap-8 sm:gap-4 pb-5 pt-28 sm:pt-20`}
      >
        <section className="w-full sm:w-1/2 h-4/5 md:shrink-0 flex items-center lg:basis-1/2">
          {/* <Image
        priority
        fetchPriority="high"
        loading="eager"
            priority
            fetchPriority="high"
            loading="eager"
            src={frame}
            alt="Frame"
            className="relative w-[308px] h-[301px] object-cover mx-auto md:w-full md:mx-0 md:h-[350px] lg:w-[450px] lg:h-auto xl:w-[550px] z-10 "
          /> */}
          <TrackedAsset type="video">
            <video
              className="min-w-[308px] w-full object-cover !border-none !outline-none"
              src="/landing/concept/web-ux.webm"
              controls={false}
              playsInline
              autoPlay
              muted
              loop
            />
          </TrackedAsset>
        </section>

        <section className="grow md:w-max lg:basis-1/2">
          {/* <TrackedAsset type="img">
          <Image
            priority
            fetchPriority="high"
            loading="eager"
            src={roundedMagnifier}
            alt="magnifier"
            className="h-9 w-9 object-cover mx-auto lg:mx-0 lg:h-14 lg:w-14 "
            />
            </TrackedAsset> */}

          <p className="w-11/12 sm:w-4/5 md:w-auto lg:mt-7 lg:text-[46px] lg:text-left font-cabinet-medium lg:leading-[48px] mt-[18px] text-[25px] leading-[25px] text-center lowercase mx-auto">
            We make world’s best looking and fastest websites.
          </p>

          <section className="flex mt-[34px] lg:gap-5 gap-[17px] flex-col items-center lg:items-start lg:mt-5 text-center">
            <DetailTag title="User Research & Web Strategy" />
            <DetailTag title="Web UX Design" />
            <DetailTag title="Usability Testing with Interactive Prototyping" />
            <DetailTag title="next.JS development stack" />
          </section>

          <Button
            href="/projects"
            className="px-3.5 py-2.5 mt-6 w-full block rounded-[43px] lg:w-max "
            whiteButton
            buttonTextClassName="text-[12px] sm:text-[18px] leading-[24px] font-semibold "
            iconClassName="basis-3.5 h-3.5 "
          >
            All Services
          </Button>
        </section>
      </div>

      {/* Page 2 */}
      <div
        ref={section2Ref}
        style={{
          paddingTop: `calc(${headingTextHeight}px + 72px)`,
        }}
        className={`item-2 w-full white-background-text-section ${isPurpleText ? "text-[#392b55]" : "text-[rgba(221,221,221,1)]"} h-dvh flex flex-col justify-end pb-5 md:flex-row md:justify-between items-center gap-8 sm:gap-4 md:pt-10 xl:pt-0`}
      >
        <section className="w-full sm:w-1/2 md:shrink-0 flex items-center lg:basis-1/2 ">
          {/* <Image
        priority
        fetchPriority="high"
        loading="eager"
            priority
            fetchPriority="high"
            loading="eager"
            src={frame}
            alt="Frame"
            className="w-[308px] h-[301px] object-cover mx-auto md:w-full md:mx-0 md:h-[350px] lg:w-[450px] lg:h-auto xl:w-[550px] "
          /> */}
          <TrackedAsset type="video">
            <video
              className="min-w-[308px] w-full object-cover z-50"
              src="/landing/concept/prod-dev.webm"
              controls={false}
              playsInline
              autoPlay
              muted
              loop
            />
          </TrackedAsset>
        </section>

        <section className="md:grow lg:basis-1/2 ">
          {/* <TrackedAsset type="img">
            <Image
              priority
              fetchPriority="high"
              loading="eager"
              src={roundedMagnifier}
              alt="magnifier"
              className="h-9 w-9 object-cover mx-auto lg:mx-0 lg:h-14 lg:w-14 "
            />
          </TrackedAsset> */}

          <p className="w-11/12 sm:w-4/5 md:w-auto lg:mt-7 lg:text-[46px] lg:text-left font-cabinet-medium lg:leading-[48px] mt-[18px] text-[25px] leading-[25px] text-center lowercase mx-auto">
            From Idea to Interface — We Design Products That Users Come Back to!
          </p>

          <section className="flex mt-[34px] lg:gap-5 gap-[17px] flex-col lg:items-start lg:mt-5 ">
            <DetailTag title="Market Research & GTM" />
            <DetailTag title="Product strategy & Design" />
            <DetailTag title="User testing with interactive prototyping" />
            <DetailTag title="MERN stack" />
          </section>

          <Button
            href="/projects"
            className="px-3.5 py-2.5 mt-6 w-full block rounded-[43px] lg:w-max "
            whiteButton
            buttonTextClassName="text-[12px] sm:text-[18px] leading-[24px] font-semibold "
            iconClassName="basis-3.5 h-3.5 "
          >
            All Services
          </Button>
        </section>
      </div>
    </div>
  );
};

export default Concept;

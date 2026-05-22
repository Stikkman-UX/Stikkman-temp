"use client";
import { useEffect, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import TrackedAsset from "@/app/TrackedAsset";
import { DetailSvg } from "../Audit/subcomponents/detailsvg";

const data = [
  {
    id: "web-ux",
    title: "web-ux",
    videoSrc: "/landing/concept/web-ux.webm",
    heading: "We make world’s best looking and fastest websites.",
    details: [
      "User Research & Web Strategy",
      "Web UX Design",
      "Usability Testing with Interactive Prototyping",
      "next.JS development stack",
    ],
  },
  {
    id: "product-design-dev",
    title: "product design & dev",
    videoSrc: "/landing/concept/prod-dev.webm",
    heading:
      "From Idea to Interface — We Design Products That Users Come Back to!",
    details: [
      "Market Research & GTM",
      "Product strategy & Design",
      "User testing with interactive prototyping",
      "MERN stack",
    ],
  },
];

const TestConcept = () => {
  const [selectedConcept, setSelectedConcept] = useState<string>(data[0].title);
  const [activeAsset, setActiveAsset] = useState<string>(data[0].videoSrc);

  const [isPurpleText, setIsPurpleText] = useState(false);

  const [isMobileView, setIsMobileView] = useState(false);

  const changeConcept = (s = "", url = "") => {
    if (selectedConcept == s) {
      setSelectedConcept("")
      setActiveAsset("")
    }

    else {
      setActiveAsset(url)
      setSelectedConcept(s);
    }
  }

  const hoverOpen = (s = "", url = "") => {
    if (isMobileView)
      return;
    if (selectedConcept == s)
      return
    else {
      setSelectedConcept(s)
      setActiveAsset(url)
    }
  }

  // Gsap code
  useEffect(() => {
    const mm = gsap.matchMedia();

    const context = mm.add(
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

        //background color change on scroll
        const masterParent = document.querySelector(
          ".grand-parent-div"
        ) as HTMLDivElement;
        gsap.to(".concept-section", {
          scrollTrigger: {
            trigger: ".concept-section",
            start: isMobile ? "top 40%" : "top 70%",
            end: isMobile ? "bottom 25%" : "bottom 150px",
            // markers: true,
            onEnter: () => {
              setIsPurpleText(true);
              masterParent.style.background = "#f3f4f6";
            },
            onLeave: () => {
              setIsPurpleText(false);
              masterParent.style.backgroundImage =
                "linear-gradient(90deg,rgba(32,8,48,1) 0%,rgba(54,35,82,1) 50%,rgba(54,35,82,1) 100%)";
            },
            onEnterBack: () => {
              setIsPurpleText(true);
              masterParent.style.background = "#f3f4f6";
            },
            onLeaveBack: () => {
              setIsPurpleText(false);
              masterParent.style.backgroundImage =
                "linear-gradient(90deg,rgba(32,8,48,1) 0%,rgba(54,35,82,1) 50%,rgba(54,35,82,1) 100%)";
            },
          },
        });
      }
    );

    return () => {
      context.revert();
    };
  }, []);

  useEffect(() => {
    const color = isPurpleText ? "#392b55" : "#D9D9D9";

    document.querySelectorAll(".letter").forEach((el) => {
      (el as HTMLElement).style.color = color;
    });

    document.querySelectorAll(".project-card-text .letter").forEach((el) => {
      (el as HTMLElement).style.color = color;
    });
  }, [isPurpleText]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 767)
        setIsMobileView(true);
      else setIsMobileView(false)
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const DetailTag = ({ title }: { title: string }) => {
    return (
      <div className="w-full flex gap-3 lg:justify-start items-start lowercase">
        <DetailSvg />
        <span
          className={`text-[18px] text-start font-medium leading-[18px] white-background-text-section ${isPurpleText ? "text-[#392b55]" : "text-[rgba(221,221,221,1)]"}`}
        >
          {title}
        </span>
      </div>
    );
  };

  return (
    <div
      className={`concept-section lowercase px-4 flex flex-col mt-24 md:min-h-[550px] md:px-10 xl:px-[90px] max-w-[1440px] xl:mx-auto ${isPurpleText ? "text-[#392b55]" : "text-[rgba(221,221,221,1)]"}`}
    >
      <section>
        <p className="text-3xl mt-10 text-center font-cabinet-medium leading-10 z-20 duration-500 lg:leading-[56px] md:text-4xl xl:text-[46px] ">
          Solutions
        </p>

        {
          activeAsset &&
          (
            <TrackedAsset type="video">
              <>
                <video
                  className={`w-full max-w-[430px] mb-4 md:hidden mx-auto object-cover !border-none !outline-none md:w-1/2 md:mx-0 md:max-w-[550px] xl:max-w-[600px] transition-all ease-in-out duration-200 `}
                  src={activeAsset}
                  controls={false}
                  playsInline
                  autoPlay
                  muted
                  loop
                />
              </>
            </TrackedAsset>
          )
        }



        {data.map((concept) => {
          const isOpen = selectedConcept === concept.id;

          return (
            <section
              key={concept.id}
              className={`transition-all duration-500 overflow-hidden ${!isOpen ? "max-h-[80px]" : "max-h-[1000px]"
                }`}
              onMouseOver={() => hoverOpen(concept.id, concept.videoSrc)}
            >
              <div className="md:mt-5 gap-6 flex flex-col md:flex-row md:justify-between ">
                <TrackedAsset type="video">
                  <>
                    <div className={`hidden ${!isOpen && "md:w-1/2"}`}></div>
                    <video
                      className={`w-full max-w-[430px] mx-auto object-cover !border-none !outline-none md:w-1/2 md:mx-0 md:max-w-[550px] xl:max-w-[600px] opacity-0 hidden md:block ${isOpen ? "md:opacity-100" : "opacity-0 md:hidden!"
                        } transition-all ease-in-out duration-200 `}
                      src={concept.videoSrc}
                      controls={false}
                      playsInline
                      autoPlay
                      muted
                      loop
                    />
                  </>
                </TrackedAsset>

                <div
                  className={`md:w-1/2 p-4 rounded-xl bg-opacity-0 flex flex-col transition-all duration-200 ease-in-out gap-6 ${isOpen &&
                    " bg-[linear-gradient(270deg,rgba(69,54,98,0.0603922)25%,rgba(244,238,255,0.0603922)50%,rgba(69,54,98,0.0603922)75%)] backdrop-blur-md"
                    } `}
                >
                  <div
                    onClick={() => changeConcept(concept.id, concept.videoSrc)}
                    className="flex justify-between items-center cursor-pointer "
                  >
                    <div className="hidden md:block "></div>
                    <div className="w-full flex justify-between items-center">
                      <span className="w-full text-2xl transition-all duration-300 md:text-4xl font-bold">
                        {concept.title}
                      </span>

                      <Image
                        src="/landing/concept/arrow_mark.svg"
                        alt="Arrow mark"
                        width={50}
                        height={50}
                        className={`w-[18px] h-[18px] transition-all duration-300 ${isPurpleText ? "invert" : ""
                          } ${isOpen ? "rotate-0" : "rotate-180"}`}
                      />
                    </div>
                  </div>

                  <p className="mt-[18px] text-[25px] leading-none font-cabinet-medium md:mt-0 md:text-3xl lg:text-left ">
                    {concept.heading}
                  </p>

                  <section className="flex mt-[34px] lg:gap-5 gap-[17px] flex-col items-center lg:items-start lg:mt-5 text-center">
                    {concept.details.map((d) => (
                      <DetailTag key={d} title={d} />
                    ))}
                  </section>
                </div>
              </div>
            </section>
          );
        })}
      </section>
    </div>
  );
};

export default TestConcept;

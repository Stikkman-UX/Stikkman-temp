'use client'
import TrackedAsset from "@/app/TrackedAsset";
import Image from "next/image";
import test from "node:test";
import { useEffect, useState } from "react";

const ArrowLeft = () => {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.52381 0.217567C6.23112 -0.0751264 5.75657 -0.0751264 5.46388 0.217567L0.21746 5.46398C-0.0752335 5.75668 -0.0752335 6.23122 0.21746 6.52392L5.46388 11.7703C5.75657 12.063 6.23112 12.063 6.52381 11.7703C6.8165 11.4776 6.8165 11.0031 6.52381 10.7104L2.55685 6.74344H11.2403C11.6542 6.74344 11.9897 6.40788 11.9897 5.99395C11.9897 5.58002 11.6542 5.24446 11.2403 5.24446H2.55685L6.52381 1.2775C6.8165 0.98481 6.8165 0.51026 6.52381 0.217567Z"
        fill="#F2F2F2"
      />
    </svg>
  );
};

const ArrowRight = () => {
  return (
    <svg
      width="13"
      height="12"
      viewBox="0 0 13 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.45178 11.7702C6.74447 12.0629 7.21902 12.0629 7.51171 11.7702L12.7581 6.52381C13.0508 6.23112 13.0508 5.75657 12.7581 5.46387L7.51171 0.21746C7.21902 -0.0752341 6.74447 -0.075234 6.45177 0.21746C6.15908 0.510153 6.15908 0.984702 6.45177 1.2774L10.4187 5.24435L1.73533 5.24436C1.3214 5.24436 0.985839 5.57991 0.985839 5.99384C0.985839 6.40777 1.3214 6.74333 1.73533 6.74333L10.4187 6.74333L6.45177 10.7103C6.15908 11.003 6.15908 11.4775 6.45178 11.7702Z"
        fill="#F2F2F2"
      />
    </svg>
  );
};

const testimonials = [
  {
    icon: "/landing/testimonials/test-1.png",
    name: "GBGC",
    role: "Executive Director",
    feedback: '"Team Stikkman helped us smoothly digitize our entire operations and booking process. As a Golf & Sports club, it was very difficult to manage operational aspects and track member activities effectively. The mobile APP and admin dashboard deployment, helped us achieve just that!"',
  },
  {
    icon: "/landing/testimonials/test-2.png",
    name: "Shalu Shah",
    role: "Manager - Digital Engineering / Polycab India",
    feedback: '"Vatsal and team provided exceptional ongoing support post our website launch. They helped us improve engagement and average session time, which helped us massively for better brand recall."',
  },
  {
    icon: "/landing/testimonials/test-3.png",
    name: "Ronak Group",
    role: "Head of Marketing",
    feedback: '"Vatsal and his team have worked on multiple projects for us, spanning across global geographies. I was involved in execution of all projects from start to launch, and I was very much satisfied with their execution process & SOPs as well as their creative brainstorming for problem solving."',
  },
];

const Page = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScrollLeft = () => {
    if (activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
    else {
      setActiveIndex(testimonials.length - 1);
    }
  }

  const handleScrollRight = () => {
    if (activeIndex < testimonials.length - 1) {
      setActiveIndex(activeIndex + 1);
    }
    else {
      setActiveIndex(0);
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // change every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="testimonial-section px-4 md:px-10 mt-6 md:mt-10 lg:mt-14 xl:px-[90px] max-w-[1440px] xl:mx-auto flex flex-col md:flex-row ">
      <section className="md:w-1/2 shrink-0 flex flex-col w-[302px] mx-auto md:mx-0 md:items-start text-start">
        <span className="text-[30px] leading-[99%] text-center md:text-left md:text-[32px] sm:text-4xl lg:text-[46px] text-[rgba(221,221,221,1)] font-cabinet-medium lg:leading-[56px] z-20">
          voices of{" "}
          <span className="font-cabinet-bold md:font-cabinet-extrabold ">
            trust.
          </span>
        </span>
        <span className="text-[32px] sm:text-4xl lg:text-[46px] text-[rgba(221,221,221,1)] font-cabinet-medium leading-10 lg:leading-[56px] text-center z-20">
          stories of{" "}
          <span className="font-cabinet-bold md:font-cabinet-extrabold ">
            experience.
          </span>
        </span>
      </section>

      <section className="mt-[21px] md:mt-0 md:w-1/2 shrink-0 flex flex-col items-center gap-8">
        <p className="w-auto flex items-center sm:block  sm:min-h-[80px] md:min-h-[180px] text-center xl:w-full xl:text-lg xl:leading-[25px] font-normal text-[#F2F2F2D4] md:text-start text-sm leading-[22px] lowercase ">
          {testimonials[activeIndex].feedback}
        </p>

        <section className="mt-3 w-full md:mt-0 flex flex-col md:flex-row justify-between items-center">
          <div className="w-full flex flex-col justify-center md:flex-row md:justify-start items-center xl:gap-6 gap-3 ">
            <TrackedAsset type="img">
              <Image
                priority
                fetchPriority="high"
                loading="eager"
                src={testimonials[activeIndex].icon}
                alt="Client"
                width={74}
                height={74}
                className="xl:w-[74px] xl:h-[74px] object-cover w-[60px] h-[60px] "
              />
            </TrackedAsset>

            <section className="flex flex-col items-center md:items-start gap-1.5">
              <span className="xl:text-[21px] xl:leading-[21px] font-medium text-[#F2F2F2] text-base leading-[14px] ">
                {testimonials[activeIndex].name}
              </span>
              <span className="text-xs leading-[21px] font-medium text-[#F2F2F2] lowercase">
                {testimonials[activeIndex].role}
              </span>
            </section>
          </div>

          <div className="mt-3.5 md:mt-0 flex items-center gap-6">
            <button
              onClick={handleScrollLeft}
              className="w-[38px] h-[38px] flex justify-center items-center bg-[rgba(255,255,255,0.1)] rounded-full">
              <ArrowLeft />
            </button>
            <button
              onClick={handleScrollRight}
              className="w-[38px] h-[38px] flex justify-center items-center bg-[rgba(255,255,255,0.1)] rounded-full">
              <ArrowRight />
            </button>
          </div>
        </section>
      </section>
    </div>
  );
};

export default Page;

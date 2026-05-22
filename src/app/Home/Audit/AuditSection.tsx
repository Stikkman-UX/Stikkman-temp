"use client";
import Image from "next/image";
import { useState } from "react";

import Button from "@/app/Components/Button";
import LogoSection from "@/app/Components/LogoSection";

import AuditCard from "./Components/AuditCard";
import TrackedAsset from "@/app/TrackedAsset";

interface AuditCard {
  id: string;
  img: string;
  title: string;
  desc: string;
}

const CustomImage = ({ src, alt }: { src: any; alt: string }) => {
  return (
    <div className="h-full w-full">
      <TrackedAsset type="img">
        <Image
          src={src}
          alt={alt}
          className="h-full w-auto mix-blend-luminosity"
          width={500}
          height={500}
        />
      </TrackedAsset>
    </div>
  );
};

const data = [
  <CustomImage src={"/landing/brand-logos/bbt.png"} alt="BBT" />,
  <CustomImage src={"/landing/brand-logos/l2.svg"} alt="Ducati" />,
  <CustomImage
    src={"/landing/brand-logos/dowells polycab.png"}
    alt="Dowells"
  />,
  <CustomImage src={"/landing/brand-logos/l4.webp"} alt="Ronak" />,
  <CustomImage src={"/landing/brand-logos/l5.webp"} alt="Divine 5" />,
  <CustomImage src={"/landing/brand-logos/coral india.png"} alt="Coral" />,
  <CustomImage src={"/landing/brand-logos/l7.webp"} alt="BPL" />,
  <CustomImage src={"/landing/brand-logos/feedback.png"} alt="Feedback" />,
  <CustomImage
    src={"/landing/brand-logos/going solar.png"}
    alt="Going Solar"
  />,
  <CustomImage src={"/landing/brand-logos/l11.svg"} alt="lazy nest" />,
  <CustomImage src={"/landing/brand-logos/l12.svg"} alt="metadee" />,
  <CustomImage src={"/landing/brand-logos/l13.svg"} alt="DWD" />,
  <CustomImage src={"/landing/brand-logos/numerator.png"} alt="Numerator" />,
  <CustomImage src={"/landing/brand-logos/usa rocls.png"} alt="USA Rocls" />,
  <CustomImage src={"/landing/brand-logos/vasu.png"} alt="VASU" />,
  <CustomImage src={"/landing/brand-logos/zeus.png"} alt="ZEUS" />,
];

const auditCards = [
  {
    title: "Key Usability Issues Report",
    description: "Identify usability issues costing you customers",
    icon: "/landing/audit/audit-1.gif",
  },
  {
    title: "Heuristic Evaluation by Experts",
    description: "Get expert-backed insights from our psychology-led team",
    icon: "/landing/audit/audit-2.gif",
  },
  {
    title: "Live Free Consultation",
    description: "Includes a 20-min consultation with a senior UX strategist",
    icon: "/landing/audit/audit-1.gif",
  },
];

const AuditSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleChangeActiveIndex = (activeIndex: number) => {
    setActiveIndex(activeIndex);
  };

  return (
    <>
      <div className="audit-section mt-20 relative flex flex-col items-center gap-16 lg:mt-[100px] pb-10 px-4 md:px-10 xl:px-[90px] max-w-[1440px] xl:mx-auto transition-all duration-300 lowercase">
        <div className="audit-container relative w-full flex flex-col items-center gap-10 bg-[#281f3c] transition-all duration-300 rounded-[20px] pt-8 pb-12 overflow-hidden">
          <span className="w-11/12 max-w-[300px] md:w-[400px] md:max-w-none lg:w-[600px] text-[27px] leading-[99%] md:text-[32px] lg:text-[46px] text-[rgba(221,221,221,1)] font-cabinet-medium font-medium lg:leading-[56px] text-center z-20">
            Get a{" "}
            <span className="font-cabinet-bold lg:font-cabinet-extrabold ">
              FREE UX Audit
            </span>{" "}
            — No Strings Attached.
          </span>

          <section className="px-4 md:px-10 z-20 w-full flex items-start gap-12 lg:items-center lg:flex-row lg:gap-8 xl:gap-16 flex-col ">
            <section className="w-full flex flex-1 flex-col gap-3 ">
              {auditCards.map((auditCard, i) => {
                return (
                  <AuditCard
                    key={i}
                    {...auditCard}
                    activeIndex={activeIndex}
                    changeIndex={handleChangeActiveIndex}
                    currentIndex={i}
                  />
                );
              })}
            </section>

            <section className="w-full xl:mt-7 lg:flex-1 lg:shrink-0 z-20 overflow-hidden ">
              <section className="flex flex-col items-center lg:items-start">
                <span className="inline-flex items-end font-cabinet-bold lowercase text-[21px] leading-[22px] xl:text-[28px] xl:leading-[29px] text-white/80">
                  4.5/5 stars
                  <img
                    className="w-fit h-6 object-cover pl-3 -translate-y-1"
                    src="/landing/audit/rating.png"
                    alt="Rating"
                  />
                </span>

                <span className="text-base leading-[18px] md:text-[22px] mt-2 md:leading-[22px] font-cabinet-bold text-[#FFFFFF75] md:mt-0.5 lg:mt-1 ">
                  from 200+ audits in last 6 months
                </span>
              </section>

              <Button
                href="/contactus"
                className="w-full mt-[22px] md:mt-7 px-3.5 py-2 md:mx-auto md:w-max lg:mx-0 rounded-[20px] "
                whiteButton
                buttonTextClassName="text-[12px] sm:text-[18px] whitespace-nowrap w-max lg:grow leading-[24px] font-cabinet-bold "
                iconClassName="basis-3.5 h-3.5"
              >
                claim free ux audit
              </Button>

              <LogoSection
                className="mt-10 lg:mt-[70px] !space-x-10 !lg:space-x-10 !xl:space-x-[50px]"
                height="h-5 lg:h-[20px] xl:h-[27px] "
                direction="left"
                data={data}
                marginLeft="!ml-[40px] !lg:ml-[40px] !xl:ml-[40px]"
              />
            </section>
          </section>

          {/* bottom white gradient */}
          <div className="absolute -bottom-[100%] right-0 w-2/3 h-[550px] bg-[rgba(83,62,129,1)] rounded-full blur-[200px] z-10"></div>
        </div>
      </div>
    </>
  );
};

export default AuditSection;

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import GlowText from "@/app/Components/GlowText";
import "./styles.css";
import { useRouter } from "next/navigation";
import Link from "next/link";
import TrackedAsset from "@/app/TrackedAsset";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  cols?: {
    [key: number]: number;
    centerText?: boolean;
    leftSideCard?: boolean;
    rightSideCard?: boolean;
  };
  colSpan: number;
  left?: boolean;
  right?: boolean;
  title: string;
  description: string;
  imgSrc: string;
  tags: string[];
  index: number;
  isFilterChange?: boolean;
  url: string;
}

const ProjectCard: React.FC<Props> = ({
  title,
  description,
  imgSrc,
  tags,
  cols,
  colSpan,
  left,
  right,
  index,
  isFilterChange,
  url,
}) => {
  // const layoutCheck = cols[Number(Object.keys(cols)[0])];
  const textContainer = useRef<HTMLDivElement>(null);
  const tagsContainer = useRef<HTMLDivElement>(null);
  const [tagsContainerHeight, setTagsContainerHeight] = useState(48);

  const router = useRouter();

  useEffect(() => {
    if (tagsContainer.current) {
      setTagsContainerHeight(tagsContainer.current.clientHeight);
    }
  });

  useEffect(() => {
    const letters = textContainer.current?.querySelectorAll(".letter");
    const isDesktop = window.innerWidth > 1280;

    if (letters && !isFilterChange && isDesktop) {
      gsap.set(letters, {
        height: 0,
        overflow: "hidden",
        opacity: 0,
      });

      gsap.to(letters, {
        opacity: 1,
        height: "auto",
        ease: "power2.out",
        stagger: 0.03,
        duration: 0.3,
      });
    }

    gsap.set(".popup-anim", { y: "200px" });
    (gsap.utils.toArray(".popup-anim") as HTMLElement[]).forEach((el) => {
      gsap.to(el, {
        y: 0,
        duration: 0.5,
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          // markers: true,
        },
      });
    });
  }, []);

  const wrapText = (text: string) => {
    return text.split("").map((char, i) => (
      <span key={i} className="inline-block letter ">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    // <div
    //   className={`relative group xl:cursor-pointer project-card-${index + 1} ${
    //     layoutCheck === 1 ? "col-span-2" : `col-span-1 `
    //   } ${
    //     cols.leftSideCard
    //       ? "xl:mt-[76px]"
    //       : cols.rightSideCard
    //       ? "xl:relative xl:-top-2.5 "
    //       : ""
    //   } ${cols?.centerText ? "hidden xl:block" : "pb-12 "}`}
    // >
    <Link
      style={
        !cols?.centerText
          ? { paddingBottom: `${tagsContainerHeight + 10}px` }
          : {}
      }
      href={url}
      className={`popup-anim relative group xl:cursor-pointer project-card-${index + 1} ${
        colSpan === 1 ? "col-span-1" : `col-span-2 `
      } ${
        left ? "xl:mt-[76px]" : right ? "xl:relative xl:-top-2.5 " : ""
      } lowercase`}
    >
      {cols?.centerText ? (
        <div className="my-[calc(190px-67px+67px)] ">
          <p className="text-4xl lowercase text-center w-[500px] mx-auto font-cabinet-medium leading-[112%] ">
            <span className="text-[#FFFFFF]">
              Work That Inspires, Connects, and
            </span>
            <GlowText text=" Brings ideas to life" />
          </p>
        </div>
      ) : (
        <>
          {/* Image section */}
          <section
            className={`relative overflow-hidden rounded-xl w-full h-[359px] group ${
              colSpan === 2 ? "xl:h-[510px] xl:w-full" : "xl:h-[564px]"
            }`}
          >
            <TrackedAsset type="img">
              <Image
                priority
                fetchPriority="high"
                loading="eager"
                src={imgSrc}
                alt={title}
                className="w-full h-full object-cover"
                width={2000}
                height={2000}
              />
            </TrackedAsset>

            <div className="hidden xl:block relative inset-0 pointer-events-none w-full h-full">
              <div className="hidden group-hover:block wave-image"></div>
            </div>
          </section>

          {/* Title & Description */}
          <div ref={textContainer}>
            <p className="project-card-text mt-3.5 text-sm font-cabinet-bold leading-[120%] text-[#D9D9D9] xl:text-base">
              {wrapText(title)}
            </p>
            <p className="project-card-text mt-1.5 text-xs font-cabinet-medium leading-[100%] text-[#D9D9D9] xl:text-[28px] xl:leading-[106%] xl:font-cabinet-bold">
              {wrapText(description)}
            </p>
          </div>

          {/* Tags */}
          <section
            ref={tagsContainer}
            className="flex gap-1.5 items-center absolute bottom-0 text-nowrap flex-wrap xl:opacity-0 xl:transition-opacity xl:duration-700 xl:group-hover:opacity-100 "
          >
            {tags.map((tag, i) => {
              return (
                <p
                  key={tag}
                  className="px-6 py-1.5 rounded-[64px] text-white border border-white bg-opacity-10 border-opacity-15 text-opacity-90  bg-white backdrop-blur-lg"
                >
                  {tag}
                </p>
              );
            })}
          </section>
        </>
      )}
    </Link>
  );
};

export default ProjectCard;

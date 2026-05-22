"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import dotted from "./Line 60.svg";
import styles from "./Process.module.css";

interface SingleProcessProps {
  icon: string;
  title: string;
  description: string;
  currentIndex: number;
  lastIndex: boolean;
  isAnimationDone: boolean;
  setPositions: (obj: { [key: string]: number }) => void;
  topPosition?: number;
}

const SingleProcess = ({
  icon,
  title,
  description,
  currentIndex,
  lastIndex,
  isAnimationDone,
  setPositions,
  topPosition,
}: SingleProcessProps) => {
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [height, setHeight] = useState(10);
  const breakpoints = {
    mobile: 320,
    tablet: 768,
    desktop: 1280,
  };

  useEffect(() => {
    if (containerRef.current) {
      const screenWidth = window.innerWidth;
      const isMobile = screenWidth < breakpoints.desktop;
      setIsMobile(isMobile);

      if (isMobile) {
        const height = containerRef.current?.clientHeight;
        setPositions({ [String(currentIndex)]: height });
      } else {
        const width = containerRef.current?.clientWidth;
        setPositions({ [String(currentIndex)]: width });
      }
    }
  }, [containerRef.current]);

  // Calculating the dotted lines between the cards;
  useEffect(() => {
    if (
      !containerRef.current ||
      !imgRef.current ||
      !containerRef.current.parentElement ||
      !isAnimationDone
    )
      return;

    const screenWidth = window.innerWidth;
    const isDesktop = screenWidth >= breakpoints.desktop;
    const isMobile = screenWidth < breakpoints.desktop;

    // Get bounding rectangles for child and parent
    const childRect = containerRef.current.getBoundingClientRect();
    const parentRect =
      containerRef.current.parentElement.getBoundingClientRect();

    // Calculate relative starting position
    const startX = childRect.left - parentRect.left; // X offset within parent
    const startY = childRect.top - parentRect.top; // Y offset within parent

    if (isMobile) {
      // Mobile: Calculate height (existing logic)
      const distanceFromImage = 24 + 6;
      const distanceFromNextElement = 70 - 10;

      setHeight(
        containerRef.current.offsetHeight -
          (imgRef.current.offsetHeight + distanceFromImage) +
          distanceFromNextElement
      );
    } else if (isDesktop) {
      // Desktop: Calculate width dynamically using relative position
      const nextSibling = containerRef.current
        .nextElementSibling as HTMLDivElement | null;
      let gap = 0;

      if (nextSibling) {
        const nextSiblingRect = nextSibling.getBoundingClientRect();
        const nextSiblingStartX = nextSiblingRect.left - parentRect.left;

        // Calculate dynamic gap
        gap = nextSiblingStartX - (startX + containerRef.current.offsetWidth);
      }

      const heightOfDottedImage =
        containerRef.current.offsetWidth / 2 + gap - 15;
      setHeight(heightOfDottedImage);
    }
  }, [isAnimationDone]);

  return (
    <div
      ref={containerRef}
      className={`flex gap-3.5 items-start pb-8 pr-6 w-[335px] xl:gap-3 xl:w-[285px] xl:pr-0 xl:pb-6 transition-all ${
        styles.gradient
      } ${isAnimationDone ? "relative" : `absolute left-0 z-10 `} `}
      style={{
        top: !isAnimationDone && isMobile ? `${topPosition}px` : "",
        left: !isAnimationDone && !isMobile ? `${topPosition}px` : "",
        transitionDuration: "1200ms",
      }}
    >
      <Image
        priority
        fetchPriority="high"
        loading="eager"
        src={icon}
        ref={imgRef}
        alt="icon"
        className="w-6 h-6 object-cover "
        width={25}
        height={25}
      />

      <section className="flex flex-col gap-3 lowercase">
        <p className="text-lg leading-[22px] font-medium text-[#F2F2F2] ">
          {title}
        </p>

        <p className="text-sm leading-[18px] font-normal text-[#b8b6b6] ">
          {description}
        </p>
      </section>

      {/* Dotted Link */}
      {!lastIndex && (
        <Image
        priority
        fetchPriority="high"
        loading="eager"
          style={{ height }}
          src={dotted}
          alt="Dotted Line"
          height={height}
          width={2}
          className={`absolute top-10 left-[12px] transition-all duration-500 w-[3px] object-cover xl:rotate-[270deg] xl:origin-top-left xl:top-3.5 xl:left-1/2 -translate-x-1/2 `}
        />
      )}
    </div>
  );
};

export default SingleProcess;

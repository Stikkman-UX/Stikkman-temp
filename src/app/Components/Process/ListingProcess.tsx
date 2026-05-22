"use client";

import useInView from "../useInView";
import SingleProcess from "./SingleProcess";
import { useEffect, useRef, useState } from "react";

interface Data {
  icon: string;
  title: string;
  description: string;
}

interface ListingProcessProps {
  data: Data[];
}

const ListingProcess = ({ data }: ListingProcessProps) => {
  // Initially it's used for calculating the height of the elements
  const [allElementsHeight, setAllElementsHeight] = useState<
    {
      [key: string]: number;
    }[]
  >([]);
  const [topPositions, setTopPositions] = useState<
    {
      [key: string]: number;
    }[]
  >([]);
  const [totalHeight, setTotalHeight] = useState(148);
  const [isAnimationDone, setIsAnimationDone] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const breakpoints = {
    mobile: 360,
    tablet: 768,
    desktop: 1280,
  };
  const isInView = useInView(containerRef, 1);

  const handleAnimationTrigger = () => setIsAnimationDone(!isAnimationDone);

  const setPositions = (obj: { [key: string]: number }) => {
    setAllElementsHeight((prev) => [...prev, obj]);
  };

  // Reset the arrays on page load;
  useEffect(() => {
    // Reset or initialize your array when the component mounts
    setAllElementsHeight([]);
    setTopPositions([]);

    return () => {
      // Clean up the array when the component unmounts
      setAllElementsHeight([]);
      setTopPositions([]);
    };
  }, []);

  useEffect(() => {
    const isMobile = window.innerWidth < breakpoints.desktop;
    if (!isInView) return;

    if (
      containerRef.current &&
      containerRef.current.parentElement &&
      allElementsHeight.length === data.length
    ) {
      if (isMobile) {
        // This is for seting the parent height to the first element's width;
        const totalHeight = allElementsHeight.reduce((prev, current) => {
          return prev + 70 + current[Object.keys(current)[0]];
        }, 0);
        setTotalHeight(totalHeight - 70);

        // First Element position
        let previousElementsPosition = 0;

        const result = allElementsHeight.map((ele) => {
          const key = Object.keys(ele)[0];
          if (key === String(0)) {
            previousElementsPosition += 70 + ele[key];
            return { ...{ [key]: 0 } }; // First Element will have top 0;
          } else {
            const currentItemPosition = previousElementsPosition;
            previousElementsPosition += ele[key] + 70;
            return {
              ...{ [key]: currentItemPosition },
            };
          }
        });
        setTopPositions(result);

        setTimeout(() => {
          handleAnimationTrigger();
        }, 1700);
      } else {
        const parentContainerWidth =
          containerRef.current.parentElement?.clientWidth;
        const totalChildElementsWidth = allElementsHeight.reduce(
          (prev, current) => (prev += Object.values(current)[0]),
          0
        );

        const gapBetweenElements =
          parentContainerWidth - totalChildElementsWidth;

        const gapBetweenEachElement = gapBetweenElements / (data.length - 1);
        let previousElementsPosition = 0;

        const eachElementLeftPosition = allElementsHeight.map((ele) => {
          const key = Object.keys(ele)[0];
          if (key === String(0)) {
            previousElementsPosition += gapBetweenEachElement + ele[key];
            return { ...{ [key]: 0 } }; // First Element will have left 0;
          } else {
            const currentItemPosition = previousElementsPosition;
            previousElementsPosition += ele[key] + gapBetweenEachElement;
            return {
              ...{ [key]: currentItemPosition },
            };
          }
        });
        setTopPositions(eachElementLeftPosition);

        setTimeout(() => {
          handleAnimationTrigger();
        }, 1700);
      }
    }
  }, [allElementsHeight, isInView]);

  return (
    <div
      ref={containerRef}
      className={`dynamic-section flex relative flex-col gap-[70px] xl:flex-row xl:gap-0 xl:justify-between xl:items-start transition-all duration-500 `}
      style={{ height: `${totalHeight}px` }}
    >
      {data.map((ele, i) => {
        return (
          <SingleProcess
            key={ele.title}
            lastIndex={i === data.length - 1}
            {...ele}
            currentIndex={i}
            isAnimationDone={isAnimationDone}
            setPositions={setPositions}
            topPosition={
              topPositions.length && Object.values(topPositions[i])[0]
            }
          />
        );
      })}
    </div>
  );
};

export default ListingProcess;

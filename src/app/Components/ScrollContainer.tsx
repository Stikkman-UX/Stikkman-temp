// "use client";
// import { useEffect, useState } from "react";
// import useScrollSnap from "./SnapSection";

const ScrollContainer = ({ children }: { children: React.ReactNode }) => {
  // const [activeIndex, setActiveIndex] = useState(0);

  // useEffect(() => {
  //   setActiveIndex(Number(window.sessionStorage.getItem("activeIndex")) || 0);
  // }, []);

  // useScrollSnap(activeIndex, setActiveIndex);

  return (
    <div
      style={{
        background:
          "linear-gradient(90deg, rgb(38, 30, 54) -80%, rgb(38, 30, 54) 12%, rgb(57, 43, 85), rgb(57, 43, 85) 50%, rgb(57, 43, 85))",
      }}
      className="w-dvw snap-y snap-mandatory scoll-container "
    >
      <div className="fixed top-0 z-[99] h-[130px] w-dvw bg-gradient-to-b from-[#120e1b] to-[#231b34] blur-2xl opacity-95 "></div>
      {children}
    </div>
  );
};

export default ScrollContainer;

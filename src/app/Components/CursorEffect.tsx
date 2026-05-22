"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const CursorEffect = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          x: e.clientX,
          y: e.clientY,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <div
      ref={cursorRef}
      className="absolute top-0 left-0 w-36 h-36 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none rounded-full bg-[#ffffff08] "
      style={{
        background: "radial-gradient(#ffffffb8, transparent)",
        filter: "blur(120px)",
      }}
    />
  );
};

export default CursorEffect;

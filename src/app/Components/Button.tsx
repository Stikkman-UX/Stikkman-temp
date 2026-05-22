"use client";

import gsap from "gsap";
import Link from "next/link";
import { useEffect, useRef } from "react";

interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  withoutIcon?: boolean;
  buttonTextClassName: string;
  iconClassName?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "submit" | "button";
  href?: string;
  whiteButton?: boolean;
  ripple?: boolean;
}

const Button = ({
  className = "",
  children,
  iconClassName = "",
  buttonTextClassName,
  onClick,
  type = "button",
  disabled,
  withoutIcon,
  href,
  whiteButton = false,
  ripple,
}: ButtonProps) => {
  
  const bgGradient = disabled
    ? whiteButton
      ? "bg-gray-300 border border-gray-400"
      : "bg-[#bfcce6]"
    : whiteButton
    ? "bg-white border border-[#6740AB]"
    : "bg-gradient-to-r from-[#8c61d1] via-[#7b53bf] to-[#6847a8]";

  const textColor = disabled
    ? "text-gray-500"
    : whiteButton
    ? "text-[#6740AB]"
    : "text-white";

  const iconColor = disabled
    ? "stroke-gray-500"
    : whiteButton
    ? "stroke-[#6740AB]"
    : "stroke-white";

  const hoverTextColor = whiteButton
    ? "group-hover:text-white"
    : "group-hover:text-[#6740ABCC]";
  const hoverIconColor = whiteButton
    ? "group-hover:stroke-white"
    : "group-hover:stroke-[#6740ABCC]";
  const hoverBg = whiteButton
    ? "group-hover:bg-[#6740AB]"
    : "group-hover:bg-white";
  const borderRadiusAsParent = className
    .split(" ")
    .filter((ele) => ele.includes("rounded"))
    .join(" ");

  const ripplesRef = useRef<gsap.core.Tween[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (ripple && buttonRef.current) {
      ripplesRef.current.forEach((anim) => anim.kill());
      ripplesRef.current = [];

      const rippleElements = buttonRef.current.querySelectorAll(".ripple");
      if (rippleElements.length === 0) return;

      const ripples = Array.from(rippleElements).map((element, i) =>
        gsap.to(element, {
          width: "160%",
          height: "240%",
          opacity: 0,
          duration: 2,
          repeat: -1,
          delay: i * 0.3,
        })
      );

      ripplesRef.current = ripples;
    }

    // Cleanup function
    return () => {
      ripplesRef.current.forEach((anim) => anim.kill());
      ripplesRef.current = [];
    };
  }, [ripple]);

  const handleMouseEnter = () => {
    ripplesRef.current.forEach((anim) => anim.pause());
  };

  const handleMouseLeave = () => {
    ripplesRef.current.forEach((anim) => anim.resume());
  };

  return (
    <button
      ref={buttonRef}
      disabled={disabled}
      type={type}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative group z-10 flex gap-2 justify-center items-center ${bgGradient} ${
        disabled ? "cursor-not-allowed" : "hover:opacity-90"
      } transition-all duration-300 ${className}`}
    >
      {!withoutIcon && (
        <svg
          className={`${iconColor} ${hoverIconColor} shrink-0 transition-all duration-300 z-10 ${iconClassName}`}
          viewBox="0 0 26 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.15158 13.4142H13.4105M13.4105 13.4142H19.6695M13.4105 13.4142V19.6732M13.4105 13.4142V7.15527"
            strokeOpacity="0.8"
            strokeWidth="2.50358"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      <span
        className={`${textColor} ${hoverTextColor} lowercase font-cabinet-normal transition-all duration-300 group-hover:z-10 ${buttonTextClassName}`}
      >
        {children}
      </span>

      {href && (
        <Link
          href={href}
          className={`absolute inset-0 z-20 ${textColor} ${hoverTextColor} lowercase font-cabinet-normal transition-all duration-300 group-hover:z-10 ${buttonTextClassName}`}
        ></Link>
      )}

      <div
        className={`absolute bottom-0 w-3/4 h-0 ${hoverBg} group-hover:w-full group-hover:h-full transition-all duration-300 z-0 ${borderRadiusAsParent} `}
      ></div>
      {ripple && (
        <>
          <div className="ripple pointer-events-none absolute w-full h-full top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 rounded-full border border-[rgba(205,205,205,.3)]"></div>
          <div className="ripple pointer-events-none absolute w-full h-full top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 rounded-full border border-[rgba(205,205,205,.5)]"></div>
          <div className="ripple pointer-events-none absolute w-full h-full top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 rounded-full border border-[rgba(205,205,205,.2)]"></div>
          <div className="ripple pointer-events-none absolute w-full h-full top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 rounded-full border border-[rgba(205,205,205,.1)]"></div>
        </>
      )}
    </button>
  );
};

export default Button;

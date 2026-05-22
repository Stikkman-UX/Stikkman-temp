"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Logo = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref) {
      gsap.to(ref.current, {
        opacity: 0,
        x: 500,
        y: -500,
        delay: 1,
        duration: 2,
        marker: 1,
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "top 30%",
          scroller: "body",
        },
      });
    }
  }, [ref]);

  return (
    <svg
      ref={ref}
      className="svg absolute -right-2 h-dvh top-0 "
      viewBox="0 0 760 1080"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_d_935_200731)">
        <path
          d="M411.915 514.303C421.581 500.626 445.745 516.736 455.411 543.301L720.014 1270.52C729.68 1297.08 717.598 1314.18 698.266 1301.29L606.215 1239.92C597.783 1234.3 589.913 1223.97 585.264 1212.42L454.614 887.717C444.686 863.044 422.64 848.347 412.712 859.783L282.062 1010.28C277.413 1015.64 269.543 1015.48 261.111 1009.86L169.06 948.488C149.728 935.6 137.646 902.394 147.312 888.717L411.915 514.303Z"
          fill="#856BBB"
        />
        <path
          d="M105.135 43.3965C86.6489 31.6501 71.8859 40.3354 74.1429 63.8992C83.9355 166.137 121.074 280.057 179.763 386.142C246.583 506.926 335.865 607.66 427.968 666.183C520.071 724.707 607.45 736.226 670.883 698.207C726.597 664.815 759.829 595.61 765.47 503.179C766.77 481.875 751.226 453.932 732.74 442.186L668.885 401.611C650.399 389.865 636.07 398.89 633.698 419.35C627.845 469.831 607.793 507.615 575.989 526.677C536.447 550.376 481.979 543.195 424.566 506.715C367.154 470.234 311.499 407.441 269.847 332.15C236.344 271.59 214.107 206.936 205.911 147.529C202.589 123.45 187.476 95.7173 168.99 83.9709L105.135 43.3965Z"
          fill="#856BBB"
        />
        <path
          d="M315.481 215.115C306.236 208.749 298.487 212.464 299.573 224.224C302.711 258.198 314.429 296.004 333.179 331.88C355.826 375.212 386.878 412.178 419.503 434.646C452.128 457.114 483.654 463.244 507.146 451.687C526.596 442.118 539.219 421.075 543.326 392.09C544.748 382.058 537.274 367.859 528.03 361.492L421.755 288.304L315.481 215.115Z"
          fill="#856BBB"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_935_200731"
          x="7.91443"
          y="38.1914"
          width="757.632"
          height="1271.49"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dx="-66" dy="4" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_935_200731"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_935_200731"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
};

export default Logo;

import { useEffect, useState } from "react";

interface AuditCardProps {
  title: string;
  description: string;
  icon: string;
  changeIndex: (num: number) => void;
  activeIndex: number;
  currentIndex: number;
}

const AuditCard: React.FC<AuditCardProps> = ({
  title,
  description,
  icon,
  changeIndex,
  activeIndex,
  currentIndex,
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function resize() {
      setIsMobile(window.innerWidth <= 768);
    }

    resize();
    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);
  const isActive = currentIndex === activeIndex;

  return (
    <div
      onMouseEnter={!isMobile ? () => changeIndex(currentIndex) : undefined}
      onClick={isMobile ? () => changeIndex(currentIndex) : undefined}
      className={`flex w-full gap-3 p-2.5 bg-[rgba(42,35,60,0.55)] rounded-xl cursor-pointer ${
        isActive ? "items-center" : "items-start"
      } `}
    >
      <img
        src={icon}
        alt={title.slice(0, 3)}
        className={`object-cover mix-blend-difference pointer-events-none transition-all duration-500 ${
          isActive
            ? "basis-10 h-7 md:h-10 lg:basis-[70px] lg:h-10 xl:basis-[91px] shrink-0 xl:h-[50px] "
            : "basis-[26px] shrink-0 h-[26px] "
        } `}
      />

      <div className={`grid grid-flow-row auto-rows-min gap-3 `}>
        <p
          className={`${
            isActive
              ? "text-base leading-[18px] md:text-[22px] md:leading-7 font-cabinet-bold text-[#FAFAFA] "
              : "text-sm leading-[18px] md:text-xl md:leading-[22px] font-cabinet-medium text-[#FAFAFAB2] "
          }`}
        >
          {title}
        </p>

        <p
          className={`text-xs leading-4 md:text-base font-cabinet-medium md:leading-6 text-[#FFFFFFCC] overflow-hidden transition-all duration-500 ${
            isActive ? "h-auto " : "h-0"
          } `}
        >
          {description}
        </p>
      </div>
    </div>
  );
};

export default AuditCard;

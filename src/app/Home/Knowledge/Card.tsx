import Image from "next/image";
import logo from "./assets/Rectangle 1243.png";

const Card = () => {
  return (
    <div className="relative group w-full h-44 md:h-[116px] cursor-pointer rounded-[11px] md:rounded-[18px] px-2.5 md:px-16 py-3 md:py-[26px] flex justify-between gap-6 md:gap-0 md:border border-[#4B477199] bg-[linear-gradient(90deg,#221D2F_0%,#6C5C95_100%)] md:hover:bg-opacity-100 md:bg-opacity-0 md:hover:bg-gradient-to-r md:hover:from-[#312D3ECC] md:hover:to-[#8277A4CC] hover:z-10 overflow-hidden md:overflow-visible ">
      {/* This is to have a empty space from the left side */}
      <section className="hidden basis-1/2 shrink-0 relative z-10 md:flex flex-col gap-4 "></section>

      <section className="basis-1/3 md:basis-1/2 shrink-0 flex flex-col md:flex-row justify-between items-start md:items-center ">
        <section className="relative z-10 flex flex-col gap-[11px] ">
          <section className="text-base leading-[19px] font-cabinet-bold text-[#F2F2F2] lowercase">
            Client Feature
          </section>

          <section className="flex gap-2 ">
            <section className="relative h-4 md:h-fit flex items-center overflow-hidden border-[0.5px] border-[#a6a1be] px-1.5 md:px-3 md:py-1.5 rounded-[50px] ">
              <span className="relative z-10 text-[7.5px] md:text-sm leading-[14px] font-cabinet-medium text-[#2F2248] uppercase">
                work
              </span>
              <div
                style={{
                  background: "radial-gradient(circle, #efedf2, #cbc6d4)",
                }}
                className="absolute -z-10 inset-0 rounded-[50px] blur-[1px] "
              ></div>
            </section>
            <section className="relative h-4 md:h-fit flex items-center overflow-hidden border-[0.5px] border-[#a6a1be] px-3 py-1.5 rounded-[50px] whitespace-nowrap">
              <span className="text-[7.5px] md:text-sm leading-[14px] font-cabinet-medium text-[#2F2248] uppercase">
                Nov 2024
              </span>
              <div
                style={{
                  background: "radial-gradient(circle, #efedf2, #cbc6d4)",
                }}
                className="absolute -z-10 inset-0 rounded-[50px] blur-[1px] "
              ></div>
            </section>
          </section>
        </section>

        <section className="relative z-1 w-5 md:w-[40px] h-5 md:h-[40px] bg-white rounded-full overflow-hidden flex justify-center items-center md:group-hover:rotate-[-30deg] transition-all duration-150 ">
          <svg
            className="w-[11px] md:w-[23px]"
            width="23"
            height="23"
            viewBox="0 0 32 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="icon-arrow-right">
              <path
                id="Shape"
                d="M15.0572 6.08291C15.5779 5.56221 16.4221 5.56221 16.9428 6.08291L26.2762 15.4162C26.7969 15.9369 26.7969 16.7812 26.2762 17.3019L16.9428 26.6352C16.4221 27.1559 15.5779 27.1559 15.0572 26.6352C14.5365 26.1145 14.5365 25.2703 15.0572 24.7496L22.1144 17.6924H6.66668C5.9303 17.6924 5.33334 17.0954 5.33334 16.359C5.33334 15.6227 5.9303 15.0257 6.66668 15.0257L22.1144 15.0257L15.0572 7.96852C14.5365 7.44783 14.5365 6.60361 15.0572 6.08291Z"
                fill="#8667CE"
              />
            </g>
          </svg>
        </section>
      </section>

      <Image
        priority
        fetchPriority="high"
        loading="eager"
        width={0}
        height={0}
        className="md:absolute sm:top-1/2 sm:left-16 md:-translate-y-1/2 w-full h-full md:w-0 md:h-0 max-w-none rounded-[11px] md:rounded-md md:group-hover:w-[250px] lg:group-hover:w-[349px] md:group-hover:h-[180px] lg:group-hover:h-[218px] transition-all duration-200 object-cover shadow-md z-20"
        src={logo}
        alt="card image"
      />

      {/* Border Gradient */}
      <div className="hidden md:block absolute inset-[1px] rounded-[18px] bg-[#2d2244] bg-opacity-30 pointer-events-none md:group-hover:bg-transparent "></div>
    </div>
  );
};

export default Card;

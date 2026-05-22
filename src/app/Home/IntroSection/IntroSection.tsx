import Image from "next/image";

import LogoSection from "@/app/Components/LogoSection";

import blob1 from "./assets/Vector.webp";
import blob2 from "./assets/Vector (1).webp";
import blob3 from "./assets/Vector (2).webp";
import GlowText from "@/app/Components/GlowText";
import GsapCode from "./GsapCode";
import "./InfoSection.css"; 
import TrackedAsset from "@/app/TrackedAsset";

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
}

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

const IntroSection = () => {
  return (
    <div
      id="second-section"
      className="relative overflow-hidden lowercase intro-section pb-[33px] w-full h-fit flex flex-col xl:items-center xl:justify-center xl:h-dvh pt-20 sm:pt-20 xl:pt-0 z-10"
    >
      <GsapCode />
      {/* <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-[105%] h-20 bg-[linear-gradient(90deg,rgb(38,30,54)_-80%,rgb(38,30,54)_12%,rgb(57,43,85),rgb(57,43,85)_50%,rgb(57,43,85))] blur-md"></div> */}

      <div className="w-full h-full flex flex-col xl:flex-row items-center max-w-[1440px] xl:px-[90px] xl:mx-auto ">
        {/* Small screen text */}
        <div
          id="text-area"
          className="intro-text sm:opacity-0 mt-10 w-10/12 sm:w-2/3 md:w-[580px] lg:w-[440px] xl:mt-[115px] mx-auto text-center xl:hidden z-30 xl:px-[90px]"
        >
          <span className="text-[24px] sm:text-3xl font-medium leading-6 drop-shadow-none text-[#CBCBCB] ">
            We create indelible experiences at the intersection of {" "}
          </span>
          <GlowText
            className="text-[24px] sm:text-3xl font-medium leading-6 "
            text="psychology, ux design & technology"
          />
        </div>
        {/* Small screen text */}

        {/* Text area */}
        <section className="intro-text px-[90px] flex-1 w-1/2 max-w-[1260px] invisible hidden z-30 xl:block xl:visible xl:my-auto xl:px-0 ">
          <div
            id="text-area"
            className="intro-text opacity-0 w-[328px] lowercase font-cabinet-medium h-20 text-xl leading-6 font-medium text-[#CBCBCB] xl:w-[770px] xl:h-40 xl:text-[46px] xl:leading-[120%] "
          >
            <span className="">We create indelible experiences </span>
            <br className="hidden lg:block " />
            <span className="">at the intersection of</span>
            <br className="hidden lg:block " />
            <GlowText
              text="psychology, ux design & technology"
              className="text-[46px] leading-[120%] font-extrabold "
            />
          </div>

          <section className="mt-[440px] divide-x-2 font-cabinet-medium hidden invisible status-section xl:mt-[60px] xl:visible xl:flex gap-16 whitespace-nowrap">
            <div className="text-[30px] leading-[100%] font-extrabold text-[#F2F2F2] ">
              40+ <span className="ps-2 text-[36px] font-medium">projects</span>
            </div>
            
            <div className="text-[30px] leading-[100%] font-extrabold text-[#F2F2F2] capitalize ps-16">
              100M+ <span className="ps-2 text-[36px] font-medium lowercase">Lives Touched</span>
            </div>
          </section>
        </section>

        {/* Main Logo */}
        <svg
          id="intro-svg"
          className="intro-svg relative w-[350px] h-[400px] lg:w-[500px] lg:h-[500px] xl:w-[600px] xl:h-[900px] -bottom-12 -right-10 sm:-bottom-20 xl:-bottom-1/4 xl:-right-10 z-30 overflow-visible mt-10 [@media(min-width:500px)]:mt-0 xl:mt-12 mb-12 md:mb-0 lg:mb-12"
          viewBox="0 0 760 1080"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_d_935_200731)">
            <path
              fill="#473963"
              d="M411.915 514.303C421.581 500.626 445.745 516.736 455.411 543.301L720.014 1270.52C729.68 1297.08 717.598 1314.18 698.266 1301.29L606.215 1239.92C597.783 1234.3 589.913 1223.97 585.264 1212.42L454.614 887.717C444.686 863.044 422.64 848.347 412.712 859.783L282.062 1010.28C277.413 1015.64 269.543 1015.48 261.111 1009.86L169.06 948.488C149.728 935.6 137.646 902.394 147.312 888.717L411.915 514.303Z"
            />
            <path
              fill="#473963"
              d="M105.135 43.3965C86.6489 31.6501 71.8859 40.3354 74.1429 63.8992C83.9355 166.137 121.074 280.057 179.763 386.142C246.583 506.926 335.865 607.66 427.968 666.183C520.071 724.707 607.45 736.226 670.883 698.207C726.597 664.815 759.829 595.61 765.47 503.179C766.77 481.875 751.226 453.932 732.74 442.186L668.885 401.611C650.399 389.865 636.07 398.89 633.698 419.35C627.845 469.831 607.793 507.615 575.989 526.677C536.447 550.376 481.979 543.195 424.566 506.715C367.154 470.234 311.499 407.441 269.847 332.15C236.344 271.59 214.107 206.936 205.911 147.529C202.589 123.45 187.476 95.7173 168.99 83.9709L105.135 43.3965Z"
            />
            <path
              fill="#473963"
              d="M315.481 215.115C306.236 208.749 298.487 212.464 299.573 224.224C302.711 258.198 314.429 296.004 333.179 331.88C355.826 375.212 386.878 412.178 419.503 434.646C452.128 457.114 483.654 463.244 507.146 451.687C526.596 442.118 539.219 421.075 543.326 392.09C544.748 382.058 537.274 367.859 528.03 361.492L421.755 288.304L315.481 215.115Z"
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
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0"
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

        {/* Small screen text */}
        <section className="font-cabinet-medium divide-x-2 sm:w-fit mx-auto status-section flex gap-5 xl:hidden pt-6 lg:pt-0 z-20">
          <div className="flex text-[19px] sm:text-2xl leading-[19px] font-normal text-[#D7D7D7] ">
            40+ <span className="ps-2 font-normal text-[#DEDEDE]">projects</span>
          </div>


          <div className="flex text-[19px] sm:text-2xl leading-[19px] font-normal text-[#D7D7D7] ps-5 capitalize">
            100M+ <span className="ps-2 font-normal text-[#DEDEDE] whitespace-nowrap lowercase">lives touched</span>
          </div>
        </section>
        {/* Small screen text */}
      </div>

      {/* Logo section */}
      <section className="mt-10 z-20 px-4 w-full overflow-hidden sm:mt-12 h-fit bottom-8 xl:absolute xl:bottom-[95px] ">
        <LogoSection
          height="h-8 md:h-10 lg:h-[45px] xl:h-[55px] 2xl:h-[60px] "
          direction="left"
          data={data}
        />
      </section>

      <Image
        priority
        fetchPriority="high"
        loading="eager"
        src={blob1}
        alt="Blob 1"
        className="absolute pointer-events-none w-[60%] h-[55%] sm:h-dvh z-10 top-[25%] sm:top-0 -left-[5%] blur-md sm:blur-none info-section-animate-image"
      />
      <Image
        priority
        fetchPriority="high"
        loading="eager"
        src={blob2}
        alt="Blob 2"
        className="absolute pointer-events-none w-[60%] h-[55%] sm:h-dvh z-10 top-[25%] sm:top-0 left-[17%] animate-blob2"
      />
      <Image
        priority
        fetchPriority="high"
        loading="eager"
        src={blob3}
        alt="Blob 3"
        className="absolute pointer-events-none w-[60%] h-[55%] sm:h-dvh z-10 top-[25%] sm:top-0 left-[27%] blur-2xl sm:blur-none animate-blob3"
      />
    </div>
  );
};

export default IntroSection;

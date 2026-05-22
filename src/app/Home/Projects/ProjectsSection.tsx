"use client";
import "./styles.css";
import WhiteGradientText from "@/app/Components/WhiteGradientText";
import { ProjectCard } from "./subcomponents/projectcard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import GlowText from "@/app/Components/GlowText";

const ProjectsSection = () => {
  const projects = [
    {
      title: "sukoon",
      desc: "tailored designs for every industry frontier, transformation for a leading",
      keywords: ["ux audit", "saas", "product design"],
      img: {
        src: "/landing/projects/project-2.png",
        alt: "sukoon",
      },
    },
    {
      title: "sukoon",
      desc: "tailored designs for every industry frontier, transformation for a leading",
      keywords: ["ux audit", "saas", "product design"],
      img: {
        src: "/landing/projects/project-1.png",
        alt: "sukoon",
      },
    },
    {
      title: "sukoon",
      desc: "tailored designs for every industry frontier, transformation for a leading",
      keywords: ["ux audit", "saas", "product design"],
      img: {
        src: "/landing/projects/project-2.png",
        alt: "sukoon",
      },
    },
  ];

  return (
    <div
      id="project-section"
      className="project-section h-fit space-y-10 sm:mb-10 overflow-hidden"
    >
      <div className="w-fit mx-auto flex flex-col xl:flex-row items-center xl:gap-4 gap-2 ">
        <GlowText
          text="Stikkman UX"
          className="text-[22px] leading-[22px] font-cabinet-bold xl:text-[28px] xl:leading-7 "
        />
        <div className="relative -top-2 w-[68px] h-[68px] xl:top-0 xl:w-[125px] xl:h-[120px] ">
          <img
            src="/landing/projects/association.gif"
            className="h-full w-full object-cover "
            alt="In association with Big Brand Theory"
          />
          <GlowText
            text="In association with "
            className="absolute whitespace-nowrap block bottom-2 left-1/2 -translate-x-1/2 z-10 w-[104px] sm:w-fit text-xs md:text-sm leading-3 md:leading-7 font-medium xl:bottom-6 "
          />
        </div>
        <GlowText
          text="big brand theory"
          className="uppercase font-cabinet-bold text-[22px] leading-[22px] font-medium xl:text-[28px] xl:leading-7 "
        />
      </div>

      <div className="py-6">
        <Swiper
          autoplay
          effect="coverflow"
          centeredSlides={true}
          slidesPerView="auto"
          loop={true}
          modules={[Autoplay, EffectCoverflow]}
          className="projects-swiper h-[240px] [@media(min-width:500px)_and_(max-width:767px)]:h-[300px] md:h-[420px] lg:h-[510px]"
          id="projects"
          coverflowEffect={{
            stretch: 50,
            slideShadows: false,
            depth: 900,
            modifier: 0.1,
          }}
          breakpoints={{
            360: { spaceBetween: 30 },
            500: { spaceBetween: 40 },
            768: { spaceBetween: 70 },
            1024: { spaceBetween: 100 },
            1280: { spaceBetween: 140 },
          }}
        >
          <SwiperSlide
            className="relative max-w-[300px] [@media(min-width:500px)_and_(max-width:767px)]:max-w-[450px] md:max-w-[650px] lg:max-w-[800px] xl:max-w-[1000px] rounded-lg sm:rounded-xl blur-sm overflow-hidden"
            key={"slide-1"}
          >
            <ProjectCard project={projects[0]} />
          </SwiperSlide>
          <SwiperSlide
            className="relative max-w-[300px] [@media(min-width:500px)_and_(max-width:767px)]:max-w-[450px] md:max-w-[650px] lg:max-w-[800px] xl:max-w-[1000px] rounded-lg sm:rounded-xl blur-sm overflow-hidden"
            key={"slide-2"}
          >
            <ProjectCard project={projects[1]} />
          </SwiperSlide>
          <SwiperSlide
            className="relative max-w-[300px] [@media(min-width:500px)_and_(max-width:767px)]:max-w-[450px] md:max-w-[650px] lg:max-w-[800px] xl:max-w-[1000px] rounded-lg sm:rounded-xl blur-sm overflow-hidden"
            key={"slide-3"}
          >
            <ProjectCard project={projects[2]} />
          </SwiperSlide>
          <SwiperSlide
            className="relative max-w-[300px] [@media(min-width:500px)_and_(max-width:767px)]:max-w-[450px] md:max-w-[650px] lg:max-w-[800px] xl:max-w-[1000px] rounded-lg sm:rounded-xl blur-sm overflow-hidden"
            key={"slide-4"}
          >
            <ProjectCard project={projects[1]} />
          </SwiperSlide>
          <SwiperSlide
            className="relative max-w-[300px] [@media(min-width:500px)_and_(max-width:767px)]:max-w-[450px] md:max-w-[650px] lg:max-w-[800px] xl:max-w-[1000px] rounded-lg sm:rounded-xl blur-sm overflow-hidden"
            key={"slide-5"}
          >
            <ProjectCard project={projects[2]} />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default ProjectsSection;

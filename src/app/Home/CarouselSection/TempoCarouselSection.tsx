"use client";

import ProjectCard from "@/app/projects/sections/Projects/ProjectCard";

const projects = [
  {
    url: "/casestudy/insurance-dekho",
    title: "Insurance Dekho",
    category: "saas",
    imgSrc: "/landing/projects/INSURANCE DEKHO-home.webp",
    tags: ["UI/UX Design", "Landing Page Optimization"],
    description:
      "A landing page strategy to convert cautious users into confident leads",
    colSpan: 2,
  },
  {
    url: "/casestudy/divine5",
    title: "Divine 5",
    category: "ed tech",
    imgSrc: "/landing/projects/DIVINE 5-home.webp",
    tags: ["Web-UX", "Motion Design", "w.i.p"],
    description:
      "Designing an immersive IP platform for India’s next great fantasy franchise",
    colSpan: 1,
    left: true,
  },
  {
    url: "/casestudy/feedback-speaks",
    title: "Feedback Speaks",
    category: "e-com",
    imgSrc: "/landing/projects/FEEDBACK SPEAKS-home.webp",
    tags: ["Product Design", "Branding", "Front-end Development"],
    description:
      "Reimagining Feedback culture for the Modern and large scale organizations",
    colSpan: 1,
    right: true,
  },
  {
    url: "/casestudy/garuda",
    title: "Garuda Aerospace (in collaboration with BBT, Mumbai)",
    category: "health",
    imgSrc: "/landing/projects/GARUDA-home.webp",
    tags: ["UX Research", "Web-UX", "Development", "CMS"],
    description:
      "Website transformation for a multi-sector drone company reshaping India's skies",
    colSpan: 2,
  },
];

const TempoCarouselSection = () => {
  return (
    <div className="px-4 md:px-10 xl:px-[90px] xl:mt-52 xl:mx-auto max-w-[1440px] ">
      <div className="tempo-carousel-section mt-3.5 flex flex-col gap-10 overflow-hidden max-w-[450px] mx-auto xl:max-w-none xl:grid xl:grid-cols-2 xl:gap-x-[102px] xl:gap-y-[67px] xl:items-start ">
        {projects.map((project, i) => {
          const {
            url,
            title,
            description,
            imgSrc,
            tags,
            colSpan,
            left,
            right,
          } = project;
          return (
            <ProjectCard
              key={i}
              title={title}
              description={description}
              imgSrc={imgSrc}
              tags={tags}
              index={i}
              colSpan={colSpan}
              left={left}
              right={right}
              url={url}
            />
          );
        })}
      </div>
    </div>
  );
};

export default TempoCarouselSection;

interface ProjectCard {
  project: {
    title: string;
    desc: string;
    img: {
      src: string;
      alt: string;
    };
    keywords: string[];
  };
}

export const ProjectCard = ({ project }: ProjectCard) => {
  const { title, desc, img, keywords } = project;

  const KeywordTag = ({ keyname }: { keyname: string }) => {
    return (
      <div className="w-fit rounded-full border-[0.5px] border-[rgba(232,232,232,1)] text-[10px] sm:text-xs font-medium text-[rgba(232,232,232,1)] bg-[rgba(228,228,228,0.21)] backdrop-blur-md px-2.5 py-1">
        {keyname}
      </div>
    );
  };

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(0deg,rgba(0,0,0,0.7)_15%,rgba(255,255,255,0)_50%,rgba(0,0,0,0.7)_90%)] z-20"></div>
      <img
        className="w-full h-full object-cover z-10"
        src={img.src}
        alt={img.alt}
      />
      <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-between p-3 md:p-6 z-30">
        <div className="flex items-center gap-2 sm:gap-3">
          {keywords.map((keyname) => {
            return <KeywordTag key={keyname} keyname={keyname} />;
          })}
        </div>
        <div className="space-y-1 sm:space-y-3">
          <h3 className="text-sm md:text-base lg:text-lg text-[rgba(217,217,217,1)] font-medium">
            {title}
          </h3>
          <p className="text-lg md:text-2xl lg:text-3xl xl:text-4xl font-bold text-white/90 leading-6 sm:leading-8 lowercase">
            {desc}
          </p>
        </div>
      </div>
    </>
  );
};

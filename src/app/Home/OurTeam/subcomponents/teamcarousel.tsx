import LogoSection from "@/app/Components/LogoSection";

interface TeamCarouselProps {
  data: React.JSX.Element[];
  paused: boolean;
}

export const TeamCarousel = ({ data, paused }: TeamCarouselProps) => {
  return (
    <LogoSection
      pause={paused}
      data={data}
      height="h-[227px] "
      direction="right"
      className="space-x-[24px] lg:space-x-[40px] xl:space-x-[60px] 2xl:space-x-[128px] "
      marginLeft="ml-[24px] lg:ml-[40px] xl:ml-[60px] 2xl:ml-[128px] "
    />
  );
};

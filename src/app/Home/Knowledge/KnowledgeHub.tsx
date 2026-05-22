import Button from "@/app/Components/Button";
import Card from "./Card";
import GlowText from "@/app/Components/GlowText";

const KnowledgeHub = () => {
  return (
    <div className="knowledge-section pt-10 px-4 lg:pt-20 sm:pb-[33px] md:px-10 xl:pb-20 h-fit md:h-dvh xl:max-w-[1440px] xl:mx-auto xl:px-[90px] ">
      <div className="w-3/5 sm:w-11/12 flex flex-col gap-5 text-center mx-auto">
        <span className="text-3xl md:text-4xl xl:text-[46px] font-cabinet-normal font-medium leading-[80%] text-[#DEDEDE] lowercase">
          Your Gateway to Design Insights
        </span>
        <GlowText
          text="StikkmanUX Knowledge hub"
          className="text-3xl md:text-4xl xl:text-[46px] font-extrabold leading-[80%] lowercase"
        />
      </div>

      <section className="space-y-3.5 md:space-y-0 mt-10 md:mt-[60px] ">
        <Card />
        <Card />
        <Card />
      </section>

      <Button
        whiteButton
        className="mt-[50px] w-full rounded-[26px] px-5 py-2 h-[35px] mx-auto md:w-max "
        buttonTextClassName="text-[12px] sm:text-[18px] whitespace-nowrap leading-[12px] font-cabinet-bold "
        iconClassName="basis-3.5 shrink-0 h-[14px] "
      >
        load more
      </Button>
    </div>
  );
};

export default KnowledgeHub;

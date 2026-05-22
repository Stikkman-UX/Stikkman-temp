import Button from "@/app/Components/Button";
import GlowText from "@/app/Components/GlowText";
import ListingFaq from "@/app/Components/ListingFAQ/ListingFaq";

const data = [
  {
    question: "What is the value of UX design?",
    answer:
      "Great UX boosts customer satisfaction, loyalty, and revenue. Internally, it enhances employee productivity, reduces operational costs, and improves retention—making it essential for both end-users and the organizations serving them.",
    isOpened: false,
  },
  {
    question: "What separates Stikkman UX from other top UX and web design agencies?",
    answer:
      "We stand out by integrating behavioral psychology into UX, designing engaging, brand-aligned products, assembling multidisciplinary expert teams, validating strategy with global specialists, and uniting creative and product design under one roof.",
    isOpened: false,
  },
  {
    question: "What are your areas of focus as a UI/UX and web design agency?",
    answer:
      "Rooted in behavioral science, we combine research, usability testing, and UX/UI design to build high-converting digital products and websites—backed by psychologists and executed by our expert web and product teams.",
    isOpened: false,
  },
  {
    question: "How to choose the right UI/UX design company for my company?",
    answer:
      "Choosing a UX agency is tough. Speak with their leadership to assess innovation and alignment with your needs. One-size doesn’t fit all—ensure their workflow, language, and flexibility resonate with you.",
    isOpened: false,
  },
  {
    question: "What's the process to get my product from idea to market?",
    answer:
      "Our product development approach ensures product-market fit through discovery, strategy, design, testing, and scalable development—creating user-centered solutions that align with both user needs and business goals.",
    isOpened: false,
  },
  {
    question: "What time zones do you work in ?",
    answer:
      "Though we operate in IST, our globally distributed team can flexibly work across any time zone based on client location and project needs.",
    isOpened: false,
  },
];

const FaqSection = () => {
  return (
    <>
      <div className="faq-section px-4 pt-32 md:px-10 lg:pt-20 xl:max-w-[1440px] xl:mx-auto xl:px-[90px] lowercase">
        <section className="flex justify-between items-center lg:items-start xl:gap-28 gap-10 lg:mx-20 flex-col lg:flex-row xl:mx-0 ">
          <section className="xl:basis-[350px] shrink-0 text-center lg:text-start">
            <span className="flex flex-col gap-2">
              <span className="text-3xl md:text-4xl xl:text-[46px] font-cabinet-normal font-medium leading-[80%] text-[#DEDEDE] lowercase">
                Got Questions?
              </span>
              <GlowText
                text="We’ve got answers!"
                className="text-3xl md:text-4xl xl:text-[46px] font-extrabold leading-[100%] lowercase"
              />
            </span>
            <span
              className="z-10 text-[rgba(189,189,189,1)] hidden xl:block mt-6 text-base 2xl:text-[22px] font-cabinet-medium leading-[26px] "
            >
              Explore our FAQs to learn more about our process, services, and how
              we can help bring your vision to life.
            </span>

            <Button
              whiteButton
              className="hidden rounded-[26px] lg:flex mt-6 h-10 px-3.5 py-2 "
              buttonTextClassName="text-[12px] sm:text-[18px] whitespace-nowrap font-cabinet-bold leading-6 "
              iconClassName="basis-3.5 h-3.5 "
            >
              let's talk
            </Button>
          </section>

          <ListingFaq data={data} />

          <Button
            href="#"
            whiteButton
            className="mx-4 w-full rounded-[26px] md:w-fit h-10 lg:hidden px-2.5"
            iconClassName="basis-3.5 h-3.5 "
            buttonTextClassName="text-[12px] sm:text-[18px] whitespace-nowrap font-cabinet-bold leading-[17px] "
          >
            let's talk
          </Button>
        </section>
      </div>
    </>
  );
};

export default FaqSection;

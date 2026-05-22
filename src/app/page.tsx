import Header from "./Components/Header/Header";
import { TestHero } from "./Home/Hero/testhero";
import IntroSection from "./Home/IntroSection/IntroSection";
import CarouselSection from "./Home/CarouselSection/CarouselSection";
import AuditSection from "./Home/Audit/AuditSection";
import Testimonials from "./Home/Testimonials/Testimonials";
import OurTeam from "./Home/OurTeam/OurTeam";
import KnowledgeHub from "./Home/Knowledge/KnowledgeHub";
import FaqSection from "./Home/Faq/FaqSection";
import Footer from "./Components/Footer/Footer";
import Concept from "./Home/ConceptSection/Concept";
import SlideSection from "./Home/CarouselSection/slidesection";
import AssetLoader from "./loader-demo";
import TempoCarouselSection from "./Home/CarouselSection/TempoCarouselSection";
import TestConcept from "./Home/ConceptSection/TestConcept";

export default function Home() {
  return (
    // <div className="grand-parent-div bg-[linear-gradient(90deg,rgba(32,8,48,1)_0%,rgba(54,35,82,1)_50%,rgba(54,35,82,1)_100%)] transition-all duration-1000">
    <div className="grand-parent-div bg-[linear-gradient(90deg,rgb(38,30,54)_-80%,rgb(38,30,54)_12%,rgb(57,43,85),rgb(57,43,85)_50%,rgb(57,43,85))] overflow-x-hidden transition-all duration-1000">
      <>
        <Header
          sections={[
            {
              clsName: ".hero-section",
              title: "Home",
              whiteBackground: true,
            },
            {
              clsName: ".intro-section",
              title: "Intro",
              desktopOffset: 0,
              mobileOffset: -57,
            },
            {
              clsName: ".carousel-section",
              title: "Carousel",
              mobileOffset: -30,
            },
            {
              clsName: ".concept-section",
              title: "Concept",
              desktopOffset: 50,
              mobileOffset: 230,
              whiteBackground: true,
            },
            {
              clsName: ".audit-section",
              title: "Audits",
              mobileOffset: -100,
              desktopOffset: -50,
            },
            {
              clsName: ".testimonial-section",
              title: "Testimonials",
              desktopOffset: -130,
              mobileOffset: -100,
            },
            {
              clsName: ".team-section",
              title: "Our Team",
              desktopOffset: -90,
              mobileOffset: -60,
            },
            {
              clsName: ".knowledge-section",
              title: "Knowledge",
              desktopOffset: -30,
              mobileOffset: -60,
            },
            {
              clsName: ".faq-section",
              title: "FAQs",
              desktopOffset: -40,
              mobileOffset: 20,
            },
            {
              clsName: ".footer-comp",
              title: "Footer",
              desktopOffset: 50,
              mobileOffset: 50,
            },
          ]}
        />

        <TestHero />
        <IntroSection />
        {/* <CarouselSection /> */}
        <TempoCarouselSection />
        {/* <SlideSection/> */}
        {/* <Concept /> */}
        <TestConcept />
        <AuditSection />
        <Testimonials />
        <OurTeam />
        {/* <KnowledgeHub /> */}
        <FaqSection />
      </>

      <Footer />
    </div>
  );
}

// import Image from "next/image";
import Header from "./Component/HEader/Header";
import Testimonials from "./Component/Testominial/Testimonials";
import ServicesSection from "./Component/Services/ServicesSection";
import Marketing from "./Component/Marketing/Marketing";
import FaqSection from "./Component/FaqSection/FaqSection";

export default function Home() {
  return (
    <>
    <Header />
    <Testimonials />
    <ServicesSection />
    <Marketing />
    <FaqSection />
    </>
  );
}

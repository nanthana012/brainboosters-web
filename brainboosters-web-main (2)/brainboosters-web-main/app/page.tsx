import Hero from "../components/Home/Hero";
import Empty from "@/components/Home/Empty";
import AboutUs from "../components/Home/Aboutus";
import HowItWorks from "@/components/Home/HowItWorks";
import KeyFeatures from "@/components/Home/KeyFeatures";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import Testimonials from "@/components/Home/Testimonials";
import CallToAction from "@/components/Home/CallToAction";

export default function Home() {
  return (
    <div>
      <Hero/>
      <CallToAction/>
      <AboutUs/>
      <HowItWorks/>
      <KeyFeatures/>
      <WhyChooseUs/>
      <Testimonials/>
      <Empty/>
    </div>
  );
}

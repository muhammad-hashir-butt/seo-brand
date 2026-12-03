import React from "react";
import Hero from "../sections/Hero";
import VisionSection from "../sections/VisionSection";
import ServicesShowcase from "../sections/ServicesShowcase";
import ProcessSection from "../sections/ProcessSection";
import ApproachSection from "../sections/ApproachSection";
import ServicesBento from "../sections/ServicesBento";
import TestimonialsSection from "../sections/TestimonialsSection";
import FaqSection from "../sections/FaqSection";

const Home = () => {
  return (
    <>
      <Hero />
      <VisionSection />
      <ServicesShowcase />
      <ProcessSection />
      <ApproachSection />
      <ServicesBento />
      <TestimonialsSection />
      <FaqSection />
    </>
  );
};

export default Home;
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import VisionAndServices from "./sections/VisionAndServices";
import ProcessSection from "./sections/ProcessSection";
import ApproachSection from "./sections/ApproachSection";
import ServicesBento from "./sections/ServicesBento";
import TestimonialsSection from "./sections/TestimonialsSection";
import FaqSection from "./sections/FaqSection";
import ClientReviewsSection from "./sections/ClientReviewsSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-[#02040A] text-white selection:bg-blue-600 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <VisionAndServices />
        <ProcessSection />
        <ApproachSection />
        <ServicesBento />
        <TestimonialsSection />
        <FaqSection />
        <ClientReviewsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
import React from "react";
import WebHostingHero from "../../sections/services/webHosting/WebHostingHero";
import WebHostingFeatures from "../../sections/services/webHosting/WebHostingFeatures";
import WebHostingDetails from "../../sections/services/webHosting/WebHostingDetails"; // Naya import
import WebHostingFaq from "../../sections/services/webHosting/WebHostingFaq";
import ProcessSection from "../../sections/ProcessSection";

const WebHosting = () => {
  return (
    <div className="bg-[#02040A] text-white pt-24">
      <WebHostingHero />
      <WebHostingFeatures />
      <WebHostingDetails /> {/* Naya section yahan add ho gaya */}
      <ProcessSection />
      <WebHostingFaq />
    </div>
  );
};

export default WebHosting;

import React from "react";
import WebHostingHero from "../../sections/services/webHosting/WebHostingHero";
import WebHostingFeatures from "../../sections/services/webHosting/WebHostingFeatures";
import WebHostingDetails from "../../sections/services/webHosting/WebHostingDetails";
import WebHostingFaq from "../../sections/services/webHosting/WebHostingFaq";

const WebHosting = () => {
  return (
    <div className="bg-white text-[#151515] pt-24">
      <WebHostingHero />
      <WebHostingFeatures />
      <WebHostingDetails />
      <WebHostingFaq />
    </div>
  );
};

export default WebHosting;

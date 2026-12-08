import React from "react";
import TechnicalSeoHero from "../../sections/services/technicalSeo/TechnicalSeoHero";
import TechnicalSeoChart from "../../sections/services/technicalSeo/TechnicalSeoChart";
import TechnicalSeoFoundation from "../../sections/services/technicalSeo/TechnicalSeoFoundation";
import TechnicalSeoFaq from "../../sections/services/technicalSeo/TechnicalSeoFaq";

const TechnicalSeo = () => {
  return (
    <>
      <TechnicalSeoHero />
      <TechnicalSeoChart />
      <TechnicalSeoFoundation />
      <TechnicalSeoFaq />
    </>
  );
};

export default TechnicalSeo;
import React from "react";
import LocalSeoHero from "../../sections/services/localSeo/LocalSeoHero";
import LocalSeoFlowchart from "../../sections/services/localSeo/LocalSeoFlowchart";
import LocalSeoProjects from "../../sections/services/localSeo/LocalSeoProjects";
import LocalSeoGuide from "../../sections/services/localSeo/LocalSeoGuide";
import LocalSeoFaq from "../../sections/services/localSeo/LocalSeoFaq";

const LocalSeo = () => {
  return (
    <>
      <LocalSeoHero />
      <LocalSeoFlowchart />
      <LocalSeoProjects />
      <LocalSeoGuide />
      <LocalSeoFaq />
    </>
  );
};

export default LocalSeo;
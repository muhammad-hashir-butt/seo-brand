import React from "react";
import SeoHero from "../../sections/services/seo/SeoHero";
import SeoMethodology from "../../sections/services/seo/SeoMethodology";
import SeoBenefits from "../../sections/services/seo/SeoBenefits";
import SeoFeaturedProjects from "../../sections/services/seo/SeoFeaturedProjects";
import SeoProcessTimeline from "../../sections/services/seo/SeoProcessTimeline";
import SeoWhyChooseUs from "../../sections/services/seo/SeoWhyChooseUs";
import SeoFaq from "../../sections/services/seo/SeoFaq";

const SearchEngineOptimization = () => {
  return (
    <>
      <SeoHero />
      <SeoMethodology />
      <SeoBenefits />
      <SeoFeaturedProjects />
      <SeoProcessTimeline />
      <SeoWhyChooseUs />
      <SeoFaq />
    </>
  );
};

export default SearchEngineOptimization;

import React from "react";
import ContentWritingHero from "../../sections/services/contentWriting/ContentWritingHero";
import ContentWritingFlowchart from "../../sections/services/contentWriting/ContentWritingFlowchart";
import ContentWritingServices from "../../sections/services/contentWriting/ContentWritingServices";
import ContentWritingIndustries from "../../sections/services/contentWriting/ContentWritingIndustries";
import ContentWritingFaq from "../../sections/services/contentWriting/ContentWritingFaq";

const ContentWriting = () => {
  return (
    <>
      <ContentWritingHero />
      <ContentWritingFlowchart />
      <ContentWritingServices />
      <ContentWritingIndustries />
      <ContentWritingFaq />
    </>
  );
};

export default ContentWriting;

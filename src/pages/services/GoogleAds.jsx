
import React from "react";
import GoogleAdsHero from "../../sections/services/googleAds/GoogleAdsHero";
import GoogleAdsFlowchart from "../../sections/services/googleAds/GoogleAdsFlowchart";
import GoogleAdsServices from "../../sections/services/googleAds/GoogleAdsServices";
import GoogleAdsStrategy from "../../sections/services/googleAds/GoogleAdsStrategy";
import GoogleAdsFaq from "../../sections/services/googleAds/GoogleAdsFaq";


const GoogleAds = () => {
  return (
    <>
      <GoogleAdsHero />
      <GoogleAdsFlowchart />
      <GoogleAdsServices />
      <GoogleAdsStrategy />
      <GoogleAdsFaq />
    </>
  );
};

export default GoogleAds;

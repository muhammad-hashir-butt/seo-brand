
import React from "react";
import WebAnalyticsHero from "../../sections/services/webAnalytics/WebAnalyticsHero";
import WebAnalyticsConsole from "../../sections/services/webAnalytics/WebAnalyticsConsole";
import WebAnalyticsStrategy from "../../sections/services/webAnalytics/WebAnalyticsStrategy";
import WebAnalyticsFaq from "../../sections/services/webAnalytics/WebAnalyticsFaq";

const WebAnalytics = () => {
  return (
    <>
      <WebAnalyticsHero />
      <WebAnalyticsConsole />
      <WebAnalyticsStrategy />
      <WebAnalyticsFaq />
    </>
  );
};

export default WebAnalytics;

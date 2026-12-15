import React from "react";

const geoModules = import.meta.glob(
  [
    "/src/**/GeoHero.jsx",
    "/src/**/GeoServices.jsx",
    "/src/**/GeoBenefits.jsx",
    "/src/**/GeoFlowchart.jsx",
    "/src/**/GeoFaq.jsx",
  ],
  {
    eager: true,
    import: "default",
  }
);

const getComponent = (name) => {
  const paths = Object.keys(geoModules).filter((path) =>
    path.endsWith(`/${name}.jsx`)
  );

  if (paths.length === 1) {
    return geoModules[paths[0]];
  }

  return function MissingComponent() {
    return (
      <div className="p-6 bg-white text-red-600 text-center">
        {paths.length > 1
          ? `Duplicate component: ${name}.jsx`
          : `Missing component: ${name}.jsx`}
      </div>
    );
  };
};

const GeoHero = getComponent("GeoHero");
const GeoServices = getComponent("GeoServices");
const GeoBenefits = getComponent("GeoBenefits");
const GeoFlowchart = getComponent("GeoFlowchart");
const GeoFaq = getComponent("GeoFaq");

const GenerativeEngineOptimization = () => {
  return (
    <div
      className="min-h-screen bg-white text-[#151515] pt-[74px]"
      style={{
        fontFamily: 'Georgia, "Times New Roman", serif',
      }}
    >
      <GeoHero />
      <GeoServices />
      <GeoBenefits />
      <GeoFlowchart />
      <GeoFaq />
    </div>
  );
};

export default GenerativeEngineOptimization;
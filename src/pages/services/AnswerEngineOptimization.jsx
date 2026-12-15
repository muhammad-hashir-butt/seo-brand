import React from "react";

const aeoModules = import.meta.glob(
  [
    "/src/**/AeoHero.jsx",
    "/src/**/AeoServices.jsx",
    "/src/**/AeoBenefits.jsx",
    "/src/**/AeoFlowchart.jsx",
    "/src/**/AeoFaq.jsx",
  ],
  {
    eager: true,
    import: "default",
  }
);

const getComponent = (name) => {
  const paths = Object.keys(aeoModules).filter((path) =>
    path.endsWith(`/${name}.jsx`)
  );

  if (paths.length === 1) {
    return aeoModules[paths[0]];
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

const AeoHero = getComponent("AeoHero");
const AeoServices = getComponent("AeoServices");
const AeoBenefits = getComponent("AeoBenefits");
const AeoFlowchart = getComponent("AeoFlowchart");
const AeoFaq = getComponent("AeoFaq");

const AnswerEngineOptimization = () => {
  return (
    <div
      className="min-h-screen bg-white text-[#151515] pt-[74px]"
      style={{
        fontFamily: 'Georgia, "Times New Roman", serif',
      }}
    >
      <AeoHero />
      <AeoServices />
      <AeoBenefits />
      <AeoFlowchart />
      <AeoFaq />
    </div>
  );
};

export default AnswerEngineOptimization;
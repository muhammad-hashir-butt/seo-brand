
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  Target,
  Wallet,
  TrendingUp,
  ArrowRight,
  ArrowDown,
  ChartNoAxesCombined,
} from "lucide-react";

const stages = [
  {
    number: "01",
    label: "Search Intent",
    icon: Search,
    title: "Capture High-Intent Searches",
    description:
      "Reach potential customers at the moment they are actively searching for your products or services. We identify relevant keywords and search patterns to attract traffic with genuine commercial intent.",
  },
  {
    number: "02",
    label: "Ad Relevance",
    icon: Target,
    title: "Build Relevant Campaigns",
    description:
      "Connect carefully selected keywords with compelling ad copy and relevant landing pages. Our campaigns are structured around customer needs, helping create a more consistent and effective advertising experience.",
  },
  {
    number: "03",
    label: "Budget Control",
    icon: Wallet,
    title: "Make Better Use of Ad Spend",
    description:
      "Manage advertising budgets through strategic bidding, negative keywords, audience refinement, and ongoing performance reviews. We focus on reducing unnecessary spend and prioritizing valuable traffic.",
  },
  {
    number: "04",
    label: "Conversion Tracking",
    icon: ChartNoAxesCombined,
    title: "Measure Meaningful Conversions",
    description:
      "Track phone calls, contact forms, purchases, and other important customer actions. Accurate conversion data helps us evaluate campaign performance and identify opportunities for further optimization.",
  },
];

const ease = [0.22, 1, 0.36, 1];

const GoogleAdsFlowchart = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="google-ads-flowchart"
      className="ppc-flow-section"
    >
      <div className="ppc-flow-container">

        {/* Section heading */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease }}
          className="ppc-flow-heading"
        >
          <span className="ppc-flow-eyebrow">
            Google Ads & PPC Management Services
          </span>

          <h2>
            Turn Search Intent Into
            <span>Real Business Opportunities.</span>
          </h2>

          <p>
            Paid search is about reaching the right people,
            not simply generating more clicks. At RankApex,
            we build targeted advertising campaigns around
            search intent, audience insights, relevant messaging,
            and conversion tracking. Our approach helps businesses
            attract qualified traffic, manage advertising costs,
            and turn marketing investment into measurable
            opportunities.
          </p>
        </motion.div>

        {/* Campaign flowchart */}
        <div className="ppc-flow-chart">

          <div className="ppc-flow-chart-heading">
            <span>From search to conversion</span>
            <span>Campaign framework</span>
          </div>

          <div className="ppc-flow-grid">

            {stages.map((stage, index) => {
              const Icon = stage.icon;

              return (
                <motion.article
                  key={stage.number}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 20 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: reducedMotion ? 0 : index * 0.12,
                    ease,
                  }}
                  className="ppc-flow-stage"
                >

                  {/* Top flowchart label */}
                  <div className="ppc-stage-label">
                    {stage.label}
                  </div>

                  {/* Connected chart node */}
                  <div className="ppc-node-area">

                    <motion.div
                      whileHover={
                        reducedMotion ? {} : { scale: 1.08 }
                      }
                      transition={{ duration: 0.25 }}
                      className="ppc-stage-node"
                    >
                      <div className="ppc-node-inner">
                        <Icon
                          size={28}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </div>
                    </motion.div>

                    {/* Horizontal connector */}
                    {index !== stages.length - 1 && (
                      <div
                        className="ppc-stage-connector"
                        aria-hidden="true"
                      >
                        <motion.div
                          initial={{
                            scaleX: reducedMotion ? 1 : 0,
                          }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.9,
                            delay: reducedMotion
                              ? 0
                              : 0.25 + index * 0.2,
                          }}
                          className="ppc-connector-line"
                        />

                        <ArrowRight
                          size={16}
                          strokeWidth={1.5}
                          className="ppc-connector-arrow"
                        />

                        {!reducedMotion && (
                          <motion.span
                            initial={{ left: "0%", opacity: 0 }}
                            animate={{
                              left: ["0%", "100%"],
                              opacity: [0, 1, 1, 0],
                            }}
                            transition={{
                              duration: 2.5,
                              delay: index * 0.65,
                              repeat: Infinity,
                              repeatDelay: 1.5,
                              ease: "linear",
                            }}
                            className="ppc-connector-signal"
                          />
                        )}
                      </div>
                    )}

                  </div>

                  {/* Vertical connection to content */}
                  <div
                    className="ppc-node-stem"
                    aria-hidden="true"
                  />

                  {/* Stage information */}
                  <div className="ppc-stage-card">

                    <span className="ppc-stage-number">
                      STEP {stage.number}
                    </span>

                    <h3>{stage.title}</h3>

                    <p>{stage.description}</p>

                    <div
                      className="ppc-card-bottom-line"
                      aria-hidden="true"
                    />

                  </div>

                  {/* Mobile connector */}
                  {index !== stages.length - 1 && (
                    <div
                      className="ppc-mobile-connector"
                      aria-hidden="true"
                    >
                      <ArrowDown
                        size={21}
                        strokeWidth={1.5}
                      />
                    </div>
                  )}

                </motion.article>
              );
            })}

          </div>

        </div>

        {/* Final campaign outcome */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 18 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease }}
          className="ppc-flow-outcome"
        >

          <div className="ppc-outcome-icon">
            <TrendingUp
              size={27}
              strokeWidth={1.7}
            />
          </div>

          <div className="ppc-outcome-content">
            <h3>
              Smarter Advertising. Measurable Performance.
            </h3>

            <p>
              Every campaign is built around attracting the
              right audience, improving budget efficiency,
              and generating valuable business opportunities.
            </p>
          </div>

          <div className="ppc-outcome-link">
            <a href="/#contact">
              Discuss Your Campaign
              <ArrowRight size={17} strokeWidth={1.8} />
            </a>
          </div>

        </motion.div>

      </div>

      <style>{`
        .ppc-flow-section {
          position: relative;
          overflow: hidden;
          background: #02040A;
          padding: 90px 0;
        }

        .ppc-flow-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 32px;
          box-sizing: border-box;
        }

        .ppc-flow-heading {
          max-width: 820px;
          margin: 0 auto 60px;
          text-align: center;
        }

        .ppc-flow-eyebrow {
          display: inline-block;
          color: #5084E8;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1.6px;
          text-transform: uppercase;
        }

        .ppc-flow-heading h2 {
          margin: 17px 0 0;
          color: #FFFFFF;
          font-size: clamp(30px, 3.5vw, 48px);
          font-weight: 600;
          line-height: 1.18;
          letter-spacing: -1.2px;
        }

        .ppc-flow-heading h2 span {
          display: block;
          color: #5084E8;
        }

        .ppc-flow-heading p {
          max-width: 720px;
          margin: 22px auto 0;
          color: #9CA7B8;
          font-size: 15px;
          line-height: 1.85;
        }

        /* Flowchart */

        .ppc-flow-chart {
          padding: 28px 25px 30px;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 14px;
          background: #060A12;
        }

        .ppc-flow-chart-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-bottom: 22px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .ppc-flow-chart-heading span:first-child {
          color: #E2E8F0;
          font-size: 13px;
          font-weight: 500;
        }

        .ppc-flow-chart-heading span:last-child {
          color: #64748B;
          font-size: 11px;
          letter-spacing: 0.7px;
          text-transform: uppercase;
        }

        .ppc-flow-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          margin-top: 32px;
          align-items: stretch;
        }

        .ppc-flow-stage {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 0;
        }

        .ppc-stage-label {
          margin-bottom: 18px;
          color: #94A3B8;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.7px;
          text-align: center;
          text-transform: uppercase;
        }

        /* Circular chart nodes */

        .ppc-node-area {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 86px;
        }

        .ppc-stage-node {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 86px;
          height: 86px;
          border: 1px solid #294263;
          border-radius: 50%;
          background: #0A101B;
        }

        .ppc-node-inner {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 66px;
          height: 66px;
          border: 1px solid rgba(80, 132, 232, 0.35);
          border-radius: 50%;
          background: #101D32;
          color: #6095F5;
        }

        /* Animated horizontal connections */

        .ppc-stage-connector {
          position: absolute;
          z-index: 1;
          left: calc(50% + 43px);
          top: 50%;
          width: calc(100% + 20px - 86px);
          height: 1px;
          background: #25364E;
        }

        .ppc-connector-line {
          position: absolute;
          inset: 0;
          height: 1px;
          background: #5084E8;
          transform-origin: left;
          opacity: 0.65;
        }

        .ppc-connector-arrow {
          position: absolute;
          right: -2px;
          top: -7.5px;
          color: #5084E8;
        }

        .ppc-connector-signal {
          position: absolute;
          top: -2px;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #93B9FF;
        }

        /* Vertical node connections */

        .ppc-node-stem {
          width: 1px;
          height: 30px;
          background: #294263;
        }

        /* Information cards */

        .ppc-stage-card {
          position: relative;
          flex: 1;
          width: 100%;
          min-height: 235px;
          padding: 24px 20px;
          box-sizing: border-box;
          border: 1px solid #202B3B;
          border-radius: 9px;
          background: #0A0F19;
          transition:
            border-color 0.3s ease,
            background-color 0.3s ease;
        }

        .ppc-stage-card:hover {
          border-color: #4168A3;
          background: #0C1422;
        }

        .ppc-stage-number {
          color: #608FE3;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1.3px;
        }

        .ppc-stage-card h3 {
          margin: 15px 0 0;
          color: #F1F5F9;
          font-size: 19px;
          font-weight: 600;
          line-height: 1.4;
          letter-spacing: -0.3px;
        }

        .ppc-stage-card p {
          margin: 13px 0 0;
          color: #94A3B8;
          font-size: 13.5px;
          line-height: 1.8;
        }

        .ppc-card-bottom-line {
          position: absolute;
          bottom: 0;
          left: 20px;
          right: 20px;
          height: 2px;
          background: #5084E8;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s ease;
        }

        .ppc-stage-card:hover .ppc-card-bottom-line {
          transform: scaleX(1);
        }

        .ppc-mobile-connector {
          display: none;
        }

        /* Final outcome */

        .ppc-flow-outcome {
          display: flex;
          align-items: center;
          gap: 22px;
          margin-top: 24px;
          padding: 28px;
          border: 1px solid #24364F;
          border-radius: 10px;
          background: #09111E;
        }

        .ppc-outcome-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 56px;
          height: 56px;
          border: 1px solid #294568;
          border-radius: 10px;
          background: #101E33;
          color: #6095F5;
        }

        .ppc-outcome-content {
          flex: 1;
          min-width: 0;
        }

        .ppc-outcome-content h3 {
          margin: 0;
          color: #FFFFFF;
          font-size: 20px;
          font-weight: 600;
          line-height: 1.4;
          letter-spacing: -0.3px;
        }

        .ppc-outcome-content p {
          margin: 8px 0 0;
          color: #94A3B8;
          font-size: 13px;
          line-height: 1.7;
        }

        .ppc-outcome-link a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 13px 18px;
          border: 1px solid #35517A;
          border-radius: 6px;
          color: #E2E8F0;
          font-size: 13px;
          font-weight: 500;
          white-space: nowrap;
          text-decoration: none;
          transition:
            background-color 0.25s ease,
            border-color 0.25s ease;
        }

        .ppc-outcome-link a:hover {
          border-color: #5084E8;
          background: #14243C;
        }

        .ppc-outcome-link a:focus-visible {
          outline: 2px solid #60A5FA;
          outline-offset: 4px;
        }

        /* Large screens */

        @media (min-width: 1440px) {
          .ppc-flow-container {
            max-width: 1440px;
            padding: 0 40px;
          }

          .ppc-stage-card {
            padding: 27px 24px;
          }

          .ppc-stage-card h3 {
            font-size: 21px;
          }

          .ppc-stage-card p {
            font-size: 14px;
          }
        }

        /* Tablet */

        @media (max-width: 1050px) {
          .ppc-flow-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 35px 22px;
          }

          .ppc-stage-connector {
            display: none;
          }

          .ppc-stage-card {
            min-height: 200px;
          }

          .ppc-flow-outcome {
            flex-wrap: wrap;
          }

          .ppc-outcome-link {
            margin-left: 78px;
          }
        }

        /* Mobile */

        @media (max-width: 640px) {
          .ppc-flow-section {
            padding: 65px 0;
          }

          .ppc-flow-container {
            padding: 0 20px;
          }

          .ppc-flow-heading {
            margin-bottom: 35px;
          }

          .ppc-flow-heading h2 {
            font-size: 32px;
            letter-spacing: -0.8px;
          }

          .ppc-flow-heading p {
            font-size: 14px;
          }

          .ppc-flow-chart {
            padding: 20px 15px;
          }

          .ppc-flow-chart-heading span:last-child {
            display: none;
          }

          .ppc-flow-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 0;
            margin-top: 28px;
          }

          .ppc-stage-card {
            min-height: 0;
            padding: 23px 20px;
          }

          .ppc-stage-node {
            width: 76px;
            height: 76px;
          }

          .ppc-node-inner {
            width: 58px;
            height: 58px;
          }

          .ppc-node-area {
            height: 76px;
          }

          .ppc-node-stem {
            height: 23px;
          }

          .ppc-mobile-connector {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 55px;
            color: #5084E8;
          }

          .ppc-flow-outcome {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
            padding: 22px;
          }

          .ppc-outcome-content h3 {
            font-size: 19px;
          }

          .ppc-outcome-link {
            width: 100%;
            margin-left: 0;
            margin-top: 5px;
          }

          .ppc-outcome-link a {
            display: flex;
            white-space: normal;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ppc-flow-section *,
          .ppc-flow-section *::before,
          .ppc-flow-section *::after {
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
};

export default GoogleAdsFlowchart;

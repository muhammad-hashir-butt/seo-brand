
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const managementServices = [
  {
    number: "01",
    title: "Campaign Research & Planning",
    description:
      "We begin by understanding your business, target market, competitors, and advertising objectives. This helps us develop a campaign structure that aligns with customer demand and your available marketing budget.",
  },
  {
    number: "02",
    title: "Keyword & Audience Strategy",
    description:
      "We identify commercially relevant keywords, analyze search intent, refine audience targeting, and manage negative keywords to help your advertisements reach the right potential customers.",
  },
  {
    number: "03",
    title: "Ad Copy & Landing Page Alignment",
    description:
      "We develop compelling ad headlines and descriptions that communicate your business value. Landing page recommendations help maintain consistency between the advertisement and the customer's website experience.",
  },
  {
    number: "04",
    title: "Budget & Bid Management",
    description:
      "We allocate advertising budgets according to campaign objectives, keyword opportunities, and performance data. Ongoing bidding adjustments help prioritize valuable traffic and reduce unnecessary expenditure.",
  },
  {
    number: "05",
    title: "Conversion Tracking & Reporting",
    description:
      "We configure and monitor relevant conversion actions, including phone calls, form submissions, appointment bookings, and online purchases. Clear reporting helps you understand how your advertising investment is performing.",
  },
  {
    number: "06",
    title: "Continuous Campaign Optimization",
    description:
      "We regularly evaluate search terms, ad performance, audience behavior, and conversion data. Through ongoing testing and refinement, we identify opportunities to improve campaign efficiency and support sustainable business growth.",
  },
];

const performanceMetrics = [
  {
    name: "CPC",
    title: "Cost Per Click",
    description:
      "The average amount spent for each advertisement click.",
  },
  {
    name: "CTR",
    title: "Click-Through Rate",
    description:
      "The percentage of ad impressions that result in clicks.",
  },
  {
    name: "CPA",
    title: "Cost Per Acquisition",
    description:
      "The average advertising cost of generating a defined conversion.",
  },
  {
    name: "ROAS",
    title: "Return on Ad Spend",
    description:
      "Revenue attributed to advertising compared with campaign spend.",
  },
];

const ease = [0.22, 1, 0.36, 1];

const GoogleAdsStrategy = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="google-ads-strategy"
      className="ppc-strategy"
    >
      <div className="ppc-strategy-container">

        <div className="ppc-strategy-layout">

          {/* Left introductory content */}
          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: -24 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease }}
            className="ppc-strategy-intro"
          >
            <div className="ppc-strategy-eyebrow">
              <span />
              Our Approach to PPC
            </div>

            <h2 className="ppc-strategy-heading">
              More Than Just
              <br />
              Managing Ads.
              <span>Managing Your Growth.</span>
            </h2>

            <p className="ppc-strategy-lead">
              Successful paid advertising is not simply about
              increasing website traffic. It is about reaching
              the right audience, understanding customer intent,
              and connecting every advertising decision with
              meaningful business objectives.
            </p>

            <p className="ppc-strategy-description">
              At RankApex, we provide comprehensive Google Ads
              and PPC management services designed around your
              business requirements. From developing your initial
              campaign strategy to managing keywords, budgets,
              bidding, and conversion tracking, we focus on
              creating a more accountable and efficient
              advertising experience.
            </p>

            <p className="ppc-strategy-description">
              Whether your goal is generating qualified leads,
              increasing online sales, promoting local services,
              or expanding brand visibility, our approach brings
              together strategic planning and ongoing performance
              analysis to support your marketing objectives.
            </p>

            <div className="ppc-strategy-note">
              <h3>
                Better decisions begin with better data.
              </h3>

              <p>
                Understand where your advertising budget goes,
                which campaigns contribute to conversions,
                and where opportunities for improvement exist.
              </p>

              <a
                href="/#contact"
                className="ppc-strategy-link"
              >
                Discuss Your Advertising Goals

                <ArrowUpRight
                  size={18}
                  strokeWidth={1.7}
                />
              </a>
            </div>

          </motion.div>

          {/* Right service information */}
          <div className="ppc-strategy-details">

            <div className="ppc-strategy-list-header">
              <span>What We Manage</span>
              <span>01 — 06</span>
            </div>

            {managementServices.map((service, index) => (
              <motion.article
                key={service.number}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 18 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: reducedMotion ? 0 : index * 0.07,
                  ease,
                }}
                className="ppc-strategy-item"
              >

                <span className="ppc-strategy-number">
                  {service.number}.
                </span>

                <div className="ppc-strategy-item-content">

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                </div>

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.5}
                  className="ppc-strategy-item-arrow"
                  aria-hidden="true"
                />

              </motion.article>
            ))}

          </div>
        </div>

        {/* Important PPC performance metrics */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease }}
          className="ppc-strategy-metrics"
        >

          <div className="ppc-metrics-heading">
            <div>
              <span>PERFORMANCE MEASUREMENT</span>

              <h3>Understanding the Metrics That Matter.</h3>
            </div>

            <p>
              Clear measurement helps us evaluate your
              campaigns and make informed optimization decisions.
            </p>
          </div>

          <div className="ppc-metrics-grid">

            {performanceMetrics.map((metric, index) => (
              <motion.article
                key={metric.name}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 12 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: reducedMotion ? 0 : index * 0.1,
                  ease,
                }}
                className="ppc-metric"
              >

                <span className="ppc-metric-name">
                  {metric.name}
                </span>

                <h4>{metric.title}</h4>

                <p>{metric.description}</p>

              </motion.article>
            ))}

          </div>

        </motion.div>

      </div>

      <style>{`
        .ppc-strategy {
          position: relative;
          overflow: hidden;
          padding: 95px 0;
          background: #02040A;
          color: #FFFFFF;
        }

        .ppc-strategy * {
          box-sizing: border-box;
        }

        .ppc-strategy-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 32px;
        }

        .ppc-strategy-layout {
          display: grid;
          grid-template-columns:
            minmax(0, 0.9fr)
            minmax(0, 1.1fr);
          align-items: start;
          gap: 80px;
        }

        /* Introduction */

        .ppc-strategy-intro {
          min-width: 0;
          padding-top: 8px;
        }

        .ppc-strategy-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #5084E8;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .ppc-strategy-eyebrow > span {
          width: 28px;
          height: 1px;
          background: #5084E8;
        }

        .ppc-strategy-heading {
          margin: 22px 0 0;
          color: #FFFFFF;
          font-size: clamp(32px, 3.5vw, 48px);
          font-weight: 600;
          line-height: 1.17;
          letter-spacing: -1.4px;
        }

        .ppc-strategy-heading > span {
          display: block;
          margin-top: 6px;
          color: #5084E8;
        }

        .ppc-strategy-lead {
          margin: 25px 0 0;
          color: #CBD5E1;
          font-size: 16px;
          line-height: 1.85;
        }

        .ppc-strategy-description {
          margin: 19px 0 0;
          color: #94A3B8;
          font-size: 15px;
          line-height: 1.85;
        }

        /* Supporting information */

        .ppc-strategy-note {
          margin-top: 32px;
          padding: 25px 0 0 20px;
          border-left: 2px solid #5084E8;
        }

        .ppc-strategy-note h3 {
          color: #F1F5F9;
          font-size: 20px;
          line-height: 1.4;
          font-weight: 600;
          margin: 0;
        }

        .ppc-strategy-note p {
          color: #94A3B8;
          font-size: 14px;
          line-height: 1.8;
          margin: 13px 0 0;
        }

        .ppc-strategy-link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: #6095F5;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          margin-top: 20px;
          transition: color 0.25s ease;
        }

        .ppc-strategy-link svg {
          flex-shrink: 0;
          transition: transform 0.25s ease;
        }

        .ppc-strategy-link:hover {
          color: #93B9FF;
        }

        .ppc-strategy-link:hover svg {
          transform: translate(3px, -3px);
        }

        .ppc-strategy-link:focus-visible {
          outline: 2px solid #6095F5;
          outline-offset: 5px;
        }

        /* Right service information */

        .ppc-strategy-details {
          min-width: 0;
        }

        .ppc-strategy-list-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 0 0 17px;
          border-bottom: 1px solid #28313E;
          color: #64748B;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .ppc-strategy-item {
          position: relative;
          display: grid;
          grid-template-columns: 34px minmax(0, 1fr) 20px;
          align-items: start;
          gap: 18px;
          padding: 23px 10px 23px 0;
          border-bottom: 1px solid #222B38;
          transition: background-color 0.3s ease;
        }

        .ppc-strategy-item:hover {
          background: rgba(80, 132, 232, 0.035);
        }

        .ppc-strategy-number {
          color: #5084E8;
          font-size: 15px;
          font-weight: 500;
          line-height: 1.5;
          padding-top: 1px;
        }

        .ppc-strategy-item-content {
          min-width: 0;
        }

        .ppc-strategy-item-content h3 {
          color: #F1F5F9;
          font-size: 19px;
          font-weight: 600;
          letter-spacing: -0.3px;
          line-height: 1.45;
          margin: 0;
          transition: color 0.25s ease;
        }

        .ppc-strategy-item-content p {
          color: #94A3B8;
          font-size: 14px;
          line-height: 1.8;
          margin: 10px 0 0;
        }

        .ppc-strategy-item-arrow {
          color: #475569;
          margin-top: 4px;
          transition:
            color 0.25s ease,
            transform 0.25s ease;
        }

        .ppc-strategy-item:hover h3 {
          color: #93B9FF;
        }

        .ppc-strategy-item:hover
        .ppc-strategy-item-arrow {
          color: #6095F5;
          transform: translate(2px, -2px);
        }

        /* Metrics section */

        .ppc-strategy-metrics {
          margin-top: 70px;
          padding: 32px;
          border: 1px solid #263142;
          border-radius: 10px;
          background: #080D16;
        }

        .ppc-metrics-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
          padding-bottom: 26px;
          border-bottom: 1px solid #263142;
        }

        .ppc-metrics-heading > div > span {
          color: #5084E8;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1.3px;
        }

        .ppc-metrics-heading h3 {
          color: #FFFFFF;
          font-size: 24px;
          font-weight: 600;
          letter-spacing: -0.5px;
          line-height: 1.35;
          margin: 12px 0 0;
        }

        .ppc-metrics-heading > p {
          max-width: 350px;
          color: #94A3B8;
          font-size: 13px;
          line-height: 1.75;
          margin: 0;
        }

        .ppc-metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          margin-top: 28px;
        }

        .ppc-metric {
          min-width: 0;
          padding: 4px 24px;
          border-left: 1px solid #263142;
        }

        .ppc-metric:first-child {
          border-left: none;
          padding-left: 0;
        }

        .ppc-metric:last-child {
          padding-right: 0;
        }

        .ppc-metric-name {
          display: inline-block;
          color: #5084E8;
          font-size: 38px;
          font-weight: 600;
          letter-spacing: -1.5px;
          line-height: 1.2;
          transition: color 0.25s ease;
        }

        .ppc-metric:hover .ppc-metric-name {
          color: #93B9FF;
        }

        .ppc-metric h4 {
          margin: 13px 0 0;
          color: #E2E8F0;
          font-size: 15px;
          font-weight: 600;
          line-height: 1.5;
        }

        .ppc-metric p {
          color: #94A3B8;
          font-size: 13px;
          line-height: 1.75;
          margin: 9px 0 0;
        }

        /* Large desktop */

        @media (min-width: 1440px) {
          .ppc-strategy-container {
            max-width: 1440px;
            padding: 0 40px;
          }

          .ppc-strategy-layout {
            gap: 95px;
          }

          .ppc-strategy-heading {
            font-size: 52px;
          }

          .ppc-strategy-item-content h3 {
            font-size: 21px;
          }

          .ppc-strategy-item-content p {
            font-size: 15px;
          }
        }

        /* Tablet */

        @media (max-width: 1050px) {
          .ppc-strategy-layout {
            gap: 40px;
          }

          .ppc-strategy-item {
            grid-template-columns:
              25px minmax(0, 1fr) 17px;
            gap: 12px;
          }

          .ppc-strategy-item-content h3 {
            font-size: 17px;
          }

          .ppc-metric {
            padding: 4px 16px;
          }

          .ppc-metric-name {
            font-size: 32px;
          }
        }

        @media (max-width: 850px) {
          .ppc-strategy {
            padding: 65px 0;
          }

          .ppc-strategy-container {
            padding: 0 24px;
          }

          .ppc-strategy-layout {
            grid-template-columns: minmax(0, 1fr);
            gap: 45px;
          }

          .ppc-strategy-intro {
            max-width: 700px;
          }

          .ppc-strategy-metrics {
            margin-top: 45px;
            padding: 26px;
          }

          .ppc-metrics-heading {
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
          }

          .ppc-metrics-heading > p {
            max-width: 100%;
          }

          .ppc-metrics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 26px 0;
          }

          .ppc-metric:nth-child(3) {
            border-left: none;
            padding-left: 0;
          }
        }

        /* Mobile */

        @media (max-width: 480px) {
          .ppc-strategy-container {
            padding: 0 20px;
          }

          .ppc-strategy-heading {
            font-size: 34px;
            letter-spacing: -0.8px;
          }

          .ppc-strategy-lead,
          .ppc-strategy-description {
            font-size: 14px;
          }

          .ppc-strategy-item {
            grid-template-columns: 24px minmax(0, 1fr);
            padding: 22px 0;
          }

          .ppc-strategy-item-arrow {
            display: none;
          }

          .ppc-strategy-note h3 {
            font-size: 18px;
          }

          .ppc-strategy-metrics {
            padding: 20px;
          }

          .ppc-metrics-heading h3 {
            font-size: 21px;
          }

          .ppc-metrics-grid {
            gap: 24px 0;
          }

          .ppc-metric {
            padding: 0 12px;
          }

          .ppc-metric-name {
            font-size: 30px;
          }

          .ppc-metric h4 {
            font-size: 13px;
          }

          .ppc-metric p {
            font-size: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ppc-strategy *,
          .ppc-strategy *::before,
          .ppc-strategy *::after {
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
};

export default GoogleAdsStrategy;

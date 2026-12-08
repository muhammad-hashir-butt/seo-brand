
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  "Google Ads Strategy",
  "Keyword & Audience Targeting",
  "Conversion-Focused Campaigns",
  "Ongoing PPC Optimization",
];

const ease = [0.22, 1, 0.36, 1];

const GoogleAdsHero = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section className="ppc-hero">
      <div className="ppc-container">

        <div className="ppc-layout">

          {/* Left Content */}
          <motion.div
            initial={
              reducedMotion ? false : { opacity: 0, y: 25 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="ppc-content"
          >

            <h1 className="ppc-heading">
              <span style={{ color: "#5084E8" }}>
                Google Ads
              </span>{" "}
              &
              <span className="ppc-heading-line">
                PPC Management
              </span>
            </h1>

            <p className="ppc-description">
              Reach the right customers at the right time with
              professionally managed Google Ads campaigns.
              Our PPC management services combine strategic
              keyword targeting, effective bidding, conversion
              tracking, and continuous optimization to attract
              qualified leads and help you get more value from
              your advertising budget.
            </p>

            {/* Service Features */}
            <div className="ppc-features">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: reducedMotion
                      ? 0
                      : 0.2 + index * 0.08,
                  }}
                  className="ppc-feature"
                >
                  <CheckCircle2
                    size={19}
                    strokeWidth={1.8}
                    style={{
                      color: "#3B82F6",
                      flexShrink: 0,
                    }}
                  />

                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: reducedMotion ? 0 : 0.4,
              }}
              className="ppc-actions"
            >

              <Link
                to="/our-work"
                className="ppc-primary-btn"
                style={{
                  backgroundColor: "#155DFC",
                  color: "#FFFFFF",
                }}
              >
                VIEW OUR WORK
              </Link>

              <a
                href="/#contact"
                className="ppc-secondary-btn"
              >
                START YOUR PROJECT
              </a>

            </motion.div>
          </motion.div>

          {/* Right Side Image */}
          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: 30 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: reducedMotion ? 0 : 0.15,
              ease,
            }}
            className="ppc-visual"
          >

            {/* Top Left Circle */}
            <motion.div
              aria-hidden="true"
              className="ppc-circle ppc-circle-top"
              animate={
                reducedMotion
                  ? { y: 0 }
                  : { y: [0, -10, 0] }
              }
              transition={{
                duration: 5,
                repeat: reducedMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Bottom Right Circle */}
            <motion.div
              aria-hidden="true"
              className="ppc-circle ppc-circle-bottom"
              animate={
                reducedMotion
                  ? { y: 0 }
                  : { y: [0, 10, 0] }
              }
              transition={{
                duration: 6,
                repeat: reducedMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Image Frame */}
            <div className="ppc-image-frame">
              <div className="ppc-image-wrapper">

                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85"
                  alt="Digital marketing campaign analysis and paid advertising performance displayed on a laptop"
                  fetchPriority="high"
                  decoding="async"
                  onError={(event) => {
                    const image = event.currentTarget;

                    if (image.dataset.fallback) return;

                    image.dataset.fallback = "true";

                    image.src =
                      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85";
                  }}
                />

              </div>
            </div>

          </motion.div>

        </div>
      </div>

      <style>{`
        .ppc-hero {
          position: relative;
          overflow: hidden;
          background: #02040A;
          padding: 140px 0 85px;
        }

        .ppc-container {
          width: 100%;
          max-width: 1280px;
          padding: 0 32px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        .ppc-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
          align-items: center;
          gap: 65px;
        }

        .ppc-content {
          min-width: 0;
          width: 100%;
        }

        .ppc-heading {
          margin: 0;
          font-size: clamp(38px, 4.2vw, 60px);
          font-weight: 600;
          line-height: 1.15;
          letter-spacing: -1.5px;
          color: #FFFFFF;
        }

        .ppc-heading-line {
          display: block;
          margin-top: 5px;
          color: #FFFFFF;
        }

        .ppc-description {
          margin-top: 26px;
          max-width: 650px;
          color: #A1AAB9;
          font-size: 16px;
          line-height: 1.85;
        }

        .ppc-features {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px 20px;
          margin-top: 30px;
        }

        .ppc-feature {
          display: flex;
          align-items: center;
          gap: 11px;
          color: #F1F5F9;
          font-size: 14px;
          font-weight: 500;
          line-height: 1.5;
        }

        .ppc-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 38px;
        }

        .ppc-primary-btn,
        .ppc-secondary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 48px;
          padding: 15px 25px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.4px;
          line-height: 1.4;
          text-decoration: none;
          transition: transform 0.25s ease,
                      background-color 0.25s ease,
                      border-color 0.25s ease;
          box-sizing: border-box;
        }

        .ppc-primary-btn {
          background-color: #155DFC;
          border: 1px solid #155DFC;
          color: #FFFFFF;
        }

        .ppc-primary-btn:hover {
          background-color: #2563EB !important;
          transform: translateY(-2px);
        }

        .ppc-secondary-btn {
          background-color: transparent;
          border: 1px solid #454852;
          color: #FFFFFF;
        }

        .ppc-secondary-btn:hover {
          border-color: #5084E8;
          background-color: rgba(59, 130, 246, 0.06);
          transform: translateY(-2px);
        }

        .ppc-primary-btn:focus-visible,
        .ppc-secondary-btn:focus-visible {
          outline: 2px solid #60A5FA;
          outline-offset: 4px;
        }

        .ppc-visual {
          position: relative;
          width: 100%;
          max-width: 500px;
          min-width: 0;
          margin: 0 0 0 auto;
          padding: 15px;
          box-sizing: border-box;
        }

        .ppc-circle {
          position: absolute;
          width: 132px;
          height: 132px;
          border-radius: 50%;
          pointer-events: none;
        }

        .ppc-circle-top {
          top: -5px;
          left: -8px;
          background: linear-gradient(
            135deg,
            #5084E8,
            #204D9B
          );
        }

        .ppc-circle-bottom {
          bottom: -8px;
          right: -8px;
          width: 145px;
          height: 145px;
          background: linear-gradient(
            135deg,
            #4385EC,
            #173C7A
          );
        }

        .ppc-image-frame {
          position: relative;
          z-index: 2;
          padding: 9px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.025);
          backdrop-filter: blur(4px);
        }

        .ppc-image-wrapper {
          width: 100%;
          height: 350px;
          overflow: hidden;
          border-radius: 12px;
          background: #101722;
        }

        .ppc-image-wrapper img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.7s ease;
        }

        .ppc-image-wrapper:hover img {
          transform: scale(1.04);
        }

        @media (min-width: 1440px) {
          .ppc-container {
            max-width: 1440px;
            padding: 0 40px;
          }

          .ppc-layout {
            gap: 80px;
          }

          .ppc-visual {
            max-width: 550px;
          }

          .ppc-image-wrapper {
            height: 390px;
          }
        }

        @media (max-width: 1100px) {
          .ppc-layout {
            gap: 35px;
          }

          .ppc-heading {
            font-size: 44px;
          }

          .ppc-features {
            gap: 14px;
          }

          .ppc-feature {
            font-size: 13px;
          }

          .ppc-image-wrapper {
            height: 320px;
          }
        }

        @media (max-width: 850px) {
          .ppc-hero {
            padding: 115px 0 65px;
          }

          .ppc-layout {
            grid-template-columns: minmax(0, 1fr);
            gap: 50px;
          }

          .ppc-visual {
            max-width: 550px;
            margin: 0 auto;
          }

          .ppc-heading {
            font-size: 42px;
          }
        }

        @media (max-width: 520px) {
          .ppc-container {
            padding: 0 20px;
          }

          .ppc-heading {
            font-size: 35px;
            letter-spacing: -0.8px;
          }

          .ppc-description {
            font-size: 14px;
            margin-top: 20px;
          }

          .ppc-features {
            grid-template-columns: minmax(0, 1fr);
            gap: 13px;
            margin-top: 25px;
          }

          .ppc-actions {
            margin-top: 30px;
            gap: 12px;
          }

          .ppc-primary-btn,
          .ppc-secondary-btn {
            width: 100%;
          }

          .ppc-image-wrapper {
            height: 250px;
          }

          .ppc-circle {
            width: 100px;
            height: 100px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ppc-hero *,
          .ppc-hero *::before,
          .ppc-hero *::after {
            transition: none !important;
          }

          .ppc-image-wrapper:hover img {
            transform: none;
          }
        }
      `}</style>

    </section>
  );
};

export default GoogleAdsHero;

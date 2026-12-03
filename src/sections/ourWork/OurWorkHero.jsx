
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const smoothEase = [0.22, 1, 0.36, 1];

const OurWorkHero = () => {
  const reducedMotion = useReducedMotion();

  const slideFromLeft = {
    hidden: {
      opacity: reducedMotion ? 1 : 0,
      x: reducedMotion ? 0 : -120,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: reducedMotion ? 0 : 1.2,
        ease: smoothEase,
      },
    },
  };

  const slideFromRight = {
    hidden: {
      opacity: reducedMotion ? 1 : 0,
      x: reducedMotion ? 0 : 120,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: reducedMotion ? 0 : 1.2,
        delay: reducedMotion ? 0 : 0.15,
        ease: smoothEase,
      },
    },
  };

  const fadeFromBottom = {
    hidden: {
      opacity: reducedMotion ? 1 : 0,
      y: reducedMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 0.9,
        delay: reducedMotion ? 0 : 0.3,
        ease: smoothEase,
      },
    },
  };

  return (
    <section
      className="
        relative isolate
        flex items-center justify-center
        min-h-[58svh]
        sm:min-h-[65svh]
        lg:min-h-[72svh]
        overflow-hidden
        bg-[#02040A]
        px-5 sm:px-8 lg:px-16
        pt-24 pb-16
        sm:pt-28 sm:pb-20
        lg:pt-28 lg:pb-20
      "
    >
      {/* Background Lighting */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0
          pointer-events-none
          -z-10 overflow-hidden
        "
      >
        <motion.div
          initial={false}
          animate={
            reducedMotion
              ? {
                  opacity: 1,
                  scale: 1,
                }
              : {
                  opacity: [0.75, 1, 0.75],
                  scale: [1, 1.05, 1],
                }
          }
          transition={{
            duration: 14,
            repeat: reducedMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(
                ellipse 65% 45% at 50% 65%,
                rgba(29, 78, 216, 0.22) 0%,
                rgba(15, 40, 110, 0.10) 40%,
                transparent 100%
              )
            `,
          }}
        />

        {/* Smooth Top Transition */}
        <div
          className="
            absolute inset-x-0 top-0
            h-[20%]
            bg-gradient-to-b
            from-[#02040A]
            to-transparent
          "
        />

        {/* Smooth Bottom Transition */}
        <div
          className="absolute inset-x-0 bottom-0 h-[30%]"
          style={{
            background: `
              linear-gradient(
                to bottom,
                transparent 0%,
                rgba(2, 4, 10, 0.5) 45%,
                #02040A 100%
              )
            `,
          }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: false,
          amount: 0.2,
        }}
        className="
          relative z-10
          mx-auto w-full
          max-w-[1200px]
          text-center
        "
      >
        {/* Main Heading */}
        <h1
          className="
            m-0
            text-[36px]
            sm:text-[48px]
            md:text-[58px]
            lg:text-[70px]
            xl:text-[76px]
            font-semibold
            leading-[1.08]
            tracking-[-0.045em]
            text-[#F5F7FA]
          "
        >
          {/* Left Side Entrance */}
          <motion.span
            variants={slideFromLeft}
            className="block"
          >
            Driving Real Growth Through
          </motion.span>

          {/* Right Side Entrance */}
          <motion.span
            variants={slideFromRight}
            className="mt-2 block"
          >
            <span className="text-[#5285F5]">
              Strategy
            </span>

            {", "}

            <span className="text-[#5285F5]">
              AI
            </span>

            {" & "}

            <span className="text-[#5285F5]">
              Search
            </span>
          </motion.span>
        </h1>

        {/* Section Description */}
        <motion.p
          variants={fadeFromBottom}
          className="
            mx-auto
            mt-5 sm:mt-6
            max-w-[680px]
            text-[14px]
            sm:text-[16px]
            lg:text-[17px]
            font-normal
            leading-[1.75]
            text-[#A5ADBC]
          "
        >
          Explore how we combine technical SEO,
          high-converting search strategies, and AI
          visibility to scale ambitious businesses.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default OurWorkHero;

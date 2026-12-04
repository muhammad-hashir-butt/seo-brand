
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const smoothEase = [0.22, 1, 0.36, 1];

const OurWorkHero = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="
        relative isolate
        flex items-center justify-center
        min-h-[65svh]
        sm:min-h-[68svh]
        lg:min-h-[72svh]
        overflow-hidden
        bg-[#02040A]
        px-5 sm:px-8 lg:px-16
        py-20 sm:py-24 lg:py-28
      "
    >
      {/* Background Lighting */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-10
          pointer-events-none overflow-hidden
        "
      >
        <motion.div
          initial={false}
          animate={
            reducedMotion
              ? { opacity: 1, scale: 1 }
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
                ellipse 65% 48% at 50% 55%,
                rgba(29, 78, 216, 0.24) 0%,
                rgba(15, 40, 110, 0.09) 45%,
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
            from-[#02040A] to-transparent
          "
        />

        {/* Smooth Bottom Transition */}
        <div
          className="
            absolute inset-x-0 bottom-0
            h-[25%]
            bg-gradient-to-t
            from-[#02040A] to-transparent
          "
        />
      </div>

      {/* Main Content */}
      <div
        className="
          relative z-10
          mx-auto w-full max-w-[1250px]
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
            leading-[1.1]
            tracking-[-0.045em]
            text-[#F5F7FA]
          "
        >
          {/* Left Entrance */}
          <motion.span
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : -100,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: reducedMotion ? 0 : 1.1,
              ease: smoothEase,
            }}
            className="block"
          >
            Driving Real Growth Through
          </motion.span>

          {/* Right Entrance */}
          <motion.span
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : 100,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: reducedMotion ? 0 : 1.1,
              delay: reducedMotion ? 0 : 0.15,
              ease: smoothEase,
            }}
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

        {/* Main Description */}
        <motion.p
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.9,
            delay: reducedMotion ? 0 : 0.3,
            ease: smoothEase,
          }}
          className="
            mx-auto
            mt-7 sm:mt-8 lg:mt-9
            max-w-[860px]
            text-[15px]
            sm:text-[17px]
            lg:text-[18px]
            font-normal
            leading-[1.85]
            text-[#A5ADBC]
          "
        >
          At RankApex, we bring together technical SEO,
          intelligent search strategies, and AI-driven
          visibility to help businesses connect with the
          right audience, generate qualified leads, and
          build a stronger presence across an evolving
          digital landscape.
        </motion.p>

        {/* Supporting Description */}
        <motion.p
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.9,
            delay: reducedMotion ? 0 : 0.45,
            ease: smoothEase,
          }}
          className="
            mx-auto mt-4 sm:mt-5
            max-w-[800px]
            text-[14px]
            sm:text-[16px]
            lg:text-[17px]
            font-normal
            leading-[1.85]
            text-[#929DB0]
          "
        >
          Explore our work across different industries
          and discover how thoughtful execution,
          data-backed decisions, and long-term search
          strategies turn complex business challenges
          into measurable opportunities for growth.
        </motion.p>
      </div>
    </section>
  );
};

export default OurWorkHero;

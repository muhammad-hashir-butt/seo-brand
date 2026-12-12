
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const smoothEase = [0.22, 1, 0.36, 1];

const OurWorkHero = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      style={{
        paddingTop: "136px",
        paddingBottom: "88px",
      }}
      className="
        relative isolate
        flex items-center justify-center
        min-h-[75svh]
        sm:min-h-[82svh]
        lg:min-h-[86svh]
        overflow-hidden
        bg-[#101814]
        px-5 sm:px-8 lg:px-16
        border-b border-[#A3F7D2]/20
      "
    >

      {/* BACKGROUND VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none absolute inset-0 -z-20 w-full h-full object-cover object-center"
      >
        <source
          src="/ourworkseo/5977263-uhd_3840_2160_25fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* LIGHTER DARK OVERLAY */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,10,7,0.42) 0%, rgba(5,12,8,0.36) 50%, rgba(5,10,7,0.66) 100%)",
        }}
      >

        <motion.div
          initial={false}
          animate={
            reducedMotion
              ? { opacity: 0.65, scale: 1 }
              : {
                  opacity: [0.45, 0.7, 0.45],
                  scale: [1, 1.04, 1],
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
                ellipse 65% 50% at 50% 55%,
                rgba(163,247,210,0.10) 0%,
                rgba(70,150,110,0.04) 45%,
                transparent 100%
              )
            `,
          }}
        />

      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-[1250px] text-center">

        {/* EYEBROW */}
        <motion.div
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
            amount: 0.2,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
            ease: smoothEase,
          }}
          className="flex items-center justify-center gap-3 mb-7"
        >

          <span className="w-8 h-[2px] bg-[#A3F7D2]" />

          <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#A3F7D2]">
            OUR WORK / SEO IN ACTION
          </span>

          <span className="w-8 h-[2px] bg-[#A3F7D2]" />

        </motion.div>

        {/* LARGE EDITORIAL SERIF HEADING */}
        <h1
          className="
            m-0
            font-serif
            font-normal
            text-[44px]
            sm:text-[58px]
            md:text-[70px]
            lg:text-[82px]
            xl:text-[90px]
            leading-[1.04]
            tracking-[-0.045em]
            text-white
          "
        >

          {/* FIRST LINE */}
          <motion.span
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : -60,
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
              duration: reducedMotion ? 0 : 1,
              ease: smoothEase,
            }}
            className="block"
          >
            Turning Search Strategy
          </motion.span>

          {/* SECOND LINE */}
          <motion.span
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : 60,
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
              duration: reducedMotion ? 0 : 1,
              delay: reducedMotion ? 0 : 0.15,
              ease: smoothEase,
            }}
            className="mt-2 block"
          >

            Into{" "}

            <span className="text-[#A3F7D2]">
              Meaningful Growth.
            </span>

          </motion.span>

        </h1>

        {/* MAIN DESCRIPTION */}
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
            mt-8 sm:mt-9
            max-w-[900px]
            text-[16px]
            sm:text-[18px]
            lg:text-[20px]
            font-normal
            leading-[1.85]
            text-white/90
          "
        >
          Every successful SEO campaign starts with understanding a
          business, its audience, and the opportunities within its market.
          We combine technical SEO, strategic keyword research, content
          optimization, local search, and authority building to improve
          online visibility and attract more relevant visitors.
        </motion.p>

        {/* SUPPORTING DESCRIPTION */}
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
            mx-auto
            mt-5 sm:mt-6
            max-w-[850px]
            text-[15px]
            sm:text-[17px]
            lg:text-[18px]
            font-normal
            leading-[1.85]
            text-white/80
          "
        >
          Explore our work and discover how thoughtful planning,
          data-driven decisions, and consistent optimization help
          businesses strengthen their search presence. From resolving
          technical challenges to building long-term organic visibility,
          every strategy is shaped around clear business objectives
          and meaningful progress.
        </motion.p>

        {/* SEO SERVICE TAGS */}
        <motion.div
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 18,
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
            duration: reducedMotion ? 0 : 0.8,
            delay: reducedMotion ? 0 : 0.55,
            ease: smoothEase,
          }}
          className="
            mt-8 sm:mt-10
            flex flex-wrap
            items-center justify-center
            gap-3
          "
        >

          {[
            "Technical SEO",
            "Organic Search",
            "Local SEO",
            "Link Building",
          ].map((item) => (

            <span
              key={item}
              className="
                px-4 py-2
                rounded-full
                border border-[#A3F7D2]/35
                bg-[#A3F7D2]/10
                text-[#D8FBE9]
                text-xs sm:text-sm
                font-medium
                tracking-wide
                backdrop-blur-sm
              "
            >
              {item}
            </span>

          ))}

        </motion.div>

      </div>

    </section>
  );
};

export default OurWorkHero;

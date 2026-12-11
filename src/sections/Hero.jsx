
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative isolate min-h-screen flex items-center overflow-hidden bg-[#07110D] text-white pt-28 pb-10 lg:pt-28 lg:pb-12"
    >

      {/* FULL SCREEN BACKGROUND VIDEO */}
      <div className="absolute inset-0 z-[-2] overflow-hidden">

        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source
            src="/homevideo/14683903_3840_2160_30fps.mp4"
            type="video/mp4"
          />
        </video>

      </div>

      {/* DARK OVERLAY */}
      <div
        className="absolute inset-0 z-[-1] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.72) 48%, rgba(0,0,0,0.48) 100%)",
        }}
      />

      {/* BOTTOM GRADIENT */}
      <div
        className="absolute inset-0 z-[-1] pointer-events-none"
        style={{
          background:
            "linear-gradient(0deg, rgba(0,0,0,0.45) 0%, transparent 50%, rgba(0,0,0,0.12) 100%)",
        }}
      />

      {/* SUBTLE MINT GREEN LIGHT */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none top-1/4 -left-40 w-[450px] h-[450px] rounded-full bg-[#A3F7D2]/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full">

        <div className="max-w-5xl space-y-5">

          {/* MAIN HERO HEADING - ORIGINAL FONT */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              ease: smoothEase,
            }}
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
            className="text-[42px] sm:text-[56px] lg:text-[68px] font-normal text-white leading-[1.06] tracking-[-0.035em]"
          >
            SEO strategies <br className="hidden sm:block" />
            that turn search into{" "}
            <span className="text-[#A3F7D2]">
              revenue.
            </span>
          </motion.h1>

          {/* SUPPORTING DESCRIPTION - ORIGINAL TYPOGRAPHY */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.1,
              ease: smoothEase,
            }}
            className="text-[15.5px] sm:text-[16.5px] font-sans font-normal text-white/80 max-w-xl leading-relaxed"
          >
            We help ambitious businesses improve search visibility, attract
            high-intent organic traffic, and turn meaningful searches into
            qualified leads, real customers, and measurable revenue growth.
            From technical SEO to AI search visibility, we build strategies
            around your business goals.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.18,
              ease: smoothEase,
            }}
            className="pt-2 flex flex-wrap items-center gap-4"
          >

            {/* PRIMARY MINT GREEN BUTTON */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-3.5 pl-5 pr-2.5 py-2.5 rounded-xl bg-[#A3F7D2] text-[#151515] hover:bg-[#82E8BC] font-mono font-semibold uppercase text-[14.5px] transition-colors duration-200"
            >
              <span>Book a Strategy Call</span>

              <span className="w-8 h-8 rounded-md bg-[#151515]/5 group-hover:bg-[#151515]/10 text-[#151515] flex items-center justify-center transition-colors duration-200">
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </motion.a>

            {/* SECONDARY BUTTON */}
            <motion.a
              href="#work"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/25 text-white hover:bg-white hover:text-[#151515] hover:border-white font-mono font-semibold uppercase text-[14.5px] transition-colors duration-200"
            >
              Explore Case Studies
            </motion.a>

          </motion.div>

          {/* SEO SERVICE HIGHLIGHTS */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.3,
              ease: smoothEase,
            }}
            className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-3"
          >

            {[
              "Technical SEO",
              "Local SEO",
              "AI Search Visibility",
              "Content Strategy",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-[13px] sm:text-[14px] text-white/80"
              >
                <CheckCircle2 className="w-4 h-4 text-[#A3F7D2] shrink-0" />

                <span>{item}</span>
              </div>
            ))}

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Hero;

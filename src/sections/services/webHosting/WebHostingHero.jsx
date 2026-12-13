
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const features = [
  "Fast Website Performance",
  "Secure Hosting Environment",
  "Regular Website Backups",
  "Ongoing Technical Support",
];

const WebHostingHero = () => {
  const reducedMotion = useReducedMotion();

  const getTransition = (delay = 0, duration = 0.7) => ({
    duration: reducedMotion ? 0 : duration,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="web-hosting-hero"
      style={{
        fontFamily: '"Inter", sans-serif',
        backgroundColor: "#FFFFFF",
        marginTop: 0,
      }}
      className="relative flex items-center overflow-hidden w-full bg-white pt-12 sm:pt-14 lg:pt-16 pb-14 sm:pb-16 lg:pb-20 border-b border-[#E5E5E5]"
    >
      <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* LEFT SIDE — HERO CONTENT */}
          <div className="lg:col-span-7 w-full min-w-0 space-y-6">

            {/* SECTION LABEL */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={getTransition()}
              className="flex items-center gap-3"
            >
              <span className="w-9 h-[3px] shrink-0 bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#287A58]">
                MANAGED WEB HOSTING & INFRASTRUCTURE
              </p>
            </motion.div>

            {/* MAIN HEADING */}
            <motion.h1
              style={headingFont}
              initial={reducedMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getTransition(0.05, 0.8)}
              className="font-medium text-[40px] sm:text-[52px] lg:text-[58px] xl:text-[62px] leading-[1.13] tracking-[-0.035em] text-[#151515]"
            >
              Managed Web Hosting

              <span className="block mt-1 text-[#287A58]">
                Built for Your Business.
              </span>
            </motion.h1>

            {/* HERO DESCRIPTION */}
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getTransition(0.15)}
              className="max-w-[620px] text-[17px] sm:text-[18px] lg:text-[19px] font-normal leading-[1.8] text-[#626262]"
            >
              Give your website a reliable foundation with
              professionally managed hosting services.
              Operation Technology combines performance
              monitoring, proactive maintenance, security
              measures, regular backups, and technical
              support to keep your website running smoothly
              while you focus on growing your business.
            </motion.p>

            {/* HOSTING SERVICE HIGHLIGHTS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 py-6 border-y border-[#E5E5E5] max-w-[620px]">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={
                    reducedMotion
                      ? false
                      : {
                          opacity: 0,
                          x: index % 2 === 0 ? -20 : 20,
                        }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={getTransition(0.22 + index * 0.07, 0.6)}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    strokeWidth={1.9}
                    className="w-5 h-5 mt-0.5 shrink-0 text-[#287A58]"
                  />

                  <span className="text-[15px] sm:text-[16px] font-medium leading-relaxed text-[#444444]">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* ACTION BUTTONS */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getTransition(0.4)}
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 pt-2"
            >
              {/* PRIMARY BUTTON */}
              <motion.a
                href="#contact"
                whileHover={{ y: reducedMotion ? 0 : -3 }}
                whileTap={{ scale: reducedMotion ? 1 : 0.98 }}
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm sm:text-base font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
              >
                Start Your Project

                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.8}
                  className="w-5 h-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                />
              </motion.a>

              {/* SECONDARY BUTTON */}
              <motion.div
                whileHover={{ y: reducedMotion ? 0 : -3 }}
                whileTap={{ scale: reducedMotion ? 1 : 0.98 }}
              >
                <Link
                  to="/our-work"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: reducedMotion ? "auto" : "smooth",
                    })
                  }
                  className="group w-full inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-[#DCDCDC] bg-white hover:bg-[#F3FCF7] hover:border-[#A3F7D2] text-[#252525] text-sm sm:text-base font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
                >
                  View Our Work

                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.8}
                    className="w-4 h-4 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT SIDE — WEB HOSTING VISUAL */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getTransition(0.15, 0.85)}
            className="lg:col-span-5 w-full min-w-0"
          >
            <div className="relative max-w-[510px] mx-auto">

              {/* MAIN IMAGE FRAME */}
              <div
                tabIndex={0}
                className="group relative isolate w-full min-h-[390px] sm:min-h-[460px] lg:min-h-[510px] flex flex-col justify-end overflow-hidden rounded-[22px] bg-[#17231D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
              >

                {/* NEW MANAGED WEB HOSTING IMAGE */}
                <img
                  src="https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=1400"
                  alt="Technical engineer managing server infrastructure using a laptop in a data center"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(event) => {
                    const image = event.currentTarget;

                    if (image.dataset.fallback) return;

                    image.dataset.fallback = "true";
                    image.src =
                      "https://images.pexels.com/photos/1181341/pexels-photo-1181341.jpeg?auto=compress&cs=tinysrgb&w=1400";

                    image.alt =
                      "Hosting engineer working on a laptop in a server room";
                  }}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                />

                {/* SUBTLE BOTTOM GRADIENT */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101914]/90 via-transparent to-transparent pointer-events-none"
                />

                {/* BOTTOM IMAGE CONTENT */}
                <div className="relative z-10 mt-auto px-6 pt-16 pb-7 sm:px-8 sm:pt-20 sm:pb-8 bg-gradient-to-t from-[#101914]/95 via-[#101914]/70 to-transparent">

                  {/* CATEGORY — ALWAYS VISIBLE */}
                  <p className="mb-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#A3F7D2]">
                    MANAGED WEB HOSTING / 01
                  </p>

                  {/* IMAGE HEADING — ALWAYS VISIBLE */}
                  <h2
                    style={headingFont}
                    className="font-medium text-[29px] sm:text-[34px] lg:text-[36px] xl:text-[38px] leading-[1.2] tracking-tight text-white"
                  >
                    Reliable Infrastructure.

                    <span className="block">
                      Better Website Performance.
                    </span>
                  </h2>

                  {/* SMOOTH HOVER CONTENT REVEAL */}
                  <div
                    className="
                      grid grid-rows-[1fr] opacity-100
                      lg:[@media(hover:hover)]:grid-rows-[0fr]
                      lg:[@media(hover:hover)]:opacity-0
                      lg:[@media(hover:hover)]:group-hover:grid-rows-[1fr]
                      lg:[@media(hover:hover)]:group-hover:opacity-100
                      lg:group-focus-within:grid-rows-[1fr]
                      lg:group-focus-within:opacity-100
                      transition-[grid-template-rows,opacity]
                      duration-500 ease-out
                      motion-reduce:transition-none
                    "
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="pt-4">

                        <p className="text-[15px] sm:text-[16px] text-white/90 leading-[1.75]">
                          From server monitoring and website
                          backups to security management
                          and migration assistance, we manage
                          the technical foundation that supports
                          your website and business operations.
                        </p>

                        <div
                          aria-hidden="true"
                          className="mt-5 w-12 h-[2px] bg-[#A3F7D2] group-hover:w-20 transition-all duration-500 motion-reduce:transition-none"
                        />

                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WebHostingHero;

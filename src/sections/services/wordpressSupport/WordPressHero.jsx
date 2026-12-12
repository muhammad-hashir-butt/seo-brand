
import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  RefreshCw,
  Activity,
  Database,
  Settings,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const highlights = [
  { label: "Ongoing Website Support", fromX: -25 },
  { label: "Security & Daily Backups", fromX: 25 },
  { label: "Core & Plugin Updates", fromX: -25 },
  { label: "Performance Monitoring", fromX: 25 },
];

const WordPressHero = () => {
  const navigate = useNavigate();

  return (
    <section
      style={{
        paddingTop: "136px",
        paddingBottom: "88px",
        minHeight: "82vh",
      }}
      className="relative flex items-center overflow-hidden bg-white border-b border-[#e5e5e5]"
    >
      {/* BACKGROUND EFFECTS */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[550px] h-[550px] rounded-full bg-[#A3F7D2]/15 blur-[110px] pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#A3F7D2]/10 blur-[100px] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 space-y-6">

            {/* EYEBROW */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
              className="flex items-center gap-3"
            >
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <span className="text-sm font-bold uppercase tracking-[0.16em] text-[#287A58]">
                WORDPRESS CARE & SUPPORT
              </span>
            </motion.div>

            {/* MAIN HEADING */}
            <h1 className="font-serif text-[42px] sm:text-[54px] lg:text-[65px] xl:text-[70px] font-medium leading-[1.1] tracking-[-0.035em] text-[#151515]">

              <motion.span
                initial={{ opacity: 0, x: -45 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, ease: smoothEase }}
                className="block"
              >
                WordPress Website
              </motion.span>

              <motion.span
                initial={{ opacity: 0, x: 45 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.85,
                  delay: 0.12,
                  ease: smoothEase,
                }}
                className="block mt-1 text-[#287A58]"
              >
                Maintenance & Support
              </motion.span>

              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.22,
                  ease: smoothEase,
                }}
                className="block mt-1"
              >
                Services
              </motion.span>

            </h1>

            {/* DESCRIPTION */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: smoothEase,
              }}
              className="text-base sm:text-lg lg:text-[19px] font-normal text-[#555555] max-w-[610px] leading-[1.85]"
            >
              Your website needs more than an occasional update. Our
              WordPress maintenance services help keep your site secure,
              fast, and running smoothly through regular updates,
              reliable backups, security checks, and ongoing technical
              support.
            </motion.p>

            {/* SERVICE HIGHLIGHTS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-4 max-w-[590px] pt-2">

              {highlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: item.fromX }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.35 + idx * 0.08,
                    ease: smoothEase,
                  }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#287A58] shrink-0"
                    strokeWidth={2}
                  />

                  <span className="text-base sm:text-[17px] font-medium text-[#333333]">
                    {item.label}
                  </span>
                </motion.div>
              ))}

            </div>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap items-center gap-4 pt-4">

              <motion.button
                type="button"
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.6,
                  ease: smoothEase,
                }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  navigate("/our-work");
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-lg bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm sm:text-base font-semibold transition-colors duration-200 cursor-pointer group"
              >
                View Our Work

                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>

              <motion.a
                href="#contact"
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.65,
                  ease: smoothEase,
                }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg border border-[#B8DCCB] bg-white hover:bg-[#F2FCF7] hover:border-[#82E8BC] text-[#151515] text-sm sm:text-base font-semibold transition-all duration-200"
              >
                Start Your Project

                <ArrowRight className="w-4 h-4" />
              </motion.a>

            </div>

          </div>

          {/* RIGHT COLUMN: IMAGE SHOWCASE */}
          <div className="lg:col-span-5 relative flex items-center justify-center">

            <div className="relative w-full max-w-[490px] px-3 py-5 sm:px-5">

              {/* TOP MINT CIRCLE */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.9,
                  delay: 0.2,
                  ease: smoothEase,
                }}
                className="absolute -top-3 -right-1 sm:right-0 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#A3F7D2]/60 z-0"
              />

              {/* BOTTOM MINT CIRCLE */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.9,
                  delay: 0.3,
                  ease: smoothEase,
                }}
                className="absolute -bottom-3 -left-1 sm:left-0 w-24 h-24 sm:w-32 sm:h-32 rounded-full border-[12px] border-[#A3F7D2]/45 z-0"
              />

              {/* MAIN IMAGE CARD */}
              <motion.div
                initial={{ opacity: 0, x: 65, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{
                  duration: 0.9,
                  delay: 0.15,
                  ease: smoothEase,
                }}
                className="relative z-10 group isolate overflow-hidden rounded-2xl h-[440px] sm:h-[460px] lg:h-[470px] border border-[#e5e5e5] bg-[#101814] shadow-[0_25px_60px_rgba(0,0,0,0.12)] cursor-pointer"
              >

                {/* WORDPRESS MAINTENANCE IMAGE */}
                <img
                  src="https://koala.sh/api/image/v2-9ur0r-ydmj6.jpg?dream=&height=832&width=1216"
                  alt="WordPress website maintenance and management dashboard"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101814]/90 via-[#101814]/10 to-[#101814]/10 pointer-events-none" />

                {/* TOP CATEGORY */}
                <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between gap-3">

                  <span className="inline-flex items-center px-3 py-2 rounded-md bg-white/95 text-[#252525] text-[10px] sm:text-xs font-bold tracking-wider">
                    WORDPRESS MAINTENANCE
                  </span>

                  <span className="w-11 h-11 rounded-full bg-[#A3F7D2] flex items-center justify-center shrink-0 shadow-lg transition-transform duration-300 group-hover:rotate-12">
                    <ShieldCheck className="w-5 h-5 text-[#151515]" />
                  </span>

                </div>

                {/* BOTTOM CONTENT PANEL */}
                <div className="absolute bottom-0 left-0 right-0 z-20 p-5 sm:p-7 bg-gradient-to-t from-[#101814] via-[#101814]/95 to-[#101814]/85">

                  {/* CATEGORY LABEL */}
                  <p className="text-[#A3F7D2] text-xs sm:text-sm font-bold tracking-[0.16em] mb-3">
                    01 / WEBSITE CARE
                  </p>

                  {/* HEADING: ALWAYS VISIBLE */}
                  <h3 className="font-serif text-[25px] sm:text-[28px] lg:text-[30px] font-semibold text-white leading-[1.2] max-w-[410px]">
                    Keep Your Website Secure & Updated
                  </h3>

                  {/* HIDDEN CONTENT: REVEALS ON HOVER */}
                  <div
                    className="
                      overflow-hidden
                      max-h-0
                      opacity-0
                      translate-y-6
                      mt-0
                      md:group-hover:max-h-[240px]
                      md:group-hover:opacity-100
                      md:group-hover:translate-y-0
                      md:group-hover:mt-4
                      transition-all duration-500 ease-out

                      max-md:max-h-[240px]
                      max-md:opacity-100
                      max-md:translate-y-0
                      max-md:mt-4
                    "
                  >

                    {/* DESCRIPTION */}
                    <p className="text-sm sm:text-[15px] text-white/85 leading-[1.75]">
                      Regular WordPress updates, reliable backups,
                      security monitoring, and performance checks
                      help protect your website and keep it working
                      as expected.
                    </p>

                    {/* SERVICE FEATURES */}
                    <div className="flex flex-wrap gap-x-5 gap-y-3 mt-5">

                      <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
                        <RefreshCw className="w-4 h-4 text-[#A3F7D2] shrink-0" />
                        Updates
                      </div>

                      <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
                        <Database className="w-4 h-4 text-[#A3F7D2] shrink-0" />
                        Backups
                      </div>

                      <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
                        <Activity className="w-4 h-4 text-[#A3F7D2] shrink-0" />
                        Monitoring
                      </div>

                      <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
                        <Settings className="w-4 h-4 text-[#A3F7D2] shrink-0" />
                        Maintenance
                      </div>

                    </div>

                    {/* ACCENT LINE */}
                    <div className="mt-5 h-[2px] w-12 bg-[#A3F7D2] transition-all duration-500 md:group-hover:w-24" />

                  </div>

                </div>

              </motion.div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default WordPressHero;


import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const featuredProjects = [
  {
    number: "01",
    client: "Delmar CPA & Tax Advisory",
    category: "Commercial & Local SEO",
    headline: "+310% Organic Consultation Leads",
    summary:
      "Improved commercial tax-planning pages, implemented structured data, and strengthened local search visibility to connect the business with customers searching for professional tax and accounting services.",
    image:
      "https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Accounting professionals working on financial documents",
    metrics: [
      { label: "Organic Traffic", value: "+310%" },
      { label: "Top-3 Keywords", value: "24 Terms" },
      { label: "Map Pack Rank", value: "#1 Local" },
    ],
  },
  {
    number: "02",
    client: "MedCore Specialty Clinics",
    category: "Multi-Location & Technical SEO",
    headline: "#1 Map Pack Across 6 Regional Cities",
    summary:
      "Improved website performance, developed location-specific clinic pages, and strengthened local search optimization to help patients discover relevant healthcare services.",
    image:
      "https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Healthcare professionals in a modern clinical environment",
    metrics: [
      { label: "Patient Bookings", value: "+190%" },
      { label: "Page Speed", value: "98 / 100" },
      { label: "Cities Ranked #1", value: "6 Markets" },
    ],
  },
  {
    number: "03",
    client: "Northstar Cloud SaaS",
    category: "B2B Content & AI Visibility",
    headline: "+410% Organic Demo Requests",
    summary:
      "Developed buyer-focused software comparison pages, improved technical SEO, and strengthened website authority through relevant editorial links and informative content.",
    image:
      "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Technology professionals working on software solutions",
    metrics: [
      { label: "Demo Signups", value: "+410%" },
      { label: "Page-1 Keywords", value: "65+ Terms" },
      { label: "Search ROI", value: "4.8x" },
    ],
  },
];

const SeoFeaturedProjects = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const activeProject = featuredProjects[activeIdx];

  return (
    <section
      id="seo-featured-projects"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E5E5E5]"
      style={{
        fontFamily: '"Inter", sans-serif',
      }}
    >

      {/* SUBTLE MINT BACKGROUND ACCENT */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[450px] h-[450px] rounded-full bg-[#A3F7D2]/15 blur-[130px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-end mb-12 lg:mb-14">

          {/* LEFT HEADING */}
          <motion.div
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : -35,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              ease: smoothEase,
            }}
            className="lg:col-span-7"
          >

            <div className="flex items-center gap-3 mb-5">

              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
                FEATURED SEO PROJECTS
              </p>

            </div>

            <h2
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
              }}
              className="text-[38px] sm:text-[48px] lg:text-[58px] font-medium leading-[1.12] tracking-[-0.035em] text-[#151515]"
            >
              Better Search Visibility.

              <span className="block mt-1 text-[#287A58]">
                Real Business Opportunities.
              </span>
            </h2>

          </motion.div>

          {/* RIGHT DESCRIPTION */}
          <motion.div
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : 35,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 0.1,
              ease: smoothEase,
            }}
            className="lg:col-span-5"
          >

            <p className="text-[17px] sm:text-[18px] text-[#555555] leading-[1.85]">
              Explore how targeted SEO strategies help businesses
              across different industries improve their search
              visibility, reach potential customers, and create
              more opportunities for enquiries and sales.
            </p>

            <button
              type="button"
              onClick={() => {
                navigate("/our-work");
                window.scrollTo({
                  top: 0,
                  behavior: reducedMotion ? "auto" : "smooth",
                });
              }}
              className="mt-5 inline-flex items-center gap-2 text-[16px] font-semibold text-[#287A58] hover:text-[#151515] transition-colors duration-200 cursor-pointer group"
            >
              View All Case Studies

              <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />

            </button>

          </motion.div>

        </div>

        {/* INTERACTIVE PROJECT SHOWCASE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* LEFT COLUMN: PROJECT SELECTOR */}
          <div className="lg:col-span-5 w-full space-y-4">

            {featuredProjects.map((project, idx) => {
              const isSelected = idx === activeIdx;

              return (
                <motion.button
                  key={project.number}
                  type="button"
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                    x: reducedMotion ? 0 : -30,
                  }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.6,
                    delay: reducedMotion ? 0 : idx * 0.08,
                    ease: smoothEase,
                  }}
                  whileHover={{
                    x: reducedMotion ? 0 : 5,
                  }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`
                    group relative w-full text-left
                    overflow-hidden rounded-2xl border
                    p-5 sm:p-7 cursor-pointer
                    transition-colors duration-300
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#287A58]
                    ${
                      isSelected
                        ? "bg-[#F0FCF6] border-[#A3F7D2] shadow-[0_8px_25px_rgba(40,122,88,0.06)]"
                        : "bg-white border-[#E5E5E5] hover:border-[#A3F7D2]"
                    }
                  `}
                >

                  {/* ACTIVE MINT INDICATOR */}
                  {isSelected && (
                    <motion.span
                      layoutId="seo-featured-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute top-0 bottom-0 left-0 w-[4px] bg-[#287A58]"
                    />
                  )}

                  <div className="flex items-start justify-between gap-4">

                    <div className="min-w-0">

                      {/* CATEGORY AND NUMBER */}
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">

                        <span className="text-sm font-bold tracking-widest text-[#287A58]">
                          {project.number}
                        </span>

                        <span className="w-1 h-1 rounded-full bg-[#B5B5B5]" />

                        <span className="text-[12px] sm:text-[13px] font-medium text-[#777777]">
                          {project.category}
                        </span>

                      </div>

                      {/* CLIENT NAME */}
                      <h3
                        style={{
                          fontFamily: '"Playfair Display", Georgia, serif',
                        }}
                        className="text-[22px] sm:text-[25px] font-medium leading-[1.3] text-[#151515]"
                      >
                        {project.client}
                      </h3>

                      {/* PROJECT RESULT */}
                      <p className="mt-3 text-[15px] sm:text-[17px] font-semibold text-[#287A58] leading-relaxed">
                        {project.headline}
                      </p>

                    </div>

                    {/* ARROW ICON */}
                    <span
                      className={`
                        w-10 h-10 sm:w-11 sm:h-11
                        rounded-full shrink-0
                        flex items-center justify-center
                        transition-colors duration-300
                        ${
                          isSelected
                            ? "bg-[#A3F7D2] text-[#151515]"
                            : "bg-[#F5F5F5] text-[#666666]"
                        }
                      `}
                    >

                      <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />

                    </span>

                  </div>

                </motion.button>
              );
            })}

          </div>

          {/* RIGHT COLUMN: LIVE PROJECT PREVIEW */}
          <motion.div
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : 35,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reducedMotion ? 0 : 0.75,
              ease: smoothEase,
            }}
            className="lg:col-span-7 w-full min-w-0"
          >

            <div className="relative rounded-[22px] overflow-hidden border border-[#E5E5E5] bg-white shadow-[0_15px_45px_rgba(0,0,0,0.07)]">

              <AnimatePresence mode="wait" initial={false}>

                <motion.div
                  key={activeProject.number}
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                    y: reducedMotion ? 0 : 12,
                  }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    y: reducedMotion ? 0 : -12,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.3,
                    ease: smoothEase,
                  }}
                >

                  {/* PROJECT IMAGE */}
                  <div className="relative h-[260px] sm:h-[320px] lg:h-[350px] w-full overflow-hidden bg-[#101814] group">

                    <img
                      src={activeProject.image}
                      alt={activeProject.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* IMAGE OVERLAY */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#101814]/85 via-[#101814]/10 to-transparent"
                    />

                    {/* TOP CATEGORY */}
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-3">

                      <span className="px-4 py-2.5 rounded-lg bg-white/95 backdrop-blur-sm text-[#151515] text-xs sm:text-sm font-semibold">
                        {activeProject.category}
                      </span>

                      <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full bg-[#A3F7D2] flex items-center justify-center">

                        <TrendingUp className="w-5 h-5 text-[#151515]" />

                      </div>

                    </div>

                    {/* BOTTOM IMAGE CONTENT */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">

                      <p className="text-xs sm:text-sm font-bold tracking-[0.16em] text-[#A3F7D2] mb-3">
                        FEATURED PROJECT / {activeProject.number}
                      </p>

                      <h3
                        style={{
                          fontFamily: '"Playfair Display", Georgia, serif',
                        }}
                        className="text-[27px] sm:text-[34px] lg:text-[38px] font-medium text-white leading-[1.2]"
                      >
                        {activeProject.client}
                      </h3>

                    </div>

                  </div>

                  {/* PROJECT DETAILS */}
                  <div className="p-5 sm:p-7 lg:p-8">

                    <div className="flex items-start gap-3">

                      <CheckCircle2 className="w-5 h-5 text-[#287A58] shrink-0 mt-1" />

                      <p className="text-[15px] sm:text-[17px] text-[#555555] leading-[1.85]">
                        {activeProject.summary}
                      </p>

                    </div>

                    {/* PROJECT METRICS */}
                    <div className="mt-6 pt-6 border-t border-[#E5E5E5] grid grid-cols-1 sm:grid-cols-3 gap-3">

                      {activeProject.metrics.map((metric) => (

                        <div
                          key={metric.label}
                          className="rounded-xl bg-[#F1FBF6] border border-[#E0F0E7] px-4 py-5 text-center"
                        >

                          <div className="text-[24px] sm:text-[26px] lg:text-[29px] font-semibold text-[#287A58] tracking-tight">
                            {metric.value}
                          </div>

                          <p className="mt-2 text-[13px] sm:text-[14px] font-medium text-[#555555] leading-relaxed">
                            {metric.label}
                          </p>

                        </div>

                      ))}

                    </div>

                  </div>

                </motion.div>

              </AnimatePresence>

            </div>

          </motion.div>

        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 20,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reducedMotion ? 0 : 0.6,
            ease: smoothEase,
          }}
          className="mt-12 lg:mt-14 pt-8 border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >

          <div>

            <h3
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
              }}
              className="text-[26px] sm:text-[30px] font-medium text-[#151515]"
            >
              Ready to Improve Your Search Performance?
            </h3>

            <p className="mt-2 text-[16px] sm:text-[17px] text-[#666666] leading-relaxed">
              Let's build an SEO strategy around your business goals.
            </p>

          </div>

          <a
            href="#contact"
            className="shrink-0 inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm sm:text-base font-semibold transition-colors duration-300 group"
          >

            Start Your SEO Campaign

            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />

          </a>

        </motion.div>

      </div>

    </section>
  );
};

export default SeoFeaturedProjects;

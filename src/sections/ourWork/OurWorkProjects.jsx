
import React, { useEffect, useRef, useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  X,
  Globe,
  Check,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const filterCategories = [
  "All Work",
  "Search Engine Optimization",
  "AI SEO Services",
  "Local SEO",
  "Technical SEO",
  "Web Analytics Services",
  "Content Writing",
  "Google Ads & PPC Management",
  "WordPress Support & Maintenance",
  "Web Hosting",
];

const projects = [
  {
    id: 1,
    title: "Delmar CPA & Tax Advisory",
    industry: "Accounting Firm",
    services: [
      "Search Engine Optimization",
      "AI SEO Services",
      "Local SEO",
    ],
    resultMetric: "+310% Organic Leads",
    previewTheme: "dark",
    domain: "delmarcpa.com",
    previewHeadline:
      "Small Business Accounting & Proactive Tax Planning",
    previewTag: "90+ Five-Star Google Reviews",
    challenge:
      "Invisible for high-value Chicago tax planning queries and losing commercial consultations to national firms.",
    solution:
      "Built dedicated tax-strategy landing pages, structured FAQ schema for AI Overviews, and optimized their Google Business Profile.",
    outcomes: [
      "+310% increase in qualified organic consultation requests",
      "Ranked #1 in local Map Pack for 14 commercial keywords",
      "Cited in ChatGPT & Google AI Overviews for CPA searches",
    ],
  },
  {
    id: 2,
    title: "ClaryTax Advisory Group",
    industry: "Tax Strategy Firm",
    services: [
      "Search Engine Optimization",
      "Content Writing",
    ],
    resultMetric: "4.8x Search ROI",
    previewTheme: "white",
    domain: "clarytaxplan.com",
    previewHeadline:
      "Tax Strategy That Pays For Itself Literally",
    previewTag: "Top 3% Wealth Advisory",
    challenge:
      "Low-converting service pages with thin copy and zero authority content targeting business owners.",
    solution:
      "Crafted long-form conversion-focused SEO guides and restructured internal linking across core tax service hubs.",
    outcomes: [
      "4.8x return on organic search investment in 6 months",
      "28 high-intent tax keywords moved to page one",
      "42% higher visitor-to-call conversion rate",
    ],
  },
  {
    id: 3,
    title: "Apex Industrial OEM",
    industry: "Manufacturing & B2B",
    services: [
      "Technical SEO",
      "Web Analytics Services",
    ],
    resultMetric: "+245% B2B Quotes",
    previewTheme: "dark",
    domain: "apexindustrial.io",
    previewHeadline:
      "Engineering & Product Manufacturing for OEMs",
    previewTag: "ISO Certified Global Supplier",
    challenge:
      "Over 4,000 product spec pages suffered from duplicate indexing, slow load speeds, and broken attribution tracking.",
    solution:
      "Executed a complete crawl-budget cleanup, canonical architecture, and end-to-end GA4 call/RFQ tracking.",
    outcomes: [
      "+245% growth in qualified manufacturing RFQ submissions",
      "Core Web Vitals score improved from 46 to 98/100",
      "100% visibility into keyword-to-quote revenue",
    ],
  },
  {
    id: 4,
    title: "MedCore Specialty Clinics",
    industry: "Healthcare & Medical",
    services: [
      "Local SEO",
      "AI SEO Services",
      "WordPress Support & Maintenance",
    ],
    resultMetric: "#1 Across 6 Cities",
    previewTheme: "white",
    domain: "medcoreclinics.com",
    previewHeadline:
      "Specialty Healthcare Intelligence & Patient Care",
    previewTag: "6 Verified Clinic Locations",
    challenge:
      "Multi-location WordPress site faced recurring plugin conflicts, slow booking pages, and weak local map rankings.",
    solution:
      "Stabilized WordPress performance, launched geo-targeted clinic pages, and built entity authority for AI medical queries.",
    outcomes: [
      "Ranked Top 3 in Google Maps across all 6 regional clinics",
      "99.98% uptime with weekly managed security updates",
      "+190% monthly online patient appointment bookings",
    ],
  },
  {
    id: 5,
    title: "Hayes & Mercer Law",
    industry: "Law Firm & Legal",
    services: [
      "Google Ads & PPC Management",
      "Local SEO",
    ],
    resultMetric: "-38% Cost Per Lead",
    previewTheme: "dark",
    domain: "hayeslegalgroup.com",
    previewHeadline:
      "Strategic Corporate & Commercial Litigation",
    previewTag: "Award-Winning Trial Counsel",
    challenge:
      "Paying $180+ per click on broad Google Ads keywords while organic local listings lagged on page two.",
    solution:
      "Rebuilt exact-match PPC campaigns with high-converting landing pages while scaling local review velocity.",
    outcomes: [
      "Reduced cost per qualified legal consultation by 38%",
      "Doubled Google Maps call volume within 90 days",
      "Captured 19 page-one practice-area rankings",
    ],
  },
  {
    id: 6,
    title: "Northstar Cloud SaaS",
    industry: "B2B SaaS Platform",
    services: [
      "Content Writing",
      "Technical SEO",
      "AI SEO Services",
    ],
    resultMetric: "+410% Demo Signups",
    previewTheme: "white",
    domain: "northstarcloud.ai",
    previewHeadline:
      "Automated Workflow Infrastructure for Teams",
    previewTag: "Trusted by 2,000+ Enterprises",
    challenge:
      "Zero organic visibility for comparison and solution-led searches where software buyers evaluate vendors.",
    solution:
      "Built programmatic comparison hubs, technical schema, and LLM-ready product documentation.",
    outcomes: [
      "+410% organic demo signups in 8 months",
      "Featured as a top cited tool in Perplexity & ChatGPT",
      "65+ commercial software keywords in Top 3 positions",
    ],
  },
  {
    id: 7,
    title: "Vanguard Home Services",
    industry: "HVAC & Contractors",
    services: [
      "Local SEO",
      "Google Ads & PPC Management",
    ],
    resultMetric: "320+ Monthly Calls",
    previewTheme: "dark",
    domain: "vanguardhvac.com",
    previewHeadline:
      "24/7 Emergency HVAC & Comfort Specialists",
    previewTag: "Google Guaranteed Provider",
    challenge:
      "Seasonal revenue swings and inconsistent call volume across expanding suburban service territories.",
    solution:
      "Combined Google Local Services Ads management with dedicated city service pages and automated review requests.",
    outcomes: [
      "Generated 320+ tracked inbound service calls per month",
      "4.9-star average across 450+ verified local reviews",
      "Year-round booked dispatch schedule",
    ],
  },
  {
    id: 8,
    title: "LuxeGear Outdoor Co.",
    industry: "eCommerce Store",
    services: [
      "Web Analytics Services",
      "WordPress Support & Maintenance",
      "Web Hosting",
    ],
    resultMetric: "0.6s Page Load",
    previewTheme: "white",
    domain: "luxegear.shop",
    previewHeadline:
      "Performance Gear Engineered for Expedition",
    previewTag: "High-Traffic WooCommerce Store",
    challenge:
      "Heavy server response times during seasonal sales caused checkout drop-offs and lost organic rankings.",
    solution:
      "Migrated to managed high-speed NVMe cloud hosting, optimized WooCommerce queries, and deployed enhanced eCommerce tracking.",
    outcomes: [
      "Reduced server TTFB to 110ms and full page load to 0.6s",
      "+54% mobile checkout conversion rate",
      "Zero downtime across Black Friday traffic spikes",
    ],
  },
  {
    id: 9,
    title: "BrightPath Academy",
    industry: "Education & Training",
    services: [
      "Web Hosting",
      "Technical SEO",
      "Search Engine Optimization",
    ],
    resultMetric: "+275% Enrollments",
    previewTheme: "dark",
    domain: "brightpathedu.org",
    previewHeadline:
      "Accredited Career Programs Built for Growth",
    previewTag: "Nationwide Online Enrollment",
    challenge:
      "Legacy shared hosting and poor mobile speed dragged down organic rankings across all course pages.",
    solution:
      "Upgraded to edge-cached cloud hosting, refactored course schema, and streamlined student enrollment funnels.",
    outcomes: [
      "+275% organic student enrollment inquiries",
      "99/100 mobile performance score",
      "Top 3 rankings across 40+ career certification terms",
    ],
  },
];

/* =====================================
   PROJECT CARD COMPONENT
===================================== */

const ProjectCard = ({
  project,
  index,
  onOpen,
  reducedMotion,
}) => {
  const isWhitePreview =
    project.previewTheme === "white";

  return (
    <motion.article
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              x: index % 2 === 0 ? -65 : 65,
              y: 15,
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.9,
        delay: reducedMotion
          ? 0
          : (index % 2) * 0.12,
        ease: smoothEase,
      }}
      className="
        group relative min-w-0
        flex flex-col
        rounded-[12px]
        border border-[#E4E9E5]
        bg-white
        overflow-hidden
        transition-colors duration-500
        hover:border-[#A3F7D2]
      "
    >
      {/* Website Showcase */}

      <div
        className="
          relative overflow-hidden
          bg-[#F2F7F4]
          px-5 pt-5
          sm:px-7 sm:pt-7
          lg:px-9 lg:pt-8
        "
      >
        {/* Subtle Background Lighting */}

        <div
          aria-hidden="true"
          className="
            absolute inset-0
            pointer-events-none
          "
          style={{
            background: `
              radial-gradient(
                ellipse at 80% 0%,
                rgba(163, 247, 210, 0.30),
                transparent 65%
              )
            `,
          }}
        />

        {/* Industry & Results */}

        <div
          className="
            relative z-10
            flex flex-wrap items-center
            justify-between
            gap-x-4 gap-y-2
            mb-6
          "
        >
          <span
            className="
              text-[13px]
              sm:text-[14px]
              font-medium
              text-[#626B65]
            "
          >
            {project.industry}
          </span>

          <span
            className="
              text-[14px]
              sm:text-[15px]
              font-semibold
              tracking-[-0.02em]
              text-[#287A58]
            "
          >
            {project.resultMetric}
          </span>
        </div>

        {/* Browser Window */}

        <div
          className={`
            relative z-10
            flex flex-col
            min-h-[250px]
            sm:min-h-[290px]
            rounded-t-[8px]
            border border-b-0
            overflow-hidden
            shadow-[0_15px_50px_rgba(0,0,0,0.28)]
            transition-transform duration-700
            ease-out
            motion-safe:group-hover:-translate-y-2
            ${
              isWhitePreview
                ? "bg-[#F5F6F8] border-white/20 text-[#121B29]"
                : "bg-[#151D18] border-white/10 text-white"
            }
          `}
        >
          {/* Browser Toolbar */}

          <div
            className={`
              flex items-center
              justify-between
              gap-3 px-3 sm:px-4
              py-3 border-b
              ${
                isWhitePreview
                  ? "bg-[#EAF3ED] border-black/[0.07]"
                  : "bg-[#17211C] border-white/[0.07]"
              }
            `}
          >
            {/* Window Controls */}

            <div className="flex shrink-0 items-center gap-[5px]">
              <span className="h-[7px] w-[7px] rounded-full bg-[#E57B76]" />

              <span className="h-[7px] w-[7px] rounded-full bg-[#E4BE6A]" />

              <span className="h-[7px] w-[7px] rounded-full bg-[#73B893]" />
            </div>

            {/* Address Bar */}

            <div
              className={`
                flex items-center
                justify-center
                gap-2
                min-w-0
                w-[65%]
                px-3 py-[6px]
                rounded-[4px]
                text-[10px]
                sm:text-[11px]
                ${
                  isWhitePreview
                    ? "bg-white/80 text-[#68736C]"
                    : "bg-[#26332B] text-[#D5DED7]"
                }
              `}
            >
              <Globe
                size={11}
                className="shrink-0 opacity-70"
              />

              <span className="truncate">
                {project.domain}
              </span>
            </div>

            <span className="w-6 shrink-0" />
          </div>

          {/* Website Preview */}

          <div
            className="
              relative flex flex-1
              flex-col justify-center
              overflow-hidden
              p-5 sm:p-7 lg:p-8
            "
          >
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.title} website preview`}
                loading="lazy"
                decoding="async"
                className="
                  absolute inset-0
                  w-full h-full
                  object-cover object-top
                  transition-transform
                  duration-700
                  motion-safe:group-hover:scale-[1.04]
                "
              />
            ) : (
              <>
                {/* Preview Background */}

                <div
                  aria-hidden="true"
                  className="
                    absolute top-0 right-0
                    h-full w-[55%]
                    pointer-events-none
                  "
                  style={{
                    background: isWhitePreview
                      ? `
                        radial-gradient(
                          ellipse at 100% 20%,
                          rgba(163, 247, 210, 0.20),
                          transparent 75%
                        )
                      `
                      : `
                        radial-gradient(
                          ellipse at 100% 20%,
                          rgba(163, 247, 210, 0.13),
                          transparent 75%
                        )
                      `,
                  }}
                />

                <div className="relative z-10">
                  <p
                    className={`
                      mb-4
                      text-[10px]
                      sm:text-[11px]
                      font-medium
                      ${
                        isWhitePreview
                          ? "text-[#547264]"
                          : "text-[#A3F7D2]"
                      }
                    `}
                  >
                    {project.previewTag}
                  </p>

                  <p
                    className={`
                      max-w-[370px]
                      text-[23px]
                      sm:text-[28px]
                      xl:text-[33px]
                      font-semibold
                      leading-[1.18]
                      tracking-[-0.04em]
                      ${
                        isWhitePreview
                          ? "text-[#151515]"
                          : "text-[#F1F4FA]"
                      }
                    `}
                  >
                    {project.previewHeadline}
                  </p>

                  <div
                    className={`
                      mt-6 h-px w-12
                      ${
                        isWhitePreview
                          ? "bg-[#83DDB6]"
                          : "bg-[#A3F7D2]"
                      }
                    `}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Project Information */}

      <div
        className="
          flex flex-1 flex-col
          justify-between
          border-t border-[#E5E9E6]
          px-5 py-6
          sm:px-7 sm:py-7
          lg:px-8
        "
      >
        <div
          className="
            flex flex-col
            sm:flex-row
            sm:items-start
            justify-between
            gap-5
          "
        >
          <div className="min-w-0">
            <h3
              className="
                text-[23px]
                sm:text-[26px]
                font-serif font-medium
                leading-tight
                tracking-[-0.025em]
                text-[#151515]
                transition-colors
                duration-300
                group-hover:text-[#287A58]
              "
            >
              {project.title}
            </h3>

            <p
              className="
                mt-3
                max-w-[420px]
                text-[13px]
                sm:text-[14px]
                leading-[1.7]
                text-[#66706A]
              "
            >
              {project.services.join(" · ")}
            </p>
          </div>

          {/* View Project Button */}

          <button
            type="button"
            onClick={(event) =>
              onOpen(project, event)
            }
            aria-label={`View project: ${project.title}`}
            className="
              group/btn
              inline-flex
              shrink-0 self-start
              items-center
              justify-between
              gap-4
              border border-[#D9E2DC]
              rounded-[5px]
              px-4 py-3
              text-[13px]
              sm:text-[14px]
              font-semibold
              text-[#151515]
              cursor-pointer
              transition-all duration-300
              hover:border-[#A3F7D2]
              hover:bg-[#A3F7D2]
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#63C99B]
            "
          >
            View Project

            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="
                transition-transform
                duration-300
                motion-safe:group-hover/btn:translate-x-0.5
                motion-safe:group-hover/btn:-translate-y-0.5
              "
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

/* =====================================
   CASE STUDY MODAL
===================================== */

const ProjectModal = ({
  project,
  onClose,
  reducedMotion,
}) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-study-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (
          event.target === event.currentTarget
        ) {
          onClose();
        }
      }}
      className="
        fixed inset-0 m-auto
        max-h-[90dvh]
        w-[calc(100%_-_2rem)]
        max-w-[760px]
        overflow-y-auto
        overscroll-contain
        rounded-[12px]
        border border-[#DCE5DE]
        bg-white
        p-0 text-[#151515]
        shadow-2xl
        backdrop:bg-black/80
        backdrop:backdrop-blur-sm
      "
    >
      <motion.div
        initial={
          reducedMotion
            ? false
            : {
                opacity: 0,
                y: 24,
                scale: 0.98,
              }
        }
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          y: reducedMotion ? 0 : 16,
          scale: reducedMotion ? 1 : 0.98,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.4,
          ease: smoothEase,
        }}
        className="relative"
      >
        {/* Modal Header */}

        <div
          className="
            relative
            border-b border-[#E5EAE6]
            p-6 sm:p-9
            bg-[#F0FFF7]
          "
        >
          <div
            className="
              flex items-start
              justify-between gap-5
            "
          >
            <div>
              <p
                className="
                  mb-3 text-[14px]
                  sm:text-[15px]
                  text-[#65736A]
                "
              >
                {project.industry}
              </p>

              <h3
                id="case-study-title"
                className="
                  text-[32px]
                  sm:text-[42px]
                  font-serif font-medium
                  leading-[1.12]
                  tracking-[-0.035em]
                "
              >
                {project.title}
              </h3>
            </div>

            <button
              autoFocus
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="
                flex h-10 w-10
                shrink-0 items-center
                justify-center
                rounded-[5px]
                border border-[#D9E2DC]
                text-[#59645D]
                transition-colors duration-300
                hover:bg-[#A3F7D2]/35
                hover:text-[#151515]
                cursor-pointer
                focus-visible:outline
                focus-visible:outline-[#63C99B]
              "
            >
              <X size={20} />
            </button>
          </div>

          <p
            className="
              mt-5 text-[14px]
              sm:text-[15px]
              leading-relaxed
              text-[#68736C]
            "
          >
            {project.services.join(" · ")}
          </p>
        </div>

        {/* Modal Body */}

        <div className="p-6 sm:p-9">
          <div
            className="
              mb-8 pb-7
              border-b border-[#E5E9E6]
            "
          >
            <p
              className="
                text-[32px]
                sm:text-[43px]
                font-medium
                tracking-[-0.045em]
                leading-tight
                text-[#287A58]
              "
            >
              {project.resultMetric}
            </p>
          </div>

          {/* Challenge */}

          <div className="mb-7">
            <h4
              className="
                mb-3
                text-[20px]
                font-semibold
                text-[#151515]
              "
            >
              The Challenge
            </h4>

            <p
              className="
                text-[15px]
                sm:text-[16px]
                leading-[1.85]
                text-[#626B65]
              "
            >
              {project.challenge}
            </p>
          </div>

          {/* Strategy */}

          <div className="mb-8">
            <h4
              className="
                mb-3
                text-[20px]
                font-semibold
                text-[#151515]
              "
            >
              Our SEO Strategy
            </h4>

            <p
              className="
                text-[15px]
                sm:text-[16px]
                leading-[1.85]
                text-[#626B65]
              "
            >
              {project.solution}
            </p>
          </div>

          {/* Outcomes */}

          <div>
            <h4
              className="
                mb-4
                text-[20px]
                font-semibold
                text-[#151515]
              "
            >
              Project Outcomes
            </h4>

            <div
              className="
                border-t border-[#E5E9E6]
                divide-y divide-[#E5E9E6]
              "
            >
              {project.outcomes.map(
                (item, index) => (
                  <motion.div
                    key={item}
                    initial={
                      reducedMotion
                        ? false
                        : {
                            opacity: 0,
                            x: -12,
                          }
                    }
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: reducedMotion
                        ? 0
                        : 0.5,
                      delay: reducedMotion
                        ? 0
                        : 0.15 + index * 0.08,
                      ease: smoothEase,
                    }}
                    className="
                      flex items-start
                      gap-3 py-4
                      text-[15px]
                      sm:text-[16px]
                      leading-relaxed
                      text-[#424B45]
                    "
                  >
                    <Check
                      size={17}
                      className="
                        mt-[2px]
                        shrink-0
                        text-[#287A58]
                      "
                    />

                    <span>{item}</span>
                  </motion.div>
                )
              )}
            </div>
          </div>

          {/* Contact CTA */}

          <div className="mt-8">
            <a
              href="#contact"
              onClick={onClose}
              className="
                group/contact
                inline-flex items-center
                justify-between gap-8
                rounded-[5px]
                bg-[#A3F7D2]
                px-6 py-4
                text-[14px]
                font-semibold text-[#151515]
                transition-colors duration-300
                hover:bg-[#82E8BC]
                focus-visible:outline
                focus-visible:outline-offset-4
                focus-visible:outline-[#63C99B]
              "
            >
              Discuss Your Project

              <ArrowUpRight
                size={17}
                className="
                  transition-transform
                  duration-300
                  motion-safe:group-hover/contact:-translate-y-0.5
                  motion-safe:group-hover/contact:translate-x-0.5
                "
              />
            </a>
          </div>
        </div>
      </motion.div>
    </dialog>
  );
};

/* =====================================
   MAIN PROJECTS SECTION
===================================== */

const OurWorkProjects = () => {
  const [selectedFilter, setSelectedFilter] =
    useState("All Work");

  const [activeProject, setActiveProject] =
    useState(null);

  const openerRef = useRef(null);

  const reducedMotion = useReducedMotion();

  const filteredProjects =
    selectedFilter === "All Work"
      ? projects
      : projects.filter((project) =>
          project.services.includes(selectedFilter)
        );

  const openProject = (project, event) => {
    openerRef.current = event.currentTarget;
    setActiveProject(project);
  };

  const closeProject = () => {
    setActiveProject(null);
  };

  return (
    <section
      id="case-studies"
      className="
        relative isolate
        overflow-hidden
        bg-white
        px-5 sm:px-8 lg:px-12
        pt-16 sm:pt-20 lg:pt-24
        pb-24 lg:pb-36
        scroll-mt-24
      "
    >
      {/* Seamless Background */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0
          -z-10
          pointer-events-none
        "
        style={{
          background: `
            radial-gradient(
              ellipse 60% 25% at 50% 35%,
              rgba(163, 247, 210, 0.22),
              transparent 100%
            )
          `,
        }}
      />

      <div
        className="
          relative mx-auto
          w-full max-w-[1320px]
        "
      >
        {/* SECTION INTRODUCTION */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  y: 22,
                }
          }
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
          className="max-w-3xl mx-auto mb-10 lg:mb-12 text-center"
        >
          <p className="mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#287A58]">
            SELECTED SEO PROJECTS
          </p>

          <h2 className="font-serif text-[36px] sm:text-[44px] lg:text-[54px] font-normal leading-[1.12] tracking-[-0.035em] text-[#151515]">
            Work That Moves{" "}
            <span className="text-[#287A58]">Search Forward.</span>
          </h2>

          <p className="mt-5 text-[15px] sm:text-[17px] leading-[1.8] text-[#626B65]">
            Explore project examples across organic search, technical SEO,
            local visibility, content and digital performance. Each case
            study highlights the challenge, the strategy and the outcomes.
          </p>
        </motion.div>

        {/* Service Filters */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  y: 22,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.9,
            ease: smoothEase,
          }}
          className="
            mb-12 lg:mb-16
            flex flex-wrap
            items-center justify-center
            gap-2.5 sm:gap-3
          "
        >
          {filterCategories.map((category) => {
            const isActive =
              selectedFilter === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  setSelectedFilter(category)
                }
                className={`
                  relative isolate
                  overflow-hidden
                  rounded-[5px]
                  border
                  px-4 py-3
                  sm:px-5
                  text-[13px]
                  sm:text-[14px]
                  font-medium
                  leading-snug
                  cursor-pointer
                  transition-all
                  duration-300
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#63C99B]
                  ${
                    isActive
                      ? "border-[#A3F7D2] text-[#151515]"
                      : "border-[#DCE5DE] bg-white text-[#59645D] hover:border-[#A3F7D2] hover:text-[#151515]"
                  }
                `}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-background"
                    transition={{
                      duration: reducedMotion
                        ? 0
                        : 0.35,
                      ease: smoothEase,
                    }}
                    className="
                      absolute inset-0
                      -z-10
                      rounded-[4px]
                      bg-[#A3F7D2]
                    "
                  />
                )}

                {category}
              </button>
            );
          })}
        </motion.div>

        {/* Projects Grid */}

        <div
          aria-live="polite"
          className="sr-only"
        >
          Showing {filteredProjects.length} projects
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedFilter}
            initial={
              reducedMotion
                ? false
                : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reducedMotion
                ? 0
                : 0.22,
              ease: smoothEase,
            }}
            className="
              grid grid-cols-1
              lg:grid-cols-2
              items-stretch
              gap-6 sm:gap-8
              xl:gap-10
            "
          >
            {filteredProjects.map(
              (project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpen={openProject}
                  reducedMotion={reducedMotion}
                />
              )
            )}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}

        {filteredProjects.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-sm text-[#68736C]">
              No projects available for this service.
            </p>
          </div>
        )}
      </div>

      {/* Case Study Popup */}

      <AnimatePresence
        onExitComplete={() => {
          openerRef.current?.focus({
            preventScroll: true,
          });
        }}
      >
        {activeProject && (
          <ProjectModal
            key={activeProject.id}
            project={activeProject}
            onClose={closeProject}
            reducedMotion={reducedMotion}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default OurWorkProjects;

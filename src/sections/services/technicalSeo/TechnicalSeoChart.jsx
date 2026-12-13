
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ClipboardCheck,
  Search,
  Gauge,
  Network,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const leftServices = [
  {
    number: "01",
    title: "Technical SEO Audits",
    description:
      "We examine your website to uncover broken links, redirect errors, duplicate content, and hidden technical issues that may be affecting your search visibility.",
    benefit:
      "A healthier website with fewer technical issues.",
    icon: ClipboardCheck,
  },
  {
    number: "02",
    title: "Crawlability & Indexing",
    description:
      "We improve XML sitemaps, robots.txt files, and indexing settings to help search engines discover, access, and understand your most important website pages.",
    benefit:
      "Better discoverability across search engines.",
    icon: Search,
  },
];

const rightServices = [
  {
    number: "03",
    title: "Website Speed & Performance",
    description:
      "We optimize images, scripts, loading times, and Core Web Vitals to improve website responsiveness and deliver a smoother experience across desktop and mobile devices.",
    benefit:
      "A faster and more user-friendly website.",
    icon: Gauge,
  },
  {
    number: "04",
    title: "Site Architecture & Structured Data",
    description:
      "We improve your website hierarchy, internal linking, URL structure, and schema markup to make your content easier to navigate and understand.",
    benefit:
      "Clearer navigation and stronger content discovery.",
    icon: Network,
  },
];

const TechnicalSeoChart = () => {
  const reducedMotion = useReducedMotion();

  const renderService = (service, idx, side) => {
    const IconComponent = service.icon;
    const isLeft = side === "left";

    return (
      <motion.article
        key={service.number}
        initial={{
          opacity: reducedMotion ? 1 : 0,
          x: reducedMotion ? 0 : isLeft ? -30 : 30,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: reducedMotion ? 0 : 0.65,
          delay: reducedMotion ? 0 : idx * 0.1,
          ease: smoothEase,
        }}
        className={`
          group min-w-0
          flex flex-col
          items-start text-left
          ${
            isLeft
              ? "lg:items-end lg:text-right"
              : "lg:items-start lg:text-left"
          }
        `}
      >

        {/* SERVICE ICON AND NUMBER */}
        <div
          className={`
            flex items-center gap-3 mb-4
            ${isLeft ? "lg:flex-row-reverse" : ""}
          `}
        >

          <IconComponent
            aria-hidden="true"
            strokeWidth={1.6}
            className="
              w-9 h-9 sm:w-10 sm:h-10
              text-[#287A58]
              transition-transform duration-300
              group-hover:-translate-y-1
              motion-reduce:transform-none
            "
          />

          <span className="text-sm font-medium tracking-[0.15em] text-[#287A58]">
            {service.number}
          </span>

        </div>

        {/* SERVICE HEADING */}
        <h3
          className="
            font-serif font-medium
            text-[26px]
            sm:text-[28px]
            xl:text-[30px]
            leading-[1.25]
            tracking-tight
            text-[#151515]
          "
        >

          {service.title}

        </h3>

        {/* SERVICE DESCRIPTION */}
        <p
          className="
            mt-4
            text-[16px] sm:text-[17px]
            text-[#666666]
            leading-[1.8]
          "
        >

          {service.description}

        </p>

        {/* BUSINESS BENEFIT */}
        <p
          className="
            mt-4
            text-[15px] sm:text-[16px]
            font-medium
            text-[#287A58]
            leading-[1.65]
          "
        >

          {service.benefit}

        </p>

        {/* SIMPLE MINT ACCENT */}
        <span
          aria-hidden="true"
          className="
            mt-5
            w-10 h-[2px]
            bg-[#A3F7D2]
            group-hover:w-16
            transition-all duration-300
            motion-reduce:transition-none
          "
        />

      </motion.article>
    );
  };

  return (
    <section
      id="technical-seo-services"
      className="
        relative overflow-hidden
        bg-white
        py-20 sm:py-24 lg:py-28
        border-b border-[#E5E5E5]
      "
    >

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* CENTERED SECTION HEADER */}
        <motion.div
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
            ease: smoothEase,
          }}
          className="max-w-[900px] mx-auto text-center"
        >

          {/* SECTION LABEL */}
          <div className="flex items-center justify-center gap-3 mb-5">

            <span className="w-9 h-[3px] bg-[#A3F7D2]" />

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">

              OUR TECHNICAL SEO SERVICES

            </p>

            <span className="w-9 h-[3px] bg-[#A3F7D2]" />

          </div>

          {/* MAIN HEADING */}
          <h2
            className="
              font-serif font-medium
              text-[38px]
              sm:text-[48px]
              lg:text-[58px]
              leading-[1.15]
              tracking-[-0.035em]
              text-[#151515]
            "
          >

            Building a Better Website.

            <span className="block mt-1 text-[#287A58]">

              From the Inside Out.

            </span>

          </h2>

          {/* SECTION DESCRIPTION */}
          <p
            className="
              mt-6
              max-w-[800px] mx-auto
              text-[17px]
              sm:text-[18px]
              lg:text-[19px]
              text-[#555555]
              leading-[1.85]
            "
          >

            A successful website needs more than great content
            and design. Our technical SEO services improve the
            foundations of your website, helping search engines
            discover your content while delivering a faster,
            smoother experience for your customers.

          </p>

        </motion.div>

        {/* =====================================
            CENTER IMAGE WITH SIDE CONTENT
        ===================================== */}

        <div
          className="
            mt-12 sm:mt-16
            grid grid-cols-1
            lg:grid-cols-[1fr_1.15fr_1fr]
            gap-10 lg:gap-9 xl:gap-12
            items-stretch
          "
        >

          {/* LEFT SIDE — TWO SERVICES */}
          <div
            className="
              order-2 lg:order-1
              grid grid-cols-1 sm:grid-cols-2
              lg:grid-cols-1
              lg:grid-rows-2
              gap-10 lg:gap-12
              lg:py-5
            "
          >

            {leftServices.map((service, idx) =>
              renderService(service, idx, "left")
            )}

          </div>

          {/* CENTER IMAGE */}
          <motion.div
            initial={{
              opacity: reducedMotion ? 1 : 0,
              scale: reducedMotion ? 1 : 0.95,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reducedMotion ? 0 : 0.85,
              ease: smoothEase,
            }}
            className="
              order-1 lg:order-2
              relative w-full min-w-0
              max-w-[500px] lg:max-w-none
              mx-auto
              self-stretch
            "
          >

            {/* CLEAN IMAGE FRAME */}
            <div
              className="
                group relative
                w-full h-[350px]
                sm:h-[450px]
                lg:h-full lg:min-h-[500px]
                rounded-[22px]
                overflow-hidden
                bg-[#E9FBF3]
              "
            >

              <img
                src="https://images.pexels.com/photos/7988086/pexels-photo-7988086.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="Developer working with programming code on a laptop and external monitor"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="
                  absolute inset-0
                  w-full h-full
                  object-cover object-center
                  transition-transform duration-700
                  ease-out
                  group-hover:scale-105
                  motion-reduce:transform-none
                  motion-reduce:transition-none
                "
              />

            </div>

          </motion.div>

          {/* RIGHT SIDE — TWO SERVICES */}
          <div
            className="
              order-3
              grid grid-cols-1 sm:grid-cols-2
              lg:grid-cols-1
              lg:grid-rows-2
              gap-10 lg:gap-12
              lg:py-5
            "
          >

            {rightServices.map((service, idx) =>
              renderService(service, idx, "right")
            )}

          </div>

        </div>

      </div>

    </section>
  );
};

export default TechnicalSeoChart;

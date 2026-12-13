
import React, { useState, useId } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const services = [
  {
    id: "01",
    name: "SEO Content Writing",
    title: "Be Found for the Right Reasons.",
    description:
      "We create research-driven content around relevant keywords, search intent, and your business objectives. Our approach combines natural language, meaningful topic coverage, and clear content structure to serve both your audience and search engines.",
    features: [
      "Keyword and search intent research",
      "SEO-friendly content structure",
      "Topical relevance and internal linking",
      "Search-focused content optimization",
    ],
    image:
      "https://images.pexels.com/photos/6483627/pexels-photo-6483627.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Professional digital marketing workspace with laptop display",
  },
  {
    id: "02",
    name: "Website Copywriting",
    title: "Give Your Brand a Clearer Voice.",
    description:
      "Communicate your expertise with clear, persuasive website copy that reflects your brand identity. We write audience-focused content that explains your services, strengthens credibility, and guides visitors toward meaningful actions.",
    features: [
      "Homepage and about us content",
      "Professional service page copy",
      "Brand messaging and tone of voice",
      "Conversion-focused website content",
    ],
    image:
      "https://images.pexels.com/photos/7181184/pexels-photo-7181184.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Professional business website displayed on a modern laptop",
  },
  {
    id: "03",
    name: "Blog & Article Writing",
    title: "Become a Trusted Industry Resource.",
    description:
      "Share valuable knowledge through informative, well-researched articles that answer your audience's questions. From educational blog posts to detailed industry guides, we develop content that supports credibility and long-term organic visibility.",
    features: [
      "Long-form blog posts and articles",
      "Industry-specific topic research",
      "Educational guides and resources",
      "Professional editing and proofreading",
    ],
    image:
      "https://images.pexels.com/photos/14680513/pexels-photo-14680513.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Editorial writing desk with typewriter and published materials",
  },
  {
    id: "04",
    name: "Landing Page Copy",
    title: "Turn Attention Into Meaningful Action.",
    description:
      "We create focused landing page messaging that communicates your value, addresses customer concerns, and encourages visitors to take the next step. Every page is aligned with your campaign, audience, and lead generation objectives.",
    features: [
      "Campaign-specific copywriting",
      "Compelling headlines and messaging",
      "Customer-focused value propositions",
      "Strategic calls to action",
    ],
    image:
      "https://images.pexels.com/photos/18096282/pexels-photo-18096282.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Modern website interface displayed on a laptop",
  },
  {
    id: "05",
    name: "eCommerce Content",
    title: "Help Customers Buy With Confidence.",
    description:
      "Make your products easier to discover and understand with informative, search-friendly content. We create product descriptions and category copy that highlight practical benefits and help customers make informed purchasing decisions.",
    features: [
      "Professional product descriptions",
      "Category and collection page content",
      "Product benefits and feature messaging",
      "eCommerce SEO content optimization",
    ],
    image:
      "https://images.pexels.com/photos/29502376/pexels-photo-29502376.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Modern eCommerce website and mobile shopping interface",
  },
  {
    id: "06",
    name: "Content Refresh & Optimization",
    title: "Make Your Existing Content Work Harder.",
    description:
      "Keep your website content relevant as your business and customer needs evolve. We review existing pages, update outdated information, improve readability, and refine content structure around your current business and SEO priorities.",
    features: [
      "Existing website content review",
      "Content restructuring and rewriting",
      "Keyword and topic optimization",
      "Readability and editorial improvements",
    ],
    image:
      "https://images.pexels.com/photos/18467639/pexels-photo-18467639.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Written documents and professional editorial materials on a desk",
  },
];

const ContentWritingServices = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const reducedMotion = useReducedMotion();
  const sectionId = useId();

  const activeService = services[activeIndex];
  const panelId = `${sectionId}-service-details`;

  const getTransition = (delay = 0) => ({
    duration: reducedMotion ? 0 : 0.65,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="content-writing-services"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="
        relative overflow-hidden
        bg-white
        py-14 sm:py-16 lg:py-20
        border-b border-[#E5E5E5]
      "
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* =====================================
            COMPACT EDITORIAL HEADER
        ===================================== */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={getTransition()}
          className="
            grid grid-cols-1 lg:grid-cols-12
            gap-5 lg:gap-12
            items-end
          "
        >

          {/* LEFT HEADING */}

          <div className="lg:col-span-7 min-w-0">

            <div className="flex items-center gap-3 mb-5">

              <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

              <p className="
                text-xs sm:text-sm
                font-semibold uppercase
                tracking-[0.16em]
                text-[#287A58]
              ">
                OUR CONTENT WRITING EXPERTISE
              </p>

            </div>

            <h2
              style={headingFont}
              className="
                font-medium
                text-[36px]
                sm:text-[46px]
                lg:text-[50px]
                xl:text-[54px]
                leading-[1.15]
                tracking-[-0.035em]
                text-[#151515]
              "
            >
              The Right Content.

              <span className="block mt-1 text-[#287A58]">
                For Every Business Objective.
              </span>
            </h2>

          </div>

          {/* RIGHT INTRODUCTION */}

          <p className="
            lg:col-span-5
            text-[16px] sm:text-[17px]
            lg:text-[18px]
            text-[#666666]
            leading-[1.8]
            lg:pb-1
          ">
            From search-optimized articles to persuasive
            website copy, we create purposeful content that
            connects with your audience, communicates your
            expertise, and supports your business goals.
          </p>

        </motion.div>

        {/* =====================================
            HORIZONTAL SERVICE NAVIGATION
        ===================================== */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 18 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={getTransition(0.1)}
          role="group"
          aria-label="Explore content writing services"
          className="
            mt-9 sm:mt-11
            grid grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-6
            border-t border-[#E5E5E5]
          "
        >

          {services.map((service, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
                aria-controls={panelId}
                className={`
                  group relative
                  min-w-0
                  flex flex-col items-start
                  gap-2
                  px-3 sm:px-4
                  py-4 sm:py-5
                  text-left
                  border-b border-[#E5E5E5]
                  cursor-pointer
                  transition-colors duration-300
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-inset
                  focus-visible:ring-[#287A58]
                  ${
                    isActive
                      ? "bg-[#E9FBF3]"
                      : "bg-white hover:bg-[#F5FAF7]"
                  }
                `}
              >

                {/* SERVICE NUMBER */}

                <span
                  style={headingFont}
                  className={`
                    text-[21px]
                    font-medium
                    tabular-nums
                    ${
                      isActive
                        ? "text-[#287A58]"
                        : "text-[#999999]"
                    }
                  `}
                >
                  {service.id}
                </span>

                {/* SERVICE NAME */}

                <span className={`
                  text-[14px]
                  sm:text-[15px]
                  xl:text-[16px]
                  font-medium leading-[1.5]
                  transition-colors duration-300
                  ${
                    isActive
                      ? "text-[#287A58]"
                      : "text-[#444444] group-hover:text-[#287A58]"
                  }
                `}>
                  {service.name}
                </span>

                {/* ACTIVE UNDERLINE */}

                {isActive && (
                  <motion.span
                    layoutId={`${sectionId}-writing-indicator`}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 350,
                            damping: 32,
                          }
                    }
                    className="
                      absolute bottom-0 left-0
                      w-full h-[3px]
                      bg-[#287A58]
                    "
                  />
                )}

              </button>
            );
          })}

        </motion.div>

        {/* =====================================
            ACTIVE SERVICE SHOWCASE
        ===================================== */}

        <div
          id={panelId}
          aria-live="polite"
          className="mt-8 sm:mt-10 min-w-0"
        >

          <AnimatePresence mode="wait" initial={false}>

            <motion.article
              key={activeService.id}
              initial={{
                opacity: reducedMotion ? 1 : 0,
                y: reducedMotion ? 0 : 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: reducedMotion ? 0 : -8,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.3,
                ease: smoothEase,
              }}
              className="
                grid grid-cols-1 lg:grid-cols-12
                gap-7 lg:gap-12 xl:gap-14
                items-center
              "
            >

              {/* =====================================
                  LEFT SIDE — SERVICE IMAGE
              ===================================== */}

              <div className="lg:col-span-5 min-w-0">

                <div className="
                  group relative
                  w-full
                  h-[250px]
                  sm:h-[320px]
                  lg:h-[350px]
                  xl:h-[370px]
                  rounded-[18px]
                  overflow-hidden
                  bg-[#F2F5F3]
                ">

                  <img
                    src={activeService.image}
                    alt={activeService.alt}
                    loading="lazy"
                    decoding="async"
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

                {/* IMAGE CAPTION — BELOW IMAGE */}

                <div className="
                  mt-4 pb-3
                  flex items-center justify-between
                  gap-4
                  border-b border-[#E5E5E5]
                ">

                  <span className="
                    text-xs sm:text-sm
                    font-medium text-[#666666]
                  ">
                    Content Writing Services
                  </span>

                  <span className="
                    text-sm font-medium
                    text-[#287A58]
                    tabular-nums shrink-0
                  ">
                    {activeService.id} / 06
                  </span>

                </div>

              </div>

              {/* =====================================
                  RIGHT SIDE — SERVICE INFORMATION
              ===================================== */}

              <div className="lg:col-span-7 min-w-0">

                {/* SERVICE CATEGORY */}

                <div className="flex items-center gap-3">

                  <span className="w-7 h-[2px] bg-[#A3F7D2] shrink-0" />

                  <p className="
                    text-xs sm:text-sm
                    font-semibold uppercase
                    tracking-[0.13em]
                    text-[#287A58]
                  ">
                    {activeService.name}
                  </p>

                </div>

                {/* SERVICE TITLE */}

                <h3
                  style={headingFont}
                  className="
                    mt-4
                    font-medium
                    text-[30px]
                    sm:text-[36px]
                    lg:text-[38px]
                    xl:text-[42px]
                    leading-[1.2]
                    tracking-[-0.025em]
                    text-[#151515]
                  "
                >
                  {activeService.title}
                </h3>

                {/* SERVICE DESCRIPTION */}

                <p className="
                  mt-4
                  text-[16px] sm:text-[17px]
                  text-[#666666]
                  leading-[1.8]
                ">
                  {activeService.description}
                </p>

                {/* =====================================
                    SERVICE DELIVERABLES
                ===================================== */}

                <div className="
                  mt-6 pt-5
                  border-t border-[#E5E5E5]
                ">

                  <h4
                    style={headingFont}
                    className="
                      text-[23px] sm:text-[25px]
                      font-medium
                      text-[#151515]
                    "
                  >
                    What's Included.
                  </h4>

                  <ul className="
                    mt-4
                    grid grid-cols-1 sm:grid-cols-2
                    gap-x-6 gap-y-3.5
                  ">

                    {activeService.features.map(
                      (feature, index) => (
                        <motion.li
                          key={feature}
                          initial={
                            reducedMotion
                              ? false
                              : { opacity: 0, y: 6 }
                          }
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.3,
                            delay: reducedMotion ? 0 : index * 0.06,
                          }}
                          className="flex items-start gap-3"
                        >

                          <Check
                            aria-hidden="true"
                            strokeWidth={2}
                            className="
                              w-5 h-5
                              mt-0.5 shrink-0
                              text-[#287A58]
                            "
                          />

                          <span className="
                            text-[15px] sm:text-[16px]
                            text-[#444444]
                            leading-[1.65]
                          ">
                            {feature}
                          </span>

                        </motion.li>
                      )
                    )}

                  </ul>

                </div>

                {/* =====================================
                    CONTACT BUTTON
                ===================================== */}

                <motion.a
                  href="/#contact"
                  whileHover={{
                    y: reducedMotion ? 0 : -3,
                  }}
                  whileTap={{
                    scale: reducedMotion ? 1 : 0.98,
                  }}
                  className="
                    group inline-flex
                    items-center justify-center
                    gap-3
                    mt-7 px-6 py-3.5
                    rounded-xl
                    bg-[#A3F7D2]
                    hover:bg-[#82E8BC]
                    text-[#151515]
                    text-sm sm:text-base
                    font-semibold
                    transition-colors duration-300
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#287A58]
                    focus-visible:ring-offset-4
                  "
                >

                  <span>Discuss Your Content</span>

                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.8}
                    className="
                      w-5 h-5 shrink-0
                      transition-transform duration-300
                      group-hover:translate-x-1
                      motion-reduce:transform-none
                    "
                  />

                </motion.a>

              </div>

            </motion.article>

          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};

export default ContentWritingServices;

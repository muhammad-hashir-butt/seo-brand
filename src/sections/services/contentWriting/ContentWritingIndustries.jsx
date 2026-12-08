
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cpu,
  HeartPulse,
  ShoppingBag,
  Scale,
  Building2,
  Landmark,
  GraduationCap,
  Wrench,
  BriefcaseBusiness,
  Plane,
} from "lucide-react";

const industries = [
  {
    icon: Cpu,
    name: "Technology",
    category: "SaaS & Software",
  },
  {
    icon: HeartPulse,
    name: "Healthcare",
    category: "Medical & Wellness",
  },
  {
    icon: ShoppingBag,
    name: "eCommerce",
    category: "Retail & Products",
  },
  {
    icon: Scale,
    name: "Legal",
    category: "Law & Consulting",
  },
  {
    icon: Building2,
    name: "Real Estate",
    category: "Property & Housing",
  },
  {
    icon: Landmark,
    name: "Finance",
    category: "Banking & Accounting",
  },
  {
    icon: GraduationCap,
    name: "Education",
    category: "Learning & Training",
  },
  {
    icon: Wrench,
    name: "Home Services",
    category: "Local Businesses",
  },
  {
    icon: BriefcaseBusiness,
    name: "B2B Services",
    category: "Business & Enterprise",
  },
  {
    icon: Plane,
    name: "Travel",
    category: "Tourism & Hospitality",
  },
];

const ContentWritingIndustries = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-[#02040A] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <motion.div
          initial={
            reducedMotion ? false : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative overflow-hidden rounded-xl border border-white/10 bg-[#080C15] py-12 sm:py-14 lg:py-16"
        >

          {/* Section heading */}
          <div className="mx-auto max-w-3xl px-6 text-center">

            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-400 sm:text-xs">
              Industries We Write For
            </span>

            <h2 className="mt-4 text-[30px] font-semibold leading-[1.15] tracking-tight text-white sm:text-[40px] lg:text-[46px]">
              Expertly Written Content for

              <span className="block text-blue-500">
                Your Industry.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-[690px] text-[14px] leading-[1.85] text-slate-400 sm:text-[15px]">
              Every industry has its own language, audience,
              and challenges. Our content writing services combine
              industry research with clear, purposeful messaging
              to explain your expertise, address customer questions,
              and build confidence in your business. Whether you
              operate in technology, healthcare, finance, or retail,
              we create content tailored to the people you want
              to reach.
            </p>

          </div>

          {/* Industries slider */}
          <div className="relative mt-12 sm:mt-14 lg:mt-16">

            <div
              className="industry-slider overflow-hidden"
              aria-label="Industries we serve"
              tabIndex={0}
            >
              <div className="industry-track flex w-max">

                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    className="industry-group flex shrink-0"
                    aria-hidden={copy === 1 ? true : undefined}
                  >
                    {industries.map((industry) => {
                      const Icon = industry.icon;

                      return (
                        <div
                          key={industry.name}
                          className="group flex w-[170px] shrink-0 flex-col items-center justify-center px-4 py-5 text-center sm:w-[195px] lg:w-[215px]"
                        >

                          <Icon
                            size={42}
                            strokeWidth={1.2}
                            aria-hidden="true"
                            className="text-slate-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:text-blue-400 sm:h-[48px] sm:w-[48px]"
                          />

                          <h3 className="mt-5 text-[15px] font-semibold tracking-tight text-slate-300 transition-colors duration-300 group-hover:text-white sm:text-[16px]">
                            {industry.name}
                          </h3>

                          <span className="mt-1.5 text-[11px] tracking-wide text-slate-500 transition-colors duration-300 group-hover:text-slate-400">
                            {industry.category}
                          </span>

                        </div>
                      );
                    })}
                  </div>
                ))}

              </div>
            </div>

            {/* Soft slider edges */}
            <div className="industry-edge pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#080C15] to-transparent sm:w-16 lg:w-24" />

            <div className="industry-edge pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#080C15] to-transparent sm:w-16 lg:w-24" />

          </div>

        </motion.div>

      </div>

      <style>{`
        @keyframes contentIndustryScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        .industry-track {
          animation: contentIndustryScroll 38s linear infinite;
        }

        .industry-slider:hover .industry-track,
        .industry-slider:focus-within .industry-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .industry-track {
            animation: none;
          }

          .industry-slider {
            overflow-x: auto;
          }

          .industry-group[aria-hidden="true"],
          .industry-edge {
            display: none;
          }
        }
      `}</style>

    </section>
  );
};

export default ContentWritingIndustries;

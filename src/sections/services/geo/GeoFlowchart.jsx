import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  Target,
  Settings,
  BarChart3,
  ArrowRight,
  ArrowDown,
} from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery & Audit",
    description:
      "Review your existing website, brand visibility, competitors and relevant AI search queries.",
  },
  {
    number: "02",
    icon: Target,
    title: "Strategy Development",
    description:
      "Identify priority topics, target audiences, content gaps and opportunities for generative search.",
  },
  {
    number: "03",
    icon: Settings,
    title: "Implementation",
    description:
      "Improve approved website content, technical accessibility and brand information.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Monitor & Refine",
    description:
      "Evaluate available visibility indicators and continually refine the optimization strategy.",
  },
];

const GeoFlowchart = () => {
  return (
    <section className="bg-[#F5FAF7] text-[#151515] border-y border-black/10">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">

        <div className="max-w-3xl mx-auto text-center">

          <p className="font-mono text-xs uppercase tracking-widest text-[#555555]">
            How We Work
          </p>

          <h2 className="mt-4 text-3xl sm:text-5xl tracking-tight leading-tight">
            Our GEO Optimization Process
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-[#454545]">
            A structured approach to building a stronger presence
            across modern generative search experiences.
          </p>

        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {steps.map(({ number, icon: Icon, title, description }, index) => (
            <motion.article
              key={number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative rounded-2xl border border-black/10 bg-white p-6"
            >

              <div className="flex items-center justify-between">

                <div className="bg-[#A3F7D2] rounded-xl p-3">
                  <Icon className="w-6 h-6" />
                </div>

                <span className="font-mono text-2xl text-black/40">
                  {number}
                </span>

              </div>

              <h3 className="mt-6 text-2xl">
                {title}
              </h3>

              <p className="mt-4 text-[#454545] leading-relaxed">
                {description}
              </p>

              {index < steps.length - 1 && (
                <>

                  <div className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 bg-[#A3F7D2] w-8 h-8 rounded-full items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </div>

                  <div className="sm:hidden absolute -bottom-5 left-1/2 -translate-x-1/2 z-10 bg-[#A3F7D2] w-8 h-8 rounded-full flex items-center justify-center">
                    <ArrowDown className="w-4 h-4" />
                  </div>

                </>
              )}

            </motion.article>
          ))}

        </div>

        <div className="mt-10 text-center">

          <Link
            to="/contact?service=generative-engine-optimization&intent=website-review"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] font-mono text-sm font-semibold transition-colors"
          >
            Request a GEO Audit
            <ArrowRight className="w-4 h-4" />
          </Link>

        </div>

      </div>
    </section>
  );
};

export default GeoFlowchart;
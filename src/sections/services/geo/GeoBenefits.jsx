import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  {
    title: "Greater Brand Discoverability",
    description:
      "Help customers discover your business when researching relevant products and services through AI-powered search.",
  },
  {
    title: "Stronger Digital Authority",
    description:
      "Build a consistent online presence supported by reliable information and credible industry expertise.",
  },
  {
    title: "Improved Content Accessibility",
    description:
      "Make your important website content easier for users and search systems to find and understand.",
  },
  {
    title: "Future-Focused Search Strategy",
    description:
      "Combine traditional SEO foundations with emerging opportunities in generative search.",
  },
];

const GeoBenefits = () => {
  return (
    <section className="bg-white text-[#151515]">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#555555]">
            Why GEO Matters
          </p>

          <h2 className="mt-4 text-3xl sm:text-5xl tracking-tight leading-tight">
            Search Is Evolving.
            Your Business Should Too.
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-[#454545]">
            Generative search creates new opportunities for
            businesses to communicate their expertise and
            connect with potential customers beyond conventional
            search result listings.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-[#454545]">
            Our GEO strategies focus on improving content quality,
            brand clarity and technical accessibility while
            supporting your existing SEO efforts.
          </p>

          <Link
            to="/contact?service=generative-engine-optimization&intent=service-enquiry"
            className="mt-8 inline-flex items-center gap-3 bg-[#A3F7D2] hover:bg-[#82E8BC] px-6 py-3.5 rounded-xl font-mono text-sm font-semibold transition-colors"
          >
            Discuss Your GEO Strategy
            <ArrowRight className="w-4 h-4" />
          </Link>

        </motion.div>

        <div className="space-y-4">

          {benefits.map(({ title, description }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="bg-[#F5FAF7] border border-black/10 rounded-2xl p-6 flex items-start gap-4"
            >
              <div className="bg-[#A3F7D2] p-2.5 rounded-lg shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>

              <div>
                <h3 className="text-xl">
                  {title}
                </h3>

                <p className="mt-2 text-[#454545] leading-relaxed">
                  {description}
                </p>
              </div>

            </motion.article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default GeoBenefits;
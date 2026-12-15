import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  Globe,
  FileText,
  Layers,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

const services = [
  {
    icon: Search,
    title: "AI Visibility Audit",
    description:
      "Evaluate how your brand appears across relevant AI search experiences and identify opportunities for improved discoverability.",
  },
  {
    icon: Globe,
    title: "Brand & Entity Optimization",
    description:
      "Establish clear and consistent information about your business, products, services and industry expertise.",
  },
  {
    icon: FileText,
    title: "Citation-Ready Content",
    description:
      "Develop informative, evidence-supported content that communicates your expertise with clarity and credibility.",
  },
  {
    icon: Layers,
    title: "Technical GEO Optimization",
    description:
      "Improve crawlability, indexability, website architecture and internal linking to support content discovery.",
  },
  {
    icon: ShieldCheck,
    title: "Digital Authority Development",
    description:
      "Strengthen credible brand signals, topical relevance and trustworthy information across appropriate digital channels.",
  },
  {
    icon: BarChart3,
    title: "AI Search Monitoring",
    description:
      "Track relevant search queries, observable brand mentions, citations and referral traffic where available.",
  },
];

const GeoServices = () => {
  return (
    <section
      id="geo-services"
      className="scroll-mt-24 bg-[#F5FAF7] text-[#151515] border-b border-black/10"
    >

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#555555]">
            Our GEO Services
          </p>

          <h2 className="mt-4 text-3xl sm:text-5xl leading-tight tracking-tight">
            A Complete Strategy for Generative Search Visibility
          </h2>

          <p className="mt-5 text-lg text-[#454545] leading-relaxed">
            We combine technical SEO, authoritative content
            and digital brand development to help your business
            become a more accessible source of information.
          </p>

        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {services.map(({ icon: Icon, title, description }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.4,
                delay: (index % 3) * 0.08,
              }}
              whileHover={{ y: -5 }}
              className="bg-white border border-black/10 rounded-2xl p-6 sm:p-8 transition-shadow hover:shadow-lg"
            >
              <div className="inline-flex bg-[#A3F7D2] rounded-xl p-3">
                <Icon className="w-6 h-6" />
              </div>

              <h3 className="mt-5 text-2xl leading-tight">
                {title}
              </h3>

              <p className="mt-4 text-[#454545] leading-relaxed">
                {description}
              </p>

            </motion.article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default GeoServices;
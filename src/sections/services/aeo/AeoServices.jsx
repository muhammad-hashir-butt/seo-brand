import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  FileText,
  MessageSquare,
  Layers,
  Mic,
  BarChart3,
} from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Question & Intent Research",
    description:
      "Discover the real questions your customers ask and identify opportunities for question-led search visibility.",
  },
  {
    icon: FileText,
    title: "Featured Snippet Optimization",
    description:
      "Structure website content with clear definitions, useful comparisons, concise explanations and step-by-step answers.",
  },
  {
    icon: MessageSquare,
    title: "FAQ & Answer Content",
    description:
      "Develop accurate, relevant answers that address common customer questions and support informed decisions.",
  },
  {
    icon: Layers,
    title: "Structured Data Optimization",
    description:
      "Implement appropriate supported schema markup to help search systems understand your website content.",
  },
  {
    icon: Mic,
    title: "Voice & Conversational Search",
    description:
      "Optimize natural-language content for conversational questions and relevant voice search experiences.",
  },
  {
    icon: BarChart3,
    title: "Answer Performance Tracking",
    description:
      "Monitor available search impressions, organic clicks, observed search features and website engagement.",
  },
];

const AeoServices = () => {
  return (
    <section
      id="aeo-services"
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
            Our AEO Services
          </p>

          <h2 className="mt-4 text-3xl sm:text-5xl leading-tight tracking-tight">
            Optimize for the Questions That Matter
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-[#454545]">
            We help businesses align website content with customer
            questions, improve answer clarity and develop a
            stronger information structure for modern search.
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

export default AeoServices;
import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  {
    title: "Improved Answer Visibility",
    description:
      "Improve content relevance and structure for searches that require clear, direct and helpful answers.",
  },
  {
    title: "Stronger Customer Engagement",
    description:
      "Address customer concerns and provide meaningful information throughout the decision-making journey.",
  },
  {
    title: "Better Search Intent Alignment",
    description:
      "Connect your website content with the information customers are actively searching for.",
  },
  {
    title: "More Accessible Information",
    description:
      "Build organized, readable and useful content for both website visitors and modern search systems.",
  },
];

const AeoBenefits = () => {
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
            Why AEO Matters
          </p>

          <h2 className="mt-4 text-3xl sm:text-5xl tracking-tight leading-tight">
            People Ask Questions.
            Great Content Provides Answers.
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-[#454545]">
            Modern search experiences help users discover
            information through direct answers, conversational
            queries and relevant search features.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-[#454545]">
            Our AEO strategies help your business deliver clear
            and useful information that connects customer
            questions with your products, services and expertise.
          </p>

          <Link
            to="/contact?service=answer-engine-optimization&intent=service-enquiry"
            className="mt-8 inline-flex items-center gap-3 bg-[#A3F7D2] hover:bg-[#82E8BC] px-6 py-3.5 rounded-xl font-mono text-sm font-semibold transition-colors"
          >
            Discuss Your AEO Strategy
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
              transition={{
                duration: 0.4,
                delay: index * 0.07,
              }}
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

export default AeoBenefits;
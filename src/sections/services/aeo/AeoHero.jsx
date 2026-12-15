import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageSquare,
  Search,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  "Featured Snippets",
  "People Also Ask",
  "Voice Search",
  "Conversational Search",
  "AI-Generated Answers",
  "Question-Based Queries",
];

const AeoHero = () => {
  return (
    <section className="bg-white text-[#151515] border-b border-black/10">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-10 lg:pt-12 pb-16 lg:pb-20 grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >

          <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight font-normal">
            Be the Answer Your
            <span className="block mt-2">
              Customers Are Searching For.
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl leading-relaxed text-[#454545] max-w-xl">
            Connect your business with real customer questions
            through clear, relevant and structured content
            optimized for modern search engines and
            conversational search experiences.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">

            <Link
              to="/contact?service=answer-engine-optimization&intent=strategy-call"
              className="inline-flex items-center gap-3 bg-[#A3F7D2] hover:bg-[#82E8BC] rounded-xl px-6 py-3.5 font-mono text-sm font-semibold transition-colors"
            >
              Book a Strategy Call
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#aeo-services"
              className="inline-flex items-center gap-3 border border-black/15 rounded-xl px-6 py-3.5 font-mono text-sm font-semibold hover:bg-[#A3F7D2]/30 transition-colors"
            >
              Explore AEO Services
            </a>

          </div>

        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-3xl border border-black/10 bg-[#F2FBF6] p-6 sm:p-10"
        >

          <div className="flex items-center gap-3">

            <div className="bg-[#A3F7D2] p-3 rounded-xl">
              <Search className="w-6 h-6" />
            </div>

            <div>

              <h2 className="text-xl">
                Answer-Driven Search
              </h2>

              <p className="mt-1 text-xs font-mono text-[#555555]">
                AEO Strategy Example
              </p>

            </div>

          </div>

          <div className="mt-8 bg-white p-4 rounded-xl border border-black/10 flex items-center gap-3">

            <MessageSquare className="w-5 h-5 shrink-0" />

            <p className="text-sm">
              What is the best solution for my business?
            </p>

          </div>

          <div className="mt-5 rounded-xl border border-black/10 bg-white p-5">

            <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#25835C]">

              Answer-Ready Content

            </div>

            <p className="mt-4 text-lg leading-relaxed">
              The right solution starts with understanding your
              goals, challenges and customer requirements.
            </p>

            <div className="mt-5 space-y-3">

              {[
                "Clear and direct answers",
                "Relevant search intent",
                "Structured information",
                "Helpful supporting content",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#25835C] shrink-0" />

                  <span className="text-sm">
                    {item}
                  </span>

                </motion.div>
              ))}

            </div>

          </div>

          <p className="mt-6 text-xs font-mono text-[#555555] leading-relaxed">
            Strategy illustration — specific search feature
            placements are not guaranteed.
          </p>

        </motion.div>

      </div>

      {/* SEARCH FEATURES STRIP */}
      <div className="bg-[#A3F7D2] border-t border-black/10">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10">

          <p className="text-center font-mono text-xs uppercase tracking-widest">
            Built for Modern Search Experiences
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">

            {features.map((feature) => (
              <div
                key={feature}
                className="px-5 py-3 rounded-lg border border-black/15 bg-white/50"
              >
                {feature}
              </div>
            ))}

          </div>

        </div>
      </div>

    </section>
  );
};

export default AeoHero;
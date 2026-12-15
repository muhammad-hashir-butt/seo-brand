import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Globe,
  Search,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const platforms = [
  "ChatGPT Search",
  "Google AI Overviews",
  "Google AI Mode",
  "Gemini",
  "Perplexity",
  "Microsoft Copilot",
];

const GeoHero = () => {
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
            Build Your Brand Visibility in
            <span className="block mt-2">
              AI-Powered Search.
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl leading-relaxed text-[#454545] max-w-xl">
            Make your business easier to discover, understand
            and reference across generative search platforms
            through credible content, technical optimization
            and a stronger digital presence.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">

            <Link
              to="/contact?service=generative-engine-optimization&intent=strategy-call"
              className="inline-flex items-center gap-3 bg-[#A3F7D2] hover:bg-[#82E8BC] rounded-xl px-6 py-3.5 font-mono text-sm font-semibold transition-colors"
            >
              Book a Strategy Call
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#geo-services"
              className="inline-flex items-center gap-3 border border-black/15 rounded-xl px-6 py-3.5 font-mono text-sm font-semibold hover:bg-[#A3F7D2]/30 transition-colors"
            >
              Explore GEO Services
            </a>

          </div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative rounded-3xl border border-black/10 bg-[#F2FBF6] p-6 sm:p-10 overflow-hidden"
        >
          <div className="flex items-center justify-between gap-4">

            <div className="flex items-center gap-3">

              <div className="bg-[#A3F7D2] rounded-xl p-3">
                <Globe className="w-6 h-6" />
              </div>

              <div>
                <h2 className="text-xl">
                  Generative Search
                </h2>

                <p className="font-mono text-xs text-[#555555] mt-1">
                  GEO Strategy Overview
                </p>
              </div>

            </div>

          </div>

          <div className="mt-8 flex items-center gap-3 bg-white border border-black/10 rounded-xl p-4">

            <Search className="w-5 h-5 shrink-0" />

            <p className="text-sm">
              How can customers discover your business?
            </p>

          </div>

          <div className="mt-5 space-y-3">

            {[
              "Search accessibility",
              "Brand entity clarity",
              "Citation-ready content",
              "AI visibility monitoring",
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-center gap-3 bg-white border border-black/10 rounded-xl p-4"
              >

                <CheckCircle2 className="w-5 h-5 shrink-0 text-[#25835C]" />

                <span>{item}</span>

              </motion.div>
            ))}

          </div>

          <p className="mt-6 text-xs font-mono text-[#555555] leading-relaxed">
            Strategy illustration — AI mentions and citations
            are not guaranteed.
          </p>

        </motion.div>

      </div>

      {/* PLATFORM STRIP */}
      <div className="bg-[#A3F7D2] border-t border-black/10">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10">

          <p className="text-center font-mono text-xs uppercase tracking-widest">
            Search Beyond Traditional Rankings
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">

            {platforms.map((platform) => (
              <div
                key={platform}
                className="px-5 py-3 rounded-lg border border-black/15 bg-white/50"
              >
                {platform}
              </div>
            ))}

          </div>

        </div>
      </div>

    </section>
  );
};

export default GeoHero;
import React from "react";
import { motion } from "framer-motion";
import {
  Star,
  ArrowRight,
  MapPin,
  Sparkles,
  Gauge,
  Link2,
  Search,
  MessageSquareHeart,
  Phone,
  Users,
} from "lucide-react";

// SEO service cards for the continuous vertical marquee
const seoCards = [
  {
    id: 1,
    title: "Review & Trust Growth",
    description: "Build five-star authority that turns searchers into calls.",
    icon: MessageSquareHeart,
    visual: (
      <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 p-2">
        <div className="flex -space-x-1.5">
          <span className="w-5 h-5 rounded-full bg-blue-600 border border-[#111623] flex items-center justify-center">
            <Users className="w-2.5 h-2.5 text-white" />
          </span>
          <span className="w-5 h-5 rounded-full bg-blue-500 border border-[#111623] flex items-center justify-center">
            <Users className="w-2.5 h-2.5 text-white" />
          </span>
          <span className="w-5 h-5 rounded-full bg-blue-700 border border-[#111623] flex items-center justify-center">
            <Users className="w-2.5 h-2.5 text-white" />
          </span>
        </div>
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <div className="w-10 h-1.5 rounded-full bg-white/15" />
      </div>
    ),
  },
  {
    id: 2,
    title: "Technical SEO Audits",
    description: "Fix crawl errors, speed, and Core Web Vitals for top ranks.",
    icon: Gauge,
    visual: (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-2">
        <div className="w-9 h-9 rounded-full border-2 border-emerald-400/80 bg-emerald-500/10 flex items-center justify-center">
          <span className="text-[11px] font-semibold text-emerald-400">99</span>
        </div>
        <div className="w-10 h-1.5 rounded-full bg-white/15 overflow-hidden">
          <div className="w-4/5 h-full bg-blue-500 rounded-full" />
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Google Maps & Local Pack",
    description: "Rank #1 in the map pack across every high-value area.",
    icon: MapPin,
    visual: (
      <div className="w-full h-full relative grid grid-cols-2 gap-1.5 p-3 bg-[#0D1322] rounded-lg overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:14px_14px]" />
        <span className="relative z-10 w-3 h-3 rounded-full bg-emerald-400 mx-auto my-auto" />
        <span className="relative z-10 w-3 h-3 rounded-full bg-amber-400 mx-auto my-auto" />
        <span className="relative z-10 w-3 h-3 rounded-full bg-emerald-400 mx-auto my-auto" />
        <span className="relative z-10 w-3 h-3 rounded-full bg-blue-400 mx-auto my-auto" />
      </div>
    ),
  },
  {
    id: 4,
    title: "AI Search Visibility",
    description: "Get cited in ChatGPT, Perplexity, and Google AI Overviews.",
    icon: Sparkles,
    visual: (
      <div className="w-full h-full flex flex-col justify-between p-2.5">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-2 h-2 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <div className="flex items-end justify-between gap-1.5">
          <div className="space-y-1 flex-1">
            <div className="h-1.5 w-full rounded-full bg-white/20" />
            <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
          </div>
          <div className="w-6 h-6 rounded-md bg-blue-600/25 border border-blue-500/40 flex items-center justify-center">
            <Phone className="w-3 h-3 text-blue-400" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Authority Backlinks",
    description: "Earn white-hat links from trusted industry publications.",
    icon: Link2,
    visual: (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-2">
        <div className="flex items-end gap-1 h-6">
          <span className="w-1.5 h-2.5 bg-white/20 rounded-sm" />
          <span className="w-1.5 h-3.5 bg-blue-500/60 rounded-sm" />
          <span className="w-1.5 h-4.5 bg-blue-500/80 rounded-sm" />
          <span className="w-1.5 h-6 bg-blue-500 rounded-sm" />
        </div>
        <div className="w-10 h-1.5 rounded-full bg-white/15" />
      </div>
    ),
  },
  {
    id: 6,
    title: "Keyword & Content SEO",
    description: "Capture buyer-intent keywords that convert into revenue.",
    icon: Search,
    visual: (
      <div className="w-full h-full flex flex-col justify-center gap-2 p-2.5">
        <div className="flex items-center gap-1.5 bg-white/10 rounded-md px-2 py-1.5">
          <Search className="w-2.5 h-2.5 text-blue-400" />
          <div className="h-1.5 w-8 rounded-full bg-white/30" />
        </div>
        <div className="space-y-1 px-0.5">
          <div className="h-1.5 w-full rounded-full bg-blue-500/40" />
          <div className="h-1.5 w-2/3 rounded-full bg-white/15" />
        </div>
      </div>
    ),
  },
];

const smoothEase = [0.22, 1, 0.36, 1];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#02040A] pt-28 pb-10 lg:pt-28 lg:pb-12"
    >
      {/* Atmospheric Dark Blue Glow at Bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-[radial-gradient(ellipse_90%_75%_at_50%_100%,rgba(22,78,196,0.5),rgba(10,32,90,0.25)_50%,transparent_80%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Social Proof, Headline, Subtext & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="lg:col-span-7 space-y-5"
          >
            {/* 5-Star Rating Badge */}
            <div className="inline-flex items-center gap-2.5">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-blue-500 text-blue-500"
                  />
                ))}
              </div>
              <span className="text-[13.5px] font-medium text-slate-200 tracking-wide">
                150+ Five-Star SEO Reviews
              </span>
            </div>

            {/* Main Hero Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-semibold text-white leading-[1.1] tracking-[-0.02em]">
              SEO strategies <br className="hidden sm:block" />
              that turn search into revenue
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-[15.5px] sm:text-[16.5px] font-normal text-slate-300 max-w-xl leading-relaxed">
              RankApex helps ambitious brands dominate search rankings, capture
              high-intent organic traffic, and win the searches that drive real
              customers, qualified leads, and measurable growth.
            </p>

            {/* Primary CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-3.5 pl-5 pr-2.5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-[14.5px] transition-colors duration-200"
              >
                <span>Book a strategy call</span>
                <span className="w-7 h-7 rounded-md bg-blue-500/80 group-hover:bg-white group-hover:text-blue-600 flex items-center justify-center transition-colors duration-200">
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </motion.a>

              <motion.a
                href="#work"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/12 text-white font-medium text-[14.5px] transition-colors"
              >
                Explore Case Studies
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Continuous Vertical Moving SEO Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: smoothEase, delay: 0.12 }}
            className="lg:col-span-5 relative h-[410px] sm:h-[450px] overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
            }}
          >
            {/* Infinite Scrolling Track */}
            <motion.div
              animate={{ y: ["0%", "-50%"] }}
              transition={{
                duration: 24,
                ease: "linear",
                repeat: Infinity,
              }}
              className="flex flex-col gap-3.5"
            >
              {[...seoCards, ...seoCards].map((card, index) => {
                const IconComponent = card.icon;
                return (
                  <div
                    key={`${card.id}-${index}`}
                    className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#0A0E19]/90 border border-white/10 hover:border-blue-500/40 transition-colors duration-200"
                  >
                    {/* Mini Widget Box on Left */}
                    <div className="w-[74px] h-[74px] shrink-0 rounded-xl bg-[#111726] border border-white/10 overflow-hidden">
                      {card.visual}
                    </div>

                    {/* Text Content on Right */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <IconComponent className="w-4 h-4 text-blue-400 shrink-0" />
                        <h3 className="text-[15.5px] font-semibold text-white truncate">
                          {card.title}
                        </h3>
                      </div>
                      <p className="text-[13.5px] font-normal text-slate-400 leading-snug">
                        {card.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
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
          <span className="w-5 h-5 rounded-full bg-[#666666] border border-[#262626] flex items-center justify-center">
            <Users className="w-2.5 h-2.5 text-white" />
          </span>

          <span className="w-5 h-5 rounded-full bg-[#999999] border border-[#262626] flex items-center justify-center">
            <Users className="w-2.5 h-2.5 text-white" />
          </span>

          <span className="w-5 h-5 rounded-full bg-[#444444] border border-[#262626] flex items-center justify-center">
            <Users className="w-2.5 h-2.5 text-white" />
          </span>
        </div>

        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="w-2.5 h-2.5 fill-white text-white"
            />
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
        <div className="w-9 h-9 rounded-full border-2 border-white/80 bg-white/10 flex items-center justify-center">
          <span className="text-[11px] font-semibold text-white">
            99
          </span>
        </div>

        <div className="w-10 h-1.5 rounded-full bg-white/15 overflow-hidden">
          <div className="w-4/5 h-full bg-[#999999] rounded-full" />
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
      <div className="w-full h-full relative grid grid-cols-2 gap-1.5 p-3 bg-[#262626] rounded-lg overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:14px_14px]" />

        <span className="relative z-10 w-3 h-3 rounded-full bg-white mx-auto my-auto" />

        <span className="relative z-10 w-3 h-3 rounded-full bg-[#b3b3b3] mx-auto my-auto" />

        <span className="relative z-10 w-3 h-3 rounded-full bg-white mx-auto my-auto" />

        <span className="relative z-10 w-3 h-3 rounded-full bg-[#999999] mx-auto my-auto" />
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
            <Star
              key={i}
              className="w-2 h-2 fill-white text-white"
            />
          ))}
        </div>

        <div className="flex items-end justify-between gap-1.5">
          <div className="space-y-1 flex-1">
            <div className="h-1.5 w-full rounded-full bg-white/20" />
            <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
          </div>

          <div className="w-6 h-6 rounded-md bg-white/10 border border-white/25 flex items-center justify-center">
            <Phone className="w-3 h-3 text-white" />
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

          <span className="w-1.5 h-3.5 bg-white/60 rounded-sm" />

          <span className="w-1.5 h-4.5 bg-white/80 rounded-sm" />

          <span className="w-1.5 h-6 bg-[#999999] rounded-sm" />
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
          <Search className="w-2.5 h-2.5 text-white" />

          <div className="h-1.5 w-8 rounded-full bg-white/30" />
        </div>

        <div className="space-y-1 px-0.5">
          <div className="h-1.5 w-full rounded-full bg-white/40" />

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
      className="relative min-h-screen flex items-center overflow-hidden bg-white text-[#151515] pt-28 pb-10 lg:pt-28 lg:pb-12"
    >
      {/* Subtle Neutral Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-[radial-gradient(ellipse_90%_75%_at_50%_100%,rgba(0,0,0,0.045),rgba(0,0,0,0.02)_50%,transparent_80%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: smoothEase,
            }}
            className="lg:col-span-7 space-y-5"
          >

            {/* Five-Star Rating */}
            <div className="inline-flex items-center gap-2.5">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#151515] text-[#151515]"
                  />
                ))}
              </div>

              <span className="text-[13.5px] font-sans font-medium text-[#555555] tracking-wide">
                150+ Five-Star SEO Reviews
              </span>
            </div>

            {/* Main Hero Heading */}
            <h1
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
              }}
              className="text-[42px] sm:text-[56px] lg:text-[68px] font-normal text-[#151515] leading-[1.06] tracking-[-0.035em]"
            >
              SEO strategies <br className="hidden sm:block" />
              that turn search into revenue
            </h1>

            {/* Supporting Description */}
            <p className="text-[15.5px] sm:text-[16.5px] font-sans font-normal text-[#555555] max-w-xl leading-relaxed">
              We help ambitious businesses improve search visibility, attract
              high-intent organic traffic, and turn meaningful searches into
              qualified leads, real customers, and measurable revenue growth.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">

              {/* Primary Mint Green Button */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-3.5 pl-5 pr-2.5 py-2.5 rounded-xl bg-[#A3F7D2] text-[#151515] hover:bg-[#82E8BC] font-mono font-semibold uppercase text-[14.5px] transition-colors duration-200"
              >
                <span>Book a strategy call</span>

                <span className="w-7 h-7 rounded-md bg-[#151515]/5 group-hover:bg-[#151515]/10 text-[#151515] flex items-center justify-center transition-colors duration-200">
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </motion.a>

              {/* Secondary White Button */}
              <motion.a
                href="#work"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#e5e5e5] text-[#151515] hover:bg-[#f5f5f5] hover:border-[#d4d4d4] font-mono font-semibold uppercase text-[14.5px] transition-colors duration-200"
              >
                Explore Case Studies
              </motion.a>

            </div>
          </motion.div>

          {/* Right Column: Continuous Moving SEO Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.65,
              ease: smoothEase,
              delay: 0.12,
            }}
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
                    className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#151515] border border-[#333333] hover:border-[#777777] transition-colors duration-200"
                  >

                    {/* Mini Widget Box */}
                    <div className="w-[74px] h-[74px] shrink-0 rounded-xl bg-[#262626] border border-white/10 overflow-hidden">
                      {card.visual}
                    </div>

                    {/* Card Text Content */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">

                        <IconComponent className="w-4 h-4 text-white shrink-0" />

                        <h3
                          style={{
                            fontFamily: 'Georgia, "Times New Roman", serif',
                          }}
                          className="text-[17px] font-normal text-white truncate"
                        >
                          {card.title}
                        </h3>

                      </div>

                      <p className="text-[13.5px] font-sans font-normal text-[#c4c4c4] leading-snug">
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
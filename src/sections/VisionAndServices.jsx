import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Search,
  Settings,
  MapPin,
  Link2,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const stats = [
  { target: 100, suffix: "+", label: "Years Combined SEO Experience" },
  { target: 150, suffix: "+", label: "Search Campaigns Launched" },
  { target: 20, suffix: "+", label: "Competitive Markets Served" },
  { target: 100, suffix: "%", label: "Custom White-Hat Execution" },
];

const serviceCards = [
  {
    index: "01",
    tag: "FOUNDATION & SPEED",
    title: "Technical SEO",
    shortDesc:
      "Clean site structure, schema markup, and sub-second speed so Google crawls and indexes your money pages cleanly.",
    headline: "Fix Crawl Bottlenecks & Core Web Vitals",
    detailDesc:
      "Slow scripts, broken redirects, and messy indexing silently kill rankings. We audit and fix every technical layer so search engines reward your site.",
    metricLabel: "Core Web Vitals Target",
    metricValue: "99 / 100",
    deliverables: [
      "Full crawl budget & indexation cleanup",
      "Structured JSON-LD schema implementation",
      "Mobile speed & Core Web Vitals optimization",
      "Canonical, redirect & internal link architecture",
    ],
    icon: Settings,
    enterX: -40,
  },
  {
    index: "02",
    tag: "ORGANIC PIPELINE",
    title: "Search Engine Optimization",
    shortDesc:
      "Commercial keyword architecture and conversion-focused pages engineered to capture buyers ready to book.",
    headline: "Turn High-Intent Searches Into Qualified Leads",
    detailDesc:
      "We skip vanity blog traffic and target commercial keywords with real buyer intent—building pages that rank on page one and convert visitors into calls.",
    metricLabel: "Primary Focus",
    metricValue: "Top 3 Positions",
    deliverables: [
      "Competitor gap & buyer-intent keyword mapping",
      "High-converting service & landing page copy",
      "Search intent alignment for Google & AI answers",
      "Monthly call & revenue attribution reporting",
    ],
    icon: Search,
    enterX: 40,
  },
  {
    index: "03",
    tag: "LOCAL DOMINANCE",
    title: "Local SEO & Maps",
    shortDesc:
      "Google Business Profile authority, city landing pages, and review velocity to win nearby map pack calls.",
    headline: "Own the Map Pack Across Every Service Area",
    detailDesc:
      "When local buyers search on Google Maps, the top three listings take the majority of calls. We align your profile, reviews, and location pages to lead.",
    metricLabel: "Local Pack Goal",
    metricValue: "#1 Map Pack",
    deliverables: [
      "Google Business Profile optimization & posts",
      "Geo-targeted city & service area landing pages",
      "Consistent NAP citations & directory cleanup",
      "Automated five-star client review growth flow",
    ],
    icon: MapPin,
    enterX: -40,
  },
  {
    index: "04",
    tag: "DOMAIN TRUST",
    title: "Authority & Link Building",
    shortDesc:
      "Real editorial outreach and trusted industry placements that build lasting domain authority over competitors.",
    headline: "Earn Editorial Links Competitors Cannot Copy",
    detailDesc:
      "Competitive keywords demand strong domain trust. We run white-hat digital PR and niche outreach to win real placements that push rankings higher.",
    metricLabel: "Link Quality Standard",
    metricValue: "White-Hat Editorial",
    deliverables: [
      "Niche-relevant editorial outreach & placements",
      "Digital PR & authoritative brand mentions",
      "Competitor backlink replication & gap closure",
      "Toxic link monitoring & anchor text balance",
    ],
    icon: Link2,
    enterX: 40,
  },
];

// Smooth count-up number when scrolled into view
const AnimatedCounter = ({ target, suffix }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1100;
    const stepTime = 20;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      <span className="text-blue-500">{suffix}</span>
    </span>
  );
};

const VisionAndServices = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = serviceCards[activeIndex];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#04070F] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* PART 1: Animated Count-Up Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="border-y border-white/15"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
            {stats.map((item) => (
              <div
                key={item.label}
                className="group relative px-6 py-8 sm:py-9 text-center lg:text-left overflow-hidden hover:bg-[#080F21] transition-colors duration-200"
              >
                <div className="text-4xl font-bold text-white tracking-tight tabular-nums">
                  <AnimatedCounter target={item.target} suffix={item.suffix} />
                </div>
                <p className="mt-2 text-sm text-slate-400 group-hover:text-slate-200 transition-colors">
                  {item.label}
                </p>
                {/* Bottom Hover Accent Line */}
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* PART 2: Editorial Vision Split */}
        <div
          style={{ marginTop: "88px", marginBottom: "88px" }}
          className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-6 md:gap-16"
        >
          {/* Left Animated Vertical Line + Label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="shrink-0 pt-2 flex items-center gap-3"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: smoothEase }}
              style={{ transformOrigin: "left" }}
              className="w-7 h-[2px] bg-blue-500 inline-block"
            />
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 whitespace-nowrap">
              OUR VISION / 01
            </span>
          </motion.div>

          {/* Right Vision Statements */}
          <div className="space-y-5">
            <motion.h2
              initial={{ opacity: 0, x: 45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: smoothEase }}
              className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight tracking-tight"
            >
              Your digital presence should do more than simply exist.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.1, ease: smoothEase }}
              className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-blue-500 leading-tight tracking-tight"
            >
              It should rank where buyers search and move your revenue forward.
            </motion.p>
          </div>
        </div>

        {/* PART 3: Interactive Synced Services Showcase */}
        <div>
          {/* Top Section Title */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: smoothEase }}
              className="max-w-2xl"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-500">
                OUR SEO SERVICES
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight">
                Custom SEO Built Around Your{" "}
                <span className="text-blue-500">Business Goals</span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: smoothEase }}
              className="text-sm text-slate-400 max-w-sm"
            >
              Select or hover any card to inspect the exact deliverables and
              growth focus inside each program.
            </motion.p>
          </div>

          {/* Interactive 12-Col Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* LEFT (5 Cols): Dynamic Crisp White Detail Panel */}
            <motion.div
              initial={{ opacity: 0, x: -45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: smoothEase }}
              style={{ padding: "36px" }}
              className="lg:col-span-5 rounded-2xl bg-white text-[#060911] flex flex-col justify-between shadow-2xl border border-white/20 overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: smoothEase }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    {/* Top Tag & Index */}
                    <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                      <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                        {activeService.index} / {activeService.tag}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {activeService.metricValue}
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-[#060911] leading-snug tracking-tight">
                      {activeService.headline}
                    </h3>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {activeService.detailDesc}
                    </p>

                    {/* Deliverables */}
                    <ul className="mt-6 space-y-3">
                      {activeService.deliverables.map((point, i) => (
                        <motion.li
                          key={point}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.22,
                            delay: i * 0.04,
                            ease: smoothEase,
                          }}
                          className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                        >
                          <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom CTA Button */}
                  <div className="mt-8 pt-6 border-t border-slate-200">
                    <a
                      href="#contact"
                      className="group relative overflow-hidden inline-flex items-center justify-between w-full px-5 py-3.5 rounded-lg bg-[#060B18] text-white text-sm font-semibold"
                    >
                      <span className="absolute inset-0 bg-blue-600 -translate-x-full group-hover:translate-x-0 transition-transform duration-250 ease-out z-0" />
                      <span className="relative z-10">
                        Request {activeService.title} Audit
                      </span>
                      <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* RIGHT (7 Cols): 4 Khatarnak Interactive Animated Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {serviceCards.map((card, idx) => {
                const IconComponent = card.icon;
                const isSelected = idx === activeIndex;

                return (
                  <motion.div
                    key={card.index}
                    initial={{ opacity: 0, x: card.enterX }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: smoothEase,
                    }}
                    whileHover={{ y: -6 }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    style={{ padding: "28px" }}
                    className={`relative rounded-2xl cursor-pointer overflow-hidden flex flex-col justify-between border transition-colors duration-250 ${
                      isSelected
                        ? "bg-[#0B1736] border-blue-500 shadow-[0_14px_35px_rgba(37,99,235,0.22)]"
                        : "bg-[#070C1A] border-white/12 hover:border-blue-500/50"
                    }`}
                  >
                    {/* Animated Shared Top Blue Accent Bar */}
                    {isSelected && (
                      <motion.span
                        layoutId="active-service-bar"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute top-0 left-0 right-0 h-[3px] bg-blue-500"
                      />
                    )}

                    <div>
                      {/* Card Top Row: Number & Icon */}
                      <div className="flex items-center justify-between mb-6">
                        <span
                          className={`text-xs font-bold tracking-widest px-2.5 py-1 rounded-md border ${
                            isSelected
                              ? "bg-blue-600 text-white border-blue-500"
                              : "bg-white/5 text-blue-400 border-white/10"
                          }`}
                        >
                          {card.index}
                        </span>

                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                            isSelected
                              ? "bg-white text-[#060B18]"
                              : "bg-white/5 text-slate-300"
                          }`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-white mb-2">
                        {card.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {card.shortDesc}
                      </p>
                    </div>

                    {/* Card Bottom Link Row */}
                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                      <span
                        className={`text-xs font-semibold transition-colors ${
                          isSelected ? "text-white" : "text-slate-400"
                        }`}
                      >
                        {isSelected ? "Selected Program" : "Inspect deliverables"}
                      </span>
                      <ArrowUpRight
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isSelected
                            ? "text-blue-400 translate-x-0.5 -translate-y-0.5"
                            : "text-slate-500"
                        }`}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionAndServices;
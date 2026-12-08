import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const analyticsServices = [
  {
    id: "ga4-audit",
    number: "01",
    tag: "GA4 Setup & Audit",
    title: "Google Analytics 4 Architecture",
    summary: "Clean event tracking with zero duplicate pageviews or broken sessions.",
    heading: "Fix Broken GA4 Tracking & Missing Lead Data",
    description:
      "Most GA4 properties collect unreliable numbers—duplicate events, unattributed direct traffic, or form submissions that never fire. We audit your setup from the ground up, clean up data streams, and configure events around real conversions.",
    points: [
      "Full GA4 property audit and internal/bot traffic filtering",
      "Custom event setup for forms, phone clicks, and key actions",
      "Cross-domain and subdomain session tracking",
      "Consent Mode v2 configuration for privacy compliance",
    ],
    stack: ["Google Analytics 4", "DebugView", "BigQuery", "Consent Mode v2"],
  },
  {
    id: "gtm-server",
    number: "02",
    tag: "Tag Management",
    title: "GTM & Server-Side Tracking",
    summary: "Keep page speed fast and recover conversions blocked by browsers.",
    heading: "Cleaner Tag Management & Server-Side Data Recovery",
    description:
      "Running too many marketing pixels directly on your website slows down load times and loses conversion signals to iOS restrictions and ad blockers. We structure everything inside Google Tag Manager and route key events server-side.",
    points: [
      "Clean Google Tag Manager container setup and cleanup",
      "Server-side GTM implementation for first-party tracking",
      "Google Enhanced Conversions & Meta Conversions API",
      "Removal of outdated, slow, or duplicate scripts",
    ],
    stack: ["Google Tag Manager", "Server-Side GTM", "Meta CAPI", "Enhanced Conversions"],
  },
  {
    id: "attribution",
    number: "03",
    tag: "Attribution",
    title: "Conversion & Funnel Tracking",
    summary: "See which channels actually generate leads, not just clicks.",
    heading: "Connect Marketing Spend to Real Leads & Revenue",
    description:
      "Traffic numbers mean very little if you cannot tell which campaigns bring qualified inquiries. We build step-by-step conversion funnels and clean UTM rules so SEO, paid ads, and social channels are easy to compare.",
    points: [
      "End-to-end funnel tracking from landing page to submission",
      "Standardized UTM naming conventions across campaigns",
      "Phone call and CRM lead source attribution",
      "Landing page drop-off and conversion rate diagnostics",
    ],
    stack: ["GA4 Explorations", "UTM Standards", "CRM Sync", "Google Ads"],
  },
  {
    id: "dashboards",
    number: "04",
    tag: "Reporting",
    title: "Looker Studio Dashboards",
    summary: "Live executive reports built around metrics your team uses.",
    heading: "One Clear Dashboard Instead of Manual Spreadsheets",
    description:
      "We combine GA4, Google Search Console, Google Ads, and Meta Ads into a single Looker Studio report. No bloated multi-page PDFs—just accurate traffic, cost-per-lead, and revenue numbers updated automatically.",
    points: [
      "Custom Looker Studio dashboard tailored to your KPIs",
      "Unified SEO, PPC, and conversion performance views",
      "Automated weekly or monthly stakeholder reporting",
      "Interactive filters by channel, device, and landing page",
    ],
    stack: ["Looker Studio", "Search Console", "Google Ads", "Data Blending"],
  },
  {
    id: "ecommerce",
    number: "05",
    tag: "E-Commerce",
    title: "Revenue & Checkout Tracking",
    summary: "Identify exactly where shoppers drop off before purchasing.",
    heading: "Accurate Product, Cart & Checkout Revenue Tracking",
    description:
      "Missing checkout events lead to wasted ad spend. We configure complete e-commerce data layers for Shopify, WooCommerce, and custom stores so every product view, add-to-cart, and order matches your store backend.",
    points: [
      "Full dataLayer setup (view_item, add_to_cart, purchase)",
      "Cart and checkout step drop-off analysis",
      "Revenue reconciliation with backend store totals",
      "Discount code, tax, shipping, and refund accuracy",
    ],
    stack: ["E-Commerce DataLayer", "Shopify", "WooCommerce", "GA4 Purchase Events"],
  },
  {
    id: "behavior",
    number: "06",
    tag: "User Behavior",
    title: "Heatmaps & UX Insights",
    summary: "Find out why visitors bounce or abandon forms on key pages.",
    heading: "See How Real Visitors Interact With Your Website",
    description:
      "Analytics shows where users drop off; behavior tools show why. We combine GA4 reporting with scroll depth, click maps, and form abandonment tracking so you can remove friction and lift conversion rates.",
    points: [
      "Click and scroll-depth tracking on high-intent pages",
      "Form field drop-off and error tracking",
      "Desktop vs. mobile usability friction checks",
      "A/B test goal measurement and QA validation",
    ],
    stack: ["Microsoft Clarity", "Hotjar", "Scroll Tracking", "GA4 Custom Events"],
  },
];

const WebAnalyticsCapabilities = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = analyticsServices[activeIndex];

  const handleContactScroll = (e) => {
    e.preventDefault();
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="analytics-capabilities"
      className="py-20 sm:py-28 bg-[#02040A] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header Matching Website Text & Heading Style */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: smoothEase }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-500 mb-3">
            Analytics Capabilities
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white leading-[1.18]">
            Clean Tracking That Turns{" "}
            <span className="text-blue-500">Your Data</span> Into Clear
            Decisions
          </h2>

          <p className="mt-4 text-sm sm:text-[15.5px] text-slate-400 leading-relaxed max-w-2xl mx-auto">
            From fixing broken GA4 events to building live revenue dashboards,
            we set up reliable measurement so your team can scale what actually
            works.
          </p>
        </motion.div>

        {/* Main 2-Column Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Navigation List */}
          <div className="lg:col-span-5 border border-white/10 rounded-lg bg-[#050811] divide-y divide-white/10 overflow-hidden">
            {analyticsServices.map((item, idx) => {
              const isActive = idx === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left px-5 py-4 sm:px-6 sm:py-5 transition-colors duration-150 relative cursor-pointer ${
                    isActive ? "bg-[#090F1E]" : "hover:bg-white/[0.03]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="web-analytics-active-bar"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-blue-500"
                    />
                  )}

                  <div className="flex items-start gap-4">
                    <span
                      className={`text-xs font-semibold pt-1 shrink-0 transition-colors ${
                        isActive ? "text-blue-500" : "text-slate-500"
                      }`}
                    >
                      {item.number}
                    </span>

                    <div>
                      <h3
                        className={`text-[15.5px] font-semibold transition-colors ${
                          isActive ? "text-white" : "text-slate-200"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] text-slate-400 leading-snug">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: smoothEase }}
                className="border border-white/10 rounded-lg bg-[#050811] p-6 sm:p-8 lg:p-10"
              >
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-500">
                    {current.number} — {current.tag}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {current.title}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl sm:text-[26px] font-bold tracking-tight text-white leading-snug">
                  {current.heading}
                </h3>

                <p className="mt-3.5 text-[15px] text-slate-300 leading-relaxed">
                  {current.description}
                </p>

                <div className="mt-7 pt-6 border-t border-white/10">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 mb-4">
                    What We Set Up
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {current.points.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-2.5 text-[14px] text-slate-200 leading-snug"
                      >
                        <Check className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="flex flex-wrap gap-2">
                    {current.stack.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded bg-[#090F1E] border border-white/10 text-xs font-medium text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    onClick={handleContactScroll}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-white hover:bg-slate-200 text-[#050811] text-[14px] font-semibold transition-colors duration-200 shrink-0"
                  >
                    <span>Request Analytics Audit</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebAnalyticsCapabilities;
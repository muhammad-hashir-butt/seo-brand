
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cpu,
  Settings,
  Layers,
  Search,
  FileText,
  MapPin,
  BarChart3,
  Sparkles,
  MessageCircle,
  Gem,
  Compass,
  Bot,
  ArrowUpRight,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const ecosystemNodes = [
  {
    number: "01",
    title: "AI Search Optimization",
    description:
      "Improve your brand's visibility across AI-powered search experiences, including Google AI Overviews and ChatGPT.",
    icon: Cpu,
    featured: true,
  },
  {
    number: "02",
    title: "Technical SEO",
    description:
      "Improve website structure, crawlability, schema markup, and loading speed so search engines can understand your pages.",
    icon: Settings,
  },
  {
    number: "03",
    title: "Generative Engine Optimization",
    description:
      "Structure your brand information and content to help generative AI platforms understand your expertise.",
    icon: Layers,
  },
  {
    number: "04",
    title: "Traditional SEO",
    description:
      "Strengthen organic search rankings through relevant keywords, search intent, and optimized website pages.",
    icon: Search,
  },
  {
    number: "05",
    title: "Content & Topical Authority",
    description:
      "Create useful, expert-led content that builds topical authority and helps attract qualified visitors.",
    icon: FileText,
  },
  {
    number: "06",
    title: "Local SEO",
    description:
      "Help nearby customers discover your business through Google Search, Google Maps, and location-based content.",
    icon: MapPin,
  },
  {
    number: "07",
    title: "Analytics & Measurement",
    description:
      "Track search visibility, organic traffic, and lead performance to understand your SEO progress.",
    icon: BarChart3,
  },
];

const discoveryChannels = [
  { name: "Google Search", icon: Search },
  { name: "AI Overviews", icon: Sparkles },
  { name: "ChatGPT", icon: MessageCircle },
  { name: "Gemini", icon: Gem },
  { name: "Perplexity", icon: Compass },
  { name: "Copilot", icon: Bot },
];

const AiSeoEcosystem = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#e5e5e5]"
      style={{ fontFamily: '"Inter", sans-serif' }}
    >
      {/* SUBTLE MINT BACKGROUND GLOW */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full bg-[#A3F7D2]/20 blur-[130px] pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-[400px] h-[350px] rounded-full bg-[#A3F7D2]/10 blur-[110px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* SECTION INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-end mb-12 lg:mb-14"
        >

          <div className="lg:col-span-7">

            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
                OUR AI SEO ECOSYSTEM
              </p>
            </div>

            <h2
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
              }}
              className="text-[36px] sm:text-[46px] lg:text-[55px] font-medium leading-[1.13] tracking-[-0.035em] text-[#151515]"
            >
              One Connected Strategy
              <br className="hidden sm:block" />
              <span className="text-[#287A58]">
                for Modern Search.
              </span>
            </h2>

          </div>

          <div className="lg:col-span-5">

            <p className="text-[15px] sm:text-[17px] text-[#555555] leading-[1.85]">
              Search is changing, and your business needs to keep up.
              We bring traditional SEO, AI search optimization,
              quality content, and performance tracking together
              to help your business become easier to discover.
            </p>

          </div>

        </motion.div>

        {/* SEVEN SERVICE CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {ecosystemNodes.map((node, idx) => {
            const Icon = node.icon;

            return (
              <motion.article
                key={node.number}
                initial={{
                  opacity: 0,
                  y: reducedMotion ? 0 : 25,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: reducedMotion ? 0 : idx * 0.07,
                  ease: smoothEase,
                }}
                whileHover={{
                  y: reducedMotion ? 0 : -5,
                }}
                className={`
                  group relative overflow-hidden rounded-2xl
                  border p-6 sm:p-7
                  transition-all duration-300
                  ${
                    node.featured
                      ? "sm:col-span-2 bg-[#F0FBF5] border-[#B9EBD3] hover:border-[#82D9B2]"
                      : "bg-white border-[#E5E5E5] hover:border-[#A3F7D2] hover:shadow-[0_15px_40px_rgba(40,122,88,0.08)]"
                  }
                `}
              >

                {/* SUBTLE HOVER GLOW */}
                <div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#A3F7D2]/20 blur-[65px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                />

                <div className="relative z-10">

                  {/* CARD TOP */}
                  <div className="flex items-center justify-between mb-8">

                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        node.featured
                          ? "bg-[#A3F7D2] text-[#287A58]"
                          : "bg-[#E9FBF3] text-[#287A58] group-hover:bg-[#A3F7D2]"
                      }`}
                    >
                      <Icon className="w-6 h-6" strokeWidth={1.8} />
                    </div>

                    <span className="text-sm font-bold tracking-widest text-[#B5B5B5]">
                      {node.number}
                    </span>

                  </div>

                  {/* FEATURED LABEL */}
                  {node.featured && (
                    <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#287A58] mb-2">
                      OUR CORE FOCUS
                    </p>
                  )}

                  {/* CARD TITLE */}
                  <h3
                    style={{
                      fontFamily: '"Playfair Display", Georgia, serif',
                    }}
                    className={`font-medium text-[#151515] leading-tight tracking-tight ${
                      node.featured
                        ? "text-[25px] sm:text-[30px]"
                        : "text-[21px] sm:text-[23px]"
                    }`}
                  >
                    {node.title}
                  </h3>

                  {/* CARD DESCRIPTION */}
                  <p
                    className={`mt-3 text-[#666666] leading-[1.85] ${
                      node.featured
                        ? "text-[15px] sm:text-[16px] max-w-2xl"
                        : "text-[14px] sm:text-[15px]"
                    }`}
                  >
                    {node.description}
                  </p>

                  {/* BOTTOM ACCENT */}
                  <div
                    className={`mt-6 h-[2px] bg-[#A3F7D2] transition-all duration-500 ${
                      node.featured
                        ? "w-16 group-hover:w-24"
                        : "w-10 group-hover:w-16"
                    }`}
                  />

                </div>

              </motion.article>
            );
          })}

        </div>

        {/* SEARCH DISCOVERY CHANNELS */}
        <motion.div
          initial={{
            opacity: 0,
            y: reducedMotion ? 0 : 25,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="mt-16 sm:mt-20 pt-10 border-t border-[#e5e5e5]"
        >

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:items-end mb-7">

            <div className="md:col-span-7">

              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-[2px] bg-[#A3F7D2]" />

                <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#287A58]">
                  WHERE YOUR AUDIENCE SEARCHES
                </p>
              </div>

              <h3
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                }}
                className="text-[27px] sm:text-[34px] font-medium text-[#151515] leading-tight"
              >
                Visibility Across Search Platforms
              </h3>

            </div>

            <p className="md:col-span-5 text-[14px] sm:text-[15px] text-[#666666] leading-[1.8]">
              Build a stronger presence across traditional search
              engines and emerging AI-powered discovery platforms.
            </p>

          </div>

          {/* CHANNEL ITEMS */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">

            {discoveryChannels.map((channel, idx) => {
              const Icon = channel.icon;

              return (
                <motion.div
                  key={channel.name}
                  initial={{
                    opacity: 0,
                    y: reducedMotion ? 0 : 15,
                  }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: reducedMotion ? 0 : idx * 0.06,
                  }}
                  className="flex flex-col items-center justify-center gap-3 rounded-xl border border-[#E5E5E5] bg-white px-3 py-5 hover:border-[#A3F7D2] hover:bg-[#F5FCF8] transition-all duration-300"
                >

                  <div className="w-10 h-10 rounded-full bg-[#E9FBF3] text-[#287A58] flex items-center justify-center">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>

                  <span className="text-[12px] sm:text-[13px] font-semibold text-[#333333] text-center">
                    {channel.name}
                  </span>

                </motion.div>
              );
            })}

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default AiSeoEcosystem;

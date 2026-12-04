import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Settings,
  Layers,
  Search,
  FileText,
  MapPin,
  BarChart3,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

// 7 radial ecosystem nodes positioned cleanly around center (530, 345)
const ecosystemNodes = [
  {
    id: "ai-search",
    title: "AI Search Optimization",
    description:
      "Increase brand visibility in AI-powered search (AI Overviews, ChatGPT).",
    icon: Cpu,
    posStyle: { left: "50%", marginLeft: "-124px", top: "0px" },
    bloomFrom: { x: 0, y: 180 },
    lineTo: { x: 530, y: 75 },
  },
  {
    id: "technical-seo",
    title: "Technical SEO",
    description:
      "Improve crawlability, schema indexing, and Core Web Vitals speed.",
    icon: Settings,
    posStyle: { left: "24px", top: "48px" },
    bloomFrom: { x: 220, y: 160 },
    lineTo: { x: 150, y: 115 },
  },
  {
    id: "geo",
    title: "Generative Engine Optimization (GEO)",
    description:
      "Structure entities and answers for generative AI search engines.",
    icon: Layers,
    posStyle: { right: "24px", top: "48px" },
    bloomFrom: { x: -220, y: 160 },
    lineTo: { x: 910, y: 115 },
  },
  {
    id: "traditional-seo",
    title: "Traditional SEO",
    description:
      "Build strong organic rankings for high-intent commercial keywords.",
    icon: Search,
    posStyle: { left: "0px", top: "255px" },
    bloomFrom: { x: 260, y: 20 },
    lineTo: { x: 125, y: 320 },
  },
  {
    id: "topical-authority",
    title: "Content & Topical Authority",
    description:
      "Create expert content that earns AI citations and qualified leads.",
    icon: FileText,
    posStyle: { right: "0px", top: "255px" },
    bloomFrom: { x: -260, y: 20 },
    lineTo: { x: 935, y: 320 },
  },
  {
    id: "local-seo",
    title: "Local SEO",
    description:
      "Get found by nearby customers across Google Search and Maps.",
    icon: MapPin,
    posStyle: { left: "48px", top: "465px" },
    bloomFrom: { x: 200, y: -140 },
    lineTo: { x: 175, y: 530 },
  },
  {
    id: "analytics",
    title: "Analytics & Measurement",
    description:
      "Track visibility, traffic, and lead performance across search and AI.",
    icon: BarChart3,
    posStyle: { right: "48px", top: "465px" },
    bloomFrom: { x: -200, y: -140 },
    lineTo: { x: 885, y: 530 },
  },
];

const AiSeoEcosystem = () => {
  const [activeId, setActiveId] = useState("ai-search");

  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
            UNIFIED VISIBILITY SYSTEM
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[48px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
            The <span className="text-[#5285F5]">AI SEO</span> Ecosystem
          </h2>

          <p className="mt-3.5 text-[15px] sm:text-[16.5px] font-normal text-[#A5ADBC] leading-[1.7]">
            A unified strategy connecting technical foundations, search rankings,
            AI citations, and local visibility into one compounding system.
          </p>
        </motion.div>

        {/* DESKTOP RADIAL FLOWER DIAGRAM (lg+) */}
        <div
          style={{
            position: "relative",
            height: "640px",
            maxWidth: "1060px",
            margin: "56px auto 0 auto",
          }}
          className="hidden lg:block"
        >
          {/* Background Orbit Ring & Animated Spoke Lines */}
          <svg
            viewBox="0 0 1060 640"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            <motion.circle
              cx="530"
              cy="345"
              r="245"
              fill="none"
              stroke="rgba(59, 130, 246, 0.16)"
              strokeWidth="12"
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, ease: smoothEase }}
              style={{ transformOrigin: "530px 345px" }}
            />

            {ecosystemNodes.map((node, idx) => {
              const isSelected = activeId === node.id;
              return (
                <motion.line
                  key={node.id}
                  x1="530"
                  y1="345"
                  x2={node.lineTo.x}
                  y2={node.lineTo.y}
                  stroke={
                    isSelected ? "#60A5FA" : "rgba(59, 130, 246, 0.38)"
                  }
                  strokeWidth={isSelected ? "2.4" : "1.5"}
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.12 + idx * 0.06,
                    ease: smoothEase,
                  }}
                />
              );
            })}
          </svg>

          {/* CENTER HUB */}
          <motion.div
            initial={{ opacity: 0, scale: 0.55 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            style={{
              position: "absolute",
              left: "50%",
              top: "54%",
              width: "198px",
              height: "198px",
              marginLeft: "-99px",
              marginTop: "-99px",
              background:
                "linear-gradient(145deg, #2563EB 0%, #0D3AA9 55%, #06184A 100%)",
              zIndex: 20,
            }}
            className="rounded-full border-4 border-white/25 shadow-[0_0_55px_rgba(37,99,235,0.45)] flex flex-col items-center justify-center text-center p-4"
          >
            <Cpu className="w-10 h-10 text-white mb-2" />
            <span className="text-lg font-bold text-white leading-tight">
              AI SEO <br />
              Ecosystem
            </span>
          </motion.div>

          {/* 7 SURROUNDING FLOWER PETAL CARDS */}
          {ecosystemNodes.map((node, idx) => {
            const IconComponent = node.icon;
            const isSelected = activeId === node.id;

            return (
              <motion.div
                key={node.id}
                initial={{
                  opacity: 0,
                  scale: 0.45,
                  x: node.bloomFrom.x,
                  y: node.bloomFrom.y,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  y: 0,
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: 0.18 + idx * 0.07,
                  ease: smoothEase,
                }}
                whileHover={{ y: -4 }}
                onMouseEnter={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
                style={{
                  position: "absolute",
                  width: "248px",
                  padding: "18px 18px",
                  zIndex: 30,
                  ...node.posStyle,
                }}
                className={`rounded-2xl border cursor-pointer text-center transition-colors duration-250 shadow-xl ${
                  isSelected
                    ? "bg-white text-[#04070F] border-white shadow-[0_18px_45px_rgba(37,99,235,0.28)]"
                    : "bg-[#070C1A] text-white border-white/15 hover:border-blue-500/60"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl mx-auto mb-2.5 flex items-center justify-center transition-colors ${
                    isSelected
                      ? "bg-blue-600 text-white"
                      : "bg-blue-600/15 border border-blue-500/30 text-blue-400"
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                </div>

                <h3
                  className={`text-sm font-bold leading-snug ${
                    isSelected ? "text-[#04070F]" : "text-white"
                  }`}
                >
                  {node.title}
                </h3>

                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    isSelected ? "text-slate-600" : "text-slate-400"
                  }`}
                >
                  {node.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* MOBILE / TABLET CLEAN STACKED FALLBACK (< lg) */}
        <div className="lg:hidden mt-12 space-y-6">
          <div
            style={{
              background:
                "linear-gradient(145deg, #2563EB 0%, #0D3AA9 55%, #06184A 100%)",
            }}
            className="w-40 h-40 mx-auto rounded-full border-4 border-white/20 flex flex-col items-center justify-center text-center p-4 shadow-xl"
          >
            <Cpu className="w-8 h-8 text-white mb-1.5" />
            <span className="text-sm font-bold text-white leading-tight">
              AI SEO Ecosystem
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ecosystemNodes.map((node, idx) => {
              const IconComponent = node.icon;
              const isSelected = activeId === node.id;

              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  onClick={() => setActiveId(node.id)}
                  style={{ padding: "20px" }}
                  className={`rounded-2xl border cursor-pointer ${
                    isSelected
                      ? "bg-white text-[#04070F] border-white"
                      : "bg-[#070C1A] text-white border-white/12"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-blue-600/20 text-blue-400"
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold">{node.title}</h3>
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isSelected ? "text-slate-600" : "text-slate-400"
                    }`}
                  >
                    {node.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM KEY DISCOVERY CHANNELS BAR WITH OFFICIAL LOGOS */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          style={{ marginTop: "48px" }}
          className="max-w-5xl mx-auto text-center"
        >
          <div className="inline-block px-5 py-1.5 rounded-full bg-blue-600 text-white text-xs font-semibold tracking-wider uppercase mb-4 shadow-lg">
            Key Discovery Channels
          </div>

          <div
            style={{
              padding: "18px 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-around",
              gap: "20px",
            }}
            className="rounded-2xl bg-[#070B16] border border-white/12"
          >
            {/* 1. Google Search */}
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white">
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
                <path
                  fill="#4285F4"
                  d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"
                />
                <path
                  fill="#34A853"
                  d="M12 22c2.7 0 5-.9 6.6-2.5l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.9-1.8-5.7-4.2H3v2.6C4.6 19.8 8 22 12 22z"
                />
                <path
                  fill="#FBBC05"
                  d="M6.3 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H3C2.4 9 2 10.4 2 12s.4 3 1 4.4l3.3-2.6z"
                />
                <path
                  fill="#EA4335"
                  d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9C17 3 14.7 2 12 2 8 2 4.6 4.2 3 7.6l3.3 2.6C7.1 7.8 9.4 6 12 6z"
                />
              </svg>
              <span>Google Search</span>
            </div>

            {/* 2. AI Overviews */}
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white">
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
                <defs>
                  <linearGradient id="aiOverviewGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#4285F4" />
                    <stop offset="60%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 2C12.9 7.6 16.4 11.1 22 12C16.4 12.9 12.9 16.4 12 22C11.1 16.4 7.6 12.9 2 12C7.6 11.1 11.1 7.6 12 2Z"
                  fill="url(#aiOverviewGrad)"
                />
              </svg>
              <span>AI Overviews</span>
            </div>

            {/* 3. ChatGPT (Official OpenAI Knot) */}
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-white shrink-0"
                fill="currentColor"
              >
                <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.8956zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
              </svg>
              <span>ChatGPT</span>
            </div>

            {/* 4. Gemini (Multi-color Sparkle) */}
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white">
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
                <defs>
                  <linearGradient id="geminiGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#4285F4" />
                    <stop offset="35%" stopColor="#A855F7" />
                    <stop offset="70%" stopColor="#EC4899" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 2C13 8 16 11 22 12C16 13 13 16 12 22C11 16 8 13 2 12C8 11 11 8 12 2Z"
                  fill="url(#geminiGrad)"
                />
              </svg>
              <span>Gemini</span>
            </div>

            {/* 5. Perplexity (Official Teal Starburst) */}
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-[#22D3EE] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2v20" />
                <path d="M5 7l7 5 7-5" />
                <path d="M5 17l7-5 7 5" />
                <path d="M5 7v10" />
                <path d="M19 7v10" />
                <path d="M8.5 3.5L12 7l3.5-3.5" />
              </svg>
              <span>Perplexity</span>
            </div>

            {/* 6. Copilot (Official Multi-Color Ribbon) */}
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white">
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
                <path
                  d="M7 5C4.5 5 3 7 3 9.5V15C3 17.5 4.8 19 7.2 19C9.8 19 11 16.5 11.5 14L12.5 9C13 6.5 14.2 5 16.8 5"
                  stroke="#3B82F6"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M17 19C19.5 19 21 17 21 14.5V9C21 6.5 19.2 5 16.8 5C14.2 5 13 7.5 12.5 10L11.5 15C11 17.5 9.8 19 7.2 19"
                  stroke="#10B981"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle cx="8" cy="12" r="2" fill="#EC4899" />
                <circle cx="16" cy="12" r="2" fill="#F59E0B" />
              </svg>
              <span>Copilot</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AiSeoEcosystem;
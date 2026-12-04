import React, { useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw, CloudUpload, ShieldAlert, Wrench, Check } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const carePillars = [
  {
    number: "01",
    title: "WordPress Updates",
    description:
      "Keep WordPress core, themes, and plugins current while testing compatibility before any live push.",
    points: ["Staging compatibility checks", "Zero broken layouts"],
    icon: RefreshCw,
    enterX: -45,
    staggerOffset: false,
  },
  {
    number: "02",
    title: "Website Backups",
    description:
      "Maintain encrypted off-site copies of your database, media, and settings for instant recovery anytime.",
    points: ["Automated daily snapshots", "One-click fast restore"],
    icon: CloudUpload,
    enterX: -20,
    staggerOffset: true,
  },
  {
    number: "03",
    title: "Security Monitoring",
    description:
      "Watch continuously for vulnerabilities, malware, and brute-force attempts to keep your brand protected.",
    points: ["24/7 uptime & threat alerts", "Hardened firewall rules"],
    icon: ShieldAlert,
    enterX: 20,
    staggerOffset: false,
  },
  {
    number: "04",
    title: "Technical Support",
    description:
      "Get fast help with plugin errors, broken features, content updates, or redirect issues affecting SEO.",
    points: ["Priority developer access", "Broken URL & 404 fixes"],
    icon: Wrench,
    enterX: 45,
    staggerOffset: true,
  },
];

const WordPressCarePillars = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="wp-details"
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Asymmetric Editorial Header */}
        <div
          style={{ marginBottom: "56px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
        >
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              OUR WORDPRESS SUPPORT SERVICES
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
              Keep Your WordPress Website <br className="hidden sm:block" />
              <span className="text-[#5285F5]">Healthy & Up to Date</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: smoothEase }}
            className="lg:col-span-5 text-[15px] font-normal text-[#A5ADBC] leading-[1.7]"
          >
            Regular care keeps your pages, media, and SEO structure working
            reliably. We handle updates, backups, security, and technical fixes
            so your team can stay focused on growth.
          </motion.p>
        </div>

        {/* 4 Staggered Interactive Architectural Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {carePillars.map((item, idx) => {
            const IconComponent = item.icon;
            const isActive = idx === activeIndex;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, x: item.enterX }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: smoothEase,
                }}
                whileHover={{ y: -8 }}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                style={{
                  padding: "28px",
                  marginTop: item.staggerOffset ? "24px" : "0px",
                }}
                className={`relative rounded-2xl border cursor-pointer overflow-hidden transition-colors duration-300 ${
                  isActive
                    ? "bg-white text-[#04070F] border-white shadow-[0_20px_50px_rgba(37,99,235,0.22)]"
                    : "bg-[#070B16] text-white border-white/12 hover:border-blue-500/50"
                }`}
              >
                {/* Top Row: Square Icon Badge + Large Index Number */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-200 ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "bg-[#0F182E] border border-blue-500/30 text-blue-400"
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <span
                    className={`text-2xl font-bold tracking-tight transition-colors ${
                      isActive ? "text-slate-200" : "text-white/12"
                    }`}
                  >
                    {item.number}
                  </span>
                </div>

                {/* Title & Description */}
                <h3
                  className={`text-lg font-semibold tracking-tight mb-2.5 ${
                    isActive ? "text-[#04070F]" : "text-white"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`text-sm leading-relaxed mb-6 ${
                    isActive ? "text-slate-600" : "text-slate-400"
                  }`}
                >
                  {item.description}
                </p>

                {/* Concrete Checkpoints */}
                <div
                  className={`pt-4 border-t space-y-2 ${
                    isActive ? "border-slate-200" : "border-white/10"
                  }`}
                >
                  {item.points.map((point) => (
                    <div
                      key={point}
                      className={`flex items-center gap-2 text-xs font-medium ${
                        isActive ? "text-slate-800" : "text-slate-300"
                      }`}
                    >
                      <Check
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? "text-blue-600" : "text-blue-400"
                        }`}
                      />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WordPressCarePillars;
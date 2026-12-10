import React from "react";
import { motion } from "framer-motion";
import { Server, ShieldCheck, Zap, RefreshCw, Headphones, HardDrive, Cpu, Database, Network } from "lucide-react";

const treeNodes = [
  {
    id: "01",
    title: "NVMe SSD Storage",
    category: "Performance",
    description: "Lightning-fast data retrieval & instant page load speeds.",
    icon: <Zap className="w-6 h-6 text-blue-400" />,
    badge: "Tier 1 Speed"
  },
  {
    id: "02",
    title: "Advanced Firewall",
    category: "Security",
    description: "Proactive DDoS mitigation & real-time malware defense.",
    icon: <ShieldCheck className="w-6 h-6 text-cyan-400" />,
    badge: "Ironclad Security"
  },
  {
    id: "03",
    title: "Daily Backups",
    category: "Data Integrity",
    description: "Automated snapshot creation & 1-click disaster recovery.",
    icon: <RefreshCw className="w-6 h-6 text-blue-400" />,
    badge: "Zero Data Loss"
  },
  {
    id: "04",
    title: "99.9% Uptime",
    category: "Reliability",
    description: "Redundant server clusters ensuring 24/7/365 accessibility.",
    icon: <Server className="w-6 h-6 text-cyan-400" />,
    badge: "High Availability"
  },
  {
    id: "05",
    title: "24/7 Support",
    category: "Expertise",
    description: "Round-the-clock assistance from dedicated hosting engineers.",
    icon: <Headphones className="w-6 h-6 text-blue-400" />,
    badge: "Instant Response"
  },
  {
    id: "06",
    title: "Free Migration",
    category: "Onboarding",
    description: "Hassle-free website transfer executed with zero downtime.",
    icon: <HardDrive className="w-6 h-6 text-cyan-400" />,
    badge: "Smooth Transfer"
  }
];

const WebHostingFeatures = () => {
  return (
    <section className="py-24 bg-[#050811] border-t border-b border-white/10 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider inline-block mb-4">
              Infrastructure Tree Flow
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
              Managed Hosting <span className="text-blue-500">Architecture Flow</span>
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Visualizing how our core infrastructure layers branch out to deliver secure, lightning-fast performance for your business.
            </p>
          </motion.div>
        </div>

        {/* Tree Flowchart Container */}
        <div className="relative">
          
          {/* Central Root Node (The Core Engine) */}
          <div className="flex justify-center mb-16 relative">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative z-20 bg-gradient-to-b from-[#090F1E] to-[#02040A] border-2 border-blue-500/60 p-6 sm:p-8 rounded-3xl shadow-[0_0_50px_rgba(37,99,235,0.25)] text-center max-w-md w-full"
            >
              <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center mx-auto mb-4 shadow-inner">
                <Network className="w-8 h-8 text-blue-400" />
              </div>
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">Root Infrastructure</span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1 mb-2">Central Hosting Core</h3>
              <p className="text-slate-300 text-xs sm:text-sm">
                Powering and distributing high-performance resources across all operational branches.
              </p>
            </motion.div>

            {/* Vertical connector line from root */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-12 bg-gradient-to-b from-blue-500 to-cyan-500" />
          </div>

          {/* Branching Grid (Tree Nodes) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {treeNodes.map((node, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-[#090F1E] border border-white/10 hover:border-blue-500/50 p-7 rounded-2xl shadow-xl relative group transition-all duration-300 flex flex-col justify-between"
              >
                {/* Branch Connector Dot */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-blue-500 border-4 border-[#050811] group-hover:scale-125 transition-transform" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                      {node.icon}
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {node.badge}
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Branch: {node.category}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {node.title}
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {node.description}
                  </p>
                </div>

                {/* Bottom Node Indicator */}
                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
                  <span>Node ID: {node.id}</span>
                  <span className="text-blue-400 font-medium">Active Branch</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default WebHostingFeatures;
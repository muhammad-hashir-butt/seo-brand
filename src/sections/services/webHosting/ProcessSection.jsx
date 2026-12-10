import React from "react";
import { motion } from "framer-motion";
import { Search, Lightbulb, Code2, Rocket, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: <Search className="w-6 h-6 text-blue-400" />,
    title: "Discovery & Analysis",
    description: "We analyze your website architecture, performance bottlenecks, and business requirements to craft the ideal hosting solution.",
    badge: "Initial Audit"
  },
  {
    number: "02",
    icon: <Lightbulb className="w-6 h-6 text-cyan-400" />,
    title: "Strategy & Setup",
    description: "We configure your server environment with optimized caching, high-end security protocols, and blazing-fast SSD storage.",
    badge: "Architecture"
  },
  {
    number: "03",
    icon: <Code2 className="w-6 h-6 text-blue-400" />,
    title: "Seamless Migration",
    description: "Our experts handle your complete website and database migration with zero downtime and rigorous testing.",
    badge: "Zero Downtime"
  },
  {
    number: "04",
    icon: <Rocket className="w-6 h-6 text-cyan-400" />,
    title: "Launch & 24/7 Monitoring",
    description: "We go live and provide continuous 24/7 performance monitoring, automated daily backups, and expert technical support.",
    badge: "Live & Secured"
  },
];

const ProcessSection = () => {
  return (
    <section className="py-24 bg-[#02040A] relative overflow-hidden">
      {/* Background Glow Elements */}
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
              Step-by-Step Execution
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
              Our Streamlined Onboarding <span className="text-blue-500">Process</span>
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              How we get your business website up and running on our managed hosting infrastructure with zero friction.
            </p>
          </motion.div>
        </div>

        {/* Connected Steps Grid / Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-[#090F1E] border border-white/10 p-8 rounded-3xl relative flex flex-col justify-between hover:border-blue-500/50 transition-all duration-300 group shadow-xl"
            >
              <div>
                {/* Top Badge & Number */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600/20 transition-all duration-300">
                    {step.icon}
                  </div>
                  <span className="text-4xl font-extrabold text-white/10 group-hover:text-blue-500/30 transition-colors">
                    {step.number}
                  </span>
                </div>

                {/* Badge Tag */}
                <span className="inline-block text-[11px] font-semibold text-blue-400 uppercase tracking-wider bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full mb-3">
                  {step.badge}
                </span>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              {/* Bottom Interactive Indicator */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-500 group-hover:text-slate-300 transition-colors">
                <span className="font-medium">Phase {step.number}</span>
                <ArrowRight className="w-4 h-4 text-blue-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </div>

              {/* Bottom Glowing Accent Line */}
              <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default ProcessSection;
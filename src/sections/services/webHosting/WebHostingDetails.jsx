import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Zap, Database, CheckCircle, Server } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const WebHostingDetails = () => {
  return (
    <section className="py-24 bg-[#050811] relative overflow-hidden border-t border-b border-white/10">
      {/* Background Glow Elements */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        
        {/* Section Header (No fake AI badges, clean editorial title) */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: smoothEase }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
              The Real Engineering Behind Our <span className="text-blue-500">Managed Hosting</span>
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              We built our infrastructure to solve the exact pain points growing businesses face—slow page speeds, unexpected downtime, and vulnerable servers. Here is how our stack operates under the hood.
            </p>
          </motion.div>
        </div>

        {/* Content Flow with Side-Slide Animations */}
        <div className="space-y-20 text-slate-300 leading-relaxed">
          
          {/* Block 1: Left Slide Animation */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 text-blue-400 font-semibold text-sm uppercase tracking-wider">
              <Zap className="w-5 h-5" />
              <span>NVMe Storage & Edge Caching</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Why Standard Shared Hosting Destroys Your Conversion Rates
            </h3>
            <p className="text-base sm:text-lg text-slate-300">
              When a user clicks on your website, every millisecond of delay increases your bounce rate exponentially. Most budget hosting providers cram hundreds of resource-heavy websites onto single, overloaded servers running mechanical hard drives. We took a completely different path. Every account on our network sits on enterprise-grade NVMe SSD storage arrays paired with intelligent server-side caching mechanisms like Redis and OPcache. This means database queries resolve instantly, static assets are delivered via lightning-fast edge nodes, and your Core Web Vitals scores stay comfortably in the green zone.
            </p>
          </motion.div>

          {/* Block 2: Right Slide Animation */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="space-y-4 pt-10 border-t border-white/10"
          >
            <div className="flex items-center gap-3 text-cyan-400 font-semibold text-sm uppercase tracking-wider">
              <ShieldCheck className="w-5 h-5" />
              <span>Proactive Threat Defense & Isolation</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Absolute Security Without Sacrificing Website Performance
            </h3>
            <p className="text-base sm:text-lg text-slate-300">
              Security shouldn't feel like a heavy burden slowing your site down. Our engineers deploy custom Web Application Firewalls (WAF) that analyze incoming traffic patterns in real-time, blocking malicious SQL injection attempts, brute-force attacks, and DDoS traffic before they ever touch your application. Because each account runs in a strictly isolated virtual container, an issue on a neighboring site can never cascade into your environment. Plus, free SSL certificates and TLS 1.3 encryption come standard out of the box.
            </p>
          </motion.div>

          {/* Block 3: Left Slide Animation */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="space-y-4 pt-10 border-t border-white/10"
          >
            <div className="flex items-center gap-3 text-blue-400 font-semibold text-sm uppercase tracking-wider">
              <Database className="w-5 h-5" />
              <span>Redundancy & Instant Disaster Recovery</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Zero-Downtime Architecture and Automated Daily Snapshots
            </h3>
            <p className="text-base sm:text-lg text-slate-300">
              Hardware failures happen in the tech world—it’s how you prepare for them that matters. Our server clusters feature automated failover systems. If a primary node experiences an anomaly, traffic instantly reroutes to a secondary node within milliseconds, ensuring your visitors never experience a broken connection. Behind the scenes, automated cron-based snapshots back up your entire file system and database daily. If someone accidentally deletes a critical file or a plugin update breaks your layout, restoring your site to its exact prior state takes literally one click.
            </p>
          </motion.div>

          {/* Bottom Highlights with Scale-Up Animation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="pt-12 border-t border-white/10 bg-[#090F1E] p-8 sm:p-12 rounded-3xl border border-white/15 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Server className="w-6 h-6 text-blue-400" />
              Core Infrastructure Guarantees
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex items-start gap-3 bg-[#050811]/60 p-4 rounded-xl border border-white/5">
                <CheckCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200">100% dedicated allocation of CPU cores and RAM with zero resource throttling</span>
              </div>
              <div className="flex items-start gap-3 bg-[#050811]/60 p-4 rounded-xl border border-white/5">
                <CheckCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200">Global Content Delivery Network integration for lightning-fast international delivery</span>
              </div>
              <div className="flex items-start gap-3 bg-[#050811]/60 p-4 rounded-xl border border-white/5">
                <CheckCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200">Staging environments included for testing PHP updates, themes, and code safely</span>
              </div>
              <div className="flex items-start gap-3 bg-[#050811]/60 p-4 rounded-xl border border-white/5">
                <CheckCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200">24/7/365 direct access to senior hosting engineers via priority support channels</span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default WebHostingDetails;
import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const ContentWritingHero = () => {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[#02040A]">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="lg:col-span-7 space-y-6"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-tight">
              Professional Content Writing <br />
              <span className="text-blue-500 font-semibold">Services</span> for Businesses
            </h1>

            <p className="text-slate-300 text-sm sm:text-base font-normal leading-relaxed max-w-xl">
              RankApex delivers strategic content writing services with keyword research, SEO optimization, engaging blog posts, website copywriting, and brand storytelling to drive organic growth.
            </p>

            {/* Checkpoints Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 pt-1">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                <span className="text-sm font-medium text-slate-200">SEO-Optimized Content</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                <span className="text-sm font-medium text-slate-200">Engaging Website Copy</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                <span className="text-sm font-medium text-slate-200">Thorough Topic Research</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                <span className="text-sm font-medium text-slate-200">Plagiarism-Free Writing</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-3">
              <a
                href="/our-work"
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/25 flex items-center justify-center"
              >
                VIEW OUR WORK
              </a>

              <a
                href="#contact"
                className="px-6 py-3 rounded-lg border border-white/20 hover:bg-white/10 text-white font-semibold text-sm transition-all bg-[#090F1E]/80 flex items-center justify-center"
              >
                START YOUR PROJECT
              </a>
            </div>

          </motion.div>

          {/* Right Image / Mockup */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: smoothEase, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-blue-600/20 rounded-2xl blur-2xl" />
              
              <div className="relative bg-[#090F1E] border border-white/15 p-2.5 rounded-2xl shadow-2xl backdrop-blur-md">
                <div className="bg-[#02040A] rounded-xl overflow-hidden border border-white/10 p-1">
                  <img 
                    src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80" 
                    alt="Content Writing Services" 
                    className="rounded-lg w-full h-[280px] sm:h-[320px] object-cover opacity-90 hover:opacity-100 transition-opacity"
                  />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContentWritingHero;
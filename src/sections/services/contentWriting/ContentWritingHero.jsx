import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const ContentWritingHero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#02040A] pt-32 pb-12 sm:pt-36 lg:pt-40 lg:pb-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left Content */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Clean Tag without the line */}
            <div className="mb-5">
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-blue-400">
                Content Writing Services
              </span>
            </div>

            <h1 className="text-[40px] sm:text-[52px] lg:text-[58px] font-semibold leading-[1.1] tracking-tight text-white">
              Content That Speaks.

              <span className="block mt-1 text-blue-500">
                Words That Work.
              </span>
            </h1>

            <p className="max-w-xl mt-6 text-[16px] sm:text-[17px] leading-relaxed text-slate-300">
              Engage your audience, strengthen your brand, and improve
              your search visibility with professionally written
              content that delivers real value.
            </p>

            <p className="max-w-xl mt-4 text-[15px] leading-[1.85] text-slate-400">
              At RankApex, we create strategic content that connects
              your business with the right audience. From SEO-focused
              articles and engaging blog posts to compelling website
              copy, our writing services are built around your brand,
              your customers, and your business goals.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">

              <motion.a
                href="/#contact"
                whileHover={reduceMotion ? {} : { y: -2 }}
                whileTap={reduceMotion ? {} : { scale: 0.98 }}
                className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-md bg-blue-600 hover:bg-blue-500 text-sm font-semibold text-white transition-colors duration-200"
              >
                Discuss Your Project

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </motion.a>

              <Link
                to="/our-work"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                View Our Work
                <ArrowUpRight size={16} />
              </Link>

            </div>
          </motion.div>

          {/* Right Image (Clean, Modern, Real Workspace look) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: reduceMotion ? 0 : 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            <div className="group relative overflow-hidden rounded-xl bg-[#0A101A] border border-white/10 shadow-2xl">

              <img
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=85"
                alt="Professional content writing and creative laptop workspace"
                className="w-full h-[300px] sm:h-[400px] lg:h-[460px] object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-105"
                fetchPriority="high"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

            </div>

            <div className="flex items-center justify-between gap-3 mt-4 pb-4 border-b border-white/10 px-1">
              <span className="text-xs text-slate-400">
                Research. Strategy. Writing.
              </span>

              <span className="text-xs text-blue-400 font-medium">
                RankApex Content
              </span>
            </div>

          </motion.div>

        </div>

        {/* Service Highlights */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: reduceMotion ? 0 : 0.3,
          }}
          className="mt-12 lg:mt-16 grid gap-5 sm:grid-cols-3 border-t border-white/10 pt-7"
        >
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />

            <span className="text-sm font-medium text-slate-300">
              SEO Content Writing
            </span>
          </div>

          <div className="flex items-center gap-3 sm:justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />

            <span className="text-sm font-medium text-slate-300">
              Website Copywriting
            </span>
          </div>

          <div className="flex items-center gap-3 sm:justify-end">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />

            <span className="text-sm font-medium text-slate-300">
              Blog & Article Writing
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ContentWritingHero;
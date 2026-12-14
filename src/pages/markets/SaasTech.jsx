
import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Search, Target, Monitor, TrendingUp, Plus } from "lucide-react";

const serif = { fontFamily: '"Playfair Display", Georgia, serif' };

const services = [
  {
    icon: Search,
    title: "SaaS Keyword Strategy",
    text: "Target commercial, comparison, integration, and problem-solving keywords that connect your software with relevant buyers.",
    href: "/services/seo",
  },
  {
    icon: Monitor,
    title: "Technical SEO",
    text: "Improve crawling, rendering, internal linking, and website performance across your software platform.",
    href: "/services/technical-seo",
  },
  {
    icon: Target,
    title: "Product-Led Content",
    text: "Develop product pages, comparison guides, use cases, and educational content that supports buying decisions.",
    href: "/services/content-writing",
  },
  {
    icon: TrendingUp,
    title: "AI Search Visibility",
    text: "Make your product information and technical expertise easier for search and AI systems to understand.",
    href: "/services/ai-seo",
  },
];

const faqs = [
  {
    q: "Why is SEO important for SaaS companies?",
    a: "SEO helps potential customers discover software solutions while researching business problems, evaluating alternatives, and comparing products.",
  },
  {
    q: "Can SEO help generate product demos and trials?",
    a: "Yes. Relevant keyword targeting, useful product pages, and clear conversion paths can help attract qualified visitors who are more likely to request a demonstration or register for a trial.",
  },
  {
    q: "Do you work with early-stage technology startups?",
    a: "Yes. We can develop a search strategy around your product, available resources, target audience, and business growth priorities.",
  },
];

const SaasTech = () => {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "SEO for SaaS & Tech Startups | SEO & Growth";
  }, []);

  return (
    <section
      id="saas-tech"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="bg-white text-[#151515] overflow-hidden pt-[120px] sm:pt-[140px] pb-16 lg:pb-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* HERO */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.7 }}
          >
            <p className="flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.17em] text-[#287A58]">
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />
              SEO FOR SAAS & TECHNOLOGY
            </p>

            <h1 style={serif} className="mt-5 text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.13] tracking-tight">
              Built for Innovation.
              <span className="block text-[#287A58]">Optimized for Growth.</span>
            </h1>

            <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.8] text-[#555555]">
              Help the right customers discover your software. We build
              search marketing strategies for SaaS companies and technology
              startups looking to increase product visibility, qualified
              trials, and meaningful business opportunities.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {["Qualified Organic Traffic", "Product Discovery", "Demo & Trial Acquisition", "Scalable SEO Strategy"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-[16px]">
                  <CheckCircle2 size={20} className="shrink-0 text-[#287A58]" />
                  {item}
                </div>
              ))}
            </div>

            <a href="/#contact" className="mt-7 inline-flex items-center gap-3 bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 rounded-xl font-semibold transition-colors">
              Grow Your SaaS Business <ArrowRight size={19} />
            </a>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.75 }}
            className="group overflow-hidden rounded-[22px] bg-[#E9FBF3]"
          >
            <img
              src="https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Software developers working together in a technology office"
              className="w-full h-[300px] sm:h-[400px] lg:h-[460px] object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          </motion.div>
        </div>

        {/* INDUSTRY CHALLENGES */}
        <div className="mt-16 lg:mt-20 grid lg:grid-cols-2 gap-8 lg:gap-14 border-y border-[#E5E5E5] py-10">
          <h2 style={serif} className="text-[34px] sm:text-[44px] leading-tight">
            Great Software Deserves
            <span className="block text-[#287A58]">Greater Visibility.</span>
          </h2>
          <div className="text-[17px] leading-[1.8] text-[#555555] space-y-4">
            <p>Software buyers rarely make decisions immediately. They research challenges, compare features, evaluate pricing, and explore competing solutions.</p>
            <p>We help address competitive keywords, limited product awareness, complex websites, and organic traffic that fails to become qualified leads.</p>
          </div>
        </div>

        {/* SEO SERVICES */}
        <div className="mt-14">
          <p className="text-sm tracking-widest font-semibold text-[#287A58]">OUR SAAS SEO SOLUTIONS</p>
          <h2 style={serif} className="mt-3 text-[36px] sm:text-[46px]">A Search Strategy Built Around Your Product.</h2>

          <div className="mt-7 grid sm:grid-cols-2 gap-x-12">
            {services.map(({ icon: Icon, title, text, href }, i) => (
              <motion.div
                key={title}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : i * 0.08 }}
                className="py-7 border-b border-[#E5E5E5]"
              >
                <Icon size={32} strokeWidth={1.5} className="text-[#287A58]" />
                <h3 style={serif} className="mt-4 text-[27px]">{title}</h3>
                <p className="mt-3 text-[16px] leading-[1.8] text-[#666666]">{text}</p>
                <Link to={href} className="mt-4 inline-flex items-center gap-2 font-semibold text-[#287A58]">
                  Explore Service <ArrowRight size={17} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* WORKING PROCESS */}
        <div className="mt-14 bg-[#E9FBF3] rounded-[20px] p-7 sm:p-10">
          <h2 style={serif} className="text-[34px] sm:text-[42px]">From Discovery to Acquisition.</h2>
          <div className="mt-7 grid md:grid-cols-3 gap-7">
            {[
              ["01", "Research", "Understand your product, competitors, audience, and customer acquisition goals."],
              ["02", "Optimize", "Improve technical performance and create content across the software buying journey."],
              ["03", "Measure", "Track organic visibility, trials, demos, and qualified customer enquiries."],
            ].map(([number, title, text]) => (
              <div key={number}>
                <span style={serif} className="text-[38px] text-[#287A58]">{number}</span>
                <h3 style={serif} className="text-[26px] mt-2">{title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#555555]">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 style={serif} className="text-[36px] sm:text-[44px] text-center">SaaS SEO Questions.</h2>
          <div className="mt-7 border-t border-[#E5E5E5]">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border-b border-[#E5E5E5]">
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex justify-between items-center gap-4 py-6 text-[19px] font-medium">
                  {q}
                  <Plus className="shrink-0 text-[#287A58] group-open:rotate-45 transition-transform" size={21} />
                </summary>
                <p className="pb-6 text-[17px] leading-[1.8] text-[#666666]">{a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* FINAL CONTACT */}
        <div className="mt-14 text-center">
          <h2 style={serif} className="text-[34px] sm:text-[42px]">Ready to Grow Your Software Business?</h2>
          <a href="/#contact" className="mt-6 inline-flex items-center gap-3 bg-[#A3F7D2] hover:bg-[#82E8BC] rounded-xl px-7 py-4 font-semibold">
            Discuss Your SEO Strategy <ArrowRight size={19} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default SaasTech;


import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Briefcase, Network, Target, TrendingUp, Plus } from "lucide-react";

const serif = { fontFamily: '"Playfair Display", Georgia, serif' };

const services = [
  {
    icon: Briefcase,
    title: "B2B Search Strategy",
    text: "Target commercial and informational searches across complex business buying journeys and industry-specific requirements.",
    href: "/services/seo",
  },
  {
    icon: Network,
    title: "Enterprise Technical SEO",
    text: "Improve large website architectures, crawling, indexing, internal linking, performance, and scalable technical processes.",
    href: "/services/technical-seo",
  },
  {
    icon: Target,
    title: "Decision-Maker Content",
    text: "Build useful industry guides, service pages, solution comparisons, and content that supports procurement decisions.",
    href: "/services/content-writing",
  },
  {
    icon: TrendingUp,
    title: "Commercial Performance Analytics",
    text: "Connect search performance with qualified enquiries and sales pipeline measurements where data integrations permit.",
    href: "/services/web-analytics",
  },
];

const faqs = [
  {
    q: "How is B2B SEO different from consumer SEO?",
    a: "B2B purchases often involve longer evaluation periods, multiple decision-makers, specialized requirements, and higher-value commercial relationships. SEO should support that complete buying journey.",
  },
  {
    q: "Can you work with large enterprise websites?",
    a: "Our approach can include technical audits, content planning, scalable optimization, and collaboration with internal development and marketing teams.",
  },
  {
    q: "How do you measure B2B SEO success?",
    a: "We focus on relevant search visibility, qualified enquiries, lead quality, and contribution to the sales pipeline when reliable tracking and attribution are available.",
  },
];

const B2BEnterprise = () => {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "B2B & Enterprise SEO Services | SEO & Growth";
  }, []);

  return (
    <section id="b2b-enterprise" style={{ fontFamily: '"Inter", sans-serif' }} className="bg-white text-[#151515] overflow-hidden pt-[120px] sm:pt-[140px] pb-16 lg:pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* HERO */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div initial={reducedMotion ? false : { opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reducedMotion ? 0 : 0.7 }}>
            <p className="flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.17em] text-[#287A58]">
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />
              SEO FOR B2B & ENTERPRISE
            </p>

            <h1 style={serif} className="mt-5 text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.13] tracking-tight">
              Search Strategies
              <span className="block text-[#287A58]">Built for Business at Scale.</span>
            </h1>

            <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.8] text-[#555555]">
              Strengthen your organization's digital presence with
              commercially focused SEO. We help B2B and enterprise
              businesses reach relevant decision-makers, improve
              search visibility, and create qualified growth opportunities.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {["Enterprise Search Visibility", "Qualified B2B Leads", "Scalable SEO Infrastructure", "Sales Pipeline Insights"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-[16px]">
                  <CheckCircle2 size={20} className="shrink-0 text-[#287A58]" />
                  {item}
                </div>
              ))}
            </div>

            <a href="/#contact" className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 font-semibold">
              Build Your Enterprise Strategy <ArrowRight size={19} />
            </a>
          </motion.div>

          <div className="group overflow-hidden rounded-[22px] bg-[#E9FBF3]">
            <img
              src="https://images.pexels.com/photos/7793672/pexels-photo-7793672.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Corporate business team discussing enterprise strategy in a conference room"
              className="w-full h-[300px] sm:h-[400px] lg:h-[460px] object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          </div>
        </div>

        {/* CHALLENGES */}
        <div className="mt-16 lg:mt-20 grid lg:grid-cols-2 gap-8 lg:gap-14 py-10 border-y border-[#E5E5E5]">
          <h2 style={serif} className="text-[34px] sm:text-[44px] leading-tight">
            Complex Businesses Need
            <span className="block text-[#287A58]">Clear Search Strategies.</span>
          </h2>
          <div className="space-y-4 text-[17px] leading-[1.8] text-[#555555]">
            <p>Enterprise buying decisions involve research, stakeholder discussions, technical evaluations, and commercial assessments. Your website should provide useful information throughout that process.</p>
            <p>We help address complex site architectures, fragmented content, competitive commercial keywords, and disconnected marketing and sales measurements.</p>
          </div>
        </div>

        {/* SERVICES */}
        <div className="mt-14">
          <p className="text-sm font-semibold tracking-widest text-[#287A58]">OUR B2B & ENTERPRISE SEO SOLUTIONS</p>
          <h2 style={serif} className="mt-3 text-[36px] sm:text-[46px]">Engineered for Meaningful Commercial Growth.</h2>
          <div className="mt-7 grid sm:grid-cols-2 gap-x-12">
            {services.map(({ icon: Icon, title, text, href }, i) => (
              <motion.div key={title} initial={reducedMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : i * 0.08 }} className="py-7 border-b border-[#E5E5E5]">
                <Icon size={32} strokeWidth={1.5} className="text-[#287A58]" />
                <h3 style={serif} className="mt-4 text-[27px]">{title}</h3>
                <p className="mt-3 text-[16px] leading-[1.8] text-[#666666]">{text}</p>
                <Link to={href} className="mt-4 inline-flex items-center gap-2 text-[#287A58] font-semibold">Explore Service <ArrowRight size={17} /></Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* PROCESS */}
        <div className="mt-14 rounded-[20px] bg-[#E9FBF3] p-7 sm:p-10">
          <h2 style={serif} className="text-[34px] sm:text-[42px]">A Search Strategy That Scales With You.</h2>
          <div className="mt-7 grid md:grid-cols-3 gap-7">
            {[
              ["01", "Commercial Research", "Understand business objectives, industry competition, procurement requirements, and customer segments."],
              ["02", "Strategic Execution", "Develop technical improvements and content strategies in collaboration with relevant internal teams."],
              ["03", "Performance Insights", "Review qualified leads, search performance, conversion data, and measurable commercial opportunities."],
            ].map(([num, title, text]) => (
              <div key={num}>
                <span style={serif} className="text-[38px] text-[#287A58]">{num}</span>
                <h3 style={serif} className="mt-2 text-[26px]">{title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#555555]">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 style={serif} className="text-[36px] sm:text-[44px] text-center">B2B & Enterprise SEO Questions.</h2>
          <div className="mt-7 border-t border-[#E5E5E5]">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border-b border-[#E5E5E5]">
                <summary className="list-none [&::-webkit-details-marker]:hidden flex items-center justify-between gap-4 py-6 cursor-pointer text-[19px] font-medium">
                  {q}<Plus size={21} className="shrink-0 text-[#287A58] transition-transform group-open:rotate-45" />
                </summary>
                <p className="pb-6 text-[17px] leading-[1.8] text-[#666666]">{a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <h2 style={serif} className="text-[34px] sm:text-[42px]">Make Search Part of Your Business Growth.</h2>
          <a href="/#contact" className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 font-semibold">
            Discuss Your Enterprise SEO <ArrowRight size={19} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default B2BEnterprise;

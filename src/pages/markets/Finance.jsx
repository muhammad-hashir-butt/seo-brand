
import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Calculator, ShieldCheck, MapPin, FileText, Plus } from "lucide-react";

const serif = { fontFamily: '"Playfair Display", Georgia, serif' };

const services = [
  {
    icon: Calculator,
    title: "Accounting & Finance SEO",
    text: "Improve visibility for bookkeeping, accounting, tax preparation, and relevant financial consulting services.",
    href: "/services/seo",
  },
  {
    icon: MapPin,
    title: "Local Professional Visibility",
    text: "Help businesses and individuals discover accounting professionals operating within their local markets.",
    href: "/services/local-seo",
  },
  {
    icon: ShieldCheck,
    title: "Authority & Technical SEO",
    text: "Strengthen website structure, accessibility, professional credentials, and clear business information.",
    href: "/services/technical-seo",
  },
  {
    icon: FileText,
    title: "Financial Content Strategy",
    text: "Develop educational resources and service information reviewed by appropriately qualified professionals.",
    href: "/services/content-writing",
  },
];

const faqs = [
  {
    q: "Why is SEO important for accounting firms?",
    a: "SEO helps potential customers discover accounting, tax preparation, and financial services while researching professionals who can support their needs.",
  },
  {
    q: "Can you help with seasonal tax-related searches?",
    a: "Yes. Content planning can align with relevant filing seasons and customer demand. Tax dates and technical advice should be verified for the applicable jurisdiction.",
  },
  {
    q: "How do you develop trustworthy financial content?",
    a: "We focus on clear explanations, accurate service information, and professional review. We avoid unsupported financial claims and promises of investment or tax outcomes.",
  },
];

const Finance = () => {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "Finance & Accounting SEO Services | SEO & Growth";
  }, []);

  return (
    <section id="finance" style={{ fontFamily: '"Inter", sans-serif' }} className="bg-white text-[#151515] overflow-hidden pt-[120px] sm:pt-[140px] pb-16 lg:pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* HERO */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div initial={reducedMotion ? false : { opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reducedMotion ? 0 : 0.7 }}>
            <p className="flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.17em] text-[#287A58]">
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />
              SEO FOR FINANCE & ACCOUNTING
            </p>

            <h1 style={serif} className="mt-5 text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.13] tracking-tight">
              Build Digital Authority.
              <span className="block text-[#287A58]">Earn Meaningful Trust.</span>
            </h1>

            <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.8] text-[#555555]">
              Help the right clients discover your financial expertise.
              We develop search marketing strategies for accountants,
              tax professionals, and financial businesses that value
              credibility, relevance, and long-term client relationships.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {["Professional Search Visibility", "Local Client Discovery", "Trust-Focused Content", "Qualified Business Enquiries"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-[16px]">
                  <CheckCircle2 size={20} className="shrink-0 text-[#287A58]" />
                  {item}
                </div>
              ))}
            </div>

            <a href="/#contact" className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 font-semibold">
              Grow Your Financial Practice <ArrowRight size={19} />
            </a>
          </motion.div>

          <div className="group overflow-hidden rounded-[22px] bg-[#E9FBF3]">
            <img
              src="https://images.pexels.com/photos/6964119/pexels-photo-6964119.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Accounting professionals reviewing financial documents and calculations"
              className="w-full h-[300px] sm:h-[400px] lg:h-[460px] object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          </div>
        </div>

        {/* CHALLENGES */}
        <div className="mt-16 lg:mt-20 grid lg:grid-cols-2 gap-8 lg:gap-14 border-y border-[#E5E5E5] py-10">
          <h2 style={serif} className="text-[34px] sm:text-[44px] leading-tight">
            Financial Expertise
            <span className="block text-[#287A58]">Should Be Discoverable.</span>
          </h2>
          <div className="space-y-4 text-[17px] leading-[1.8] text-[#555555]">
            <p>Financial decisions require confidence. Potential clients evaluate professional qualifications, relevant experience, clear explanations, and the services your firm provides.</p>
            <p>We help address competitive finance keywords, inconsistent business information, outdated educational resources, and limited visibility for specialized accounting services.</p>
          </div>
        </div>

        {/* SERVICES */}
        <div className="mt-14">
          <p className="text-sm font-semibold tracking-widest text-[#287A58]">OUR FINANCE SEO SOLUTIONS</p>
          <h2 style={serif} className="mt-3 text-[36px] sm:text-[46px]">A Strategy Centered on Credibility.</h2>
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
          <h2 style={serif} className="text-[34px] sm:text-[42px]">From Financial Questions to Client Relationships.</h2>
          <div className="mt-7 grid md:grid-cols-3 gap-7">
            {[
              ["01", "Research", "Understand your professional services, target clients, seasonal demand, and competitors."],
              ["02", "Establish Authority", "Improve professional profiles, service pages, local visibility, and approved educational content."],
              ["03", "Measure Progress", "Evaluate relevant organic traffic, consultation enquiries, and service-specific lead quality."],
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
          <h2 style={serif} className="text-[36px] sm:text-[44px] text-center">Finance & Accounting SEO Questions.</h2>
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
          <h2 style={serif} className="text-[34px] sm:text-[42px]">Connect Your Expertise With the Right Clients.</h2>
          <a href="/#contact" className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 font-semibold">
            Discuss Your Finance SEO Strategy <ArrowRight size={19} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Finance;

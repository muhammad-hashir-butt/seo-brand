
import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Scale, MapPin, FileText, Target, Plus } from "lucide-react";

const serif = { fontFamily: '"Playfair Display", Georgia, serif' };

const services = [
  {
    icon: Scale,
    title: "Law Firm SEO",
    text: "Improve visibility for your legal specialties, attorney profiles, practice areas, and relevant client searches.",
    href: "/services/seo",
  },
  {
    icon: MapPin,
    title: "Local Legal Search",
    text: "Strengthen local discovery through accurate business listings, eligible business profiles, and location-specific content.",
    href: "/services/local-seo",
  },
  {
    icon: FileText,
    title: "Legal Authority Content",
    text: "Develop informative legal resources and practice area content, subject to attorney review and approval.",
    href: "/services/content-writing",
  },
  {
    icon: Target,
    title: "Legal Advertising",
    text: "Plan relevant paid search campaigns around eligible legal services and meaningful consultation enquiries.",
    href: "/services/google-ads",
  },
];

const faqs = [
  {
    q: "Why do law firms need SEO?",
    a: "SEO helps potential clients discover attorneys and law firms while searching for information and relevant legal assistance.",
  },
  {
    q: "Can you target specific legal practice areas?",
    a: "Yes. Strategies can focus on your firm's actual specialties, including family law, business law, estate planning, and other practice areas.",
  },
  {
    q: "How do you handle legal advertising requirements?",
    a: "Content and advertising claims should be reviewed by the firm against applicable professional and jurisdiction-specific rules. We avoid unsupported promises about legal outcomes.",
  },
];

const Legal = () => {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "SEO Services for Law Firms & Attorneys | SEO & Growth";
  }, []);

  return (
    <section id="legal" style={{ fontFamily: '"Inter", sans-serif' }} className="bg-white text-[#151515] overflow-hidden pt-[120px] sm:pt-[140px] pb-16 lg:pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* HERO */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div initial={reducedMotion ? false : { opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reducedMotion ? 0 : 0.7 }}>
            <p className="flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.17em] text-[#287A58]">
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />
              SEO FOR LAW FIRMS & LEGAL
            </p>

            <h1 style={serif} className="mt-5 text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.13] tracking-tight">
              Make Your Legal Expertise
              <span className="block text-[#287A58]">Easier to Find.</span>
            </h1>

            <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.8] text-[#555555]">
              Build a credible search presence for your law firm.
              Our legal SEO strategies connect your practice areas
              with potential clients actively researching legal
              services and professional representation.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {["Practice Area Visibility", "Local Attorney Searches", "Professional Authority", "Consultation Enquiries"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-[16px]">
                  <CheckCircle2 size={20} className="shrink-0 text-[#287A58]" />
                  {item}
                </div>
              ))}
            </div>

            <a href="/#contact" className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 font-semibold">
              Grow Your Law Firm <ArrowRight size={19} />
            </a>
          </motion.div>

          <div className="group overflow-hidden rounded-[22px] bg-[#E9FBF3]">
            <img
              src="https://images.pexels.com/photos/7841456/pexels-photo-7841456.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Legal professionals meeting with clients in a law office"
              className="w-full h-[300px] sm:h-[400px] lg:h-[460px] object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          </div>
        </div>

        {/* CHALLENGES */}
        <div className="mt-16 lg:mt-20 grid lg:grid-cols-2 gap-8 lg:gap-14 border-y border-[#E5E5E5] py-10">
          <h2 style={serif} className="text-[34px] sm:text-[44px] leading-tight">
            Be Visible When Clients
            <span className="block text-[#287A58]">Need Legal Guidance.</span>
          </h2>
          <div className="space-y-4 text-[17px] leading-[1.8] text-[#555555]">
            <p>Potential legal clients often search during important and uncertain moments. They need clear information about your expertise, location, experience, and consultation process.</p>
            <p>Our approach addresses competitive practice-area keywords, weak local visibility, unclear service pages, and unnecessary barriers to contacting your firm.</p>
          </div>
        </div>

        {/* SERVICES */}
        <div className="mt-14">
          <p className="text-sm tracking-widest font-semibold text-[#287A58]">OUR LEGAL SEO SOLUTIONS</p>
          <h2 style={serif} className="mt-3 text-[36px] sm:text-[46px]">Built Around Your Legal Practice.</h2>
          <div className="mt-7 grid sm:grid-cols-2 gap-x-12">
            {services.map(({ icon: Icon, title, text, href }, i) => (
              <motion.div key={title} initial={reducedMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : i * 0.08 }} className="py-7 border-b border-[#E5E5E5]">
                <Icon size={32} strokeWidth={1.5} className="text-[#287A58]" />
                <h3 style={serif} className="mt-4 text-[27px]">{title}</h3>
                <p className="mt-3 text-[16px] leading-[1.8] text-[#666666]">{text}</p>
                <Link to={href} className="mt-4 inline-flex items-center gap-2 font-semibold text-[#287A58]">Explore Service <ArrowRight size={17} /></Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* PROCESS */}
        <div className="mt-14 bg-[#E9FBF3] rounded-[20px] p-7 sm:p-10">
          <h2 style={serif} className="text-[34px] sm:text-[42px]">From Legal Search to Consultation.</h2>
          <div className="mt-7 grid md:grid-cols-3 gap-7">
            {[
              ["01", "Understand", "Evaluate your practice areas, jurisdiction, competition, and potential client searches."],
              ["02", "Strengthen", "Improve legal service pages, local visibility, attorney profiles, and approved educational content."],
              ["03", "Evaluate", "Review relevant organic traffic and qualified consultation enquiries without collecting unnecessary sensitive information."],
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
          <h2 style={serif} className="text-[36px] sm:text-[44px] text-center">Law Firm SEO Questions.</h2>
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
          <h2 style={serif} className="text-[34px] sm:text-[42px]">Build a Stronger Digital Presence for Your Firm.</h2>
          <a href="/#contact" className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 font-semibold">
            Discuss Your Legal SEO Strategy <ArrowRight size={19} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Legal;

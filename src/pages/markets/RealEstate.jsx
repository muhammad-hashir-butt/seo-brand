
import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Building2, MapPin, Search, TrendingUp, Plus } from "lucide-react";

const serif = { fontFamily: '"Playfair Display", Georgia, serif' };

const services = [
  {
    icon: Building2,
    title: "Real Estate Website SEO",
    text: "Optimize property listings, agent profiles, brokerage pages, and relevant real estate search opportunities.",
    href: "/services/seo",
  },
  {
    icon: MapPin,
    title: "Location-Based SEO",
    text: "Develop useful neighborhood and market pages around the actual locations where your agency operates.",
    href: "/services/local-seo",
  },
  {
    icon: Search,
    title: "Property Website Optimization",
    text: "Improve listing architecture, image performance, property filters, indexing, and mobile browsing.",
    href: "/services/technical-seo",
  },
  {
    icon: TrendingUp,
    title: "Real Estate Lead Generation",
    text: "Build targeted paid search campaigns designed around relevant buyer, seller, and property enquiries.",
    href: "/services/google-ads",
  },
];

const faqs = [
  {
    q: "How does SEO help real estate agencies?",
    a: "SEO improves the opportunity for buyers and sellers to discover your agency, listings, neighborhood information, and professional real estate services.",
  },
  {
    q: "Can you optimize individual property listings?",
    a: "Yes. We can review listing content, images, metadata, internal links, and indexing, depending on your website's property management system.",
  },
  {
    q: "Do you work with independent agents and brokerages?",
    a: "Strategies can be tailored to independent real estate professionals, agencies, brokerages, and property businesses according to their target markets.",
  },
];

const RealEstate = () => {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "Real Estate SEO for Agencies & Agents | SEO & Growth";
  }, []);

  return (
    <section id="real-estate" style={{ fontFamily: '"Inter", sans-serif' }} className="bg-white text-[#151515] overflow-hidden pt-[120px] sm:pt-[140px] pb-16 lg:pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* HERO */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div initial={reducedMotion ? false : { opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reducedMotion ? 0 : 0.7 }}>
            <p className="flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.17em] text-[#287A58]">
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />
              SEO FOR REAL ESTATE AGENCIES
            </p>

            <h1 style={serif} className="mt-5 text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.13] tracking-tight">
              Better Property Visibility.
              <span className="block text-[#287A58]">Stronger Connections.</span>
            </h1>

            <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.8] text-[#555555]">
              Connect your real estate agency with people searching
              for their next property or preparing to sell. Our search
              strategies focus on local market discovery, relevant
              property visibility, and meaningful client enquiries.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {["Local Market Visibility", "Property Listing SEO", "Buyer & Seller Enquiries", "Real Estate Authority"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-[16px]">
                  <CheckCircle2 size={20} className="shrink-0 text-[#287A58]" />
                  {item}
                </div>
              ))}
            </div>

            <a href="/#contact" className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 font-semibold">
              Grow Your Real Estate Business <ArrowRight size={19} />
            </a>
          </motion.div>

          <div className="group overflow-hidden rounded-[22px] bg-[#E9FBF3]">
            <img
              src="https://images.pexels.com/photos/23224987/pexels-photo-23224987.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Real estate agent presenting a modern residential property to potential buyers"
              className="w-full h-[300px] sm:h-[400px] lg:h-[460px] object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          </div>
        </div>

        {/* CHALLENGES */}
        <div className="mt-16 lg:mt-20 grid lg:grid-cols-2 gap-8 lg:gap-14 border-y border-[#E5E5E5] py-10">
          <h2 style={serif} className="text-[34px] sm:text-[44px] leading-tight">
            Every Property Search
            <span className="block text-[#287A58]">Starts With a Location.</span>
          </h2>
          <div className="space-y-4 text-[17px] leading-[1.8] text-[#555555]">
            <p>Property buyers explore neighborhoods, prices, available listings, and real estate professionals before arranging a viewing or consultation.</p>
            <p>We help address competition from property portals, outdated listings, weak neighborhood pages, and complicated browsing experiences that discourage potential clients.</p>
          </div>
        </div>

        {/* SERVICES */}
        <div className="mt-14">
          <p className="text-sm font-semibold tracking-widest text-[#287A58]">OUR REAL ESTATE SEO SOLUTIONS</p>
          <h2 style={serif} className="mt-3 text-[36px] sm:text-[46px]">Make Your Market Your Advantage.</h2>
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
          <h2 style={serif} className="text-[34px] sm:text-[42px]">From Property Search to Client Enquiry.</h2>
          <div className="mt-7 grid md:grid-cols-3 gap-7">
            {[
              ["01", "Market Research", "Identify relevant locations, property types, customer needs, and local competitors."],
              ["02", "Property Optimization", "Improve listing visibility, market guides, agent information, and website performance."],
              ["03", "Lead Measurement", "Evaluate qualified property enquiries, viewing requests, and seller consultations."],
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
          <h2 style={serif} className="text-[36px] sm:text-[44px] text-center">Real Estate SEO Questions.</h2>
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
          <h2 style={serif} className="text-[34px] sm:text-[42px]">Become Easier to Discover in Your Market.</h2>
          <a href="/#contact" className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 font-semibold">
            Discuss Your Real Estate Strategy <ArrowRight size={19} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default RealEstate;


import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, MapPin, HeartPulse, FileText, Monitor, Plus } from "lucide-react";

const serif = { fontFamily: '"Playfair Display", Georgia, serif' };

const services = [
  {
    icon: MapPin,
    title: "Local SEO for Medical Practices",
    text: "Improve your clinic's local discovery through eligible business profiles, accurate listings, and relevant location pages.",
    href: "/services/local-seo",
  },
  {
    icon: HeartPulse,
    title: "Healthcare Website SEO",
    text: "Optimize treatment, specialty, practitioner, and patient information pages around relevant search needs.",
    href: "/services/seo",
  },
  {
    icon: FileText,
    title: "Trustworthy Medical Content",
    text: "Develop clear patient-focused resources, with appropriate review by qualified healthcare professionals.",
    href: "/services/content-writing",
  },
  {
    icon: Monitor,
    title: "Technical Website Optimization",
    text: "Improve mobile usability, page speed, navigation, and accessibility for patients exploring your services.",
    href: "/services/technical-seo",
  },
];

const faqs = [
  {
    q: "Can SEO help patients discover my medical practice?",
    a: "Yes. Accurate practice information, relevant treatment pages, and local SEO can help patients discover healthcare providers that match their needs.",
  },
  {
    q: "Do you work with dental clinics and medical specialists?",
    a: "Our healthcare search strategies can support dental practices, specialist clinics, independent practitioners, and other eligible healthcare businesses.",
  },
  {
    q: "How do you handle healthcare content and patient privacy?",
    a: "We prioritize accurate information, appropriate clinical review, and privacy-conscious measurement. Healthcare providers remain responsible for approving medical claims and meeting applicable privacy requirements.",
  },
];

const Healthcare = () => {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "Healthcare & Medical SEO Services | SEO & Growth";
  }, []);

  return (
    <section id="healthcare" style={{ fontFamily: '"Inter", sans-serif' }} className="bg-white text-[#151515] overflow-hidden pt-[120px] sm:pt-[140px] pb-16 lg:pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* HERO */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div initial={reducedMotion ? false : { opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reducedMotion ? 0 : 0.7 }}>
            <p className="flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.17em] text-[#287A58]">
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />
              SEO FOR HEALTHCARE & MEDICAL
            </p>

            <h1 style={serif} className="mt-5 text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.13] tracking-tight">
              Connecting Patients
              <span className="block text-[#287A58]">With the Right Care.</span>
            </h1>

            <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.8] text-[#555555]">
              Strengthen your healthcare practice's online presence
              with search strategies focused on patient discovery,
              trustworthy information, local visibility, and accessible
              appointment pathways.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {["Local Patient Discovery", "Medical Service Visibility", "Trustworthy Website Content", "Appointment Enquiries"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-[16px]">
                  <CheckCircle2 size={20} className="shrink-0 text-[#287A58]" />
                  {item}
                </div>
              ))}
            </div>

            <a href="/#contact" className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 font-semibold">
              Grow Your Medical Practice <ArrowRight size={19} />
            </a>
          </motion.div>

          <div className="group overflow-hidden rounded-[22px] bg-[#E9FBF3]">
            <img
              src="https://images.pexels.com/photos/5215008/pexels-photo-5215008.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Medical doctor consulting a patient in a healthcare clinic"
              className="w-full h-[300px] sm:h-[400px] lg:h-[460px] object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          </div>
        </div>

        {/* CHALLENGES */}
        <div className="mt-16 lg:mt-20 grid lg:grid-cols-2 gap-8 lg:gap-14 border-y border-[#E5E5E5] py-10">
          <h2 style={serif} className="text-[34px] sm:text-[44px] leading-tight">
            Healthcare Visibility
            <span className="block text-[#287A58]">Begins With Trust.</span>
          </h2>
          <div className="space-y-4 text-[17px] leading-[1.8] text-[#555555]">
            <p>Patients need reliable information when selecting a healthcare provider. They consider location, available treatments, practitioner credentials, and accessibility.</p>
            <p>We help practices improve outdated website information, inconsistent local listings, difficult navigation, and limited visibility for their medical specialties.</p>
          </div>
        </div>

        {/* SERVICES */}
        <div className="mt-14">
          <p className="text-sm font-semibold tracking-widest text-[#287A58]">OUR HEALTHCARE SEO SOLUTIONS</p>
          <h2 style={serif} className="mt-3 text-[36px] sm:text-[46px]">A Patient-Focused Digital Strategy.</h2>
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
          <h2 style={serif} className="text-[34px] sm:text-[42px]">Make Patient Discovery Simpler.</h2>
          <div className="mt-7 grid md:grid-cols-3 gap-7">
            {[
              ["01", "Assess", "Review your specialties, practice locations, website quality, and relevant patient searches."],
              ["02", "Build Trust", "Improve service information, local listings, practitioner profiles, and website accessibility."],
              ["03", "Evaluate", "Measure local visibility and appointment enquiries using appropriate privacy safeguards."],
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
          <h2 style={serif} className="text-[36px] sm:text-[44px] text-center">Healthcare SEO Questions.</h2>
          <div className="mt-7 border-t border-[#E5E5E5]">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border-b border-[#E5E5E5]">
                <summary className="list-none [&::-webkit-details-marker]:hidden flex items-center justify-between gap-4 cursor-pointer py-6 text-[19px] font-medium">
                  {q}<Plus size={21} className="shrink-0 text-[#287A58] group-open:rotate-45 transition-transform" />
                </summary>
                <p className="pb-6 text-[17px] leading-[1.8] text-[#666666]">{a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <h2 style={serif} className="text-[34px] sm:text-[42px]">Help More Patients Find Your Practice.</h2>
          <a href="/#contact" className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 font-semibold">
            Discuss Your Healthcare SEO <ArrowRight size={19} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Healthcare;

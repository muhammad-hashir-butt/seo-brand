
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Settings,
  Search,
  MapPin,
  Link2,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const services = [
  {
    number: "01",
    tag: "WEBSITE FOUNDATION",
    title: "Technical SEO",
    description:
      "Improve website speed, indexing, mobile usability and technical structure to help search engines understand your website.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    alt: "Modern website development workspace",
    icon: Settings,
  },
  {
    number: "02",
    tag: "ORGANIC SEARCH",
    title: "Search Engine Optimization",
    description:
      "Discover valuable keywords and optimize your website content to attract relevant visitors from organic search.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    alt: "Digital analytics and search marketing workspace",
    icon: Search,
  },
  {
    number: "03",
    tag: "LOCAL VISIBILITY",
    title: "Local SEO & Maps",
    description:
      "Strengthen your local presence through Google Business Profile, location pages and local search optimization.",
    image:
      "https://images.pexels.com/photos/35969/pexels-photo.jpg?auto:compress&dpr=1&h=750&w=1260",
    alt: "Smartphone displaying Google Maps navigation and local business location",
    icon: MapPin,
  },
  {
    number: "04",
    tag: "ONLINE AUTHORITY",
    title: "Authority & Link Building",
    description:
      "Build website credibility through relevant backlinks, industry outreach and genuine digital PR opportunities.",
    image:
      "https://images.pexels.com/photos/6476247/pexels-photo-6476247.jpeg?auto=compress&dpr=1&h=750&w=1260",
    alt: "Business team reviewing digital marketing analytics and strategy",
    icon: Link2,
  },
];

const ServicesShowcase = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24 border-t border-[#e5e5e5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="max-w-3xl mb-10 lg:mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[3px] bg-[#A3F7D2]" />

            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#555555]">
              OUR SEO SERVICES
            </p>
          </div>

          <h2 className="font-serif font-normal text-[38px] sm:text-[48px] lg:text-[58px] text-[#151515] leading-[1.12] tracking-[-0.035em]">
            Everything Your Website Needs to{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-[#287A58]">
                Grow Organically.
              </span>
              <span className="absolute bottom-1 left-0 w-full h-[9px] bg-[#A3F7D2]/70 -z-0" />
            </span>
          </h2>

          <p className="mt-5 text-[16px] sm:text-[17px] text-[#666666] leading-[1.8]">
            Explore our SEO solutions designed to improve search visibility,
            attract relevant visitors and strengthen your online presence.
          </p>
        </motion.div>

        {/* FOUR IMAGE CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: smoothEase,
                }}
                className="group relative isolate overflow-hidden rounded-2xl h-[290px] sm:h-[320px] lg:h-[345px] shadow-[0_8px_25px_rgba(0,0,0,0.09)] cursor-pointer"
              >

                {/* BACKGROUND IMAGE */}
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101814]/75 via-[#101814]/15 to-[#101814]/10 group-hover:from-[#101814]/95 group-hover:via-[#101814]/35 transition-all duration-500" />

                {/* TOP CATEGORY */}
                <div className="absolute top-5 left-5 right-5 z-10 flex items-center justify-between gap-3">

                  <span className="inline-flex items-center px-3 py-2 rounded-md bg-white/90 backdrop-blur-sm text-[#252525] text-[10px] sm:text-xs font-bold tracking-wider">
                    {service.tag}
                  </span>

                  <span className="w-10 h-10 rounded-full bg-[#A3F7D2] flex items-center justify-center shrink-0 shadow-lg transition-transform duration-300 group-hover:rotate-12">
                    <Icon className="w-5 h-5 text-[#151515]" />
                  </span>

                </div>

                {/* BOTTOM CONTENT SLIDE-UP PANEL */}
                <div
                  className="
                    absolute bottom-0 left-0 right-0 z-10
                    p-5 sm:p-6 lg:p-7
                    bg-gradient-to-t from-[#101814] via-[#101814]/95 to-[#101814]/65
                    translate-y-0
                    md:translate-y-[calc(100%-112px)]
                    md:group-hover:translate-y-0
                    transition-transform duration-500 ease-out
                  "
                >

                  <p className="text-[#A3F7D2] text-xs font-bold tracking-[0.16em] mb-2">
                    {service.number} / SEO SOLUTIONS
                  </p>

                  {/* SERIF SERVICE TITLE */}
                  <h3 className="font-serif font-medium text-[25px] sm:text-[29px] lg:text-[33px] text-white leading-[1.2] tracking-[-0.025em]">
                    {service.title}
                  </h3>

                  {/* DESCRIPTION REVEALS ON HOVER */}
                  <div
                    className="
                      overflow-hidden
                      opacity-100 max-h-32 translate-y-0 mt-3
                      md:opacity-0 md:max-h-0 md:translate-y-4 md:mt-0
                      md:group-hover:opacity-100
                      md:group-hover:max-h-32
                      md:group-hover:translate-y-0
                      md:group-hover:mt-3
                      transition-all duration-500 ease-out
                    "
                  >
                    <p className="text-[14px] sm:text-[15px] text-white/85 leading-[1.7] max-w-[460px]">
                      {service.description}
                    </p>
                  </div>

                  {/* SMALL MINT ACCENT LINE */}
                  <div className="mt-4 h-[2px] w-10 bg-[#A3F7D2] transition-all duration-500 md:group-hover:w-20" />

                </div>

              </motion.article>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default ServicesShowcase;

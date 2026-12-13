
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const features = [
  "Google Ads Strategy",
  "Keyword & Audience Targeting",
  "Conversion-Focused Campaigns",
  "Ongoing PPC Optimization",
];

// Custom Google Ads visual — no repeated stock images
const googleAdsImage =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 660">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E9FBF3"/>
          <stop offset="65%" stop-color="#C6EBDD"/>
          <stop offset="100%" stop-color="#79B99B"/>
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="12" stdDeviation="18"
            flood-color="#163F2B" flood-opacity="0.14"/>
        </filter>
      </defs>

      <rect width="600" height="660" fill="url(#bg)"/>

      <g font-family="Arial, sans-serif">

        <!-- Google Ads heading -->
        <g transform="translate(48,45)">
          <path d="M8 36 L27 4" stroke="#FBBC04"
            stroke-width="15" stroke-linecap="round"/>
          <path d="M27 4 L46 36" stroke="#4285F4"
            stroke-width="15" stroke-linecap="round"/>
          <circle cx="8" cy="36" r="7.5" fill="#34A853"/>

          <text x="65" y="31" font-size="31"
            font-weight="600" fill="#26332C">
            Google Ads
          </text>
        </g>

        <text x="48" y="110" font-size="13"
          letter-spacing="2" fill="#287A58">
          PAID SEARCH ADVERTISING
        </text>

        <!-- Search advertisement preview -->
        <g filter="url(#shadow)">
          <rect x="48" y="136" width="504" height="216"
            rx="17" fill="#FFFFFF"/>
        </g>

        <rect x="70" y="156" width="460" height="42"
          rx="21" fill="#F5F7F6" stroke="#DBE5DF"/>

        <circle cx="91" cy="176" r="7"
          fill="none" stroke="#65786E" stroke-width="2"/>
        <path d="M96 181 L101 186"
          stroke="#65786E" stroke-width="2"/>

        <text x="113" y="181" font-size="15" fill="#444444">
          professional services near me
        </text>

        <text x="74" y="227" font-size="13"
          font-weight="600" fill="#151515">
          Sponsored
        </text>

        <circle cx="86" cy="254" r="11" fill="#E9FBF3"/>
        <path d="M81 254 L85 258 L92 249"
          stroke="#287A58" fill="none" stroke-width="2"/>

        <text x="106" y="258" font-size="12" fill="#666666">
          example.com
        </text>

        <text x="74" y="290" font-size="23"
          font-weight="600" fill="#2458B8">
          Find Professional Services
        </text>

        <text x="74" y="316" font-size="14" fill="#555555">
          Expert solutions tailored to your business.
        </text>

        <text x="74" y="335" font-size="14" fill="#555555">
          Discover our services and request a quote.
        </text>

        <!-- Keyword targeting -->
        <g filter="url(#shadow)">
          <rect x="48" y="376" width="504" height="145"
            rx="17" fill="#FFFFFF"/>
        </g>

        <text x="74" y="404" font-size="18"
          font-weight="600" fill="#151515">
          Campaign Keywords
        </text>

        <text x="511" y="403" text-anchor="end"
          font-size="11" fill="#287A58">
          TARGETING
        </text>

        <path d="M74 419 H526" stroke="#E5E5E5"/>
        <circle cx="80" cy="437" r="4" fill="#34A853"/>
        <text x="94" y="442" font-size="14" fill="#444444">
          Professional services
        </text>
        <text x="510" y="442" text-anchor="end"
          font-size="12" fill="#287A58">Phrase match</text>

        <path d="M74 455 H526" stroke="#E5E5E5"/>
        <circle cx="80" cy="476" r="4" fill="#34A853"/>
        <text x="94" y="481" font-size="14" fill="#444444">
          Local service provider
        </text>
        <text x="510" y="481" text-anchor="end"
          font-size="12" fill="#287A58">Exact match</text>

        <text x="48" y="548" font-size="11" fill="#287A58">
          Illustrative campaign preview
        </text>

      </g>
    </svg>
  `);

const GoogleAdsHero = () => {
  const reducedMotion = useReducedMotion();

  const getTransition = (delay = 0, duration = 0.7) => ({
    duration: reducedMotion ? 0 : duration,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="google-ads-hero"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="relative flex items-center overflow-hidden bg-white pt-[120px] sm:pt-[136px] lg:pt-[144px] pb-16 sm:pb-20 lg:pb-[88px] lg:min-h-[86vh] border-b border-[#E5E5E5]"
    >
      <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* LEFT SIDE — HERO CONTENT */}
          <div className="lg:col-span-7 w-full min-w-0 space-y-6">

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={getTransition()}
              className="flex items-center gap-3"
            >
              <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">
                PAID ADVERTISING & PPC MANAGEMENT
              </p>
            </motion.div>

            {/* MAIN HEADING */}
            <motion.h1
              style={headingFont}
              initial={reducedMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getTransition(0.05, 0.8)}
              className="font-medium text-[40px] sm:text-[52px] lg:text-[58px] xl:text-[62px] leading-[1.13] tracking-[-0.035em] text-[#151515]"
            >
              Google Ads &

              <span className="block mt-1 text-[#287A58]">
                PPC Management.
              </span>
            </motion.h1>

            {/* HERO DESCRIPTION */}
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getTransition(0.15)}
              className="max-w-[620px] text-[17px] sm:text-[18px] lg:text-[19px] text-[#626262] leading-[1.85]"
            >
              Reach potential customers when they are actively
              searching for your products or services. Our
              Google Ads and PPC management services combine
              strategic keyword targeting, audience research,
              compelling ad copy, and continuous campaign
              optimization to generate meaningful enquiries
              and help you get more value from your
              advertising investment.
            </motion.p>

            {/* SERVICE HIGHLIGHTS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 py-6 border-y border-[#E5E5E5] max-w-[620px]">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={
                    reducedMotion
                      ? false
                      : {
                          opacity: 0,
                          x: index % 2 === 0 ? -25 : 25,
                        }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={getTransition(0.22 + index * 0.07, 0.6)}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    strokeWidth={1.9}
                    className="w-5 h-5 mt-0.5 shrink-0 text-[#287A58]"
                  />

                  <span className="text-[15px] sm:text-[16px] font-medium text-[#444444] leading-relaxed">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* ACTION BUTTONS */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getTransition(0.4)}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.a
                href="/#contact"
                whileHover={{ y: reducedMotion ? 0 : -3 }}
                whileTap={{ scale: reducedMotion ? 1 : 0.98 }}
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm sm:text-base font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
              >
                Start Your Project

                <ArrowRight
                  aria-hidden="true"
                  className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                />
              </motion.a>

              <motion.div
                whileHover={{ y: reducedMotion ? 0 : -3 }}
                whileTap={{ scale: reducedMotion ? 1 : 0.98 }}
              >
                <Link
                  to="/our-work"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: reducedMotion ? "auto" : "smooth",
                    })
                  }
                  className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-[#DCDCDC] bg-white hover:bg-[#F3FCF7] hover:border-[#A3F7D2] text-[#252525] text-sm sm:text-base font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
                >
                  View Our Work

                  <ArrowRight
                    aria-hidden="true"
                    className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                  />
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT SIDE — GOOGLE ADS VISUAL */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getTransition(0.15, 0.85)}
            className="lg:col-span-5 w-full min-w-0"
          >
            <div className="relative max-w-[510px] mx-auto">

              <div
                tabIndex={0}
                className="group relative isolate w-full min-h-[420px] sm:min-h-[470px] lg:min-h-[510px] flex flex-col justify-end overflow-hidden rounded-[22px] bg-[#17231D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
              >

                {/* SERVICE-SPECIFIC IMAGE */}
                <img
                  src={googleAdsImage}
                  alt="Google Ads illustration featuring a sponsored search advertisement and PPC campaign keyword targeting"
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
                />

                {/* BOTTOM GRADIENT */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101914]/90 via-[#101914]/5 to-transparent pointer-events-none"
                />

                {/* BOTTOM IMAGE CONTENT */}
                <div className="relative z-10 mt-auto px-6 pt-16 pb-7 sm:px-8 sm:pt-20 sm:pb-8 bg-gradient-to-t from-[#101914]/95 via-[#101914]/75 to-transparent">

                  <p className="mb-3 text-[#A3F7D2] text-xs sm:text-sm font-semibold uppercase tracking-[0.16em]">
                    GOOGLE ADS & PPC / 01
                  </p>

                  <h2
                    style={headingFont}
                    className="font-medium text-[29px] sm:text-[34px] lg:text-[36px] xl:text-[38px] text-white leading-[1.2] tracking-tight"
                  >
                    Smarter Advertising.

                    <span className="block">
                      More Meaningful Results.
                    </span>
                  </h2>

                  {/* HOVER DESCRIPTION */}
                  <div className="
                    grid grid-rows-[1fr] opacity-100
                    lg:[@media(hover:hover)]:grid-rows-[0fr]
                    lg:[@media(hover:hover)]:opacity-0
                    lg:[@media(hover:hover)]:group-hover:grid-rows-[1fr]
                    lg:[@media(hover:hover)]:group-hover:opacity-100
                    lg:group-focus-within:grid-rows-[1fr]
                    lg:group-focus-within:opacity-100
                    transition-[grid-template-rows,opacity]
                    duration-500 ease-out
                    motion-reduce:transition-none
                  ">
                    <div className="min-h-0 overflow-hidden">
                      <div className="pt-4">

                        <p className="text-[15px] sm:text-[16px] text-white/90 leading-[1.75]">
                          Connect with relevant audiences,
                          optimize your advertising budget,
                          and measure the customer actions
                          that matter through strategically
                          managed Google Ads campaigns.
                        </p>

                        <div
                          aria-hidden="true"
                          className="mt-5 w-12 h-[2px] bg-[#A3F7D2] group-hover:w-20 transition-all duration-500 motion-reduce:transition-none"
                        />

                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default GoogleAdsHero;

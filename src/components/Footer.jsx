
import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";

const smoothEase = [0.22, 1, 1, 1];

const mainMenuLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Markets", href: "#approach" },
  { label: "About", href: "#about" },
  { label: "Blog", href: "#faq" },
  { label: "Client Reviews", href: "#client-reviews" },
];

const serviceLinks = [
  { label: "WordPress Support & Maintenance", href: "#services" },
  { label: "Search Engine Optimization", href: "#services" },
  { label: "AI SEO Services", href: "#work" },
  { label: "Local SEO", href: "#work" },
  { label: "Technical SEO", href: "#services" },
  { label: "Web Analytics Services", href: "#work" },
  { label: "Content Writing", href: "#services" },
  { label: "Google Ads & PPC Management", href: "#work" },
  { label: "Web Hosting", href: "#services" },
];

const marketLinks = [
  { label: "SaaS & Tech Startups", href: "#approach" },
  { label: "eCommerce & Online Stores", href: "#approach" },
  { label: "Healthcare & Medical", href: "#approach" },
  { label: "Law Firms & Legal", href: "#approach" },
  { label: "Real Estate Agencies", href: "#approach" },
  { label: "Home Services & Contractors", href: "#approach" },
  { label: "Finance & Accounting", href: "#approach" },
  { label: "B2B & Enterprise", href: "#approach" },
];

const Footer = () => {
  return (
    <footer
      id="contact"
      style={{ paddingTop: "76px", paddingBottom: "40px" }}
      className="relative overflow-hidden bg-white text-[#555555] border-t border-[#e5e5e5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Top 4 Equal-Spread Columns */}
        <div
          style={{ paddingBottom: "56px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12"
        >

          {/* Column 1: Brand Info & Contact */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="space-y-5"
          >

            {/* SEO Wordmark */}
            <a href="#home" className="inline-flex items-baseline gap-1.5">
              <span className="text-2xl font-bold tracking-tight text-[#151515]">
                SEO
                <span className="text-[#65C99F]">.</span>
              </span>

              <span className="w-1.5 h-1.5 rounded-full bg-[#A3F7D2] inline-block" />
            </a>

            <p className="max-w-[260px] text-base sm:text-[17px] text-[#666666] leading-relaxed">
              Helping businesses strengthen their online presence through
              strategic SEO, technical optimization, and sustainable organic
              search growth.
            </p>

            <div className="space-y-3 text-base sm:text-[16px] text-[#666666]">

              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#65C99F] shrink-0 mt-1" />

                <span>
                  211 W Wacker Dr #800 <br />
                  Chicago, IL 60606
                </span>
              </p>

              <a
                href="mailto:hello@yourdomain.com"
                className="flex items-center gap-2.5 text-[#555555] hover:text-[#151515] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-[#65C99F] shrink-0" />

                <span>hello@yourdomain.com</span>
              </a>

            </div>

            {/* Phone CTA Badge */}
            <div style={{ paddingTop: "6px" }}>

              <motion.a
                href="tel:+17737898636"
                whileHover={{ x: 3 }}
                className="inline-flex items-center gap-3 group whitespace-nowrap"
              >

                <span className="w-9 h-9 rounded-full bg-[#A3F7D2] group-hover:bg-[#82E8BC] text-[#151515] flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="w-4 h-4" />
                </span>

                <span className="text-base sm:text-lg font-semibold text-[#151515] group-hover:text-[#65C99F] transition-colors">
                  (773) 789-8636
                </span>

              </motion.a>

            </div>

          </motion.div>

          {/* Column 2: Main Navbar Menu */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: smoothEase }}
          >

            <h4 className="text-sm sm:text-base font-bold uppercase tracking-widest text-[#151515] mb-5">
              MENU
            </h4>

            <ul className="space-y-3">

              {mainMenuLinks.map((link) => (
                <li key={link.label}>

                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-base sm:text-[16px] text-[#666666] hover:text-[#151515] transition-all duration-200 hover:translate-x-1"
                  >
                    <span>{link.label}</span>

                    <ArrowUpRight className="w-3.5 h-3.5 text-[#65C99F] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>

                </li>
              ))}

            </ul>

          </motion.div>

          {/* Column 3: Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.14, ease: smoothEase }}
          >

            <h4 className="text-sm sm:text-base font-bold uppercase tracking-widest text-[#151515] mb-5">
              SERVICES
            </h4>

            <ul className="space-y-3">

              {serviceLinks.map((link) => (
                <li key={link.label}>

                  <a
                    href={link.href}
                    className="inline-block text-base sm:text-[16px] text-[#666666] hover:text-[#151515] transition-all duration-200 hover:translate-x-1"
                  >
                    {link.label}
                  </a>

                </li>
              ))}

            </ul>

          </motion.div>

          {/* Column 4: Markets */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2, ease: smoothEase }}
          >

            <h4 className="text-sm sm:text-base font-bold uppercase tracking-widest text-[#151515] mb-5">
              MARKETS
            </h4>

            <ul className="space-y-3">

              {marketLinks.map((link) => (
                <li key={link.label}>

                  <a
                    href={link.href}
                    className="inline-block text-base sm:text-[16px] text-[#666666] hover:text-[#151515] transition-all duration-200 hover:translate-x-1"
                  >
                    {link.label}
                  </a>

                </li>
              ))}

            </ul>

          </motion.div>

        </div>

        {/* Technology & Platform Badges */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          style={{ paddingTop: "32px", paddingBottom: "32px" }}
          className="border-t border-[#e5e5e5] flex flex-wrap items-center justify-between gap-8"
        >

          {/* 1. Google Search */}
          <div className="flex items-center gap-3 opacity-90 hover:opacity-100 transition-opacity">

            <span className="w-[7px] h-[38px] bg-[#A3F7D2] inline-block shrink-0" />

            <div className="leading-none">

              <span className="block text-sm font-semibold tracking-tight mb-1 text-[#151515]">
                Google
              </span>

              <span className="block text-[21px] font-normal text-[#151515] tracking-tight">
                Search
              </span>

            </div>

          </div>

          {/* 2. OpenAI */}
          <div className="flex items-center gap-3 opacity-90 hover:opacity-100 transition-opacity">

            <svg
              viewBox="0 0 24 24"
              className="w-7 h-7 text-[#65C99F] shrink-0"
              fill="currentColor"
            >
              <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.8956zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
            </svg>

            <div className="leading-tight">
              <span className="block text-base font-bold text-[#151515]">
                OpenAI
              </span>

              <span className="block text-sm text-[#777777]">
                AI Technology
              </span>
            </div>

          </div>

          {/* 3. SEMRUSH */}
          <div className="flex items-center gap-2.5 opacity-90 hover:opacity-100 transition-opacity">

            <svg
              viewBox="0 0 34 22"
              className="w-8 h-5 shrink-0"
              fill="none"
            >
              <path
                d="M20.5 3C16.2 3 12.6 5.6 10.4 7.7L3.5 7.2L8.4 10.1L1 11.4L8.6 13L3.8 15.8L11 14.5C13.4 16.9 16.8 18.2 20.5 18.2C25.4 18.2 29.2 14.8 29.2 10.6C29.2 6.4 25.4 3 20.5 3Z"
                fill="#A3F7D2"
              />

              <circle cx="22.4" cy="10.6" r="2.5" fill="#151515" />

            </svg>

            <div className="leading-tight">
              <span className="block text-base font-bold tracking-wider text-[#151515]">
                SEMRUSH
              </span>

              <span className="block text-sm text-[#777777]">
                SEO Platform
              </span>
            </div>

          </div>

          {/* 4. SE Ranking */}
          <div className="flex items-center gap-2.5 opacity-90 hover:opacity-100 transition-opacity">

            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6 shrink-0"
              fill="none"
            >
              <path
                d="M13.5 2L5 10.5H13L17.5 6L13.5 2Z"
                fill="#A3F7D2"
              />

              <path
                d="M10.5 22L19 13.5H11L6.5 18L10.5 22Z"
                fill="#151515"
              />

            </svg>

            <div className="leading-tight">
              <span className="block text-base font-bold text-[#151515]">
                SE Ranking
              </span>

              <span className="block text-sm text-[#777777]">
                SEO Platform
              </span>
            </div>

          </div>

          {/* 5. WordPress */}
          <div className="flex items-center gap-2.5 opacity-90 hover:opacity-100 transition-opacity">

            <svg
              viewBox="0 0 24 24"
              className="w-7 h-7 text-[#65C99F] shrink-0"
              fill="currentColor"
            >
              <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-8.49 10c0-1.242.275-2.42.762-3.48l4.198 11.503A8.508 8.508 0 0 1 3.51 12zm8.49 8.49c-.832 0-1.637-.121-2.398-.344l2.548-7.403 2.61 7.152c.017.042.039.08.063.116A8.44 8.44 0 0 1 12 20.49zm1.164-12.463c.511-.027.971-.081.971-.081.457-.054.404-.726-.054-.699 0 0-1.374.108-2.261.108-.833 0-2.234-.108-2.234-.108-.458-.027-.511.672-.054.699 0 0 .433.054.89.081l1.322 3.621-1.857 5.569-3.09-9.19c.511-.027.971-.081.971-.081.457-.054.404-.726-.054-.699 0 0-1.374.108-2.261.108-.159 0-.346-.004-.541-.011A8.477 8.477 0 0 1 12 3.51c2.212 0 4.226.847 5.736 2.232-.036-.002-.072-.007-.11-.007-.833 0-1.424.726-1.424 1.505 0 .699.404 1.29.833 1.989.323.565.699 1.29.699 2.338 0 .726-.279 1.568-.645 2.742l-.846 2.826-3.079-9.108zm5.324 10.678l2.596-7.503c.484-1.21.645-2.177.645-3.037 0-.312-.02-.601-.057-.873A8.458 8.458 0 0 1 20.49 12a8.497 8.497 0 0 1-2.002 5.495z" />
            </svg>

            <div className="leading-tight">
              <span className="block text-base font-bold text-[#151515]">
                WordPress
              </span>

              <span className="block text-sm text-[#777777]">
                Platform
              </span>
            </div>

          </div>

          {/* 6. Astro */}
          <div className="flex items-center gap-2.5 opacity-90 hover:opacity-100 transition-opacity">

            <svg
              viewBox="0 0 24 26"
              className="w-6 h-7 shrink-0"
              fill="none"
            >
              <path
                d="M8.8 2.5C9.1 1.6 9.8 1.2 10.8 1.2H13.2C14.2 1.2 14.9 1.6 15.2 2.5L19.6 16.5C17.8 15.6 15.7 15.1 13.7 15L12 9.4L10.3 15C8.3 15.1 6.2 15.6 4.4 16.5L8.8 2.5Z"
                fill="#151515"
              />

              <path
                d="M9.4 18.2C9.4 18.2 10.5 19.2 12 19.2C13.5 19.2 14.6 18.2 14.6 18.2C14.9 20.4 13.4 22.8 11.4 23.6C11.9 22 11.2 20.6 9.9 19.8C9.5 19.4 9.3 18.8 9.4 18.2Z"
                fill="#65C99F"
              />

            </svg>

            <div className="leading-tight">
              <span className="block text-base font-bold text-[#151515]">
                Astro
              </span>

              <span className="block text-sm text-[#777777]">
                Framework
              </span>
            </div>

          </div>

        </motion.div>

        {/* Bottom Copyright & Legal Bar */}
        <div
          style={{ paddingTop: "24px" }}
          className="border-t border-[#e5e5e5] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#777777]"
        >

          <p>
            © {new Date().getFullYear()} All rights reserved.
          </p>

          <div className="flex items-center gap-6">

            <a
              href="#home"
              className="hover:text-[#151515] transition-colors"
            >
              Privacy
            </a>

            <a
              href="#home"
              className="hover:text-[#151515] transition-colors"
            >
              Terms
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;

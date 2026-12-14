
import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ShoppingBag, Search, Zap, TrendingUp, Plus } from "lucide-react";

const serif = { fontFamily: '"Playfair Display", Georgia, serif' };

const services = [
  {
    icon: ShoppingBag,
    title: "Product & Category SEO",
    text: "Optimize product descriptions, category pages, metadata, and internal links around relevant shopping searches.",
    href: "/services/seo",
  },
  {
    icon: Zap,
    title: "eCommerce Technical SEO",
    text: "Improve site architecture, product indexing, duplicate URLs, mobile performance, and website navigation.",
    href: "/services/technical-seo",
  },
  {
    icon: Search,
    title: "Shopping Campaigns",
    text: "Connect relevant products with interested shoppers through carefully managed Google Shopping campaigns.",
    href: "/services/google-ads",
  },
  {
    icon: TrendingUp,
    title: "Sales & Conversion Analytics",
    text: "Understand how customers discover products, navigate your store, and complete purchases.",
    href: "/services/web-analytics",
  },
];

const faqs = [
  {
    q: "Can SEO help increase online store sales?",
    a: "SEO helps relevant shoppers discover your products through organic search. Sales also depend on product demand, pricing, website usability, and the overall buying experience.",
  },
  {
    q: "Do you optimize Shopify and WooCommerce stores?",
    a: "We can develop SEO strategies for Shopify and WooCommerce websites based on their technical configuration and project requirements.",
  },
  {
    q: "Do you optimize individual product pages?",
    a: "Yes. Product titles, descriptions, images, structured data, metadata, and internal linking can form part of our optimization strategy.",
  },
];

const Ecommerce = () => {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "eCommerce SEO Services for Online Stores | SEO & Growth";
  }, []);

  return (
    <section id="ecommerce" style={{ fontFamily: '"Inter", sans-serif' }} className="bg-white text-[#151515] overflow-hidden pt-[120px] sm:pt-[140px] pb-16 lg:pb-20">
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
              ECOMMERCE & ONLINE STORE SEO
            </p>

            <h1 style={serif} className="mt-5 text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.13] tracking-tight">
              More Product Discovery.
              <span className="block text-[#287A58]">More Opportunities to Sell.</span>
            </h1>

            <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.8] text-[#555555]">
              Connect your online store with customers actively searching
              for your products. Our eCommerce SEO strategies focus on
              product visibility, shopping experiences, and sustainable
              organic customer acquisition.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {["Product Search Visibility", "Category Page Optimization", "Qualified Shopping Traffic", "Purchase Tracking"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-[16px]">
                  <CheckCircle2 size={20} className="shrink-0 text-[#287A58]" />
                  {item}
                </div>
              ))}
            </div>

            <a href="/#contact" className="mt-7 inline-flex items-center gap-3 bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 rounded-xl font-semibold transition-colors">
              Grow Your Online Store <ArrowRight size={19} />
            </a>
          </motion.div>

          <div className="group overflow-hidden rounded-[22px] bg-[#E9FBF3]">
            <img
              src="https://images.pexels.com/photos/7289719/pexels-photo-7289719.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Online store owner preparing products and packages for customers"
              className="w-full h-[300px] sm:h-[400px] lg:h-[460px] object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          </div>
        </div>

        {/* INDUSTRY CHALLENGES */}
        <div className="mt-16 lg:mt-20 grid lg:grid-cols-2 gap-8 lg:gap-14 py-10 border-y border-[#E5E5E5]">
          <h2 style={serif} className="text-[34px] sm:text-[44px] leading-tight">
            Help Shoppers Find
            <span className="block text-[#287A58]">Exactly What They Need.</span>
          </h2>

          <div className="space-y-4 text-[17px] leading-[1.8] text-[#555555]">
            <p>Online retailers compete with marketplaces, established brands, and thousands of similar products. Being visible at the right moment is essential.</p>
            <p>We address duplicate product pages, poor category organization, slow loading speeds, and missed opportunities across commercial search results.</p>
          </div>
        </div>

        {/* SERVICES */}
        <div className="mt-14">
          <p className="text-sm tracking-widest font-semibold text-[#287A58]">OUR ECOMMERCE SEO SOLUTIONS</p>
          <h2 style={serif} className="mt-3 text-[36px] sm:text-[46px]">Designed Around the Shopping Journey.</h2>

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
        <div className="mt-14 bg-[#E9FBF3] rounded-[20px] p-7 sm:p-10">
          <h2 style={serif} className="text-[34px] sm:text-[42px]">From Search to Shopping Cart.</h2>
          <div className="mt-7 grid md:grid-cols-3 gap-7">
            {[
              ["01", "Discover", "Research your products, competitors, customer search behavior, and market demand."],
              ["02", "Improve", "Optimize store structure, product pages, category content, and technical performance."],
              ["03", "Measure", "Evaluate organic sales, product engagement, conversion rates, and revenue where tracking permits."],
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
          <h2 style={serif} className="text-[36px] sm:text-[44px] text-center">eCommerce SEO Questions.</h2>
          <div className="mt-7 border-t border-[#E5E5E5]">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border-b border-[#E5E5E5]">
                <summary className="list-none [&::-webkit-details-marker]:hidden flex items-center justify-between gap-4 cursor-pointer py-6 text-[19px] font-medium">
                  {q}
                  <Plus size={21} className="text-[#287A58] shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="pb-6 text-[17px] leading-[1.8] text-[#666666]">{a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* CONTACT */}
        <div className="mt-14 text-center">
          <h2 style={serif} className="text-[34px] sm:text-[42px]">Make Your Products Easier to Discover.</h2>
          <a href="/#contact" className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] px-7 py-4 font-semibold">
            Discuss Your Store <ArrowRight size={19} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Ecommerce;

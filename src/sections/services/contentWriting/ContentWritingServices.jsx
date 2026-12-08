
import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
} from "lucide-react";

const services = [
  {
    id: "01",
    name: "SEO Content Writing",
    title: "Be found for the right reasons.",
    description:
      "Search visibility begins with content that understands what people are looking for. We create well-researched, informative content aligned with relevant keywords, search intent, and your business objectives.",
    details:
      "Rather than simply adding keywords to a page, we focus on meaningful topic coverage, natural language, and clear content structure that serves both your audience and search engines.",
    features: [
      "Keyword and search intent research",
      "SEO-friendly content structure",
      "Topical relevance and internal linking",
      "Search-focused content optimization",
    ],
    image:
      "https://images.pexels.com/photos/6483627/pexels-photo-6483627.jpeg?auto=compress&cs=tinysrgb&w=1600&q=90",
    alt: "Professional digital marketing workspace with laptop display",
  },
  {
    id: "02",
    name: "Website Copywriting",
    title: "Give your brand a clearer voice.",
    description:
      "Your website is often the first meaningful interaction a potential customer has with your business. We create clear, persuasive website copy that communicates your expertise, explains your services, and builds credibility.",
    details:
      "Every page is written with your audience in mind, maintaining a consistent brand voice while guiding visitors toward the information and actions that matter most.",
    features: [
      "Homepage and about us content",
      "Professional service page copy",
      "Brand messaging and tone of voice",
      "Conversion-focused website content",
    ],
    image:
      "https://images.pexels.com/photos/7181184/pexels-photo-7181184.jpeg?auto=compress&cs=tinysrgb&w=1600&q=90",
    alt: "Professional business website displayed on a modern laptop",
  },
  {
    id: "03",
    name: "Blog & Article Writing",
    title: "Become a trusted industry resource.",
    description:
      "Consistent, informative articles give your audience a reason to return to your website. Our blog writing services help businesses share valuable knowledge, answer industry-specific questions, and develop a stronger online presence.",
    details:
      "From educational articles to detailed industry guides, we develop content around relevant topics and genuine audience interests, supported by research and professional editorial review.",
    features: [
      "Long-form blog posts and articles",
      "Industry-specific topic research",
      "Educational guides and resources",
      "Professional editing and proofreading",
    ],
    image:
      "https://images.pexels.com/photos/14680513/pexels-photo-14680513.jpeg?auto=compress&cs=tinysrgb&w=1600&q=90",
    alt: "Editorial writing desk with typewriter and published materials",
  },
  {
    id: "04",
    name: "Landing Page Copy",
    title: "Turn attention into meaningful action.",
    description:
      "An effective landing page needs more than an attractive design. It needs messaging that immediately communicates value, addresses customer concerns, and encourages visitors to take the next step.",
    details:
      "We develop focused landing page copy for advertising campaigns, service promotions, lead generation, and product launches, keeping the message aligned with your audience and campaign objectives.",
    features: [
      "Campaign-specific copywriting",
      "Compelling headlines and messaging",
      "Customer-focused value propositions",
      "Strategic calls to action",
    ],
    image:
      "https://images.pexels.com/photos/18096282/pexels-photo-18096282.jpeg?auto=compress&cs=tinysrgb&w=1600&q=90",
    alt: "Modern website interface displayed on a laptop",
  },
  {
    id: "05",
    name: "eCommerce Content",
    title: "Help customers buy with confidence.",
    description:
      "Customers need accurate, useful information before making an online purchase. We write product and category content that explains features, highlights practical benefits, and helps shoppers understand what makes your products different.",
    details:
      "Our approach combines product-focused research with readable, search-friendly messaging to support both product discovery and a more informative shopping experience.",
    features: [
      "Professional product descriptions",
      "Category and collection page content",
      "Product benefits and feature messaging",
      "eCommerce SEO content optimization",
    ],
    image:
      "https://images.pexels.com/photos/29502376/pexels-photo-29502376.jpeg?auto=compress&cs=tinysrgb&w=1600&q=90",
    alt: "Modern eCommerce website and mobile shopping interface",
  },
  {
    id: "06",
    name: "Content Refresh & Optimization",
    title: "Make your existing content work harder.",
    description:
      "Existing website content can lose relevance as customer expectations, industry information, and business offerings change. We review your current content to identify opportunities for clearer messaging, stronger coverage, and improved readability.",
    details:
      "Through carefully planned revisions, we update outdated information, improve page structure, and align existing content with current business priorities and audience needs.",
    features: [
      "Existing website content review",
      "Content restructuring and rewriting",
      "Keyword and topic optimization",
      "Readability and editorial improvements",
    ],
    image:
      "https://images.pexels.com/photos/18467639/pexels-photo-18467639.jpeg?auto=compress&cs=tinysrgb&w=1600&q=90",
    alt: "Written documents and professional editorial materials on a desk",
  },
];

const ContentWritingServices = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const activeService = services[activeIndex];

  return (
    <section
      id="content-writing-services"
      className="overflow-hidden bg-[#02040A] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section heading */}
        <motion.div
          initial={
            reducedMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center lg:mb-16"
        >
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-blue-400">
            Our Content Writing Expertise
          </span>

          <h2 className="mt-4 text-[32px] font-semibold leading-[1.15] tracking-tight text-white sm:text-[42px] lg:text-[48px]">
            The Right Content.

            <span className="block text-blue-500">
              For Every Business Objective.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-[1.85] text-slate-400">
            From search-optimized articles to conversion-focused
            website copy, we create content that serves a clear
            purpose. Explore our writing services and discover
            how the right messaging can support your business.
          </p>
        </motion.div>

        <div className="grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 xl:gap-20">

          {/* Service navigation */}
          <motion.div
            initial={
              reducedMotion ? false : { opacity: 0, x: -20 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-widest text-slate-500">
                Explore Our Services
              </span>

              <span className="text-xs text-slate-500">
                01 — 06
              </span>
            </div>

            <div
              className="border-t border-white/10"
              aria-label="Content writing services"
            >
              {services.map((service, index) => {
                const isActive = activeIndex === index;

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    aria-controls="writing-service-details"
                    className={`group relative flex w-full items-center gap-4 border-b border-white/10 px-4 py-5 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 sm:px-5 sm:py-6 ${
                      isActive
                        ? "bg-[#0D1523]"
                        : "hover:bg-white/[0.03]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="writing-active-indicator"
                        className="absolute bottom-0 left-0 top-0 w-[2px] bg-blue-500"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : {
                                type: "spring",
                                stiffness: 350,
                                damping: 32,
                              }
                        }
                      />
                    )}

                    <span
                      className={`shrink-0 font-mono text-xs transition-colors ${
                        isActive
                          ? "text-blue-400"
                          : "text-slate-600"
                      }`}
                    >
                      {service.id}
                    </span>

                    <span
                      className={`flex-1 text-[15px] font-medium leading-relaxed transition-colors sm:text-[17px] ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 group-hover:text-white"
                      }`}
                    >
                      {service.name}
                    </span>

                    <ArrowUpRight
                      size={19}
                      strokeWidth={1.6}
                      className={`shrink-0 transition-all duration-300 ${
                        isActive
                          ? "text-blue-400"
                          : "text-slate-600 group-hover:text-white"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <p className="text-sm leading-relaxed text-slate-400">
                Need a combination of writing services?
                We can develop a content plan around your
                specific business requirements.
              </p>

              <a
                href="/#contact"
                className="group mt-4 inline-flex items-center gap-3 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
              >
                Discuss your content requirements

                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </motion.div>

          {/* Selected service details */}
          <div
            id="writing-service-details"
            className="min-w-0"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={activeService.id}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: reducedMotion ? 0 : -8,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >

                {/* Service image */}
                <div className="group relative overflow-hidden rounded-md bg-[#0A1019]">
                  <img
                    src={activeService.image}
                    alt={activeService.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-[240px] w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035] sm:h-[300px] lg:h-[340px]"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-black/10" />
                </div>

                <div className="mt-4 flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs text-slate-400">
                    RankApex Content Writing
                  </span>

                  <span className="font-mono text-xs text-blue-400">
                    {activeService.id} / 06
                  </span>
                </div>

                {/* Service information */}
                <div className="mt-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-400">
                    {activeService.name}
                  </span>

                  <h3 className="mt-3 text-[28px] font-semibold leading-[1.2] tracking-tight text-white sm:text-[36px]">
                    {activeService.title}
                  </h3>

                  <p className="mt-5 text-[15px] leading-[1.85] text-slate-300">
                    {activeService.description}
                  </p>

                  <p className="mt-4 text-[15px] leading-[1.85] text-slate-400">
                    {activeService.details}
                  </p>
                </div>

                {/* Service deliverables */}
                <div className="mt-7 border-t border-white/10 pt-6">
                  <h4 className="text-sm font-semibold text-white">
                    What's included
                  </h4>

                  <div className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                    {activeService.features.map(
                      (feature, index) => (
                        <motion.div
                          key={feature}
                          initial={
                            reducedMotion
                              ? false
                              : { opacity: 0, y: 5 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.3,
                            delay: reducedMotion
                              ? 0
                              : index * 0.06,
                          }}
                          className="flex items-start gap-3"
                        >
                          <Check
                            size={17}
                            strokeWidth={1.8}
                            className="mt-0.5 shrink-0 text-blue-400"
                          />

                          <span className="text-[14px] leading-relaxed text-slate-300">
                            {feature}
                          </span>
                        </motion.div>
                      )
                    )}
                  </div>
                </div>

              </motion.article>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContentWritingServices;

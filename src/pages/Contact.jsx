
import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useSearchParams, Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  MessageSquare,
  CheckCircle2,
  Send,
  Loader2,
  Clipboard,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

// ALL WEBSITE SERVICES
const services = [
  ["wordpress-support", "WordPress Support & Maintenance"],
  ["seo", "Search Engine Optimization"],
  ["ai-seo", "AI SEO Services"],
  ["local-seo", "Local SEO"],
  ["technical-seo", "Technical SEO"],
  ["web-analytics", "Web Analytics Services"],
  ["content-writing", "Content Writing"],
  ["google-ads", "Google Ads & PPC Management"],
  ["web-hosting", "Managed Web Hosting"],
  ["multiple", "Multiple Digital Marketing Services"],
  ["not-sure", "Not Sure — I Need Guidance"],
];

// ALL WEBSITE MARKETS
const industries = [
  ["saas-tech", "SaaS & Tech Startups"],
  ["ecommerce", "eCommerce & Online Stores"],
  ["healthcare", "Healthcare & Medical"],
  ["legal", "Law Firms & Legal"],
  ["real-estate", "Real Estate Agencies"],
  ["home-services", "Home Services & Contractors"],
  ["finance", "Finance & Accounting"],
  ["b2b-enterprise", "B2B & Enterprise"],
  ["other", "Other Industry"],
];

// ALL CONTACT BUTTON PURPOSES
const enquiryTypes = [
  ["strategy-call", "Book a Strategy Call"],
  ["new-project", "Start a New Project"],
  ["service-enquiry", "Discuss a Service or Campaign"],
  ["website-review", "Request a Website or SEO Review"],
  ["general", "General Business Enquiry"],
];

const budgets = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
  "Let's Discuss",
];

const nextSteps = [
  {
    number: "01",
    title: "Tell Us About Your Business.",
    description:
      "Share your current challenges, goals, and the services you are interested in.",
  },
  {
    number: "02",
    title: "Let's Explore the Opportunities.",
    description:
      "We discuss your requirements and identify the areas where we can add meaningful value.",
  },
  {
    number: "03",
    title: "Build the Right Strategy.",
    description:
      "We outline a tailored approach aligned with your business objectives and priorities.",
  },
];

const inputClass =
  "w-full min-w-0 rounded-[10px] border border-[#DDE5DF] bg-white px-4 py-3.5 text-[15px] sm:text-[16px] text-[#151515] placeholder:text-[#888888] outline-none transition-all duration-200 focus:border-[#287A58] focus:ring-2 focus:ring-[#A3F7D2]/50";

const labelClass =
  "block mb-2 text-[14px] sm:text-[15px] font-medium text-[#333333]";

const validValue = (options, value, fallback = "") =>
  options.some(([key]) => key === value) ? value : fallback;

const optionLabel = (options, value) =>
  options.find(([key]) => key === value)?.[1] || value;

// Configure this in your .env.local file.
const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_FORM_ENDPOINT || "";

const Contact = () => {
  const reducedMotion = useReducedMotion();
  const [searchParams] = useSearchParams();

  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const service = validValue(
    services,
    searchParams.get("service")
  );

  const industry = validValue(
    industries,
    searchParams.get("market")
  );

  const enquiryType = validValue(
    enquiryTypes,
    searchParams.get("intent"),
    "general"
  );

  const formKey = searchParams.toString();

  useEffect(() => {
    const previousTitle = document.title;

    document.title =
      "Contact Us | SEO & Digital Growth Strategy";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    setFeedback({ type: "", message: "" });
  }, [formKey]);

  const reveal = (direction = 0, delay = 0) => ({
    initial: reducedMotion
      ? false
      : { opacity: 0, x: direction, y: 15 },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: {
      duration: reducedMotion ? 0 : 0.65,
      delay: reducedMotion ? 0 : delay,
      ease: smoothEase,
    },
  });

  // FORM SUBMISSION
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (sending) return;

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));

    const data = {
      ...values,
      service: optionLabel(services, values.service),
      industry: optionLabel(industries, values.industry),
      enquiry_type: optionLabel(
        enquiryTypes,
        values.enquiry_type
      ),
    };

    setSending(true);
    setFeedback({ type: "", message: "" });

    try {
      // FALLBACK WHEN NO FORM BACKEND IS CONNECTED
      if (!CONTACT_ENDPOINT) {
        const message = Object.entries(data)
          .filter(([, value]) => value)
          .map(([key, value]) => {
            const label = key.replaceAll("_", " ");
            return `${label}: ${value}`;
          })
          .join("\n");

        await navigator.clipboard.writeText(message);

        setFeedback({
          type: "success",
          message:
            "Your enquiry has been copied, not submitted. Please contact us by phone to discuss your project.",
        });

        return;
      }

      // SEND ENQUIRY TO CONFIGURED ENDPOINT
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || result.ok !== true) {
        throw new Error("Submission failed");
      }

      setFeedback({
        type: "success",
        message:
          "Thank you! Your enquiry has been successfully submitted.",
      });

      form.reset();
    } catch (error) {
      setFeedback({
        type: "error",
        message: CONTACT_ENDPOINT
          ? "We couldn't submit your enquiry. Please try again or contact us by phone."
          : "We couldn't copy your enquiry. Please contact us directly by phone.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="relative min-h-screen overflow-hidden bg-white text-[#151515] pt-[120px] sm:pt-[136px] lg:pt-[144px] pb-16 sm:pb-20 lg:pb-24 selection:bg-[#A3F7D2] selection:text-[#151515]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* CONTACT PAGE HEADER */}
        <motion.div
          {...reveal()}
          className="max-w-[850px]"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="h-[3px] w-9 shrink-0 bg-[#A3F7D2]" />

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">
              LET'S START A CONVERSATION
            </p>
          </div>

          <h1
            style={headingFont}
            className="text-[42px] sm:text-[56px] lg:text-[66px] xl:text-[72px] font-medium leading-[1.1] tracking-[-0.035em]"
          >
            Your Next Step.

            <span className="block mt-1 text-[#287A58]">
              Your Next Opportunity.
            </span>
          </h1>

          <p className="mt-5 max-w-[710px] text-[17px] sm:text-[18px] lg:text-[19px] leading-[1.8] text-[#555555]">
            Every successful digital strategy begins with a
            conversation. Tell us about your business, your
            challenges, and where you want to go next.
            Together, we can explore the right way forward.
          </p>
        </motion.div>

        {/* MAIN CONTACT LAYOUT */}
        <div className="mt-9 sm:mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* LEFT SIDE — CONTACT INFORMATION */}
          <motion.div
            {...reveal(-25)}
            className="lg:col-span-5 min-w-0"
          >
            <h2
              style={headingFont}
              className="text-[30px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.2] tracking-tight"
            >
              Let's Build Something Meaningful.
            </h2>

            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.8] text-[#666666]">
              Whether you need better search visibility,
              stronger website performance, a new advertising
              strategy, or ongoing digital support, we are
              here to understand what matters to your business.
            </p>

            {/* PHONE CONTACT */}
            <a
              href="tel:+17737898636"
              className="group mt-7 flex items-center gap-4 border-y border-[#E5E5E5] py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58]"
            >
              <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl bg-[#E9FBF3] transition-colors duration-300 group-hover:bg-[#A3F7D2]">
                <Phone
                  size={26}
                  strokeWidth={1.6}
                  className="text-[#287A58]"
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <p className="text-[14px] text-[#666666]">
                  Speak directly with us
                </p>

                <p
                  style={headingFont}
                  className="mt-1 text-[25px] sm:text-[30px] leading-tight text-[#151515]"
                >
                  773-789-8636
                </p>
              </div>

              <ArrowUpRight
                size={22}
                strokeWidth={1.7}
                className="ml-auto shrink-0 text-[#287A58] transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
              />
            </a>

            {/* NEXT STEPS */}
            <div className="mt-8">

              <div className="flex items-center gap-3">
                <MessageSquare
                  size={23}
                  strokeWidth={1.6}
                  className="text-[#287A58]"
                />

                <h3
                  style={headingFont}
                  className="text-[27px] sm:text-[30px]"
                >
                  What Happens Next?
                </h3>
              </div>

              <div className="mt-3">
                {nextSteps.map((step, index) => (
                  <motion.div
                    key={step.number}
                    {...reveal(-15, index * 0.08)}
                    className="flex items-start gap-4 py-6 border-b border-[#E5E5E5]"
                  >
                    <span
                      style={headingFont}
                      className="text-[30px] leading-none shrink-0 text-[#287A58]"
                    >
                      {step.number}
                    </span>

                    <div className="min-w-0">
                      <h4
                        style={headingFont}
                        className="text-[22px] sm:text-[25px] leading-tight"
                      >
                        {step.title}
                      </h4>

                      <p className="mt-2 text-[15px] sm:text-[16px] leading-[1.75] text-[#666666]">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* OUR WORK LINK */}
            <Link
              to="/our-work"
              className="group mt-7 inline-flex items-center gap-2 font-semibold text-[#287A58] hover:text-[#151515] transition-colors"
            >
              Explore Our Previous Work

              <ArrowUpRight
                size={19}
                className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />
            </Link>

          </motion.div>

          {/* RIGHT SIDE — CONTACT FORM */}
          <motion.div
            {...reveal(25, 0.1)}
            className="lg:col-span-7 min-w-0"
          >
            <div className="rounded-[22px] border border-[#DFE9E2] bg-[#F5FAF7] p-5 sm:p-8 lg:p-10">

              {/* FORM HEADER */}
              <h2
                style={headingFont}
                className="text-[30px] sm:text-[37px] lg:text-[42px] leading-[1.2] tracking-tight"
              >
                Tell Us About Your Project.
              </h2>

              <p className="mt-3 text-[16px] leading-[1.75] text-[#666666]">
                Fill in your details so we can better
                understand your business and requirements.
              </p>

              {/* AUTOMATIC SERVICE SELECTION NOTICE */}
              {(service || industry) && (
                <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#E9FBF3] p-4">
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-[#287A58]"
                  />

                  <div>
                    <p className="text-[14px] font-semibold text-[#287A58]">
                      Your enquiry preferences
                    </p>

                    <p className="mt-1 text-[14px] leading-relaxed text-[#444444]">
                      {service && optionLabel(services, service)}

                      {service && industry && " · "}

                      {industry && optionLabel(industries, industry)}
                    </p>
                  </div>
                </div>
              )}

              <form
                key={formKey}
                onSubmit={handleSubmit}
                className="mt-7"
              >
                <fieldset
                  disabled={sending}
                  className="space-y-5 disabled:opacity-70"
                >

                  {/* NAME AND EMAIL */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className={labelClass}>
                        Full Name *
                      </label>

                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className={labelClass}>
                        Email Address *
                      </label>

                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        required
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* COMPANY AND PHONE */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-company" className={labelClass}>
                        Company Name
                      </label>

                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Your business name"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className={labelClass}>
                        Phone Number
                      </label>

                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="Your contact number"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* WEBSITE */}
                  <div>
                    <label htmlFor="contact-website" className={labelClass}>
                      Website URL
                    </label>

                    <input
                      id="contact-website"
                      name="website"
                      type="url"
                      placeholder="https://yourwebsite.com"
                      className={inputClass}
                    />
                  </div>

                  {/* SERVICE SELECTION */}
                  <div>
                    <label htmlFor="contact-service" className={labelClass}>
                      Which Service Are You Interested In? *
                    </label>

                    <select
                      id="contact-service"
                      name="service"
                      defaultValue={service}
                      required
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" disabled>
                        Select your service
                      </option>

                      {services.map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* INDUSTRY SELECTION */}
                  <div>
                    <label htmlFor="contact-industry" className={labelClass}>
                      Your Industry
                    </label>

                    <select
                      id="contact-industry"
                      name="industry"
                      defaultValue={industry}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="">
                        Select your industry
                      </option>

                      {industries.map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* ENQUIRY TYPE */}
                  <div>
                    <label htmlFor="contact-enquiry" className={labelClass}>
                      How Would You Like to Get Started?
                    </label>

                    <select
                      id="contact-enquiry"
                      name="enquiry_type"
                      defaultValue={enquiryType}
                      className={`${inputClass} cursor-pointer`}
                    >
                      {enquiryTypes.map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* BUDGET */}
                  <div>
                    <label htmlFor="contact-budget" className={labelClass}>
                      Estimated Project Budget (USD)
                    </label>

                    <select
                      id="contact-budget"
                      name="budget"
                      defaultValue=""
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="">
                        Select your budget (optional)
                      </option>

                      {budgets.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* PROJECT MESSAGE */}
                  <div>
                    <label htmlFor="contact-message" className={labelClass}>
                      Tell Us About Your Goals *
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell us about your business, current challenges, and what you would like to achieve..."
                      className={`${inputClass} min-h-[145px] resize-y`}
                    />
                  </div>

                  {/* SUBMIT BUTTON */}
                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={{
                      y: reducedMotion || sending ? 0 : -2,
                    }}
                    whileTap={{
                      scale: reducedMotion ? 1 : 0.99,
                    }}
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#A3F7D2] px-7 py-4 text-[16px] sm:text-[17px] font-semibold text-[#151515] hover:bg-[#82E8BC] transition-colors duration-300 cursor-pointer disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
                  >
                    {sending ? (
                      <>
                        <Loader2
                          size={20}
                          className="motion-safe:animate-spin"
                        />
                        Processing...
                      </>
                    ) : (
                      <>
                        {CONTACT_ENDPOINT ? (
                          <Send size={19} strokeWidth={1.8} />
                        ) : (
                          <Clipboard size={19} strokeWidth={1.8} />
                        )}

                        {CONTACT_ENDPOINT
                          ? "Send Your Enquiry"
                          : "Copy Your Enquiry"}

                        <ArrowRight
                          size={19}
                          className="transition-transform motion-safe:group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </motion.button>

                  <p className="text-center text-[13px] leading-relaxed text-[#666666]">
                    {CONTACT_ENDPOINT
                      ? "Your details will be used to respond to your enquiry."
                      : "Online submission is currently unavailable. You can copy your enquiry or contact us by phone."}
                  </p>

                </fieldset>

                {/* SUBMISSION FEEDBACK */}
                {feedback.message && (
                  <div
                    role="status"
                    className={`mt-5 rounded-xl border p-4 text-[14px] leading-relaxed ${
                      feedback.type === "success"
                        ? "bg-[#E9FBF3] border-[#B9DFCB] text-[#287A58]"
                        : "bg-red-50 border-red-200 text-red-700"
                    }`}
                  >
                    {feedback.message}
                  </div>
                )}
              </form>

            </div>
          </motion.div>
        </div>

        {/* CLEAN BOTTOM STATEMENT */}
        <motion.div
          {...reveal()}
          className="mt-12 sm:mt-16 border-t border-[#E5E5E5] pt-8 text-center"
        >
          <h2
            style={headingFont}
            className="text-[29px] sm:text-[36px] lg:text-[40px] leading-tight"
          >
            Good Conversations.
            <span className="text-[#287A58]">
              {" "}Better Possibilities.
            </span>
          </h2>

          <p className="mt-3 text-[16px] sm:text-[17px] text-[#666666] leading-relaxed">
            Independent thinking. Clear communication.
            Strategies built around your business.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;

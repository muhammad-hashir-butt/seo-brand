import React from "react";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Introduction",
    paragraphs: [
      "These Terms and Conditions describe the conditions applicable to the use of the SEO & Growth website and enquiries concerning our digital marketing and website-related services.",
      "Please review these terms before using our website or engaging our professional services. Specific client engagements are subject to the applicable written service agreement.",
    ],
  },
  {
    title: "2. Our Services",
    paragraphs: [
      "SEO & Growth provides digital marketing, search optimization, website support, and related business growth services.",
      "Our service offerings include:",
    ],
    items: [
      "WordPress Website Support & Maintenance.",
      "Search Engine Optimization (SEO).",
      "AI SEO Services.",
      "Generative Engine Optimization (GEO).",
      "Answer Engine Optimization (AEO).",
      "Local SEO.",
      "Technical SEO.",
      "Web Analytics Services.",
      "Content Writing.",
      "Google Ads & PPC Management.",
      "Web Hosting.",
    ],
  },
  {
    title: "3. Service Agreements and Project Scope",
    paragraphs: [
      "The scope, deliverables, responsibilities, project timelines, and applicable fees for professional services are established through the relevant proposal or written service agreement.",
      "Additional work or changes outside the agreed project scope may require separate approval, revised timelines, and additional fees.",
      "Submitting an enquiry through our website does not automatically establish a paid service agreement.",
    ],
  },
  {
    title: "4. Client Responsibilities",
    paragraphs: [
      "Clients are responsible for providing accurate information and the necessary cooperation required to complete agreed services.",
    ],
    items: [
      "Providing accurate business and website information.",
      "Providing appropriate authorization for account access.",
      "Supplying required content, materials, and approvals.",
      "Responding to reasonable project-related requests.",
      "Ensuring supplied materials do not infringe third-party rights.",
      "Complying with applicable laws and third-party platform policies.",
    ],
  },
  {
    title: "5. Payments and Fees",
    paragraphs: [
      "Service fees, payment schedules, and applicable third-party expenses are determined by the relevant proposal or service agreement.",
      "Advertising budgets, hosting charges, software subscriptions, and other external costs may be separate from professional service fees, depending on the agreed project scope.",
      "Cancellation, refund, and payment-related arrangements are governed by the applicable service agreement and legal requirements.",
    ],
  },
  {
    title: "6. Search Engine Rankings and Marketing Results",
    paragraphs: [
      "Search engine rankings, organic traffic, advertising performance, conversions, and other marketing outcomes are influenced by numerous factors outside our direct control.",
      "Search engines and advertising platforms independently determine their rankings, policies, algorithms, and placement decisions.",
      "Our services are designed to support measurable improvements and strategic growth. However, specific rankings, revenue levels, traffic increases, or conversion outcomes cannot be guaranteed.",
    ],
  },
  {
    title: "7. AI SEO, GEO and AEO Services",
    paragraphs: [
      "AI SEO, Generative Engine Optimization, and Answer Engine Optimization focus on improving content accessibility, relevance, structure, discoverability, and digital authority.",
      "Generative AI systems and answer engines independently select, interpret, and present information. Their responses may vary depending on the platform, query, location, and other factors.",
      "We do not guarantee specific AI-generated recommendations, brand mentions, citations, featured snippets, or answer placements.",
    ],
  },
  {
    title: "8. Advertising and Third-Party Platforms",
    paragraphs: [
      "Digital marketing services may involve third-party platforms, including search engines, advertising networks, analytics tools, hosting providers, and content management systems.",
      "The availability, functionality, policies, and pricing of these platforms are controlled by their respective providers.",
      "Clients remain responsible for complying with applicable third-party platform terms and policies.",
    ],
  },
  {
    title: "9. Website Hosting and Maintenance",
    paragraphs: [
      "Website support, hosting, maintenance, and technical services are provided according to the agreed service scope.",
      "Website availability may be affected by scheduled maintenance, third-party infrastructure, security incidents, software updates, or circumstances outside our reasonable control.",
      "Any specific backup, monitoring, security, or service availability commitments must be defined in the relevant service agreement.",
    ],
  },
  {
    title: "10. Intellectual Property",
    paragraphs: [
      "Content, graphics, branding, text, and other materials displayed on this website are protected by applicable intellectual property rights.",
      "Ownership and usage rights relating to client-provided materials, original deliverables, third-party assets, and licensed software are determined by applicable law and the relevant service agreement.",
      "Users must not reproduce or distribute protected website materials without appropriate authorization.",
    ],
  },
  {
    title: "11. Confidentiality",
    paragraphs: [
      "Professional service engagements may involve access to business information, website accounts, marketing strategies, and project-related materials.",
      "Confidentiality responsibilities and the permitted use of such information are subject to the applicable service agreement and legal obligations.",
    ],
  },
  {
    title: "12. Acceptable Website Use",
    paragraphs: [
      "Visitors are expected to use this website responsibly and lawfully.",
    ],
    items: [
      "Do not attempt to gain unauthorized access to website systems.",
      "Do not distribute malicious software or harmful content.",
      "Do not submit fraudulent or misleading information.",
      "Do not interfere with website functionality or security.",
      "Do not use website materials in violation of applicable rights.",
    ],
  },
  {
    title: "13. External Links and Resources",
    paragraphs: [
      "Our website may contain links to external websites, platforms, and resources for informational purposes.",
      "External websites are independently operated, and their content, availability, terms, and privacy practices are controlled by their respective providers.",
    ],
  },
  {
    title: "14. Limitation of Liability",
    paragraphs: [
      "Information on this website is provided for general informational purposes and does not constitute a guarantee of specific business or marketing results.",
      "Any limitations of liability relating to professional services are subject to the applicable service agreement and applicable law.",
      "Nothing in these terms is intended to exclude rights or remedies that cannot lawfully be excluded.",
    ],
  },
  {
    title: "15. Privacy and Personal Information",
    paragraphs: [
      "Information submitted through this website may be handled as described in our Privacy Policy and applicable service agreements.",
    ],
  },
  {
    title: "16. Changes to These Terms",
    paragraphs: [
      "These website Terms and Conditions may be updated to reflect changes in our website, services, or applicable requirements.",
      "Changes to these website terms do not automatically modify existing written client agreements.",
    ],
  },
];

const TermsAndConditions = () => {
  return (
    <div
      className="min-h-screen bg-white text-[#151515] pt-[74px]"
      style={{
        fontFamily: 'Georgia, "Times New Roman", serif',
      }}
    >

      {/* PAGE HEADING */}
      <section className="bg-[#F5FAF7] border-b border-black/10">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 lg:py-16">

          <div className="max-w-4xl">

            <div className="flex items-center gap-2 text-sm text-[#666666] mb-6">

              <Link
                to="/"
                className="hover:text-[#151515] transition-colors"
              >
                Home
              </Link>

              <span>/</span>

              <span className="text-[#151515]">
                Terms &amp; Conditions
              </span>

            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-tight">
              Terms &amp; Conditions
            </h1>

            <div className="w-20 h-1 bg-[#A3F7D2] mt-6" />

            <p className="mt-6 text-lg sm:text-xl text-[#555555] leading-relaxed max-w-3xl">
              Review the terms governing website usage,
              service engagements, and our professional
              digital marketing services.
            </p>

          </div>

        </div>

      </section>

      {/* TERMS CONTENT */}
      <section className="bg-white">

        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-12 lg:py-20">

          <div className="space-y-10">

            {sections.map((section) => (
              <article
                key={section.title}
                className="pb-8 border-b border-black/10"
              >

                <h2 className="text-2xl sm:text-3xl font-normal tracking-tight leading-tight mb-5">
                  {section.title}
                </h2>

                <div className="space-y-4">

                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base sm:text-lg leading-[1.85] text-[#555555]"
                    >
                      {paragraph}
                    </p>
                  ))}

                </div>

                {section.items && (
                  <ul className="mt-5 space-y-3">

                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-base sm:text-lg leading-relaxed text-[#555555]"
                      >

                        <span className="w-2 h-2 rounded-full bg-[#65C99F] mt-2.5 shrink-0" />

                        <span>{item}</span>

                      </li>
                    ))}

                  </ul>
                )}

                {section.title.startsWith("15.") && (
                  <Link
                    to="/privacy-policy"
                    className="inline-block mt-4 text-[#25835C] underline underline-offset-4 hover:text-[#151515] transition-colors"
                  >
                    Read our Privacy Policy
                  </Link>
                )}

              </article>
            ))}

          </div>

          {/* CONTACT INFORMATION */}
          <div className="mt-10 bg-[#F5FAF7] border border-black/10 rounded-2xl p-6 sm:p-10">

            <h2 className="text-2xl sm:text-3xl">
              17. Contact Information
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#555555] leading-relaxed">
              For questions about these Terms and Conditions,
              our services, or an existing service agreement,
              please contact us.
            </p>

            <div className="mt-6 space-y-2 text-[#555555] text-base sm:text-lg">

              <p className="text-[#151515] font-semibold">
                SEO &amp; Growth
              </p>

              <p>211 W Wacker Dr #800</p>

              <p>Chicago, IL 60606</p>

              <a
                href="tel:+17737898636"
                className="inline-block hover:text-[#25835C] transition-colors"
              >
                (773) 789-8636
              </a>

            </div>

            <Link
              to="/contact"
              className="inline-flex mt-6 px-6 py-3.5 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] font-mono text-sm font-semibold transition-colors"
            >
              Contact Us
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
};

export default TermsAndConditions;
import React from "react";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Introduction",
    paragraphs: [
      "This Privacy Policy describes how SEO & Growth handles personal information in connection with our website, enquiries, and digital marketing services.",
      "We recognize the importance of protecting personal information and encourage visitors to review this policy to understand how their information may be used.",
    ],
  },
  {
    title: "2. Information We May Collect",
    paragraphs: [
      "When you contact us, request a consultation, or enquire about our services, we may receive information that you voluntarily provide.",
    ],
    items: [
      "Full name and business name.",
      "Email address and telephone number.",
      "Website URL and business information.",
      "Service requirements and project details.",
      "Information provided through contact forms and communications.",
      "Technical information, such as browser type, device information, and IP address, where collected.",
    ],
  },
  {
    title: "3. How We Use Information",
    paragraphs: [
      "Information may be used for purposes related to operating our website, responding to enquiries, and delivering our services.",
    ],
    items: [
      "Responding to enquiries and consultation requests.",
      "Preparing proposals and service recommendations.",
      "Providing and managing agreed services.",
      "Communicating about projects and account-related matters.",
      "Understanding website performance and improving user experience.",
      "Protecting website security and addressing misuse.",
      "Meeting applicable legal and contractual obligations.",
    ],
  },
  {
    title: "4. Cookies and Website Analytics",
    paragraphs: [
      "Our website and integrated third-party services may use cookies or similar technologies for website functionality, analytics, and performance measurement.",
      "You can manage cookie preferences through your browser settings and any applicable consent controls provided on the website. Disabling certain cookies may affect website functionality.",
    ],
  },
  {
    title: "5. Third-Party Services",
    paragraphs: [
      "We may use third-party service providers for website hosting, communications, analytics, advertising, project management, and other business operations.",
      "Where necessary, information may be shared with providers to support these functions. Third-party platforms may also process information according to their own privacy policies.",
      "We may disclose information where required by applicable law or where reasonably necessary to protect legitimate rights and security.",
    ],
  },
  {
    title: "6. Client Website and Account Access",
    paragraphs: [
      "Certain services may require authorized access to client websites, analytics accounts, advertising platforms, or content management systems.",
      "Clients should provide only the access necessary for the agreed services. The handling of client account information and project-related data is also subject to the applicable service agreement.",
    ],
  },
  {
    title: "7. Data Security",
    paragraphs: [
      "We recognize the importance of protecting information against unauthorized access, disclosure, alteration, and misuse.",
      "However, no method of electronic transmission or storage can be guaranteed to be completely secure. Users should avoid submitting passwords or sensitive account credentials through general enquiry forms.",
    ],
  },
  {
    title: "8. Data Retention",
    paragraphs: [
      "Personal information may be retained for as long as reasonably necessary to respond to enquiries, provide services, maintain business records, and meet applicable contractual or legal obligations.",
      "Retention periods may vary depending on the nature of the information and the purpose for which it was collected.",
    ],
  },
  {
    title: "9. Your Privacy Rights",
    paragraphs: [
      "Depending on your location and applicable law, you may have rights concerning your personal information.",
    ],
    items: [
      "Request access to your personal information.",
      "Request correction of inaccurate information.",
      "Request deletion where applicable.",
      "Object to or request restrictions on certain processing.",
      "Withdraw consent where processing relies on consent.",
      "Opt out of applicable marketing communications.",
    ],
  },
  {
    title: "10. External Website Links",
    paragraphs: [
      "Our website may contain links to external websites, platforms, and resources. We are not responsible for the privacy practices or content of independently operated third-party websites.",
      "We encourage visitors to review the privacy policies of external websites before providing personal information.",
    ],
  },
  {
    title: "11. Children's Privacy",
    paragraphs: [
      "Our website and professional digital marketing services are intended for businesses and individuals seeking business-related services, rather than children.",
      "If you believe that a child has submitted personal information through our website, please contact us so the matter can be reviewed.",
    ],
  },
  {
    title: "12. Changes to This Privacy Policy",
    paragraphs: [
      "This Privacy Policy may be updated to reflect changes in our website, services, business practices, or applicable requirements.",
      "Visitors are encouraged to review this page periodically.",
    ],
  },
];

const PrivacyPolicy = () => {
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
                Privacy Policy
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-tight">
              Privacy Policy
            </h1>

            <div className="w-20 h-1 bg-[#A3F7D2] mt-6" />

            <p className="mt-6 text-lg sm:text-xl text-[#555555] leading-relaxed max-w-3xl">
              Understand how information may be collected,
              used, and managed when you visit our website
              or engage with our digital marketing services.
            </p>

          </div>

        </div>
      </section>

      {/* POLICY CONTENT */}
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

              </article>
            ))}

          </div>

          {/* CONTACT INFORMATION */}
          <div className="mt-10 bg-[#F5FAF7] border border-black/10 rounded-2xl p-6 sm:p-10">

            <h2 className="text-2xl sm:text-3xl">
              13. Contact Us
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#555555] leading-relaxed">
              If you have questions regarding this Privacy
              Policy or wish to make a privacy-related
              request, please contact us.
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

export default PrivacyPolicy;
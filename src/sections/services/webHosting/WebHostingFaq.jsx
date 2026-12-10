import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is managed web hosting?",
    answer: "Managed web hosting means our technical team takes care of all server maintenance, security patches, backups, and performance monitoring so you can focus entirely on running your business.",
  },
  {
    question: "Is website migration really free?",
    answer: "Yes! Our migration experts will transfer your existing website, emails, and databases to our servers completely free of charge with zero downtime.",
  },
  {
    question: "What kind of uptime do you guarantee?",
    answer: "We guarantee a 99.9% network and server uptime, backed by robust infrastructure and 24/7 system monitoring.",
  },
  {
    question: "How often are backups performed?",
    answer: "We perform automated daily backups of your entire website and database, allowing you to restore data easily if needed.",
  },
];

const WebHostingFaq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-[#02040A]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Frequently Asked Questions About <span className="text-blue-500">Web Hosting</span>
          </h2>
          <p className="text-slate-300 text-base">
            Got questions? We've got answers. Reach out if you need more help.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-[#090F1E] border border-white/10 rounded-xl overflow-hidden transition-colors"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-6 text-left text-white font-medium text-lg hover:text-blue-400 transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${openIndex === index ? "rotate-180 text-blue-400" : ""}`} />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-white/5 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WebHostingFaq;
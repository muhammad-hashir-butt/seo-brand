
import React, { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  PenLine,
  TrendingUp,
  BrainCircuit,
  FileText,
  Target,
  ArrowDown,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    icon: Search,
    title: "Match Search Intent",
    description:
      "Understand the questions, challenges, and needs behind your audience's searches. We create relevant content that delivers useful answers and connects potential customers with your services.",
  },
  {
    number: "02",
    icon: PenLine,
    title: "Communicate Your Expertise",
    description:
      "Turn complex ideas into clear, engaging website content that reflects your brand voice, demonstrates industry knowledge, and helps customers understand why your business is the right choice.",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Strengthen Organic Visibility",
    description:
      "Combine relevant keywords, meaningful headings, internal linking, and valuable information to support search engine visibility and attract audiences genuinely interested in your services.",
  },
  {
    number: "04",
    icon: BrainCircuit,
    title: "Support AI Search Discovery",
    description:
      "Create well-structured content with direct answers, connected topics, and clear contextual information that helps search engines and AI-powered discovery platforms understand your expertise.",
  },
];

const ease = [0.22, 1, 0.36, 1];

const Connector = ({ type = "split" }) => {
  const reduceMotion = useReducedMotion();
  const connectorId = useId();

  const paths =
    type === "split"
      ? [
          "M 400 0 V 35 H 190 V 76",
          "M 400 0 V 35 H 610 V 76",
        ]
      : type === "straight"
        ? [
            "M 190 0 V 76",
            "M 610 0 V 76",
          ]
        : [
            "M 190 0 V 35 H 400 V 76",
            "M 610 0 V 35 H 400 V 76",
          ];

  return (
    <div
      aria-hidden="true"
      className="relative hidden h-[76px] w-full md:block"
    >
      <svg
        viewBox="0 0 800 76"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        {paths.map((path, index) => (
          <g key={index}>

            {/* Base connector */}
            <path
              d={path}
              fill="none"
              stroke="#26354A"
              strokeWidth="1.3"
              vectorEffect="non-scaling-stroke"
            />

            {/* Animated connector */}
            <motion.path
              id={`${connectorId}-${index}`}
              d={path}
              fill="none"
              stroke="#3B82F6"
              strokeWidth="1.4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{
                pathLength: reduceMotion ? 1 : 0,
                opacity: 0.7,
              }}
              whileInView={{
                pathLength: 1,
                opacity: 0.7,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 1.2,
                delay: index * 0.15,
                ease: "easeInOut",
              }}
            />

            {/* Moving signal */}
            {!reduceMotion && (
              <circle r="3" fill="#60A5FA">
                <animateMotion
                  dur="3.5s"
                  begin={`${index * 0.8}s`}
                  repeatCount="indefinite"
                  path={path}
                />
              </circle>
            )}

          </g>
        ))}

        {type === "split" && (
          <circle cx="400" cy="35" r="3.5" fill="#3B82F6" />
        )}

        {type === "merge" && (
          <circle cx="400" cy="35" r="3.5" fill="#3B82F6" />
        )}
      </svg>
    </div>
  );
};

const MobileConnector = () => (
  <div
    aria-hidden="true"
    className="flex h-12 items-center justify-center text-blue-500 md:hidden"
  >
    <ArrowDown size={21} strokeWidth={1.5} />
  </div>
);

const BenefitCard = ({ benefit, index }) => {
  const Icon = benefit.icon;
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={
        reduceMotion ? false : { opacity: 0, y: 20 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: reduceMotion ? 0 : index * 0.08,
        ease,
      }}
      className="group relative h-full rounded-lg border border-white/10 bg-[#080D16] p-6 transition-colors duration-300 hover:border-blue-500/40 sm:p-7"
    >
      {/* Connection points */}
      <span className="absolute -top-[4px] left-1/2 hidden h-2 w-2 -translate-x-1/2 rounded-full border border-blue-500/70 bg-[#02040A] md:block" />

      <span className="absolute -bottom-[4px] left-1/2 hidden h-2 w-2 -translate-x-1/2 rounded-full border border-blue-500/70 bg-[#02040A] md:block" />

      <div className="mb-5 flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-blue-500/15 bg-blue-500/[0.08] text-blue-400 transition-colors duration-300 group-hover:bg-blue-500/15">
          <Icon size={21} strokeWidth={1.7} />
        </div>

        <span className="font-mono text-xs text-slate-500">
          {benefit.number}
        </span>
      </div>

      <h3 className="text-[19px] font-semibold tracking-tight text-white sm:text-xl">
        {benefit.title}
      </h3>

      <p className="mt-3 text-[14px] leading-[1.8] text-slate-400">
        {benefit.description}
      </p>
    </motion.article>
  );
};

const ContentWritingFlowchart = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#02040A] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section heading */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-blue-400">
            SEO & Content Writing Services
          </span>

          <h2 className="mt-4 text-[30px] font-semibold leading-[1.15] tracking-tight text-white sm:text-[40px] lg:text-[46px]">
            Create Content That Builds

            <span className="block text-blue-500">
              Visibility, Authority & Trust.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[680px] text-[15px] leading-[1.85] text-slate-400">
            Our content writing services combine audience research,
            SEO strategy, and professional writing to turn your
            business expertise into valuable information. We create
            content that supports search visibility, strengthens
            credibility, and helps potential customers make
            informed decisions.
          </p>
        </motion.div>

        {/* Flowchart */}
        <div className="mx-auto max-w-[1000px]">

          {/* Starting point */}
          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, y: 15 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease }}
            className="relative mx-auto flex w-fit items-center gap-3 rounded-lg border border-blue-500/30 bg-[#0A1220] px-6 py-4 sm:px-8"
          >
            <FileText
              size={21}
              strokeWidth={1.7}
              className="text-blue-400"
            />

            <span className="text-[15px] font-medium text-white">
              Content Strategy
            </span>

            <span className="absolute -bottom-[4px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-500" />
          </motion.div>

          <Connector type="split" />
          <MobileConnector />

          {/* First row */}
          <div className="grid gap-0 md:grid-cols-2 md:gap-[5%]">
            <BenefitCard benefit={benefits[0]} index={0} />

            <MobileConnector />

            <BenefitCard benefit={benefits[1]} index={1} />
          </div>

          <Connector type="straight" />
          <MobileConnector />

          {/* Second row */}
          <div className="grid gap-0 md:grid-cols-2 md:gap-[5%]">
            <BenefitCard benefit={benefits[2]} index={2} />

            <MobileConnector />

            <BenefitCard benefit={benefits[3]} index={3} />
          </div>

          <Connector type="merge" />
          <MobileConnector />

          {/* Final outcome */}
          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, y: 18 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="relative mx-auto max-w-[460px] rounded-lg border border-blue-500/30 bg-[#0A1220] px-5 py-6 text-center sm:px-8"
          >
            <span className="absolute -top-[4px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-500" />

            <div className="flex items-center justify-center gap-3">
              <Target
                size={23}
                strokeWidth={1.7}
                className="shrink-0 text-blue-400"
              />

              <h3 className="text-lg font-semibold text-white sm:text-xl">
                Stronger Digital Presence
              </h3>
            </div>

            <p className="mt-3 text-[13px] leading-relaxed text-slate-400">
              Relevant traffic. Brand authority. Customer trust.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContentWritingFlowchart;

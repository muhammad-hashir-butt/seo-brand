
import React, { useState, useId } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  Search,
  Monitor,
  ShoppingBag,
  Play,
  TrendingUp,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Users,
  MousePointerClick,
  Target,
  Globe,
  Volume2,
  Maximize,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const campaigns = [
  {
    id: "01",
    icon: Search,
    name: "Google Search Ads",
    shortName: "Search Ads",
    title: "Be There When Customers Are Looking.",
    description:
      "Reach potential customers when they actively search for your products or services. We combine relevant keywords, persuasive ad copy, and strategic bidding to attract qualified traffic.",
    details:
      "Continuous search term analysis and negative keyword management help reduce unnecessary spending and improve campaign relevance.",
    features: [
      "High-intent keyword research",
      "Responsive search ads",
      "Negative keyword management",
      "Lead and conversion tracking",
    ],
  },
  {
    id: "02",
    icon: Monitor,
    name: "Google Display Ads",
    shortName: "Display Ads",
    title: "Stay Visible Beyond Search Results.",
    description:
      "Introduce your business to relevant audiences across websites and apps through visually engaging advertisements that communicate your brand value.",
    details:
      "We combine audience research, creative strategy, placement management, and campaign monitoring to support more relevant advertising reach.",
    features: [
      "Audience segmentation",
      "Display creative strategy",
      "Placement management",
      "Brand awareness measurement",
    ],
  },
  {
    id: "03",
    icon: ShoppingBag,
    name: "Google Shopping Ads",
    shortName: "Shopping Ads",
    title: "Bring Your Products Closer to Buyers.",
    description:
      "Showcase your products directly to shoppers searching online. Product images, prices, and store information help potential customers make informed purchasing decisions.",
    details:
      "We optimize product feeds, configure Merchant Center, and manage campaigns around product performance and sales objectives.",
    features: [
      "Merchant Center configuration",
      "Product feed optimization",
      "Shopping campaign management",
      "Purchase and revenue tracking",
    ],
  },
  {
    id: "04",
    icon: Play,
    name: "YouTube Advertising",
    shortName: "YouTube Ads",
    title: "Make Your Brand Part of the Conversation.",
    description:
      "Connect with potential customers through video advertising that introduces your products, explains your services, and communicates your brand's value.",
    details:
      "Our YouTube advertising strategy focuses on suitable video formats, audience targeting, budget allocation, and meaningful engagement measurement.",
    features: [
      "Video campaign planning",
      "Audience and demographic targeting",
      "Video engagement tracking",
      "Campaign performance analysis",
    ],
  },
  {
    id: "05",
    icon: TrendingUp,
    name: "Performance Max",
    shortName: "Performance Max",
    title: "One Strategy Across Multiple Channels.",
    description:
      "Reach potential customers across eligible Google advertising channels with goal-based campaigns designed around your conversion objectives.",
    details:
      "We configure creative assets, audience signals, conversion goals, and campaign settings to support coordinated advertising across Google's ecosystem.",
    features: [
      "Cross-channel campaign setup",
      "Creative asset management",
      "Audience signal development",
      "Conversion-focused optimization",
    ],
  },
  {
    id: "06",
    icon: RefreshCw,
    name: "Remarketing Campaigns",
    shortName: "Remarketing",
    title: "Give Interested Customers a Reason to Return.",
    description:
      "Reconnect with eligible audiences who have previously visited your website or interacted with your business without completing a meaningful action.",
    details:
      "We develop relevant audience segments and advertising messages while respecting consent requirements and platform advertising policies.",
    features: [
      "Remarketing audience strategy",
      "Customer journey analysis",
      "Audience-specific messaging",
      "Returning visitor measurement",
    ],
  },
];

const products = [
  {
    name: "Wireless Headphones",
    price: "$129.00",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=85",
  },
  {
    name: "Premium Smartwatch",
    price: "$89.00",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=85",
  },
  {
    name: "Digital Camera",
    price: "$249.00",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=500&q=85",
  },
];

/* =========================================
   SHARED GOOGLE SEARCH COMPONENTS
========================================= */

const GoogleWord = () => (
  <div
    aria-label="Google"
    className="text-center text-[34px] sm:text-[40px] font-semibold tracking-[-2px] leading-none"
  >
    <span className="text-[#4285F4]">G</span>
    <span className="text-[#EA4335]">o</span>
    <span className="text-[#FBBC05]">o</span>
    <span className="text-[#4285F4]">g</span>
    <span className="text-[#34A853]">l</span>
    <span className="text-[#EA4335]">e</span>
  </div>
);

const SearchBar = ({ text }) => (
  <div className="flex items-center gap-3 rounded-full border border-[#DFE4E1] bg-white px-4 py-3">
    <Search
      size={17}
      strokeWidth={1.7}
      className="text-[#666666] shrink-0"
    />
    <span className="text-[12px] sm:text-[13px] text-[#444444]">
      {text}
    </span>
  </div>
);

/* =========================================
   01 — GOOGLE SEARCH ADS PREVIEW
========================================= */

const SearchPreview = () => (
  <div className="w-full rounded-xl bg-white p-4 sm:p-5">

    <GoogleWord />

    <div className="mt-5">
      <SearchBar text="Digital marketing agency near me" />
    </div>

    <div className="mt-4 flex flex-wrap items-center gap-5 border-b border-[#E5E5E5] pb-3 text-[11px] text-[#666666]">
      <span className="font-semibold text-[#287A58]">All</span>
      <span>Images</span>
      <span>Videos</span>
      <span>News</span>
    </div>

    <div className="mt-4">
      <p className="text-[11px] font-semibold text-[#151515]">
        Sponsored
      </p>

      <div className="mt-3 flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9FBF3] text-[#287A58]">
          <Globe size={18} strokeWidth={1.7} />
        </div>

        <div>
          <p className="text-[12px] font-medium text-[#151515]">
            Digital Marketing Services
          </p>
          <p className="mt-0.5 text-[11px] text-[#666666]">
            example.com/services
          </p>
        </div>
      </div>

      <h4 className="mt-3 text-[17px] sm:text-[19px] font-medium leading-[1.4] text-[#1A0DAB]">
        Digital Marketing That Supports Business Growth
      </h4>

      <p className="mt-2 text-[12px] sm:text-[13px] text-[#555555] leading-[1.7]">
        Reach the right customers through targeted advertising,
        professional SEO, and measurable marketing strategies.
      </p>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[12px] font-medium text-[#1A0DAB]">
        <span>Our Services</span>
        <span>Our Work</span>
        <span>Contact Us</span>
      </div>
    </div>

  </div>
);

/* =========================================
   02 — GOOGLE DISPLAY ADS PREVIEW
========================================= */

const DisplayPreview = () => (
  <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-white">

    {/* Browser header */}
    <div className="flex items-center gap-3 bg-[#EDF0EE] px-3 py-3">
      <div className="flex gap-1">
        <span className="h-2 w-2 rounded-full bg-[#C3CAC6]" />
        <span className="h-2 w-2 rounded-full bg-[#C3CAC6]" />
        <span className="h-2 w-2 rounded-full bg-[#C3CAC6]" />
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-md bg-white px-2 py-2">
        <Globe size={12} className="shrink-0 text-[#777777]" />
        <span className="truncate text-[10px] text-[#666666]">
          example-website.com
        </span>
      </div>
    </div>

    {/* Publisher website */}
    <div className="p-3 sm:p-5">

      <h4
        style={headingFont}
        className="text-center text-[21px] sm:text-[25px] font-medium text-[#151515]"
      >
        Business Journal
      </h4>

      <div className="my-3 border-y border-[#E5E5E5] py-2 text-center text-[10px] text-[#666666]">
        Business · Technology · Marketing
      </div>

      <div className="grid grid-cols-[1fr_0.9fr] gap-3">

        {/* Website article */}
        <div className="min-w-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
            alt="Commercial architecture in an example publisher article"
            loading="lazy"
            className="h-[90px] sm:h-[110px] w-full rounded-md object-cover"
          />

          <h5
            style={headingFont}
            className="mt-3 text-[13px] sm:text-[15px] font-medium leading-relaxed text-[#151515]"
          >
            Building a Stronger Digital Presence
          </h5>

          {[100, 90, 100, 70].map((width, index) => (
            <div
              key={index}
              style={{ width: `${width}%` }}
              className="mt-2 h-[4px] rounded-full bg-[#E4E8E5]"
            />
          ))}
        </div>

        {/* Display advertisement */}
        <div className="flex min-w-0 flex-col justify-center rounded-md bg-[#163D2C] p-3 sm:p-5">
          <span className="text-[9px] text-white/80">
            Advertisement
          </span>

          <Target
            size={28}
            strokeWidth={1.4}
            className="mt-3 text-[#A3F7D2]"
          />

          <h5
            style={headingFont}
            className="mt-3 text-[20px] sm:text-[26px] leading-[1.2] text-white"
          >
            Reach More.
            <span className="block text-[#A3F7D2]">
              Grow Smarter.
            </span>
          </h5>

          <p className="mt-3 text-[11px] leading-relaxed text-white/80">
            Paid advertising built around your business.
          </p>

          <span className="mt-4 flex flex-wrap items-center justify-center gap-1 rounded-md bg-[#A3F7D2] px-2 py-2.5 text-[10px] font-semibold text-[#151515]">
            Learn More
            <ArrowUpRight size={12} />
          </span>
        </div>

      </div>
    </div>
  </div>
);

/* =========================================
   03 — GOOGLE SHOPPING ADS PREVIEW
========================================= */

const ShoppingPreview = () => (
  <div className="rounded-xl bg-white p-3 sm:p-5">

    <SearchBar text="Shop electronics and accessories" />

    <p className="mt-5 text-[12px] font-semibold text-[#151515]">
      Sponsored products
    </p>

    <div className="mt-3 grid grid-cols-2 min-[420px]:grid-cols-3 gap-2 sm:gap-3">

      {products.map((product) => (
        <div
          key={product.name}
          className="group overflow-hidden rounded-lg border border-[#E5E5E5] bg-white"
        >
          <div className="aspect-square overflow-hidden bg-[#F3F5F4]">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
            />
          </div>

          <div className="p-2.5 sm:p-3">
            <h4 className="min-h-[34px] text-[11px] sm:text-[12px] font-medium leading-[1.4] text-[#1A0DAB]">
              {product.name}
            </h4>

            <strong className="mt-2 block text-[16px] sm:text-[18px] font-semibold text-[#151515]">
              {product.price}
            </strong>

            <p className="mt-1 text-[11px] text-[#666666]">
              Example Store
            </p>

            <p className="mt-1 text-[10px] text-[#287A58]">
              Online delivery
            </p>
          </div>
        </div>
      ))}

    </div>

    <p className="mt-3 text-[10px] text-[#777777]">
      Example products and illustrative prices.
    </p>

  </div>
);

/* =========================================
   04 — YOUTUBE ADVERTISING PREVIEW
========================================= */

const YouTubePreview = ({ reducedMotion }) => (
  <div className="overflow-hidden rounded-xl bg-white border border-[#E5E5E5]">

    <div className="flex items-center gap-2 px-4 py-3">
      <span className="flex h-5 w-8 items-center justify-center rounded-md bg-[#FF0000]">
        <Play size={13} fill="white" color="white" />
      </span>

      <span className="text-[18px] font-bold tracking-tight text-[#151515]">
        YouTube
      </span>
    </div>

    {/* Illustrative video advertisement */}
    <div className="relative aspect-video min-h-[190px] overflow-hidden bg-[#163D2C]">

      <img
        src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85"
        alt="City skyline in an example video advertisement"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <span className="absolute left-3 top-3 rounded bg-black/60 px-2 py-1 text-[10px] text-white">
        Sponsored · 0:15
      </span>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">

        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A3F7D2]">
          DIGITAL ADVERTISING
        </p>

        <h4
          style={headingFont}
          className="mt-3 text-[24px] sm:text-[32px] leading-[1.2] text-white"
        >
          Your Next Customer
          <span className="block">Is Already Online.</span>
        </h4>

        <div
          aria-hidden="true"
          className="mt-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/15"
        >
          <Play size={19} fill="white" color="white" />
        </div>

      </div>

      {/* Decorative video controls */}
      <div
        aria-hidden="true"
        className="absolute bottom-3 left-3 right-3 flex items-center gap-3 text-white"
      >
        <Play size={14} fill="white" />
        <Volume2 size={15} />
        <span className="flex-1 text-[10px]">0:06 / 0:15</span>
        <Maximize size={14} />
      </div>

      <div className="absolute bottom-0 h-[3px] w-full bg-white/30">
        <motion.div
          initial={{ width: reducedMotion ? "40%" : "0%" }}
          animate={{ width: "40%" }}
          transition={{ duration: reducedMotion ? 0 : 1.5 }}
          className="h-full bg-[#FF0000]"
        />
      </div>

    </div>

    <div className="flex items-center gap-3 p-4">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9FBF3]">
        <TrendingUp size={20} className="text-[#287A58]" />
      </div>

      <div>
        <h5 className="text-[13px] font-semibold text-[#151515]">
          Discover a Better Way to Advertise
        </h5>

        <p className="mt-1 text-[11px] text-[#777777]">
          Example video campaign · Static preview
        </p>
      </div>

    </div>
  </div>
);

/* =========================================
   05 — PERFORMANCE MAX PREVIEW
========================================= */

const performanceChannels = [
  { name: "Google Search", icon: Search },
  { name: "YouTube", icon: Play },
  { name: "Shopping", icon: ShoppingBag },
  { name: "Display", icon: Monitor },
];

const PerformancePreview = () => (
  <div className="w-full rounded-xl bg-white px-4 py-5 sm:p-6">

    {/* Main campaign objective */}
    <div className="mx-auto flex max-w-[230px] flex-col items-center rounded-2xl bg-[#E9FBF3] px-5 py-5 text-center">

      <TrendingUp
        size={30}
        strokeWidth={1.5}
        className="text-[#287A58]"
      />

      <h4
        style={headingFont}
        className="mt-3 text-[22px] font-medium text-[#151515]"
      >
        Performance Max
      </h4>

      <p className="mt-1 text-[12px] text-[#287A58]">
        Unified Conversion Goals
      </p>

    </div>

    {/* Connected network */}
    <div
      aria-hidden="true"
      className="mx-auto h-6 w-px bg-[#86CDAA]"
    />

    <div
      aria-hidden="true"
      className="mx-auto h-4 w-1/2 border-x border-t border-[#86CDAA] rounded-t-lg"
    />

    {/* Advertising channels */}
    <div className="grid grid-cols-2 gap-3">

      {performanceChannels.map((channel) => {
        const Icon = channel.icon;

        return (
          <div
            key={channel.name}
            className="group flex items-center justify-center gap-2 rounded-lg border border-[#E5E5E5] px-2 py-4 transition-colors hover:border-[#A3F7D2] hover:bg-[#F2FBF6]"
          >
            <Icon
              size={21}
              strokeWidth={1.6}
              className="shrink-0 text-[#287A58]"
            />

            <span className="text-[12px] sm:text-[13px] font-medium text-[#444444]">
              {channel.name}
            </span>
          </div>
        );
      })}

    </div>

    <p className="mt-4 text-center text-[11px] text-[#666666] leading-relaxed">
      Example channels within a coordinated advertising strategy.
    </p>

  </div>
);

/* =========================================
   06 — REMARKETING JOURNEY PREVIEW
========================================= */

const remarketingSteps = [
  {
    icon: MousePointerClick,
    title: "Website Visit",
    text: "Customer explores your products or services.",
  },
  {
    icon: Users,
    title: "Eligible Audience",
    text: "Audience developed subject to consent.",
  },
  {
    icon: Monitor,
    title: "Remarketing Advertisement",
    text: "Relevant messaging reaches interested visitors.",
  },
  {
    icon: Target,
    title: "Return & Convert",
    text: "Another opportunity for a meaningful action.",
  },
];

const RemarketingPreview = () => (
  <div className="w-full rounded-xl bg-white p-3 sm:p-5">

    {remarketingSteps.map((step, index) => {
      const Icon = step.icon;

      return (
        <React.Fragment key={step.title}>

          <div className="flex items-center gap-3 rounded-lg border border-[#E5E5E5] px-3 py-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E9FBF3]">
              <Icon
                size={21}
                strokeWidth={1.6}
                className="text-[#287A58]"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="text-[13px] sm:text-[14px] font-semibold text-[#151515]">
                {step.title}
              </h4>

              <p className="mt-1 text-[11px] sm:text-[12px] text-[#666666] leading-relaxed">
                {step.text}
              </p>
            </div>

            <span
              style={headingFont}
              className="shrink-0 text-[19px] font-medium text-[#287A58]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

          </div>

          {index !== remarketingSteps.length - 1 && (
            <div className="flex h-5 items-center justify-center text-[#287A58]">
              <ArrowDown size={15} strokeWidth={1.6} />
            </div>
          )}

        </React.Fragment>
      );
    })}

  </div>
);

/* =========================================
   SHARED CAMPAIGN PREVIEW FRAME
========================================= */

const CampaignPreview = ({ campaign, reducedMotion }) => {
  const Icon = campaign.icon;

  const previews = {
    "01": <SearchPreview />,
    "02": <DisplayPreview />,
    "03": <ShoppingPreview />,
    "04": <YouTubePreview reducedMotion={reducedMotion} />,
    "05": <PerformancePreview />,
    "06": <RemarketingPreview />,
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-[18px] border border-[#DFE9E3] bg-[#F2F7F4]">

      {/* Preview heading */}
      <div className="flex items-center justify-between gap-3 border-b border-[#DFE9E3] px-4 py-4 sm:px-5">

        <div className="flex min-w-0 items-center gap-3">

          <Icon
            size={20}
            strokeWidth={1.7}
            className="shrink-0 text-[#287A58]"
          />

          <span className="text-[13px] sm:text-[15px] font-semibold text-[#151515]">
            {campaign.name}
          </span>

        </div>

        <span className="shrink-0 text-[11px] font-medium text-[#287A58] tabular-nums">
          {campaign.id} / 06
        </span>

      </div>

      {/* Active campaign mockup */}
      <div className="flex items-center justify-center px-3 py-4 sm:p-5 lg:min-h-[370px]">
        <div className="w-full min-w-0">
          {previews[campaign.id]}
        </div>
      </div>

      {/* Preview footer */}
      <div className="flex items-center gap-2 border-t border-[#DFE9E3] px-4 py-3 sm:px-5">

        <span className="h-2 w-2 shrink-0 rounded-full bg-[#287A58]" />

        <p className="text-[11px] text-[#666666]">
          Illustrative advertising preview
        </p>

      </div>
    </div>
  );
};

/* =========================================
   MAIN GOOGLE ADS SERVICES SECTION
========================================= */

const GoogleAdsServices = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const reducedMotion = useReducedMotion();
  const sectionId = useId();

  const campaign = campaigns[activeIndex];
  const panelId = `${sectionId}-campaign-details`;

  const getTransition = (delay = 0, duration = 0.65) => ({
    duration: reducedMotion ? 0 : duration,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="google-ads-services"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}
        <motion.div
          initial={
            reducedMotion ? false : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={getTransition()}
          className="grid grid-cols-1 lg:grid-cols-12 items-end gap-5 lg:gap-12"
        >

          <div className="lg:col-span-7">

            <div className="mb-5 flex items-center gap-3">

              <span className="h-[3px] w-9 shrink-0 bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#287A58]">
                OUR GOOGLE ADS EXPERTISE
              </p>

            </div>

            <h2
              style={headingFont}
              className="text-[36px] sm:text-[46px] lg:text-[50px] xl:text-[54px] font-medium leading-[1.15] tracking-[-0.035em] text-[#151515]"
            >
              The Right Advertising Strategy.

              <span className="mt-1 block text-[#287A58]">
                For Your Business.
              </span>
            </h2>

          </div>

          <p className="lg:col-span-5 text-[16px] sm:text-[17px] lg:text-[18px] leading-[1.8] text-[#666666]">
            From capturing active searches to reconnecting
            with interested customers, we manage Google Ads
            campaigns around your audience, business goals,
            and advertising budget.
          </p>

        </motion.div>

        {/* =========================================
            HORIZONTAL CAMPAIGN NAVIGATION
        ========================================= */}

        <motion.div
          initial={
            reducedMotion ? false : { opacity: 0, y: 18 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={getTransition(0.1)}
          role="group"
          aria-label="Explore Google Ads campaign types"
          className="mt-9 sm:mt-11 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-[#E5E5E5]"
        >

          {campaigns.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeIndex === index;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                aria-controls={panelId}
                onClick={() => setActiveIndex(index)}
                className={`
                  group relative min-w-0
                  flex flex-col items-center justify-center
                  gap-3 px-3 py-5 sm:py-6
                  text-center cursor-pointer
                  border-b border-[#E5E5E5]
                  transition-colors duration-300
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-inset
                  focus-visible:ring-[#287A58]
                  ${
                    isActive
                      ? "bg-[#E9FBF3] text-[#287A58]"
                      : "bg-white text-[#555555] hover:bg-[#F3FAF6] hover:text-[#287A58]"
                  }
                `}
              >

                <Icon
                  aria-hidden="true"
                  size={27}
                  strokeWidth={1.6}
                  className="shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
                />

                <span className="text-[13px] sm:text-[14px] xl:text-[15px] font-medium leading-[1.4]">
                  {item.shortName}
                </span>

                {isActive && (
                  <motion.span
                    layoutId={`${sectionId}-active-campaign`}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 350,
                            damping: 32,
                          }
                    }
                    className="absolute bottom-0 left-0 h-[3px] w-full bg-[#287A58]"
                  />
                )}

              </button>
            );
          })}

        </motion.div>

        {/* =========================================
            ACTIVE CAMPAIGN DETAILS
        ========================================= */}

        <div
          id={panelId}
          aria-live="polite"
          className="mt-8 sm:mt-10 min-w-0"
        >

          <AnimatePresence mode="wait" initial={false}>

            <motion.article
              key={campaign.id}
              initial={{
                opacity: reducedMotion ? 1 : 0,
                y: reducedMotion ? 0 : 12,
              }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: reducedMotion ? 1 : 0,
                y: reducedMotion ? 0 : -8,
              }}
              transition={getTransition(0, 0.3)}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center"
            >

              {/* LEFT SIDE — CAMPAIGN INFORMATION */}

              <div className="lg:col-span-6 min-w-0">

                <div className="flex items-center gap-3">

                  <span className="h-[2px] w-7 shrink-0 bg-[#A3F7D2]" />

                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.13em] text-[#287A58]">
                    {campaign.name}
                  </p>

                </div>

                <h3
                  style={headingFont}
                  className="mt-4 text-[30px] sm:text-[36px] lg:text-[40px] xl:text-[44px] font-medium leading-[1.2] tracking-tight text-[#151515]"
                >
                  {campaign.title}
                </h3>

                <p className="mt-4 text-[16px] sm:text-[17px] text-[#555555] leading-[1.8]">
                  {campaign.description}
                </p>

                <p className="mt-3 text-[15px] sm:text-[16px] text-[#666666] leading-[1.8]">
                  {campaign.details}
                </p>

                {/* Campaign deliverables */}
                <div className="mt-6 border-t border-[#E5E5E5] pt-5">

                  <h4
                    style={headingFont}
                    className="text-[23px] sm:text-[25px] font-medium text-[#151515]"
                  >
                    What's Included.
                  </h4>

                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3">

                    {campaign.features.map((feature, index) => (
                      <motion.li
                        key={feature}
                        initial={
                          reducedMotion
                            ? false
                            : { opacity: 0, y: 5 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={getTransition(index * 0.06, 0.3)}
                        className="flex items-start gap-2.5"
                      >

                        <CheckCircle2
                          aria-hidden="true"
                          size={19}
                          strokeWidth={1.8}
                          className="mt-0.5 shrink-0 text-[#287A58]"
                        />

                        <span className="text-[14px] sm:text-[15px] leading-[1.65] text-[#444444]">
                          {feature}
                        </span>

                      </motion.li>
                    ))}

                  </ul>
                </div>

                {/* Contact button */}
                <motion.a
                  href="/#contact"
                  whileHover={{ y: reducedMotion ? 0 : -3 }}
                  whileTap={{ scale: reducedMotion ? 1 : 0.98 }}
                  className="group mt-6 inline-flex items-center justify-center gap-3 rounded-xl bg-[#A3F7D2] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#151515] transition-colors duration-300 hover:bg-[#82E8BC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
                >
                  Discuss Your Campaign

                  <ArrowRight
                    aria-hidden="true"
                    size={19}
                    strokeWidth={1.8}
                    className="shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                  />

                </motion.a>

              </div>

              {/* RIGHT SIDE — SERVICE-SPECIFIC PREVIEW */}

              <div className="lg:col-span-6 min-w-0">

                <CampaignPreview
                  campaign={campaign}
                  reducedMotion={reducedMotion}
                />

              </div>

            </motion.article>

          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};

export default GoogleAdsServices;

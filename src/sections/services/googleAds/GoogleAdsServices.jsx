
import React, { useState } from "react";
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
  ChevronRight,
  ArrowUpRight,
  ArrowDown,
  Users,
  MousePointerClick,
  Target,
  Volume2,
  Maximize,
  Globe,
  Mail,
  Menu,
} from "lucide-react";

const campaigns = [
  {
    id: "01",
    icon: Search,
    name: "Google Search Ads",
    title: "Be there when customers are looking.",
    description:
      "Reach potential customers at the moment they search for your products or services. We develop targeted search campaigns using relevant keywords, persuasive ad copy, and strategic bidding to attract qualified traffic.",
    details:
      "Continuous search term analysis and negative keyword management help refine your campaigns and reduce spending on irrelevant searches.",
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
    title: "Stay visible beyond the search results.",
    description:
      "Introduce your brand to relevant audiences across websites and apps with visually engaging advertisements that communicate your business value.",
    details:
      "We combine audience research, creative development, placement management, and campaign monitoring to improve the quality of your advertising reach.",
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
    title: "Bring your products closer to buyers.",
    description:
      "Showcase your products directly to shoppers searching online. Shopping campaigns display product images, prices, and store information, helping customers make informed purchase decisions.",
    details:
      "We optimize product feeds, configure Merchant Center, and manage campaigns around product performance and measurable sales objectives.",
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
    title: "Make your brand part of the conversation.",
    description:
      "Connect with potential customers through video advertising that introduces your products, explains your services, and communicates your brand's value.",
    details:
      "Our YouTube campaign management focuses on suitable ad formats, audience targeting, budget allocation, and meaningful engagement measurement.",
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
    title: "One strategy across multiple channels.",
    description:
      "Performance Max connects your advertising across eligible Google channels through goal-based campaigns designed around your conversion objectives.",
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
    title: "Give interested customers another reason to return.",
    description:
      "Reconnect with eligible audiences who have previously visited your website or interacted with your business but have not yet completed a meaningful action.",
    details:
      "We build audience segments and relevant advertising messages while respecting consent requirements and platform advertising policies.",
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

const ease = [0.22, 1, 0.36, 1];

/* Search advertising preview */

const SearchPreview = () => (
  <div className="ads-search-preview">
    <div className="ads-google-word">
      <span style={{ color: "#4285F4" }}>G</span>
      <span style={{ color: "#EA4335" }}>o</span>
      <span style={{ color: "#FBBC05" }}>o</span>
      <span style={{ color: "#4285F4" }}>g</span>
      <span style={{ color: "#34A853" }}>l</span>
      <span style={{ color: "#EA4335" }}>e</span>
    </div>

    <div className="ads-search-input">
      <Search size={17} />
      <span>Digital marketing agency near me</span>
    </div>

    <div className="ads-search-tabs">
      <span>All</span>
      <span>Images</span>
      <span>Videos</span>
      <span>News</span>
    </div>

    <div className="ads-search-result">
      <small>Sponsored · Example advertisement</small>

      <div className="ads-search-brand">
        <div className="ads-brand-avatar">RA</div>

        <div>
          <strong>RankApex</strong>
          <span>Digital Marketing Agency</span>
        </div>
      </div>

      <h4>Digital Marketing That Drives Business Growth</h4>

      <p>
        Reach the right customers with targeted advertising,
        professional SEO, and measurable marketing strategies.
      </p>

      <div className="ads-search-links">
        <span>Our Services</span>
        <span>Our Work</span>
        <span>Contact Us</span>
      </div>
    </div>
  </div>
);

/* Display advertising preview */

const DisplayPreview = () => (
  <div className="ads-display-preview">
    <div className="ads-browser-header">
      <div className="ads-browser-dots">
        <i />
        <i />
        <i />
      </div>

      <div className="ads-browser-address">
        <Globe size={12} />
        example-website.com
      </div>

      <Menu size={15} />
    </div>

    <div className="ads-publisher">
      <div className="ads-publisher-heading">
        BUSINESS JOURNAL
      </div>

      <div className="ads-publisher-nav">
        Business · Technology · Marketing
      </div>

      <div className="ads-display-layout">
        <div className="ads-publisher-article">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
            alt="Modern commercial architecture"
            loading="lazy"
          />

          <h4>
            Building a stronger digital presence
          </h4>

          {[100, 95, 80, 100, 65].map((width, i) => (
            <div
              key={i}
              className="ads-placeholder-line"
              style={{ width: `${width}%` }}
            />
          ))}
        </div>

        <div className="ads-display-banner">
          <small>Advertisement</small>

          <span className="ads-banner-brand">
            Rank<span>Apex</span>
          </span>

          <h4>Reach More. Grow Smarter.</h4>

          <p>
            Paid advertising built around your business.
          </p>

          <span className="ads-banner-cta">
            Learn More <ArrowUpRight size={12} />
          </span>
        </div>
      </div>
    </div>
  </div>
);

/* Shopping advertising preview */

const ShoppingPreview = ({ reducedMotion }) => (
  <div className="ads-shopping-preview">
    <div className="ads-shopping-header">
      <Search size={17} />
      <span>Shop electronics and accessories</span>
    </div>

    <p className="ads-shopping-sponsored">
      Sponsored products
    </p>

    <div className="ads-products">
      {products.map((product, index) => (
        <motion.div
          key={product.name}
          initial={
            reducedMotion ? false : { opacity: 0, y: 12 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: reducedMotion ? 0 : index * 0.12,
          }}
          className="ads-product"
        >
          <div className="ads-product-image">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
            />
          </div>

          <div className="ads-product-info">
            <h4>{product.name}</h4>
            <strong>{product.price}</strong>
            <span>Example Store</span>
            <small>Online delivery</small>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

/* YouTube advertising preview */

const YouTubePreview = ({ reducedMotion }) => (
  <div className="ads-youtube-preview">
    <div className="ads-youtube-brand">
      <span className="ads-youtube-logo">
        <Play size={13} fill="white" />
      </span>
      YouTube
    </div>

    <div className="ads-video-screen">
      <img
        src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85"
        alt="City skyline used in an illustrative business advertisement"
        loading="lazy"
      />

      <div className="ads-video-overlay">
        <span>RANKAPEX</span>

        <h4>
          Your next customer
          <br />
          is already online.
        </h4>

        <div className="ads-video-play">
          <Play size={21} fill="white" />
        </div>
      </div>

      <div className="ads-video-sponsored">
        Sponsored · 0:15
      </div>

      <div className="ads-video-controls">
        <Play size={15} fill="white" />
        <Volume2 size={16} />
        <span>0:06 / 0:15</span>
        <Maximize size={14} />
      </div>

      <div className="ads-video-progress">
        <motion.div
          initial={{ width: reducedMotion ? "40%" : 0 }}
          animate={{ width: "40%" }}
          transition={{
            duration: reducedMotion ? 0 : 2.5,
          }}
        />
      </div>
    </div>

    <div className="ads-video-details">
      <div className="ads-brand-avatar">RA</div>

      <div>
        <strong>Discover a better way to advertise</strong>
        <small>RankApex · Example video campaign</small>
      </div>
    </div>
  </div>
);

/* Performance Max network */

const PerformancePreview = ({ reducedMotion }) => {
  const channels = [
    { name: "Search", icon: Search, x: 50, y: 12 },
    { name: "YouTube", icon: Play, x: 85, y: 50 },
    { name: "Shopping", icon: ShoppingBag, x: 50, y: 88 },
    { name: "Display", icon: Monitor, x: 15, y: 50 },
  ];

  return (
    <div className="ads-network">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="ads-network-lines"
        aria-hidden="true"
      >
        {channels.map((channel, index) => (
          <motion.line
            key={channel.name}
            x1="50"
            y1="50"
            x2={channel.x}
            y2={channel.y}
            stroke="#5084E8"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
            strokeDasharray="4 4"
            initial={{
              pathLength: reducedMotion ? 1 : 0,
            }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.9,
              delay: reducedMotion ? 0 : index * 0.12,
            }}
          />
        ))}
      </svg>

      {channels.map((channel, index) => {
        const Icon = channel.icon;

        return (
          <motion.div
            key={channel.name}
            className="ads-network-position"
            style={{
              left: `${channel.x}%`,
              top: `${channel.y}%`,
            }}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: reducedMotion ? 0 : index * 0.15,
            }}
          >
            <div className="ads-network-node">
              <Icon size={21} strokeWidth={1.7} />
              <span>{channel.name}</span>
            </div>
          </motion.div>
        );
      })}

      <div className="ads-network-center">
        <TrendingUp size={27} strokeWidth={1.7} />
        <strong>Performance Max</strong>
        <small>Conversion goals</small>
      </div>
    </div>
  );
};

/* Remarketing customer journey */

const RemarketingPreview = ({ reducedMotion }) => {
  const journey = [
    {
      icon: MousePointerClick,
      title: "Website Visit",
      text: "Customer explores your services",
    },
    {
      icon: Users,
      title: "Eligible Audience",
      text: "Audience built subject to consent",
    },
    {
      icon: Monitor,
      title: "Remarketing Ad",
      text: "Relevant message reaches the audience",
    },
    {
      icon: Target,
      title: "Return & Convert",
      text: "Opportunity for a meaningful action",
    },
  ];

  return (
    <div className="ads-remarketing">
      {journey.map((step, index) => {
        const Icon = step.icon;

        return (
          <React.Fragment key={step.title}>
            <motion.div
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, x: -15 }
              }
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.4,
                delay: reducedMotion ? 0 : index * 0.13,
              }}
              className="ads-journey-step"
            >
              <div className="ads-journey-icon">
                <Icon size={20} strokeWidth={1.7} />
              </div>

              <div>
                <strong>{step.title}</strong>
                <small>{step.text}</small>
              </div>

              <span className="ads-journey-number">
                0{index + 1}
              </span>
            </motion.div>

            {index < journey.length - 1 && (
              <div className="ads-journey-arrow">
                <ArrowDown size={17} />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const CampaignPreview = ({ campaign, reducedMotion }) => {
  const Icon = campaign.icon;

  const previews = {
    "01": <SearchPreview />,
    "02": <DisplayPreview />,
    "03": <ShoppingPreview reducedMotion={reducedMotion} />,
    "04": <YouTubePreview reducedMotion={reducedMotion} />,
    "05": <PerformancePreview reducedMotion={reducedMotion} />,
    "06": <RemarketingPreview reducedMotion={reducedMotion} />,
  };

  return (
    <div className="ads-preview-frame">
      <div className="ads-preview-header">
        <div>
          <Icon size={20} strokeWidth={1.7} />
          <span>{campaign.name}</span>
        </div>

        <small>Campaign Preview</small>
      </div>

      <div className="ads-preview-body">
        {previews[campaign.id]}
      </div>

      <div className="ads-preview-footer">
        Illustrative advertising preview
      </div>
    </div>
  );
};

const GoogleAdsServices = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const campaign = campaigns[activeIndex];

  return (
    <section
      id="google-ads-services"
      className="ads-services"
    >
      <div className="ads-container">

        <motion.div
          initial={
            reducedMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="ads-section-heading"
        >
          <span>OUR GOOGLE ADS EXPERTISE</span>

          <h2>
            The Right Advertising Strategy
            <strong>For Your Business.</strong>
          </h2>

          <p>
            Different customers require different approaches.
            From capturing active searches to reconnecting with
            interested audiences, we manage Google Ads campaigns
            around your business goals, target market, and
            advertising budget.
          </p>
        </motion.div>

        <div className="ads-main-layout">

          {/* Campaign navigation */}
          <div className="ads-navigation">
            <div className="ads-navigation-heading">
              Explore Campaign Types
            </div>

            {campaigns.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeIndex === index;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="ads-campaign-details"
                  onClick={() => setActiveIndex(index)}
                  className={`ads-navigation-button ${
                    isActive ? "active" : ""
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="ads-selected-indicator"
                      className="ads-active-indicator"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 350,
                              damping: 30,
                            }
                      }
                    />
                  )}

                  <Icon size={21} strokeWidth={1.7} />

                  <span>{item.name}</span>

                  <ChevronRight size={17} />
                </button>
              );
            })}

            <div className="ads-contact">
              <h3>Need a tailored PPC strategy?</h3>

              <p>
                Let's identify the campaign types that make
                sense for your business and advertising goals.
              </p>

              <a href="/#contact">
                Discuss Your Campaign
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Selected campaign */}
          <div
            id="ads-campaign-details"
            className="ads-details"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={campaign.id}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: reducedMotion ? 0 : -6,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.28,
                  ease,
                }}
              >
                <CampaignPreview
                  campaign={campaign}
                  reducedMotion={reducedMotion}
                />

                <div className="ads-detail-label">
                  <span>{campaign.name}</span>
                  <span>{campaign.id} / 06</span>
                </div>

                <h3 className="ads-detail-title">
                  {campaign.title}
                </h3>

                <p className="ads-detail-text">
                  {campaign.description}
                </p>

                <p className="ads-detail-text">
                  {campaign.details}
                </p>

                <div className="ads-features">
                  <h4>What's included</h4>

                  <div className="ads-feature-grid">
                    {campaign.features.map((feature) => (
                      <div key={feature}>
                        <CheckCircle2
                          size={17}
                          strokeWidth={1.7}
                        />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        .ads-services {
          background: #02040A;
          padding: 85px 0;
          overflow: hidden;
          color: #fff;
        }

        .ads-services * {
          box-sizing: border-box;
        }

        .ads-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 36px;
        }

        .ads-section-heading {
          max-width: 780px;
          margin: 0 auto 55px;
          text-align: center;
        }

        .ads-section-heading > span {
          color: #5084E8;
          font-size: 12px;
          letter-spacing: 1.5px;
          font-weight: 600;
        }

        .ads-section-heading h2 {
          margin: 16px 0 0;
          color: white;
          font-size: clamp(30px, 3.5vw, 48px);
          font-weight: 600;
          line-height: 1.2;
          letter-spacing: -1px;
        }

        .ads-section-heading h2 strong {
          display: block;
          color: #5084E8;
          font-weight: 600;
        }

        .ads-section-heading p {
          color: #94A3B8;
          font-size: 15px;
          line-height: 1.85;
          margin: 20px auto 0;
          max-width: 700px;
        }

        .ads-main-layout {
          display: grid;
          grid-template-columns: minmax(0, 0.8fr)
                                 minmax(0, 1.2fr);
          gap: 60px;
          align-items: start;
        }

        .ads-navigation,
        .ads-details {
          min-width: 0;
        }

        .ads-navigation-heading {
          color: #94A3B8;
          font-size: 11px;
          letter-spacing: 1px;
          text-transform: uppercase;
          padding-bottom: 18px;
        }

        .ads-navigation-button {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 22px 18px;
          border: 0;
          border-bottom: 1px solid #222C3A;
          background: transparent;
          color: #94A3B8;
          font-family: inherit;
          font-size: 15px;
          text-align: left;
          cursor: pointer;
          transition: background 0.25s, color 0.25s;
        }

        .ads-navigation-button:first-of-type {
          border-top: 1px solid #222C3A;
        }

        .ads-navigation-button > span:not(.ads-active-indicator) {
          flex: 1;
          font-weight: 500;
        }

        .ads-navigation-button svg {
          flex-shrink: 0;
        }

        .ads-navigation-button.active {
          background: #101A2A;
          color: #fff;
        }

        .ads-navigation-button.active svg {
          color: #6095F5;
        }

        .ads-navigation-button:hover {
          background: #0D1522;
          color: #fff;
        }

        .ads-navigation-button:focus-visible {
          outline: 2px solid #5084E8;
          outline-offset: 3px;
        }

        .ads-active-indicator {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: #5084E8;
        }

        .ads-contact {
          margin-top: 32px;
        }

        .ads-contact h3 {
          margin: 0;
          font-size: 17px;
          color: #fff;
          font-weight: 600;
        }

        .ads-contact p {
          color: #94A3B8;
          font-size: 14px;
          line-height: 1.8;
          margin: 12px 0;
        }

        .ads-contact a {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #6095F5;
          font-size: 14px;
          text-decoration: none;
          margin-top: 8px;
        }

        /* Shared preview frame */

        .ads-preview-frame {
          overflow: hidden;
          border: 1px solid #263142;
          background: #0A0F18;
          border-radius: 12px;
        }

        .ads-preview-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 20px;
          border-bottom: 1px solid #263142;
        }

        .ads-preview-header > div {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #6095F5;
        }

        .ads-preview-header span {
          color: #F1F5F9;
          font-size: 14px;
          font-weight: 600;
        }

        .ads-preview-header small {
          color: #94A3B8;
          font-size: 11px;
        }

        .ads-preview-body {
          padding: 20px;
        }

        .ads-preview-footer {
          padding: 13px 20px;
          border-top: 1px solid #263142;
          color: #94A3B8;
          font-size: 11px;
        }

        /* Google Search */

        .ads-search-preview {
          background: #F8FAFC;
          padding: 24px;
          border-radius: 6px;
          color: #111827;
          min-height: 310px;
        }

        .ads-google-word {
          font-size: 34px;
          font-weight: 600;
          letter-spacing: -2px;
          text-align: center;
          margin-bottom: 17px;
        }

        .ads-search-input,
        .ads-shopping-header {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #D1D5DB;
          background: white;
          border-radius: 30px;
          padding: 12px 16px;
          color: #475569;
          font-size: 12px;
        }

        .ads-search-tabs {
          display: flex;
          gap: 20px;
          border-bottom: 1px solid #DCE1E8;
          padding: 17px 0 10px;
          color: #64748B;
          font-size: 11px;
        }

        .ads-search-tabs span:first-child {
          color: #2563EB;
          font-weight: 600;
        }

        .ads-search-result {
          padding-top: 17px;
        }

        .ads-search-result > small {
          color: #111827;
          font-size: 10px;
          font-weight: 600;
        }

        .ads-search-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 12px;
        }

        .ads-brand-avatar {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #14243C;
          color: white;
          font-size: 11px;
          font-weight: 700;
        }

        .ads-search-brand strong,
        .ads-search-brand span {
          display: block;
          font-size: 11px;
        }

        .ads-search-brand span {
          margin-top: 3px;
          color: #64748B;
        }

        .ads-search-result h4 {
          margin: 14px 0 0;
          color: #1A0DAB;
          font-weight: 500;
          font-size: 18px;
          line-height: 1.4;
        }

        .ads-search-result p {
          color: #475569;
          font-size: 12px;
          line-height: 1.7;
          margin-top: 8px;
        }

        .ads-search-links {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          color: #1A0DAB;
          font-size: 11px;
          margin-top: 12px;
        }

        /* Display advertising */

        .ads-display-preview {
          overflow: hidden;
          background: white;
          border-radius: 6px;
          color: #111827;
        }

        .ads-browser-header {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #E2E8F0;
          padding: 12px;
          color: #64748B;
        }

        .ads-browser-dots {
          display: flex;
          gap: 4px;
        }

        .ads-browser-dots i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #94A3B8;
        }

        .ads-browser-address {
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 1;
          gap: 7px;
          padding: 6px;
          border-radius: 4px;
          background: #F8FAFC;
          font-size: 10px;
        }

        .ads-publisher {
          padding: 20px;
        }

        .ads-publisher-heading {
          font-family: Georgia, serif;
          font-size: 20px;
          letter-spacing: 1px;
          text-align: center;
          font-weight: 700;
        }

        .ads-publisher-nav {
          border-top: 1px solid #D1D5DB;
          border-bottom: 1px solid #D1D5DB;
          margin: 14px 0;
          padding: 9px 0;
          text-align: center;
          font-size: 10px;
          color: #64748B;
        }

        .ads-display-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr)
                                 minmax(0, 0.85fr);
          gap: 16px;
        }

        .ads-publisher-article img {
          width: 100%;
          height: 110px;
          display: block;
          object-fit: cover;
        }

        .ads-publisher-article h4 {
          margin: 12px 0;
          font-family: Georgia, serif;
          font-size: 15px;
          line-height: 1.4;
        }

        .ads-placeholder-line {
          height: 4px;
          margin-top: 8px;
          background: #CBD5E1;
          border-radius: 2px;
        }

        .ads-display-banner {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 18px;
          background: #102B55;
          color: white;
        }

        .ads-display-banner > small {
          color: #93B9EE;
          font-size: 9px;
          margin-bottom: 17px;
        }

        .ads-banner-brand {
          font-size: 13px;
          font-weight: 700;
        }

        .ads-banner-brand span {
          color: #60A5FA;
        }

        .ads-display-banner h4 {
          margin: 13px 0;
          color: white;
          font-size: clamp(16px, 2vw, 24px);
          font-weight: 600;
          line-height: 1.2;
        }

        .ads-display-banner p {
          color: #BACBE4;
          font-size: 11px;
          line-height: 1.6;
        }

        .ads-banner-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          padding: 8px;
          background: #2563EB;
          font-size: 10px;
          border-radius: 3px;
          margin-top: 16px;
        }

        /* Shopping ads */

        .ads-shopping-preview {
          background: #F8FAFC;
          padding: 20px;
          border-radius: 6px;
        }

        .ads-shopping-sponsored {
          color: #111827;
          font-size: 12px;
          font-weight: 600;
          margin: 20px 0 12px;
        }

        .ads-products {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
        }

        .ads-product {
          overflow: hidden;
          border: 1px solid #DCE1E8;
          border-radius: 7px;
          background: white;
        }

        .ads-product-image {
          aspect-ratio: 1 / 1;
          overflow: hidden;
          background: #E2E8F0;
        }

        .ads-product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s;
        }

        .ads-product:hover img {
          transform: scale(1.06);
        }

        .ads-product-info {
          padding: 13px 10px;
        }

        .ads-product-info h4 {
          min-height: 32px;
          color: #1A0DAB;
          font-size: 12px;
          font-weight: 500;
          line-height: 1.4;
          margin: 0 0 8px;
        }

        .ads-product-info strong {
          display: block;
          color: #111827;
          font-size: 17px;
          font-weight: 600;
        }

        .ads-product-info span {
          display: block;
          margin-top: 7px;
          font-size: 10px;
          color: #475569;
        }

        .ads-product-info small {
          display: block;
          margin-top: 5px;
          font-size: 9px;
          color: #64748B;
        }

        /* YouTube preview */

        .ads-youtube-preview {
          background: #10141B;
          border-radius: 6px;
          overflow: hidden;
        }

        .ads-youtube-brand {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 14px;
          font-size: 17px;
          font-weight: 700;
        }

        .ads-youtube-logo {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 25px;
          height: 17px;
          background: #FF0000;
          border-radius: 5px;
        }

        .ads-video-screen {
          position: relative;
          aspect-ratio: 16 / 9;
          min-height: 180px;
          overflow: hidden;
        }

        .ads-video-screen > img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .ads-video-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(0, 0, 0, 0.48);
          text-align: center;
          padding: 16px;
        }

        .ads-video-overlay > span {
          font-size: 10px;
          letter-spacing: 3px;
        }

        .ads-video-overlay h4 {
          margin: 10px 0;
          font-size: clamp(20px, 3vw, 34px);
          line-height: 1.2;
          font-weight: 600;
          color: white;
        }

        .ads-video-play {
          width: 44px;
          height: 44px;
          display: flex;
          justify-content: center;
          align-items: center;
          border: 1px solid rgba(255,255,255,0.5);
          background: rgba(0,0,0,0.4);
          border-radius: 50%;
          margin-top: 9px;
        }

        .ads-video-sponsored {
          position: absolute;
          top: 10px;
          left: 10px;
          background: rgba(0,0,0,0.65);
          padding: 5px 8px;
          color: #fff;
          font-size: 9px;
        }

        .ads-video-controls {
          position: absolute;
          bottom: 9px;
          left: 12px;
          right: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ads-video-controls span {
          flex: 1;
          font-size: 10px;
        }

        .ads-video-progress {
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 3px;
          background: rgba(255,255,255,0.3);
        }

        .ads-video-progress > div {
          height: 100%;
          background: #FF0000;
        }

        .ads-video-details {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
        }

        .ads-video-details strong {
          display: block;
          font-size: 13px;
        }

        .ads-video-details small {
          display: block;
          margin-top: 5px;
          font-size: 10px;
          color: #94A3B8;
        }

        /* Performance Max network */

        .ads-network {
          position: relative;
          height: 330px;
          width: 100%;
          max-width: 540px;
          margin: 10px auto;
        }

        .ads-network-lines {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .ads-network-position {
          position: absolute;
          transform: translate(-50%, -50%);
        }

        .ads-network-node {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 9px;
          width: 96px;
          height: 72px;
          background: #111D2E;
          border: 1px solid #34547E;
          border-radius: 8px;
          color: #6095F5;
        }

        .ads-network-node span {
          color: #CBD5E1;
          font-size: 11px;
        }

        .ads-network-center {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 135px;
          height: 135px;
          border: 1px solid #5084E8;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 9px;
          background: #14243D;
          color: #6095F5;
        }

        .ads-network-center strong {
          color: #fff;
          font-size: 12px;
          font-weight: 600;
        }

        .ads-network-center small {
          color: #94A3B8;
          font-size: 10px;
        }

        /* Remarketing journey */

        .ads-remarketing {
          max-width: 420px;
          margin: 0 auto;
        }

        .ads-journey-step {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 15px;
          border: 1px solid #2A3B55;
          border-radius: 7px;
          background: #101A2A;
        }

        .ads-journey-icon {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #192C47;
          border-radius: 6px;
          color: #6095F5;
        }

        .ads-journey-step > div:nth-child(2) {
          flex: 1;
        }

        .ads-journey-step strong {
          display: block;
          color: #E2E8F0;
          font-size: 13px;
          font-weight: 500;
        }

        .ads-journey-step small {
          display: block;
          margin-top: 5px;
          color: #94A3B8;
          font-size: 11px;
          line-height: 1.5;
        }

        .ads-journey-number {
          font-size: 11px;
          color: #6095F5;
        }

        .ads-journey-arrow {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 24px;
          color: #5084E8;
        }

        /* Campaign content */

        .ads-detail-label {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          margin-top: 24px;
          padding-bottom: 15px;
          border-bottom: 1px solid #222C3A;
          color: #6095F5;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.8px;
          text-transform: uppercase;
        }

        .ads-detail-title {
          color: #fff;
          font-size: clamp(26px, 2.8vw, 36px);
          line-height: 1.25;
          letter-spacing: -0.5px;
          font-weight: 600;
          margin: 22px 0 0;
        }

        .ads-detail-text {
          font-size: 15px;
          line-height: 1.85;
          color: #A1AAB9;
          margin: 16px 0 0;
        }

        .ads-features {
          border-top: 1px solid #222C3A;
          padding-top: 22px;
          margin-top: 25px;
        }

        .ads-features h4 {
          margin: 0 0 20px;
          font-size: 15px;
          font-weight: 600;
          color: white;
        }

        .ads-feature-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .ads-feature-grid > div {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          font-size: 13px;
          color: #CBD5E1;
          line-height: 1.6;
        }

        .ads-feature-grid svg {
          flex-shrink: 0;
          color: #5084E8;
          margin-top: 2px;
        }

        @media (max-width: 1050px) {
          .ads-main-layout {
            gap: 30px;
          }

          .ads-navigation-button {
            padding: 18px 14px;
          }

          .ads-preview-body {
            padding: 15px;
          }
        }

        @media (max-width: 800px) {
          .ads-main-layout {
            grid-template-columns: minmax(0, 1fr);
            gap: 32px;
          }

          .ads-container {
            padding: 0 24px;
          }

          .ads-contact {
            display: none;
          }

          .ads-services {
            padding: 65px 0;
          }
        }

        @media (max-width: 480px) {
          .ads-container {
            padding: 0 18px;
          }

          .ads-section-heading {
            margin-bottom: 35px;
          }

          .ads-section-heading p,
          .ads-detail-text {
            font-size: 14px;
          }

          .ads-preview-header {
            padding: 15px;
          }

          .ads-preview-header small {
            display: none;
          }

          .ads-preview-body {
            padding: 10px;
          }

          .ads-search-preview,
          .ads-shopping-preview,
          .ads-publisher {
            padding: 14px;
          }

          .ads-products {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .ads-display-layout {
            gap: 10px;
          }

          .ads-display-banner {
            padding: 10px;
          }

          .ads-network {
            height: 290px;
          }

          .ads-network-node {
            width: 67px;
            height: 60px;
          }

          .ads-network-center {
            width: 105px;
            height: 105px;
          }

          .ads-network-center strong {
            font-size: 10px;
          }

          .ads-feature-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ads-services *,
          .ads-services *::before,
          .ads-services *::after {
            transition: none !important;
          }

          .ads-product:hover img {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
};

export default GoogleAdsServices;

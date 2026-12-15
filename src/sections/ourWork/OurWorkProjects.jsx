
import React, { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  Globe,
  ExternalLink,
  LayoutDashboard,
  BarChart3,
  Activity,
  Search,
  Settings,
  Users,
  Menu,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

// ==========================================
// ALL SERVICE FILTERS
// ==========================================

const filterCategories = [
  "All Work",
  "Search Engine Optimization",
  "AI SEO Services",
  "Generative Engine Optimization (GEO)",
  "Answer Engine Optimization (AEO)",
  "Local SEO",
  "Technical SEO",
  "Web Analytics Services",
  "Content Writing",
  "Google Ads & PPC Management",
  "WordPress Support & Maintenance",
  "Web Hosting",
];

// ==========================================
// WEBSITE LINK HELPERS
// ==========================================

const website = (name) =>
  `https://uiuxlabz.github.io/${name}-html-template/`;

const dashboard = (name) =>
  `https://mmrahmanbappi.github.io/100-free-admin-dashboards/${name}/`;

const template = (name) =>
  `https://mmrahmanbappi.github.io/100-free-html-templates/${name}/`;

// ==========================================
// AUTOMATIC MOCKUP IMAGE SYSTEM
// ==========================================

const getImageSources = (url) => {
  const parsedUrl = new URL(url);

  const path = parsedUrl.pathname.replace(
    /^\/+|\/+$/g,
    ""
  );

  // ORIGINAL DASHBOARD THUMBNAILS

  if (
    parsedUrl.hostname === "mmrahmanbappi.github.io" &&
    path.startsWith("100-free-admin-dashboards/")
  ) {
    const folder = path.replace(
      "100-free-admin-dashboards/",
      ""
    );

    const raw =
      `https://raw.githubusercontent.com/mmrahmanbappi/100-free-admin-dashboards/main/${folder}`;

    const cdn =
      `https://cdn.jsdelivr.net/gh/mmrahmanbappi/100-free-admin-dashboards@main/${folder}`;

    return [
      `${raw}/thumb.webp`,
      `${cdn}/thumb.webp`,
      `${url}thumb.webp`,
      `${raw}/screenshot.png`,
      `${cdn}/screenshot.png`,
    ];
  }

  // ORIGINAL HTML TEMPLATE SCREENSHOTS

  if (
    parsedUrl.hostname === "mmrahmanbappi.github.io" &&
    path.startsWith("100-free-html-templates/")
  ) {
    const folder = path.replace(
      "100-free-html-templates/",
      ""
    );

    const raw =
      `https://raw.githubusercontent.com/mmrahmanbappi/100-free-html-templates/main/${folder}`;

    const cdn =
      `https://cdn.jsdelivr.net/gh/mmrahmanbappi/100-free-html-templates@main/${folder}`;

    return [
      `${raw}/screenshot.png`,
      `${cdn}/screenshot.png`,
      `${url}screenshot.png`,
      `${raw}/thumb.webp`,
      `${cdn}/thumb.webp`,
    ];
  }

  // UIUXLABZ WEBSITE SCREENSHOTS

  if (parsedUrl.hostname === "uiuxlabz.github.io") {
    const repository = path.split("/")[0];

    const raw =
      `https://raw.githubusercontent.com/uiuxlabz/${repository}/main`;

    const cdn =
      `https://cdn.jsdelivr.net/gh/uiuxlabz/${repository}@main`;

    return [
      `${raw}/screenshot.png`,
      `${cdn}/screenshot.png`,
      `${url}screenshot.png`,
      `${raw}/screenshot.webp`,
      `${raw}/thumb.webp`,
    ];
  }

  return [];
};

// ==========================================
// SOURCE REPOSITORY HELPER
// ==========================================

const getSourceRepository = (url) => {
  const parsedUrl = new URL(url);

  const repository = parsedUrl.pathname
    .split("/")
    .filter(Boolean)[0];

  const owner = parsedUrl.hostname.split(".")[0];

  return `https://github.com/${owner}/${repository}`;
};

// ==========================================
// PROJECT HELPER
// ==========================================

const p = (
  id,
  title,
  industry,
  service,
  url,
  headline,
  tag,
  theme = "white"
) => ({
  id,
  title,
  industry,
  service,
  url,
  headline,
  tag,
  theme,

  domain: new URL(url).hostname,

  isDashboard:
    url.includes("100-free-admin-dashboards") ||
    url.includes("admin-dashboard") ||
    url.includes("admin-panel"),

  images: getImageSources(url),

  source: getSourceRepository(url),
});

// ==========================================
// ALL 44 PROJECTS
// ==========================================

const projects = [

  // ========================================
  // 1. SEARCH ENGINE OPTIMIZATION
  // ========================================

  p(
    1,
    "SEOCOM",
    "SEO Consulting",
    "Search Engine Optimization",
    website("seo-consulting"),
    "Rank Higher. Grow Faster.",
    "SEO Consulting & Organic Search",
    "dark"
  ),

  p(
    2,
    "SEOMASTER",
    "SEO Services",
    "Search Engine Optimization",
    website("seo-mastery"),
    "Dominate Search. Command Traffic.",
    "Search Strategy & Optimization"
  ),

  p(
    3,
    "Climb",
    "SEO Rank Tracking",
    "Search Engine Optimization",
    dashboard("climb"),
    "Track Rankings. Monitor Performance.",
    "Keyword & Ranking Dashboard",
    "dark"
  ),

  p(
    4,
    "DGcom",
    "Digital Agency",
    "Search Engine Optimization",
    website("digital-agency"),
    "We Build Digital Experiences.",
    "Digital Strategy & SEO"
  ),

  // ========================================
  // 2. AI SEO SERVICES
  // ========================================

  p(
    5,
    "KORVA",
    "AI Technology",
    "AI SEO Services",
    website("ai-studio"),
    "Precision-Built Intelligence.",
    "AI & Machine Intelligence",
    "dark"
  ),

  p(
    6,
    "Mira",
    "AI Chatbot",
    "AI SEO Services",
    template("saas-landing/ai-chatbot"),
    "Smarter Conversations.",
    "AI Chatbot & Automation"
  ),

  p(
    7,
    "Prismo",
    "AI Image Generator",
    "AI SEO Services",
    template("saas-landing/ai-image-generator"),
    "Turn Ideas Into Visual Experiences.",
    "AI Creative Technology",
    "dark"
  ),

  p(
    8,
    "Tokenwise",
    "AI Analytics",
    "AI SEO Services",
    dashboard("tokenwise"),
    "Understand Your AI Usage.",
    "AI Analytics & Insights"
  ),

  // ========================================
  // 3. GENERATIVE ENGINE OPTIMIZATION
  // ========================================

  p(
    9,
    "NexGen",
    "High-Tech SaaS",
    "Generative Engine Optimization (GEO)",
    website("high-tech"),
    "Technology Built for What's Next.",
    "Technology & Digital Innovation",
    "dark"
  ),

  p(
    10,
    "LABSKY",
    "Technology Startup",
    "Generative Engine Optimization (GEO)",
    website("tech-startup"),
    "Code. Cloud. Scale.",
    "SaaS & Technology"
  ),

  p(
    11,
    "IGNITE",
    "Startup Launch",
    "Generative Engine Optimization (GEO)",
    website("startup-launch"),
    "Launch Your Next Big Idea.",
    "Startup & Innovation",
    "dark"
  ),

  p(
    12,
    "Sendwell",
    "Developer API",
    "Generative Engine Optimization (GEO)",
    template("saas-landing/developer-api"),
    "Build Better With Powerful APIs.",
    "Developer Tools & Technology"
  ),

  // ========================================
  // 4. ANSWER ENGINE OPTIMIZATION
  // ========================================

p(
  13,
  "Quarry API Docs",
  "API Documentation",
  "Answer Engine Optimization (AEO)",
  "https://mmrahmanbappi.github.io/100-css-designs/10-business-ready/094-docs-site/demo.html",
  "Clear API Documentation. Faster Integration.",
  "Developer Docs & API Reference",
  "white"
),

  p(
    14,
    "Parley",
    "AI Answer Analytics",
    "Answer Engine Optimization (AEO)",
    dashboard("parley"),
    "Better Answers. Smarter Conversations.",
    "AI Answers & Knowledge",
    "dark"
  ),

  p(
    15,
    "NEWSERS",
    "News & Editorial",
    "Answer Engine Optimization (AEO)",
    website("news-agency"),
    "The World, Unfiltered.",
    "Editorial & Information Publishing"
  ),

  p(
    16,
    "NEWSROOM",
    "News Portal",
    "Answer Engine Optimization (AEO)",
    website("news-portal"),
    "Truth in Every Headline.",
    "News & Information Platform",
    "dark"
  ),

  // ========================================
  // 5. LOCAL SEO
  // ========================================

  p(
    17,
    "ZEPHYR",
    "AC & Climate Services",
    "Local SEO",
    website("ac-repair"),
    "Cool Air. Calmly Delivered.",
    "Local HVAC Business"
  ),

 p(
  18,
  "Torque Street Garage",
  "Automotive Repair",
  "Local SEO",
  template("local-services/auto-repair"),
  "Honest Repairs. No Upsell.",
  "Automotive Repair & Local Services",
  "white"
),

  p(
    19,
    "Vigilant",
    "Security & CCTV",
    "Local SEO",
    website("cctv"),
    "Every Corner Covered.",
    "Local Security Services"
  ),

  p(
    20,
    "PureLine",
    "Cleaning Services",
    "Local SEO",
    website("cleaning"),
    "A Cleaner Space. A Better Day.",
    "Local Cleaning Business",
    "dark"
  ),

  // ========================================
  // 6. TECHNICAL SEO
  // ========================================

  p(
    21,
    "Codefield",
    "Web Development",
    "Technical SEO",
    template("business/web-development-agency"),
    "Engineering Better Digital Experiences.",
    "Website Architecture & Development",
    "dark"
  ),

  p(
    22,
    "Shipyard",
    "Development Pipeline",
    "Technical SEO",
    dashboard("shipyard"),
    "Build. Test. Deploy.",
    "Technical Infrastructure"
  ),

  p(
    23,
    "Zonefile",
    "Domains & DNS",
    "Technical SEO",
    dashboard("zonefile"),
    "Manage Domains With Confidence.",
    "DNS & Technical Management",
    "dark"
  ),

  p(
    24,
    "Endpoint",
    "API Analytics",
    "Technical SEO",
    dashboard("endpoint"),
    "Monitor Every API Request.",
    "API Performance & Monitoring"
  ),

  // ========================================
  // 7. WEB ANALYTICS SERVICES
  // ========================================

  p(
    25,
    "Lookout",
    "Website Analytics",
    "Web Analytics Services",
    template("admin-dashboard/analytics-dashboard"),
    "See What Drives Your Website.",
    "Website Traffic & Analytics",
    "dark"
  ),

  p(
    26,
    "Signal",
    "Analytics Dashboard",
    "Web Analytics Services",
    dashboard("signal"),
    "Turn Data Into Clear Insights.",
    "Traffic & Conversion Analytics"
  ),

  p(
    27,
    "Appscope",
    "Application Analytics",
    "Web Analytics Services",
    dashboard("appscope"),
    "Understand Your Digital Audience.",
    "User Behavior & App Analytics",
    "dark"
  ),

  p(
    28,
    "Climb Analytics",
    "Search Performance",
    "Web Analytics Services",
    dashboard("climb"),
    "Measure Search Visibility.",
    "SEO & Performance Reporting"
  ),

  // ========================================
  // 8. CONTENT WRITING
  // ========================================

  p(
    29,
    "Clara Voss",
    "Writer & Blogger",
    "Content Writing",
    template("portfolio/writer-blogger"),
    "Ideas Worth Sharing.",
    "Writing & Editorial Content"
  ),

  p(
    30,
    "Salt & Stove",
    "Recipe Blog",
    "Content Writing",
    template("restaurant/recipe-blog"),
    "Stories Served Fresh.",
    "Blog & Lifestyle Content",
    "dark"
  ),

  p(
    31,
    "The Sunday Sum",
    "Newsletter",
    "Content Writing",
    template("saas-landing/newsletter-waitlist"),
    "Ideas Delivered to Your Inbox.",
    "Newsletter & Content Publishing"
  ),

  p(
    32,
    "Inkwell",
    "Blog Publishing",
    "Content Writing",
    dashboard("inkwell"),
    "Create. Publish. Grow.",
    "Editorial & Content Management",
    "dark"
  ),

  // ========================================
  // 9. GOOGLE ADS & PPC MANAGEMENT
  // ========================================

  p(
    33,
    "Brightline",
    "Digital Marketing",
    "Google Ads & PPC Management",
    template("business/digital-marketing-agency"),
    "Marketing That Moves Businesses.",
    "Paid Advertising & Digital Marketing",
    "dark"
  ),

  p(
    34,
    "Vox Digital",
    "Marketing Agency",
    "Google Ads & PPC Management",
    website("marketing-agency"),
    "Make Your Brand Loud & Clear.",
    "Performance Marketing & Campaigns"
  ),

  p(
    35,
    "Bidwell",
    "Advertising Dashboard",
    "Google Ads & PPC Management",
    dashboard("bidwell"),
    "Manage Campaigns. Measure Performance.",
    "Paid Campaign Analytics",
    "dark"
  ),

  p(
    36,
    "Loop Social",
    "Social Advertising",
    "Google Ads & PPC Management",
    template("business/social-media-marketing"),
    "Reach More. Connect Better.",
    "Social Campaigns & Paid Media"
  ),

  // ========================================
  // 10. WORDPRESS SUPPORT & MAINTENANCE
  // ========================================

  p(
    37,
    "Northstack",
    "Managed IT Services",
    "WordPress Support & Maintenance",
    template("business/it-service-company"),
    "Technology That Just Works.",
    "Managed IT & Website Support",
    "dark"
  ),

  p(
    38,
    "Deskside",
    "IT Helpdesk",
    "WordPress Support & Maintenance",
    dashboard("deskside"),
    "Support That Keeps Teams Moving.",
    "Technical Support & Maintenance"
  ),

  p(
    39,
    "Assist",
    "Customer Support",
    "WordPress Support & Maintenance",
    dashboard("assist"),
    "Every Request. One Workspace.",
    "Website Support & Helpdesk",
    "dark"
  ),

  p(
    40,
    "Hostdeck",
    "Hosting Management",
    "WordPress Support & Maintenance",
    dashboard("hostdeck"),
    "Keep Your Websites Running.",
    "Website Maintenance & Management"
  ),

  // ========================================
  // 11. WEB HOSTING
  // ========================================

  p(
    41,
    "GreenHost",
    "Web Hosting",
    "Web Hosting",
    website("web-hosting"),
    "Hosting Designed for a Better Web.",
    "Web Hosting & Infrastructure"
  ),

  p(
    42,
    "Nimbus Cloud",
    "Cloud Hosting",
    "Web Hosting",
    template("saas-landing/cloud-hosting"),
    "Power Your Business With the Cloud.",
    "Cloud Hosting & VPS",
    "dark"
  ),

  p(
    43,
    "Uptimer",
    "Server Monitoring",
    "Web Hosting",
    dashboard("uptimer"),
    "Monitor Your Servers.",
    "Server Uptime & Infrastructure"
  ),

  p(
    44,
    "Cloudspend",
    "Cloud Management",
    "Web Hosting",
    dashboard("cloudspend"),
    "Understand Your Cloud Infrastructure.",
    "Cloud Resources & Management",
    "dark"
  ),
];

// ==========================================
// DASHBOARD FALLBACK MOCKUP
// ORIGINAL CSS-BASED BACKUP DESIGN
// ==========================================

const DashboardFallback = ({ project }) => {
  const bars = [
    28, 45, 38, 60, 49, 72,
    58, 86, 68, 91, 77, 96,
  ];

  const menuIcons = [
    LayoutDashboard,
    BarChart3,
    Activity,
    Users,
    Search,
    Settings,
  ];

  return (
    <div className="absolute inset-0 flex overflow-hidden bg-[#F3F6F4]">

      {/* DASHBOARD SIDEBAR */}

      <div className="flex w-[18%] shrink-0 flex-col bg-[#15251D] p-2 sm:p-4">

        <div className="mb-5 flex items-center gap-1.5">

          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#A3F7D2]">

            <Activity
              size={12}
              className="text-[#15251D]"
            />

          </div>

          <span className="truncate text-[8px] font-bold text-white sm:text-[10px]">
            {project.title}
          </span>

        </div>

        <div className="space-y-3">

          {menuIcons.map((Icon, index) => (
            <div
              key={index}
              className={`
                flex items-center gap-2 rounded p-1.5
                ${
                  index === 0
                    ? "bg-[#A3F7D2]/20"
                    : ""
                }
              `}
            >

              <Icon
                size={12}
                className="shrink-0 text-[#A3F7D2]"
              />

              <span className="hidden h-1 w-10 rounded-full bg-white/20 sm:block" />

            </div>
          ))}

        </div>

      </div>

      {/* DASHBOARD MAIN AREA */}

      <div className="min-w-0 flex-1 p-3 sm:p-5">

        <div className="mb-4 flex items-center justify-between">

          <div>
            <p className="text-[8px] text-[#78867D]">
              Dashboard overview
            </p>

            <h4 className="mt-1 text-[12px] font-bold text-[#18271E] sm:text-[17px]">
              {project.title}
            </h4>
          </div>

          <div className="rounded border border-[#DDE6E0] bg-white px-2 py-1 text-[8px] text-[#59645D]">
            Illustrative preview
          </div>

        </div>

        {/* DASHBOARD SUMMARY CARDS */}

        <div className="mb-3 grid grid-cols-3 gap-2">

          {["Overview", "Activity", "Performance"].map(
            (label, index) => (
              <div
                key={label}
                className="rounded-md border border-[#E2E9E4] bg-white p-2 sm:p-3"
              >

                <p className="truncate text-[7px] text-[#78867D] sm:text-[9px]">
                  {label}
                </p>

                <div className="mt-2 h-2 w-[60%] rounded bg-[#263E30]" />

                <svg
                  viewBox="0 0 80 22"
                  className="mt-2 w-full"
                  aria-hidden="true"
                >
                  <polyline
                    points={
                      index === 1
                        ? "0,17 12,12 24,16 36,8 48,12 60,4 80,1"
                        : "0,19 12,15 24,18 36,9 48,12 60,5 80,2"
                    }
                    fill="none"
                    stroke="#58BD90"
                    strokeWidth="2"
                  />
                </svg>

              </div>
            )
          )}

        </div>

        {/* DASHBOARD CHART */}

        <div className="rounded-lg border border-[#E2E9E4] bg-white p-3 sm:p-4">

          <div className="mb-3 flex items-center justify-between">

            <span className="text-[9px] font-semibold text-[#263E30] sm:text-[11px]">
              Performance overview
            </span>

            <span className="h-2 w-10 rounded bg-[#DDF8EA]" />

          </div>

          <div className="flex h-[65px] items-end justify-between gap-1 sm:h-[100px] sm:gap-2">

            {bars.map((height, index) => (
              <div
                key={index}
                className="flex h-full flex-1 items-end"
              >

                <div
                  className={`
                    w-full rounded-t-sm
                    ${
                      index % 3 === 0
                        ? "bg-[#287A58]"
                        : "bg-[#A3F7D2]"
                    }
                  `}
                  style={{
                    height: `${height}%`,
                  }}
                />

              </div>
            ))}

          </div>

        </div>

        {/* DASHBOARD FOOTER ROWS */}

        <div className="mt-3 space-y-2 rounded-md border border-[#E2E9E4] bg-white p-3">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3"
            >

              <div className="h-3 w-3 shrink-0 rounded-full bg-[#DDF8EA]" />

              <div className="h-1.5 w-[35%] rounded bg-[#DCE5DE]" />

              <div className="ml-auto h-1.5 w-[20%] rounded bg-[#A3F7D2]" />

            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

// ==========================================
// NORMAL WEBSITE FALLBACK MOCKUP
// ==========================================

const WebsiteFallback = ({ project }) => {
  const isWhite = project.theme === "white";

  return (
    <div
      className={`
        absolute inset-0 overflow-hidden
        ${
          isWhite
            ? "bg-[#F4F8F5] text-[#151515]"
            : "bg-[#17251D] text-white"
        }
      `}
    >

      {/* MOCK WEBSITE NAVIGATION */}

      <div className="flex items-center justify-between border-b border-[#83DDB6]/20 px-4 py-3 sm:px-6">

        <span className="text-[11px] font-bold tracking-tight sm:text-[14px]">
          {project.title}
        </span>

        <div className="hidden items-center gap-3 text-[8px] opacity-60 sm:flex">
          <span>Home</span>
          <span>About</span>
          <span>Services</span>
          <span>Contact</span>
        </div>

        <Menu
          size={14}
          className="sm:hidden"
        />

      </div>

      {/* MOCK WEBSITE HERO */}

      <div className="relative flex h-[72%] items-center overflow-hidden px-5 sm:px-8">

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(
                circle at 85% 40%,
                rgba(101,201,159,0.25),
                transparent 55%
              )
            `,
          }}
        />

        <div className="relative z-10 w-[68%]">

          <span
            className={`
              mb-3 block text-[8px] font-semibold
              uppercase tracking-wider
              sm:text-[10px]
              ${
                isWhite
                  ? "text-[#287A58]"
                  : "text-[#A3F7D2]"
              }
            `}
          >
            {project.tag}
          </span>

          <h4 className="font-serif text-[19px] leading-tight sm:text-[29px]">
            {project.headline}
          </h4>

          <div className="mt-3 space-y-2 opacity-25">

            <div className="h-1 w-[85%] rounded-full bg-current" />

            <div className="h-1 w-[65%] rounded-full bg-current" />

          </div>

          <span className="mt-4 inline-flex items-center gap-2 rounded bg-[#A3F7D2] px-3 py-2 text-[8px] font-semibold text-[#151515]">

            Explore More

            <ArrowUpRight size={10} />

          </span>

        </div>

        {/* DECORATIVE WEBSITE GRAPHIC */}

        <div
          aria-hidden="true"
          className="absolute right-[-4%] top-[12%] h-[75%] w-[38%]"
        >

          <div className="absolute inset-4 rotate-12 rounded-2xl border border-[#65C99F]/40 bg-[#A3F7D2]/15" />

          <div className="absolute inset-7 -rotate-12 rounded-2xl border border-[#65C99F]/40 bg-[#65C99F]/15" />

          <div className="absolute inset-10 flex items-center justify-center rounded-xl bg-[#A3F7D2]/30">

            <Globe
              size={40}
              strokeWidth={1}
              className="text-[#65C99F]"
            />

          </div>

        </div>

      </div>

      <div className="absolute bottom-2 right-3 rounded bg-white/90 px-2 py-1 text-[8px] text-[#59645D]">
        Illustrative preview
      </div>

    </div>
  );
};

// ==========================================
// SMART IMAGE COMPONENT
// AUTOMATICALLY TRIES ALTERNATIVE IMAGES
// ==========================================

const SmartProjectImage = ({ project, priority }) => {
  const [sourceIndex, setSourceIndex] = useState(0);

  const [loaded, setLoaded] = useState(false);

  const currentImage = project.images[sourceIndex];

  const handleImageError = () => {
    setLoaded(false);

    setSourceIndex((previous) => previous + 1);
  };

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F0F5F2]">

      {/* ALWAYS AVAILABLE BACKUP MOCKUP */}

      {project.isDashboard ? (
        <DashboardFallback project={project} />
      ) : (
        <WebsiteFallback project={project} />
      )}

      {/* ORIGINAL WEBSITE IMAGE */}

      {currentImage && (
        <img
          key={currentImage}
          src={currentImage}
          alt={`${project.title} original demo preview`}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={handleImageError}
          className={`
            absolute inset-0 z-10
            h-full w-full
            bg-white
            object-cover object-top
            transition-all duration-500
            motion-safe:group-hover:scale-[1.025]
            ${
              loaded
                ? "opacity-100"
                : "opacity-0"
            }
          `}
        />
      )}

      {/* HOVER OVERLAY */}

      <div className="
        pointer-events-none absolute inset-0 z-20
        flex items-center justify-center
        bg-[#10271D]/0
        transition-colors duration-300
        group-hover:bg-[#10271D]/15
      ">

        <span className="
          translate-y-2 opacity-0
          rounded-full bg-white px-5 py-3
          text-[12px] font-semibold text-[#151515]
          shadow-lg transition-all duration-300
          group-hover:translate-y-0
          group-hover:opacity-100
        ">

          View Website

          <ArrowUpRight
            size={14}
            className="ml-1 inline"
          />

        </span>

      </div>

    </div>
  );
};

// ==========================================
// PROJECT CARD COMPONENT
// ==========================================

const ProjectCard = ({
  project,
  index,
  reducedMotion,
}) => {
  return (
    <motion.article
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              x: index % 2 === 0 ? -30 : 30,
              y: 12,
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.05,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.65,
        delay: reducedMotion
          ? 0
          : (index % 2) * 0.08,
        ease: smoothEase,
      }}
      className="
        group relative min-w-0
        flex flex-col
        overflow-hidden
        rounded-[12px]
        border border-[#E4E9E5]
        bg-white
        transition-colors duration-500
        hover:border-[#A3F7D2]
      "
    >

      {/* WEBSITE SHOWCASE */}

      <div className="
        relative overflow-hidden
        bg-[#F2F7F4]
        px-4 pt-4
        sm:px-7 sm:pt-7
        lg:px-9 lg:pt-8
      ">

        {/* BACKGROUND LIGHT */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(
                ellipse at 80% 0%,
                rgba(163,247,210,0.30),
                transparent 65%
              )
            `,
          }}
        />

        {/* INDUSTRY & DEMO LABEL */}

        <div className="
          relative z-10 mb-5
          flex flex-wrap items-center
          justify-between gap-2
        ">

          <span className="text-[13px] font-medium text-[#626B65] sm:text-[14px]">
            {project.industry}
          </span>

          <span className="
            rounded-full bg-[#DDF8EA]
            px-3 py-1
            text-[11px] font-semibold
            text-[#287A58]
          ">
            Concept Demo
          </span>

        </div>

        {/* CLICKABLE MOCKUP WINDOW */}

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live demo`}
          className="
            relative z-10 block
            overflow-hidden
            rounded-t-[8px]
            border border-b-0 border-[#DCE5DE]
            bg-white
            shadow-[0_15px_50px_rgba(0,0,0,0.18)]
            transition-transform duration-500
            motion-safe:group-hover:-translate-y-1
            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[#63C99B]
          "
        >

          {/* BROWSER TOOLBAR */}

          <div className="
            flex h-[42px] items-center
            justify-between gap-3
            border-b border-[#E5E9E6]
            bg-[#F1F5F2]
            px-3 sm:px-4
          ">

            <div className="flex shrink-0 items-center gap-[5px]">

              <span className="h-[7px] w-[7px] rounded-full bg-[#E57B76]" />

              <span className="h-[7px] w-[7px] rounded-full bg-[#E4BE6A]" />

              <span className="h-[7px] w-[7px] rounded-full bg-[#73B893]" />

            </div>

            {/* ADDRESS BAR */}

            <div className="
              flex min-w-0 w-[75%]
              items-center justify-center
              gap-2 rounded-[4px]
              bg-white px-3 py-[6px]
              text-[10px] text-[#68736C]
              sm:text-[11px]
            ">

              <Globe
                size={11}
                className="shrink-0 opacity-70"
              />

              <span className="truncate">
                {project.domain}
              </span>

            </div>

            <ExternalLink
              size={13}
              className="shrink-0 text-[#65C99F]"
            />

          </div>

          {/* AUTOMATIC WEBSITE / DASHBOARD IMAGE */}

          <SmartProjectImage
            key={project.id}
            project={project}
            priority={index < 4}
          />

        </a>

      </div>

      {/* PROJECT INFORMATION */}

      <div className="
        flex flex-1 flex-col
        justify-between
        border-t border-[#E5E9E6]
        px-5 py-6
        sm:px-7 sm:py-7
        lg:px-8
      ">

        <div className="
          flex flex-col
          justify-between gap-5
          sm:flex-row sm:items-start
        ">

          <div className="min-w-0">

            <h3 className="
              font-serif
              text-[23px] sm:text-[26px]
              font-medium leading-tight
              tracking-[-0.025em]
              text-[#151515]
              transition-colors duration-300
              group-hover:text-[#287A58]
            ">
              {project.title}
            </h3>

            <p className="
              mt-3 text-[13px] sm:text-[14px]
              leading-[1.7] text-[#66706A]
            ">
              {project.service}
            </p>

            <p className="mt-2 text-[12px] text-[#78867D]">
              {project.tag}
            </p>

          </div>

          {/* VIEW LIVE WEBSITE BUTTON */}

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title} demo website`}
            className="
              group/btn inline-flex
              shrink-0 self-start
              items-center justify-between gap-4
              rounded-[5px]
              border border-[#D9E2DC]
              px-4 py-3
              text-[13px] sm:text-[14px]
              font-semibold text-[#151515]
              transition-all duration-300
              hover:border-[#A3F7D2]
              hover:bg-[#A3F7D2]
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#63C99B]
            "
          >

            View Live Demo

            <ArrowUpRight
              size={16}
              className="
                transition-transform duration-300
                motion-safe:group-hover/btn:translate-x-0.5
                motion-safe:group-hover/btn:-translate-y-0.5
              "
            />

          </a>

        </div>

        {/* ORIGINAL TEMPLATE ATTRIBUTION */}

        <div className="mt-5">

          <a
            href={project.source}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-1
              text-[11px] text-[#78867D]
              transition-colors
              hover:text-[#287A58]
            "
          >

            Original template & license

            <ArrowUpRight size={11} />

          </a>

        </div>

      </div>

    </motion.article>
  );
};

// ==========================================
// MAIN OUR WORK PROJECTS SECTION
// ==========================================

const OurWorkProjects = () => {

  const [selectedFilter, setSelectedFilter] =
    useState("All Work");

  const reducedMotion = useReducedMotion();

  // SHOW ALL 44 PROJECTS BY DEFAULT

  const filteredProjects =
    selectedFilter === "All Work"
      ? projects
      : projects.filter(
          (project) =>
            project.service === selectedFilter
        );

  return (
    <section
      id="case-studies"
      className="
        relative isolate overflow-hidden
        bg-white
        px-5 sm:px-8 lg:px-12
        pt-16 sm:pt-20 lg:pt-24
        pb-24 lg:pb-36
        scroll-mt-24
      "
    >

      {/* SEAMLESS BACKGROUND */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
        "
        style={{
          background: `
            radial-gradient(
              ellipse 60% 25% at 50% 35%,
              rgba(163,247,210,0.22),
              transparent 100%
            )
          `,
        }}
      />

      <div className="
        relative mx-auto
        w-full max-w-[1320px]
      ">

        {/* SECTION INTRODUCTION */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 22 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
            ease: smoothEase,
          }}
          className="
            mx-auto mb-10 max-w-3xl
            text-center lg:mb-12
          "
        >

          <p className="
            mb-4 text-xs sm:text-sm
            font-bold uppercase
            tracking-[0.18em]
            text-[#287A58]
          ">
            WEBSITE DEMO GALLERY
          </p>

          <h2 className="
            font-serif
            text-[36px] sm:text-[44px]
            lg:text-[54px]
            font-normal leading-[1.12]
            tracking-[-0.035em]
            text-[#151515]
          ">

            Work That Moves{" "}

            <span className="text-[#287A58]">
              Search Forward.
            </span>

          </h2>

          <p className="
            mt-5
            text-[15px] sm:text-[17px]
            leading-[1.8]
            text-[#626B65]
          ">
            Explore website concepts and digital experiences
            across organic search, AI optimization,
            technical performance, local visibility,
            analytics and digital marketing.
          </p>

          <p className="
            mt-3
            text-[12px] sm:text-[13px]
            leading-relaxed text-[#78867D]
          ">
            Independent website demos and design references,
            not representations of completed client projects.
          </p>

        </motion.div>

        {/* ALL SERVICE FILTER BUTTONS */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 22 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.9,
            ease: smoothEase,
          }}
          className="
            mb-12 lg:mb-16
            flex flex-wrap
            items-center justify-center
            gap-2.5 sm:gap-3
          "
        >

          {filterCategories.map((category) => {

            const isActive =
              selectedFilter === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  setSelectedFilter(category)
                }
                className={`
                  relative isolate overflow-hidden
                  rounded-[5px] border
                  px-4 py-3 sm:px-5
                  text-[13px] sm:text-[14px]
                  font-medium leading-snug
                  cursor-pointer
                  transition-all duration-300
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#63C99B]
                  ${
                    isActive
                      ? "border-[#A3F7D2] text-[#151515]"
                      : "border-[#DCE5DE] bg-white text-[#59645D] hover:border-[#A3F7D2] hover:text-[#151515]"
                  }
                `}
              >

                {isActive && (
                  <motion.span
                    layoutId="project-filter-background"
                    transition={{
                      duration: reducedMotion
                        ? 0
                        : 0.35,
                      ease: smoothEase,
                    }}
                    className="
                      absolute inset-0 -z-10
                      rounded-[4px]
                      bg-[#A3F7D2]
                    "
                  />
                )}

                {category}

              </button>
            );
          })}

        </motion.div>

        {/* PROJECT COUNT */}

        <div
          aria-live="polite"
          className="
            mb-6 flex flex-wrap
            items-center justify-between
            gap-2 text-[13px]
            text-[#66706A]
          "
        >

          <span>
            Showing {filteredProjects.length} demo projects
          </span>

          <span>
            {selectedFilter === "All Work"
              ? "All Services"
              : selectedFilter}
          </span>

        </div>

        {/* ALL PROJECTS GRID */}

        <AnimatePresence
          mode="wait"
          initial={false}
        >

          <motion.div
            key={selectedFilter}
            initial={
              reducedMotion
                ? false
                : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.2,
              ease: smoothEase,
            }}
            className="
              grid grid-cols-1
              lg:grid-cols-2
              items-stretch
              gap-6 sm:gap-8
              xl:gap-10
            "
          >

            {filteredProjects.map(
              (project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  reducedMotion={reducedMotion}
                />
              )
            )}

          </motion.div>

        </AnimatePresence>

        {/* EMPTY STATE */}

        {filteredProjects.length === 0 && (
          <div className="py-16 text-center">

            <p className="text-sm text-[#68736C]">
              No projects available for this service.
            </p>

          </div>
        )}

      </div>

    </section>
  );
};

export default OurWorkProjects;

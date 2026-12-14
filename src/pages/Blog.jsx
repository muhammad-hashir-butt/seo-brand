
import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowLeft, Search } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const photo = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;

const posts = [
  {
    slug: "seo-for-business-growth",
    category: "SEO",
    image: 3183174,
    alt: "Marketing team reviewing charts on a laptop",
    title: "Building an SEO Strategy That Supports Real Business Growth",
    excerpt:
      "Move beyond rankings and connect your search strategy with the customers and outcomes that matter.",
    body: [
      "Start with a clear business objective. Identify the products or services you want to grow, the audiences you serve, and the actions that indicate a meaningful enquiry or purchase.",
      "Map search intent to useful pages. Build service pages that answer buyer questions, supporting articles that explain the subject, and internal links that connect related information. Review technical issues that could prevent pages from being discovered.",
      "Measure progress using relevant organic visits, qualified leads and revenue where tracking permits. Review the results regularly and prioritize changes that support your actual business goals rather than chasing rankings alone.",
    ],
  },
  {
    slug: "ai-search-visibility",
    category: "AI SEO",
    image: 36513381,
    alt: "Laptop displaying an AI search assistant",
    title: "Preparing Your Website for AI-Powered Search",
    excerpt:
      "Make your expertise easier to discover, understand and reference across search experiences.",
    body: [
      "Begin with content that answers real customer questions directly. Use descriptive headings, specific explanations and original examples instead of repeating generic summaries.",
      "Make the identity of your business clear through consistent company details, author information and relevant supporting evidence. Keep important content accessible to crawlers and use appropriate structured data where it accurately describes the page.",
      "Review how your business appears across relevant search experiences, but avoid treating AI citations as guaranteed outcomes. Maintain useful, trustworthy content and measure qualified website traffic alongside visibility.",
    ],
  },
  {
    slug: "local-seo-checklist",
    category: "Local SEO",
    image: 20002407,
    alt: "Local cafe storefront and entrance",
    title: "A Practical Local SEO Checklist for Small Businesses",
    excerpt:
      "Help nearby customers find your services and understand why they should choose your business.",
    body: [
      "Review your Google Business Profile and make sure the business name, contact information, opening hours and relevant categories are accurate. Add useful photos and keep service information current.",
      "Create helpful location or service-area pages that reflect the actual areas you serve. Include clear contact details, original service explanations and information that helps customers make decisions.",
      "Encourage genuine reviews without incentives, respond professionally to feedback and monitor calls, enquiries and direction requests where available. Correct inconsistent business listings as you find them.",
    ],
  },
  {
    slug: "technical-seo-foundation",
    category: "Technical SEO",
    image: 6424590,
    alt: "Programming code on a laptop screen",
    title: "Technical SEO: The Foundation of a Better Website",
    excerpt:
      "Improve crawlability, loading performance and the technical experience behind your website.",
    body: [
      "Check whether your important pages can be crawled and indexed. Review robots directives, canonical tags, redirects, internal links and your XML sitemap to identify unintended barriers.",
      "Test representative pages on mobile devices. Optimize oversized images, unnecessary JavaScript and layout shifts. Use performance measurements to identify the changes with the greatest impact rather than relying on a single score.",
      "Maintain a prioritized technical backlog and verify fixes after deployment. Combine technical improvements with helpful content and clear navigation to create a stronger overall website experience.",
    ],
  },
  {
    slug: "content-that-connects",
    category: "Content",
    image: 6829535,
    alt: "Content planning notes beside a laptop and charts",
    title: "How to Create Content That Connects and Converts",
    excerpt:
      "Turn customer questions into useful articles, service pages and meaningful next steps.",
    body: [
      "Build your content plan around the questions your audience asks before making a purchase. Separate informational questions from those that indicate a readiness to contact your business.",
      "Write in a clear voice and provide practical details, examples and relevant evidence. Use headings to organize the answer naturally and link to supporting resources when they help the reader.",
      "Give each page a clear next step that matches the reader's intent. Review existing content periodically and improve outdated information instead of publishing more pages simply to increase volume.",
    ],
  },
  {
    slug: "web-analytics-that-matter",
    category: "Analytics",
    image: 3861957,
    alt: "Data analytics graph displayed on a laptop",
    title: "The Website Analytics Metrics That Actually Matter",
    excerpt:
      "Understand which numbers reveal meaningful progress rather than distracting from your goals.",
    body: [
      "Decide what success looks like before building a report. A service business may prioritize qualified enquiries, while an online store may focus on purchases and revenue.",
      "Configure relevant events and validate that they fire correctly. Account for consent requirements and avoid collecting personal information unnecessarily. Review traffic sources, landing pages and conversion paths together.",
      "Use reports to identify questions worth investigating, such as whether a high-traffic page generates relevant enquiries. Document your changes and compare results over appropriate time periods.",
    ],
  },
  {
    slug: "better-google-ads",
    category: "Google Ads",
    image: 6476260,
    alt: "Team discussing advertising reports and charts",
    title: "Making Your Google Ads Budget Work Smarter",
    excerpt:
      "Build more relevant campaigns with focused targeting, thoughtful landing pages and clear measurement.",
    body: [
      "Define the customer action you want to achieve and organize campaigns around specific products or services. Make sure your budget and targeting reflect the customers you can realistically serve.",
      "Review search terms and use relevant negative keywords where appropriate. Align ad messaging with landing pages so visitors can find the information promised in the advertisement.",
      "Track meaningful conversions and review cost per acquisition alongside lead quality or revenue. Test improvements gradually and use sufficient data before drawing conclusions about campaign performance.",
    ],
  },
];

const categories = [
  "All",
  ...new Set(posts.map((post) => post.category)),
];

const articleUrl = (post) => `/blog?post=${post.slug}`;

const linkStyle =
  "group inline-flex items-center gap-2 font-semibold text-[#287A58] hover:text-[#151515] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58]";

const Blog = () => {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const [params] = useSearchParams();
  const reducedMotion = useReducedMotion();

  const slug = params.get("post");
  const article = posts.find((post) => post.slug === slug);

  const featured = posts[0];
  const showFeatured = category === "All" && !query.trim();

  // FILTER ARTICLES
  const filtered = posts.filter((post) => {
    const matchesCategory =
      category === "All" || post.category === category;

    const matchesSearch =
      `${post.title} ${post.excerpt} ${post.category}`
        .toLowerCase()
        .includes(query.trim().toLowerCase());

    return (
      matchesCategory &&
      matchesSearch &&
      (!showFeatured || post !== featured)
    );
  });

  // PAGE TITLE AND SCROLL
  useEffect(() => {
    window.scrollTo(0, 0);

    const previousTitle = document.title;

    document.title = article
      ? `${article.title} | SEO & Growth`
      : "Blog & Insights | SEO & Growth";

    return () => {
      document.title = previousTitle;
    };
  }, [slug, article]);

  // SCROLL ANIMATIONS
  const reveal = (delay = 0) => ({
    initial: reducedMotion
      ? false
      : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: {
      duration: reducedMotion ? 0 : 0.55,
      delay: reducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  // ARTICLE IMAGE
  const renderImage = (post, classes, eager = false) => (
    <div
      className={`group overflow-hidden rounded-[18px] bg-[#E9FBF3] ${classes}`}
    >
      <img
        src={photo(post.image)}
        alt={post.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
        onError={(event) => {
          event.currentTarget.style.visibility = "hidden";
        }}
      />
    </div>
  );

  return (
    <section
      id="blog-page"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="min-h-screen bg-white text-[#151515] pt-24 selection:bg-[#A3F7D2] selection:text-[#151515]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-10 sm:pt-14 lg:pt-16 pb-14 sm:pb-20">

        {/* FULL ARTICLE READING VIEW */}
        {article ? (
          <motion.article
            key={article.slug}
            {...reveal()}
            className="mx-auto max-w-4xl"
          >
            {/* BACK BUTTON */}
            <Link to="/blog" className={linkStyle}>
              <ArrowLeft size={18} aria-hidden="true" />
              Back to all articles
            </Link>

            {/* ARTICLE CATEGORY */}
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-[#287A58]">
              {article.category}
            </p>

            {/* ARTICLE TITLE */}
            <h1
              style={headingFont}
              className="mt-3 text-[36px] sm:text-[48px] lg:text-[58px] leading-[1.14] tracking-tight"
            >
              {article.title}
            </h1>

            <p className="mt-5 text-[18px] sm:text-[20px] leading-[1.8] text-[#555555]">
              {article.excerpt}
            </p>

            {/* ARTICLE COVER IMAGE */}
            <div className="mt-8">
              {renderImage(
                article,
                "h-[240px] sm:h-[370px] lg:h-[440px]",
                true
              )}
            </div>

            {/* ARTICLE CONTENT */}
            <div className="mx-auto mt-8 max-w-3xl space-y-6 text-[17px] sm:text-[18px] leading-[1.9] text-[#555555]">
              {article.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* ARTICLE FOOTER */}
            <div className="mt-10 border-t border-[#E5E5E5] pt-6">
              <Link to="/blog" className={linkStyle}>
                <ArrowLeft size={18} aria-hidden="true" />
                Explore more insights
              </Link>
            </div>
          </motion.article>
        ) : (
          <>
            {/* BLOG PAGE INTRODUCTION */}
            <motion.div
              {...reveal()}
              className="mx-auto max-w-3xl text-center"
            >
              <div className="flex items-center justify-center gap-3">
                <span className="h-[3px] w-9 bg-[#A3F7D2]" />

                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#287A58]">
                  OUR BLOG & INSIGHTS
                </p>

                <span className="h-[3px] w-9 bg-[#A3F7D2]" />
              </div>

              <h1
                style={headingFont}
                className="mt-5 text-[40px] sm:text-[54px] lg:text-[64px] font-medium leading-[1.12] tracking-[-0.035em]"
              >
                Insights for a

                <span className="block text-[#287A58]">
                  Smarter Digital Future.
                </span>
              </h1>

              <p className="mt-5 text-[17px] sm:text-[18px] leading-[1.8] text-[#555555]">
                Practical ideas, search marketing strategies,
                and expert perspectives to help your business
                make better digital decisions.
              </p>
            </motion.div>

            {/* FEATURED ARTICLE */}
            {showFeatured && (
              <motion.article
                {...reveal(0.08)}
                className="mt-10 sm:mt-12 grid items-center gap-7 lg:gap-12 lg:grid-cols-12 border-y border-[#E5E5E5] py-7 sm:py-9"
              >
                {/* FEATURED IMAGE */}
                <Link
                  to={articleUrl(featured)}
                  aria-label={featured.title}
                  className="lg:col-span-7 block rounded-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58]"
                >
                  {renderImage(
                    featured,
                    "h-[250px] sm:h-[340px] lg:h-[390px]",
                    true
                  )}
                </Link>

                {/* FEATURED CONTENT */}
                <div className="lg:col-span-5">

                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#287A58]">
                    FEATURED ARTICLE / {featured.category}
                  </p>

                  <h2
                    style={headingFont}
                    className="mt-4 text-[30px] sm:text-[38px] lg:text-[43px] leading-[1.18] tracking-tight"
                  >
                    {featured.title}
                  </h2>

                  <p className="mt-4 text-[17px] leading-[1.8] text-[#555555]">
                    {featured.excerpt}
                  </p>

                  <Link
                    to={articleUrl(featured)}
                    className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#A3F7D2] px-6 py-3.5 font-semibold text-[#151515] hover:bg-[#82E8BC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58]"
                  >
                    Read Article

                    <ArrowUpRight
                      size={19}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </motion.article>
            )}

            {/* ARTICLE SEARCH AND CATEGORY FILTERS */}
            <div className="mt-10 sm:mt-12 border-b border-[#E5E5E5] pb-5">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <h2
                  style={headingFont}
                  className="text-[30px] sm:text-[36px] font-medium"
                >
                  Explore our articles.
                </h2>

                {/* SEARCH BAR */}
                <label className="flex w-full sm:w-[300px] items-center gap-3 rounded-xl border border-[#DCDCDC] px-4 py-3 focus-within:border-[#287A58]">

                  <Search
                    size={19}
                    className="shrink-0 text-[#287A58]"
                    aria-hidden="true"
                  />

                  <input
                    type="search"
                    aria-label="Search articles"
                    value={query}
                    onChange={(event) =>
                      setQuery(event.target.value)
                    }
                    placeholder="Search articles..."
                    className="w-full min-w-0 bg-transparent text-[15px] text-[#151515] placeholder:text-[#777777] outline-none"
                  />
                </label>
              </div>

              {/* CATEGORY BUTTONS */}
              <div
                className="mt-5 flex flex-wrap gap-2"
                aria-label="Article categories"
              >
                {categories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={category === item}
                    onClick={() => setCategory(item)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] ${
                      category === item
                        ? "border-[#A3F7D2] bg-[#A3F7D2] text-[#151515]"
                        : "border-[#E5E5E5] bg-white text-[#555555] hover:bg-[#E9FBF3]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* BLOG ARTICLES GRID */}
            <div
              className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-9"
              aria-live="polite"
            >
              {filtered.map((post, index) => (
                <motion.article
                  key={post.slug}
                  {...reveal(Math.min(index * 0.05, 0.2))}
                  className="flex min-w-0 flex-col border-b border-[#E5E5E5] pb-6"
                >
                  {/* BLOG IMAGE */}
                  <Link
                    to={articleUrl(post)}
                    aria-label={post.title}
                    className="block rounded-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58]"
                  >
                    {renderImage(
                      post,
                      "h-[210px] sm:h-[220px]"
                    )}
                  </Link>

                  {/* BLOG CATEGORY */}
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#287A58]">
                    {post.category}
                  </p>

                  {/* BLOG TITLE */}
                  <h3
                    style={headingFont}
                    className="mt-3 text-[25px] sm:text-[27px] leading-[1.28] tracking-tight"
                  >
                    {post.title}
                  </h3>

                  {/* BLOG DESCRIPTION */}
                  <p className="mt-3 mb-5 text-[16px] leading-[1.75] text-[#666666]">
                    {post.excerpt}
                  </p>

                  {/* READ ARTICLE BUTTON */}
                  <Link
                    to={articleUrl(post)}
                    aria-label={`Read article: ${post.title}`}
                    className={`${linkStyle} mt-auto self-start`}
                  >
                    Read Article

                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                    />
                  </Link>
                </motion.article>
              ))}
            </div>

            {/* NO SEARCH RESULTS */}
            {filtered.length === 0 && (
              <div className="py-14 text-center">

                <h3
                  style={headingFont}
                  className="text-2xl"
                >
                  No articles found.
                </h3>

                <p className="mt-3 text-[#666666]">
                  Try another search or category.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                  className="mt-5 rounded-xl bg-[#A3F7D2] px-5 py-3 font-semibold cursor-pointer"
                >
                  Clear filters
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Blog;

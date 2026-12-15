
import React, { useEffect, useRef } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// MAIN PAGES
import Home from "./pages/Home";
import OurWork from "./pages/OurWork";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";

// EXISTING SERVICE PAGES
import WordPressSupport from "./pages/services/WordPressSupport";
import SearchEngineOptimization from "./pages/services/SearchEngineOptimization";
import AiSeoServices from "./pages/services/AiSeoServices";
import LocalSeo from "./pages/services/LocalSeo";
import TechnicalSeo from "./pages/services/TechnicalSeo";
import WebAnalytics from "./pages/services/WebAnalytics";
import ContentWriting from "./pages/services/ContentWriting";
import GoogleAds from "./pages/services/GoogleAds";
import WebHosting from "./pages/services/WebHosting";

// NEW SERVICE PAGES
import GenerativeEngineOptimization from "./pages/services/GenerativeEngineOptimization";
import AnswerEngineOptimization from "./pages/services/AnswerEngineOptimization";

// MARKET PAGES
import SaasTech from "./pages/markets/SaasTech";
import Ecommerce from "./pages/markets/Ecommerce";
import Healthcare from "./pages/markets/Healthcare";
import Legal from "./pages/markets/Legal";
import RealEstate from "./pages/markets/RealEstate";
import HomeServices from "./pages/markets/HomeServices";
import Finance from "./pages/markets/Finance";
import B2BEnterprise from "./pages/markets/B2BEnterprise";

// SCROLL TO TOP
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// ==========================================
// AUTOMATIC CONTACT URL GENERATOR
// ==========================================

const buildContactUrl = (pathname, buttonText = "") => {
  const params = new URLSearchParams();

  // SELECT SERVICE AUTOMATICALLY
  if (pathname.startsWith("/services/")) {
    const service = pathname.split("/").filter(Boolean)[1];

    if (service) {
      params.set("service", service);
    }
  }

  // SELECT MARKET AUTOMATICALLY
  if (pathname.startsWith("/markets/")) {
    const market = pathname.split("/").filter(Boolean)[1];

    if (market) {
      params.set("market", market);
    }
  }

  // IDENTIFY BUTTON PURPOSE
  const text = buttonText.toLowerCase().trim();

  if (
    /strategy call|book.*call|schedule.*call|consultation/.test(text)
  ) {
    params.set("intent", "strategy-call");
  } else if (
    /audit|website review|seo review/.test(text)
  ) {
    params.set("intent", "website-review");
  } else if (
    /start.*project|new project|get started/.test(text)
  ) {
    params.set("intent", "new-project");
  } else if (
    /discuss|campaign|grow|hosting|strategy|opportunit/.test(text)
  ) {
    params.set("intent", "service-enquiry");
  }

  const query = params.toString();

  return query ? `/contact?${query}` : "/contact";
};

// ==========================================
// AUTOMATIC CONTACT LINK SYSTEM
// ==========================================

const ContactLinkManager = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const convertedLinks = useRef(new WeakMap());

  useEffect(() => {
    const isOldContactLink = (href) => {
      if (!href) return false;

      try {
        const url = new URL(href, window.location.href);

        return (
          url.origin === window.location.origin &&
          url.hash === "#contact"
        );
      } catch {
        return false;
      }
    };

    // CONVERT ALL OLD CONTACT LINKS
    const updateContactLinks = () => {
      const links = document.querySelectorAll("a[href]");

      links.forEach((link) => {
        if (link.hasAttribute("download")) return;

        const href = link.getAttribute("href");
        const previous = convertedLinks.current.get(link);

        const alreadyConverted =
          previous && href === previous.destination;

        if (
          !isOldContactLink(href) &&
          !alreadyConverted
        ) {
          convertedLinks.current.delete(link);
          return;
        }

        const buttonText =
          link.getAttribute("aria-label") ||
          link.textContent ||
          "";

        const destination = buildContactUrl(
          location.pathname,
          buttonText
        );

        convertedLinks.current.set(link, {
          destination,
        });

        // UPDATE REAL LINK
        if (href !== destination) {
          link.setAttribute("href", destination);
        }
      });
    };

    // UPDATE LINKS WHEN PAGE LOADS
    updateContactLinks();

    // DETECT NEW LINKS AFTER ROUTE CHANGES
    // AND DYNAMIC COMPONENT RENDERING
    const observer = new MutationObserver(() => {
      updateContactLinks();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["href"],
    });

    // HANDLE CONTACT BUTTON CLICKS
    const handleContactClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;

      if (!(target instanceof Element)) return;

      const link = target.closest("a[href]");

      if (!link) return;

      if (
        link.hasAttribute("download") ||
        (link.target && link.target !== "_self")
      ) {
        return;
      }

      const href = link.getAttribute("href");
      const previous = convertedLinks.current.get(link);

      const alreadyConverted =
        previous && href === previous.destination;

      if (
        !isOldContactLink(href) &&
        !alreadyConverted
      ) {
        return;
      }

      // PREVENT OLD CONTACT SCROLL BEHAVIOR
      event.preventDefault();
      event.stopPropagation();

      const buttonText =
        link.getAttribute("aria-label") ||
        link.textContent ||
        "";

      const destination = buildContactUrl(
        location.pathname,
        buttonText
      );

      // OPEN NEW CONTACT PAGE
      navigate(destination);

      window.scrollTo({
        top: 0,
        behavior: "auto",
      });
    };

    document.addEventListener(
      "click",
      handleContactClick,
      true
    );

    // CLEANUP
    return () => {
      observer.disconnect();

      document.removeEventListener(
        "click",
        handleContactClick,
        true
      );
    };
  }, [location.pathname, navigate]);

  // REDIRECT OLD CONTACT HASH URLS
  useEffect(() => {
    if (location.hash === "#contact") {
      const destination =
        location.pathname === "/contact"
          ? `/contact${location.search}`
          : buildContactUrl(location.pathname);

      navigate(destination, {
        replace: true,
      });
    }
  }, [
    location.pathname,
    location.search,
    location.hash,
    navigate,
  ]);

  return null;
};

// ==========================================
// MAIN APPLICATION
// ==========================================

function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      {/* AUTOMATIC CONTACT LINK SYSTEM */}
      <ContactLinkManager />

      <div className="min-h-screen bg-[#02040A] text-white selection:bg-blue-600 selection:text-white">

        <Navbar />

        <main>
          <Routes>

            {/* MAIN PAGES */}
            <Route path="/" element={<Home />} />
            <Route path="/our-work" element={<OurWork />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />

            {/* CONTACT PAGE */}
            <Route path="/contact" element={<Contact />} />

            {/* LEGAL PAGES */}
            <Route
              path="/privacy-policy"
              element={<PrivacyPolicy />}
            />

            <Route
              path="/terms-and-conditions"
              element={<TermsAndConditions />}
            />

            {/* EXISTING SERVICE ROUTES */}

            <Route
              path="/services/wordpress-support"
              element={<WordPressSupport />}
            />

            <Route
              path="/services/seo"
              element={<SearchEngineOptimization />}
            />

            <Route
              path="/services/ai-seo"
              element={<AiSeoServices />}
            />

            {/* NEW GEO SERVICE ROUTE */}
            <Route
              path="/services/generative-engine-optimization"
              element={<GenerativeEngineOptimization />}
            />

            {/* NEW AEO SERVICE ROUTE */}
            <Route
              path="/services/answer-engine-optimization"
              element={<AnswerEngineOptimization />}
            />

            <Route
              path="/services/local-seo"
              element={<LocalSeo />}
            />

            <Route
              path="/services/technical-seo"
              element={<TechnicalSeo />}
            />

            <Route
              path="/services/web-analytics"
              element={<WebAnalytics />}
            />

            <Route
              path="/services/content-writing"
              element={<ContentWriting />}
            />

            <Route
              path="/services/google-ads"
              element={<GoogleAds />}
            />

            <Route
              path="/services/web-hosting"
              element={<WebHosting />}
            />

            {/* MARKET ROUTES */}

            <Route
              path="/markets/saas-tech"
              element={<SaasTech />}
            />

            <Route
              path="/markets/ecommerce"
              element={<Ecommerce />}
            />

            <Route
              path="/markets/healthcare"
              element={<Healthcare />}
            />

            <Route
              path="/markets/legal"
              element={<Legal />}
            />

            <Route
              path="/markets/real-estate"
              element={<RealEstate />}
            />

            <Route
              path="/markets/home-services"
              element={<HomeServices />}
            />

            <Route
              path="/markets/finance"
              element={<Finance />}
            />

            <Route
              path="/markets/b2b-enterprise"
              element={<B2BEnterprise />}
            />

          </Routes>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;

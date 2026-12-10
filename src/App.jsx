import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import OurWork from "./pages/OurWork";
import About from "./pages/About"; // Added About Page import
import WordPressSupport from "./pages/services/WordPressSupport";
import SearchEngineOptimization from "./pages/services/SearchEngineOptimization";
import AiSeoServices from "./pages/services/AiSeoServices";
import LocalSeo from "./pages/services/LocalSeo";
import TechnicalSeo from "./pages/services/TechnicalSeo";
import WebAnalytics from "./pages/services/WebAnalytics";
import ContentWriting from "./pages/services/ContentWriting";
import GoogleAds from "./pages/services/GoogleAds";
import WebHosting from "./pages/services/WebHosting";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#02040A] text-white selection:bg-blue-600 selection:text-white">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/our-work" element={<OurWork />} />
            <Route path="/about" element={<About />} /> {/* Added About Route */}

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
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
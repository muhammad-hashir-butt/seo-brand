import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import OurWork from "./pages/OurWork";
import WordPressSupport from "./pages/services/WordPressSupport";
import SearchEngineOptimization from "./pages/services/SearchEngineOptimization";
import AiSeoServices from "./pages/services/AiSeoServices";

// Automatically scroll to top when switching pages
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
            <Route
              path="/services/wordpress-support"
              element={<WordPressSupport />}
            />
            <Route
              path="/services/seo"
              element={<SearchEngineOptimization />}
            />
            <Route path="/services/ai-seo" element={<AiSeoServices />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
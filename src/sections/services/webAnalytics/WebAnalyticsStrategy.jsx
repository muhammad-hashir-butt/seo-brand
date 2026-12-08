import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
    alt: "Website analytics and performance dashboard",
    label: "Real-Time Performance Dashboards",
  },
  {
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
    alt: "Digital marketing and website traffic analysis",
    label: "Traffic & Campaign Attribution",
  },
  {
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=85",
    alt: "Business performance analysis and reporting",
    label: "Conversion & Growth Reporting",
  },
];

const WebAnalyticsStrategy = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (paused || reduceMotion) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [current, paused, reduceMotion]);

  return (
    <section
      className="relative overflow-hidden py-16 sm:py-20 lg:py-28"
      style={{ backgroundColor: "#02040A" }}
    >
      {/* Subtle background ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          width: "520px",
          height: "520px",
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.14) 0%, rgba(2, 4, 10, 0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Content */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                Web Analytics Services
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
              Turn Website Activity
              <span className="block bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
                Into Useful Business
              </span>
              <span className="block bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
                Insights.
              </span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-slate-400">
              RankApex provides professional web analytics and consulting
              services to help businesses understand website traffic, improve
              data accuracy, and turn raw data into actionable insights.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Our analytics specialists use Google Analytics 4, Google Tag
              Manager, and advanced reporting tools to analyze customer
              behavior, review historical data, and measure the effectiveness of
              your marketing campaigns. We identify opportunities to improve
              search engine performance, track meaningful conversions, and
              support long-term business growth.
            </p>

            {/* Subtle tool tags */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {["Google Analytics 4", "Tag Manager", "Conversion Tracking"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Right Laptop Slider */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setPaused(false);
              }
            }}
            className="relative mx-auto w-full max-w-2xl lg:col-span-7"
          >
            <div className="relative px-4 sm:px-12">
              {/* Previous Button */}
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous image"
                className="absolute left-0 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-900/80 text-slate-300 backdrop-blur-md transition-all hover:border-blue-500/50 hover:bg-blue-500/20 hover:text-white sm:h-10 sm:w-10"
              >
                <ChevronLeft size={20} strokeWidth={1.8} />
              </button>

              {/* Laptop Mockup */}
              <div className="relative mx-auto w-full max-w-xl">
                {/* Glow behind laptop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-3xl opacity-40 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(59, 130, 246, 0.35), transparent 70%)",
                  }}
                />

                {/* Screen Outer Lid */}
                <div
                  className="relative mx-auto rounded-t-2xl border p-2.5 pb-3 pt-4 sm:p-3.5 sm:pb-4 sm:pt-5"
                  style={{
                    width: "92%",
                    backgroundColor: "#14161b",
                    borderColor: "#353942",
                    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55)",
                  }}
                >
                  {/* Webcam */}
                  <span
                    className="absolute left-1/2 top-1.5 -translate-x-1/2 rounded-full"
                    style={{
                      width: "6px",
                      height: "6px",
                      backgroundColor: "#2e333d",
                      boxShadow: "inset 0 0 2px rgba(59,130,246,0.6)",
                    }}
                  />

                  {/* Screen Display (16:10 guaranteed ratio) */}
                  <div
                    className="relative w-full overflow-hidden rounded"
                    style={{ backgroundColor: "#0B1019" }}
                  >
                    {/* Aspect ratio spacer: 10 / 16 = 62.5% */}
                    <div className="w-full" style={{ paddingTop: "62.5%" }} />

                    <AnimatePresence initial={false} mode="sync">
                      <motion.img
                        key={current}
                        src={slides[current].image}
                        alt={slides[current].alt}
                        initial={{ opacity: reduceMotion ? 1 : 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.55 }}
                        draggable={false}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </AnimatePresence>

                    {/* Subtle dark gradient + slide caption badge */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-3 sm:p-4">
                      <span className="inline-block rounded-md border border-white/10 bg-black/50 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-sm sm:text-xs">
                        {slides[current].label}
                      </span>
                    </div>

                    {/* Screen Glass Reflection */}
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 45%)",
                      }}
                    />
                  </div>
                </div>

                {/* Laptop Hinge / Keyboard Lip */}
                <div
                  className="relative w-full rounded-t-sm"
                  style={{
                    height: "11px",
                    background:
                      "linear-gradient(180deg, #d1d5db 0%, #9ca3af 50%, #6b7280 100%)",
                  }}
                >
                  {/* Opening Notch */}
                  <div
                    className="absolute left-1/2 top-0 -translate-x-1/2 rounded-b-md"
                    style={{
                      width: "16%",
                      height: "5px",
                      backgroundColor: "#6b7280",
                    }}
                  />
                </div>

                {/* Bottom Chassis */}
                <div
                  className="mx-auto w-full rounded-b-full"
                  style={{
                    height: "8px",
                    background:
                      "linear-gradient(180deg, #717680 0%, #272a30 100%)",
                  }}
                />

                {/* Ground Shadow */}
                <div
                  className="mx-auto mt-1 rounded-full blur-md"
                  style={{
                    width: "84%",
                    height: "14px",
                    backgroundColor: "rgba(0, 0, 0, 0.7)",
                  }}
                />
              </div>

              {/* Next Button */}
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next image"
                className="absolute right-0 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-900/80 text-slate-300 backdrop-blur-md transition-all hover:border-blue-500/50 hover:bg-blue-500/20 hover:text-white sm:h-10 sm:w-10"
              >
                <ChevronRight size={20} strokeWidth={1.8} />
              </button>
            </div>

            {/* Slider Indicators */}
            <div className="mt-6 flex items-center justify-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setCurrent(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-pressed={current === index}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    current === index
                      ? "w-7 bg-blue-500 shadow-sm shadow-blue-500/50"
                      : "w-2 bg-slate-700 hover:bg-slate-500"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              className="sr-only focus:not-sr-only mx-auto mt-2 block text-xs text-slate-400"
            >
              {paused ? "Play slideshow" : "Pause slideshow"}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WebAnalyticsStrategy;
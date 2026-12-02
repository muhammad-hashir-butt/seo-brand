import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const testimonials = [
  {
    id: 1,
    quote:
      "RankApex has been beyond amazing. Their technical cleanup and local strategy doubled our organic leads in four months. Five stars is not enough for how transparent and responsive their team has been.",
    name: "Marcus Vance",
    company: "Summit Pool & Spa",
    initials: "MV",
    avatarBg: "bg-blue-600",
    photo:
      "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    id: 2,
    quote:
      "Our firm was struggling to compete online against larger national practices. Thanks to RankApex, our search visibility skyrocketed, and we now generate a steady stream of qualified organic consultations every week.",
    name: "David Kowalski",
    company: "Kowalski & Partners Law",
    initials: "DK",
    avatarBg: "bg-slate-700",
    photo:
      "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    id: 3,
    quote:
      "Working with RankApex was effortless from day one. As a growing clinic, we had no idea how to win local search or AI answers, and they turned our website into our #1 source of booked appointments.",
    name: "Hannah Morales",
    company: "ClearPath Dental Care",
    initials: "HM",
    avatarBg: "bg-blue-700",
    photo:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    id: 4,
    quote:
      "We worked with two agencies before RankApex and never saw real ROI. Within 90 days they fixed our Core Web Vitals, rebuilt our service pages, and pushed 18 buyer keywords into the top three.",
    name: "Trevor Brooks",
    company: "Atlas Home Services",
    initials: "TB",
    avatarBg: "bg-indigo-700",
    photo:
      "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    id: 5,
    quote:
      "Their reporting ties every phone call and form submission directly to the search query that brought it in. No fluff—just compounding organic pipeline growth month after month.",
    name: "Rachel Lin",
    company: "Northstar B2B Software",
    initials: "RL",
    avatarBg: "bg-blue-800",
    photo:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
];

const Avatar = ({ photo, initials, name, avatarBg }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !photo) {
    return (
      <div
        className={`w-10 h-10 rounded-full ${avatarBg} text-white text-xs font-semibold flex items-center justify-center shrink-0 border border-white/15`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={photo}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-10 h-10 rounded-full object-cover shrink-0 border border-white/15 bg-slate-800"
    />
  );
};

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(3);

  // Adjust max slide index based on screen width
  useEffect(() => {
    const updateMaxIndex = () => {
      if (window.innerWidth < 640) {
        setMaxIndex(5);
      } else if (window.innerWidth < 1024) {
        setMaxIndex(4);
      } else {
        setMaxIndex(3);
      }
    };

    updateMaxIndex();
    window.addEventListener("resize", updateMaxIndex);
    return () => window.removeEventListener("resize", updateMaxIndex);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#04060B] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header Row with Left Title & Right Navigation Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="max-w-xl"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-500">
              TESTIMONIALS
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight tracking-tight">
              Trusted by hundreds of businesses to scale quickly
            </h2>
          </motion.div>

          {/* Previous / Next Circular Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="flex items-center gap-3 shrink-0"
          >
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous testimonial"
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
                currentIndex === 0
                  ? "bg-slate-900/50 border-white/5 text-slate-600 cursor-not-allowed"
                  : "bg-slate-900 hover:bg-blue-600 border-white/15 hover:border-blue-500 text-white"
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              aria-label="Next testimonial"
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
                currentIndex >= maxIndex
                  ? "bg-slate-900/50 border-white/5 text-slate-600 cursor-not-allowed"
                  : "bg-slate-900 hover:bg-blue-600 border-white/15 hover:border-blue-500 text-white"
              }`}
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Framer Motion Controlled Carousel Viewport */}
        <div style={{ overflow: "hidden", width: "100%" }}>
          <motion.div
            animate={{ x: -(currentIndex * 365) }}
            transition={{ duration: 0.45, ease: smoothEase }}
            style={{ display: "flex", gap: "20px" }}
          >
            {testimonials.map((item) => (
              <div
                key={item.id}
                style={{ flex: "0 0 345px", minHeight: "340px" }}
                className="rounded-2xl bg-slate-950 border border-white/10 hover:border-blue-500/40 p-7 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  {/* Five Blue Stars */}
                  <div className="flex items-center gap-1 mb-5">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-blue-500 text-blue-500"
                      />
                    ))}
                  </div>

                  {/* Review Quote */}
                  <p className="text-sm text-slate-200 leading-relaxed whitespace-normal">
                    {item.quote}
                  </p>
                </div>

                {/* Client Profile */}
                <div className="pt-6 mt-4 flex items-center gap-3.5">
                  <Avatar
                    photo={item.photo}
                    initials={item.initials}
                    name={item.name}
                    avatarBg={item.avatarBg}
                  />
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-white truncate">
                      {item.name}
                    </h4>
                    <p className="text-xs text-slate-400 truncate">
                      {item.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Final Blue Textured Summary Card */}
            <div
              style={{
                flex: "0 0 320px",
                minHeight: "340px",
                background:
                  "linear-gradient(145deg, #1E3A8A 0%, #0B4FE3 60%, #172554 100%)",
              }}
              className="relative rounded-2xl overflow-hidden border border-white/15 p-7 flex flex-col justify-center"
            >
              <div className="relative z-10 space-y-2">
                <div className="text-5xl font-bold text-white tracking-tight">
                  150+
                </div>
                <p className="text-base font-medium text-blue-100">
                  Five-star reviews
                </p>
                <div className="pt-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-200 transition-colors group"
                  >
                    <span>See all reviews</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
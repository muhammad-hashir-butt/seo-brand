
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 1, 1];

const testimonials = [
  {
    id: 1,
    quote:
      "The SEO team has been beyond amazing. Their technical cleanup and local strategy doubled our organic leads in four months. Five stars is not enough for how transparent and responsive the team has been.",
    name: "Marcus Vance",
    company: "Summit Pool & Spa",
    initials: "MV",
    avatarBg: "bg-[#A3F7D2]",
    photo:
      "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    id: 2,
    quote:
      "Our firm was struggling to compete online against larger national practices. Thanks to the team's SEO strategy, our search visibility improved, and we now generate a steady stream of qualified organic consultations every week.",
    name: "David Kowalski",
    company: "Kowalski & Partners Law",
    initials: "DK",
    avatarBg: "bg-[#A3F7D2]",
    photo:
      "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    id: 3,
    quote:
      "Working with this SEO team was effortless from day one. As a growing clinic, we had no idea how to improve local search visibility or AI search presence, and their team helped us strengthen our website as a source of appointment enquiries.",
    name: "Hannah Morales",
    company: "ClearPath Dental Care",
    initials: "HM",
    avatarBg: "bg-[#A3F7D2]",
    photo:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    id: 4,
    quote:
      "We worked with two agencies before finding the right SEO partner and never saw meaningful progress. Within 90 days, the team addressed our Core Web Vitals, rebuilt our service pages, and improved the visibility of our targeted buyer keywords.",
    name: "Trevor Brooks",
    company: "Atlas Home Services",
    initials: "TB",
    avatarBg: "bg-[#A3F7D2]",
    photo:
      "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    id: 5,
    quote:
      "The reporting connects our phone calls and form submissions with the search queries that bring visitors to our website. No unnecessary complexity—just clear insights into our organic performance and opportunities for continued growth.",
    name: "Rachel Lin",
    company: "Northstar B2B Software",
    initials: "RL",
    avatarBg: "bg-[#A3F7D2]",
    photo:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
];

const Avatar = ({ photo, initials, name, avatarBg }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !photo) {
    return (
      <div
        className={`w-10 h-10 rounded-full ${avatarBg} text-[#151515] text-sm font-semibold flex items-center justify-center shrink-0 border border-[#e5e5e5]`}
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
      className="w-10 h-10 rounded-full object-cover shrink-0 border border-[#e5e5e5] bg-[#f5f5f5]"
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
      className="relative overflow-hidden bg-white py-20 lg:py-28 border-t border-[#e5e5e5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="max-w-xl"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-[#555555]">
              TESTIMONIALS
            </p>

            {/* Premium Serif Main Heading */}
            <h2 className="mt-3 font-serif text-[40px] sm:text-[50px] lg:text-[62px] font-normal text-[#151515] leading-[1.12] tracking-[-0.035em]">
              Trusted by businesses to strengthen their online presence and grow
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
                  ? "bg-[#f5f5f5] border-[#e5e5e5] text-[#bbbbbb] cursor-not-allowed"
                  : "bg-white hover:bg-[#A3F7D2] border-[#e5e5e5] hover:border-[#A3F7D2] text-[#151515]"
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
                  ? "bg-[#f5f5f5] border-[#e5e5e5] text-[#bbbbbb] cursor-not-allowed"
                  : "bg-white hover:bg-[#A3F7D2] border-[#e5e5e5] hover:border-[#A3F7D2] text-[#151515]"
              }`}
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

        </div>

        {/* Framer Motion Controlled Carousel */}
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
                className="rounded-2xl bg-white border border-[#e5e5e5] hover:border-[#A3F7D2] hover:shadow-[0_12px_35px_rgba(0,0,0,0.06)] p-7 flex flex-col justify-between transition-all duration-200"
              >

                <div>

                  {/* Five Mint Green Stars */}
                  <div className="flex items-center gap-1 mb-5">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#A3F7D2] text-[#A3F7D2]"
                      />
                    ))}
                  </div>

                  {/* Review Quote */}
                  <p className="text-base sm:text-[17px] text-[#555555] leading-[1.85] whitespace-normal">
                    {item.quote}
                  </p>

                </div>

                {/* Client Profile */}
                <div className="pt-6 mt-4 flex items-center gap-3.5 border-t border-[#e5e5e5]">

                  <Avatar
                    photo={item.photo}
                    initials={item.initials}
                    name={item.name}
                    avatarBg={item.avatarBg}
                  />

                  <div className="min-w-0">
                    <h4 className="font-serif text-lg sm:text-xl font-medium text-[#151515] truncate">
                      {item.name}
                    </h4>

                    <p className="text-sm text-[#777777] truncate">
                      {item.company}
                    </p>
                  </div>

                </div>

              </div>
            ))}

            {/* Final Black & Mint Green Summary Card */}
            <div
              style={{
                flex: "0 0 320px",
                minHeight: "340px",
                background:
                  "linear-gradient(145deg, #151515 0%, #242424 60%, #101010 100%)",
              }}
              className="relative rounded-2xl overflow-hidden border border-[#333333] p-7 flex flex-col justify-center"
            >

              {/* Subtle Mint Green Accent */}
              <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#A3F7D2]/10 blur-3xl" />

              <div className="relative z-10 space-y-2">

                {/* Premium Serif Counter */}
                <div className="font-serif text-6xl font-normal text-[#A3F7D2] tracking-tight">
                  150+
                </div>

                <p className="font-serif text-xl font-medium text-white">
                  Five-star reviews
                </p>

                <div className="flex items-center gap-1 pt-2">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#A3F7D2] text-[#A3F7D2]"
                    />
                  ))}
                </div>

                <div className="pt-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-base font-semibold text-[#A3F7D2] hover:text-white transition-colors group"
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

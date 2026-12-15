
import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "framer-motion";
import { ChevronDown, Phone, Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Our Work", href: "/our-work" },
  {
    name: "Services",
    href: "#",
    dropdown: [
      {
        label: "WordPress Website Support & Maintenance",
        href: "/services/wordpress-support",
      },
      {
        label: "Search Engine Optimization",
        href: "/services/seo",
      },
      {
        label: "AI SEO Services",
        href: "/services/ai-seo",
      },
      {
        label: "Generative Engine Optimization (GEO)",
        href: "/services/generative-engine-optimization",
      },
      {
        label: "Answer Engine Optimization (AEO)",
        href: "/services/answer-engine-optimization",
      },
      {
        label: "Local SEO",
        href: "/services/local-seo",
      },
      {
        label: "Technical SEO",
        href: "/services/technical-seo",
      },
      {
        label: "Web Analytics Services",
        href: "/services/web-analytics",
      },
      {
        label: "Content Writing",
        href: "/services/content-writing",
      },
      {
        label: "Google Ads & PPC Management",
        href: "/services/google-ads",
      },
      {
        label: "Web Hosting",
        href: "/services/web-hosting",
      },
    ],
  },

  // NEW MARKET PAGE LINKS
  {
    name: "Markets",
    href: "#",
    dropdown: [
      {
        label: "SaaS & Tech Startups",
        href: "/markets/saas-tech",
      },
      {
        label: "eCommerce & Online Stores",
        href: "/markets/ecommerce",
      },
      {
        label: "Healthcare & Medical",
        href: "/markets/healthcare",
      },
      {
        label: "Law Firms & Legal",
        href: "/markets/legal",
      },
      {
        label: "Real Estate Agencies",
        href: "/markets/real-estate",
      },
      {
        label: "Home Services & Contractors",
        href: "/markets/home-services",
      },
      {
        label: "Finance & Accounting",
        href: "/markets/finance",
      },
      {
        label: "B2B & Enterprise",
        href: "/markets/b2b-enterprise",
      },
    ],
  },

  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
];

const smoothEase = [0.22, 1, 0.36, 1];

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () =>
      setScrolled(window.scrollY > 24);

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", onScroll);
  }, []);

  // NAVIGATION HANDLER
  const handleNavClick = (e, href) => {
    e.preventDefault();

    setMobileOpen(false);
    setActiveDropdown(null);

    if (href.startsWith("/")) {
      navigate(href);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    if (href === "#contact") {
      document.querySelector("#contact")?.scrollIntoView({
        behavior: "smooth",
      });

      return;
    }

    if (href.startsWith("#")) {
      if (location.pathname !== "/") {
        navigate("/");

        setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({
            behavior: "smooth",
          });
        }, 140);
      } else {
        document.querySelector(href)?.scrollIntoView({
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.5,
        ease: smoothEase,
      }}
      style={{
        fontFamily: 'Georgia, "Times New Roman", serif',
      }}
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 backdrop-blur-md ${
        scrolled
          ? "bg-white border-black/10 shadow-[0_10px_35px_rgba(0,0,0,0.08)]"
          : "bg-white border-black/10"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled ? "h-[64px]" : "h-[74px]"
          }`}
        >

          {/* WEBSITE BRAND */}
          <motion.a
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            whileHover={{ x: 2 }}
            transition={{ duration: 0.2 }}
            className="flex items-baseline gap-1.5 shrink-0 cursor-pointer"
          >
            <span className="text-2xl font-normal tracking-tight text-[#151515]">
              SEO &amp; Growth
            </span>

            <motion.span
              animate={{
                scale: [1, 1.35, 1],
              }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-1.5 h-1.5 rounded-full bg-[#151515] inline-block"
            />
          </motion.a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center h-full">

            {navItems.map((item) => {
              const isRouteActive =
                (item.href === "/" &&
                  location.pathname === "/") ||

                (item.href === "/our-work" &&
                  location.pathname === "/our-work") ||

                (item.href === "/about" &&
                  location.pathname === "/about") ||

                (item.href === "/blog" &&
                  location.pathname === "/blog") ||

                (item.name === "Services" &&
                  location.pathname.startsWith("/services")) ||

                (item.name === "Markets" &&
                  location.pathname.startsWith("/markets"));

              const isActive =
                hoveredItem === item.name ||
                activeDropdown === item.name ||
                isRouteActive;

              return (
                <div
                  key={item.name}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => {
                    setHoveredItem(item.name);

                    if (item.dropdown) {
                      setActiveDropdown(item.name);
                    }
                  }}
                  onMouseLeave={() => {
                    setHoveredItem(null);
                    setActiveDropdown(null);
                  }}
                >

                  {/* NAVIGATION LINK */}
                  <a
                    href={item.href}
                    onClick={(e) =>
                      handleNavClick(e, item.href)
                    }
                    className={`relative h-full flex items-center gap-1.5 px-5 text-[16px] font-normal transition-colors duration-200 ${
                      isActive
                        ? "text-[#151515]"
                        : "text-[#454545] hover:text-[#151515]"
                    }`}
                  >

                    {/* ACTIVE UNDERLINE */}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#151515] z-10"
                      />
                    )}

                    <span className="relative z-10">
                      {item.name}
                    </span>

                    {item.dropdown && (
                      <ChevronDown
                        className={`relative z-10 w-3.5 h-3.5 transition-transform duration-200 ${
                          activeDropdown === item.name
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    )}
                  </a>

                  {/* DESKTOP DROPDOWN */}
                  <AnimatePresence>
                    {item.dropdown &&
                      activeDropdown === item.name && (
                        <motion.div
                          initial={{
                            opacity: 0,
                            y: -8,
                            scaleY: 0.92,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            scaleY: 1,
                          }}
                          exit={{
                            opacity: 0,
                            y: -6,
                            scaleY: 0.94,
                          }}
                          transition={{
                            duration: 0.2,
                            ease: smoothEase,
                          }}
                          style={{
                            transformOrigin: "top",
                          }}
                          className="absolute left-0 top-full w-72 z-50"
                        >
                          <div className="bg-white border border-t-0 border-black/10 shadow-[0_20px_45px_rgba(0,0,0,0.10)] divide-y divide-black/5 overflow-hidden rounded-b-xl">

                            {item.dropdown.map(
                              (subItem, idx) => (
                                <motion.a
                                  key={subItem.label}
                                  href={subItem.href}
                                  onClick={(e) =>
                                    handleNavClick(
                                      e,
                                      subItem.href
                                    )
                                  }
                                  initial={{
                                    opacity: 0,
                                    x: -10,
                                  }}
                                  animate={{
                                    opacity: 1,
                                    x: 0,
                                  }}
                                  transition={{
                                    duration: 0.2,
                                    delay: idx * 0.025,
                                    ease: smoothEase,
                                  }}
                                  className="block px-4 py-3 text-[15px] font-normal text-[#151515] hover:bg-[#A3F7D2]/30 hover:text-black hover:pl-5 transition-all duration-150"
                                >
                                  {subItem.label}
                                </motion.a>
                              )
                            )}

                          </div>
                        </motion.div>
                      )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* DESKTOP CONTACT AREA */}
          <div className="hidden lg:flex items-center gap-6 shrink-0">

            <motion.a
              href="tel:+17737898636"
              whileHover="hover"
              className="flex items-center gap-2 text-[14px] font-medium text-[#151515] hover:text-[#555555] transition-colors"
            >
              <motion.span
                variants={{
                  hover: {
                    rotate: [
                      0, -14, 14, -10, 10, 0,
                    ],
                    transition: {
                      duration: 0.45,
                    },
                  },
                }}
                className="inline-flex"
              >
                <Phone className="w-4 h-4 text-[#151515]" />
              </motion.span>

              <span>773-789-8636</span>
            </motion.a>

            {/* CONTACT BUTTON */}
            <motion.a
              href="/contact"
              onClick={(e) =>
                handleNavClick(e, "/contact")
              }
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 rounded-xl bg-[#A3F7D2] text-[#151515] hover:bg-[#82E8BC] font-mono font-semibold text-[14px] uppercase transition-colors duration-200"
            >
              Contact
            </motion.a>

          </div>

          {/* MOBILE MENU TOGGLE */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-md bg-[#A3F7D2] text-[#151515] border border-[#A3F7D2] hover:border-[#82E8BC] hover:bg-[#82E8BC] transition-colors duration-200"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

        </div>

        {/* MOBILE NAVIGATION */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{
                height: 0,
                opacity: 0,
              }}
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: 0.25,
                ease: smoothEase,
              }}
              className="lg:hidden overflow-hidden border-t border-black/10 bg-white"
            >
              <div className="py-4 space-y-1.5">

                {navItems.map((item) => (
                  <div key={item.name}>

                    {item.dropdown ? (
                      <div>

                        {/* MOBILE SUBMENU BUTTON */}
                        <button
                          type="button"
                          onClick={() =>
                            setMobileSubmenu(
                              mobileSubmenu === item.name
                                ? null
                                : item.name
                            )
                          }
                          className="w-full flex items-center justify-between px-3 py-2.5 text-[#151515] font-normal hover:bg-[#A3F7D2]/30 rounded-md transition-colors"
                        >
                          <span>{item.name}</span>

                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              mobileSubmenu === item.name
                                ? "rotate-180"
                                : ""
                            }`}
                          />
                        </button>

                        {/* MOBILE DROPDOWN */}
                        <AnimatePresence>
                          {mobileSubmenu === item.name && (
                            <motion.div
                              initial={{
                                height: 0,
                                opacity: 0,
                              }}
                              animate={{
                                height: "auto",
                                opacity: 1,
                              }}
                              exit={{
                                height: 0,
                                opacity: 0,
                              }}
                              transition={{
                                duration: 0.25,
                                ease: smoothEase,
                              }}
                              className="overflow-hidden pl-4 mt-1 space-y-1 border-l border-black/10 ml-3"
                            >

                              {item.dropdown.map((sub) => (
                                <a
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={(e) =>
                                    handleNavClick(
                                      e,
                                      sub.href
                                    )
                                  }
                                  className="block px-3 py-2 text-[15px] text-[#151515] hover:text-black hover:bg-[#A3F7D2]/30 rounded-md transition-colors"
                                >
                                  {sub.label}
                                </a>
                              ))}

                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) =>
                          handleNavClick(e, item.href)
                        }
                        className="block px-3 py-2.5 text-[#151515] font-normal hover:bg-[#A3F7D2]/30 rounded-md transition-colors"
                      >
                        {item.name}
                      </a>
                    )}

                  </div>
                ))}

                {/* MOBILE CONTACT AREA */}
                <div className="pt-3 mt-2 border-t border-black/10 flex flex-col gap-3">

                  <a
                    href="tel:+17737898636"
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-[#151515]"
                  >
                    <Phone className="w-4 h-4" />

                    773-789-8636
                  </a>

                  {/* MOBILE CONTACT BUTTON */}
                  <a
                    href="/contact"
                    onClick={(e) =>
                      handleNavClick(e, "/contact")
                    }
                    className="w-full text-center py-2.5 rounded-xl bg-[#A3F7D2] text-[#151515] hover:bg-[#82E8BC] font-mono font-semibold text-sm uppercase transition-colors duration-200"
                  >
                    Contact
                  </a>

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* SCROLL PROGRESS BAR */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: "left",
        }}
        className="h-[2px] w-full bg-[#151515]"
      />

    </motion.header>
  );
};

export default Navbar;

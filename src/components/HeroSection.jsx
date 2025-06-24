import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const scrollPosition = useRef(0);

  // Background images
  const backgroundImages = [
    "/images/hero.png",
    "/images/wholesales.png",
    "/images/Bridal.png",
    "/images/refer.png",
  ];

  const mobileBackgroundImages = [
    "/images/main_banner1.png",
    "/images/main_banner2.1.png",
    "/images/main_banner3.png",
    "/images/main_banner4.png",
  ];

  const categories = [
    {
      id: "kalanjali-sarees",
      text: "Kalanjali Sarees",
      path: "/categories#kalanjali-sarees",
    },
    {
      id: "brocade-sarees",
      text: "Brocade Sarees",
      path: "/categories#brocade-sarees",
    },
    {
      id: "skirt-sarees",
      text: "Skirt Sarees",
      path: "/categories#skirt-sarees",
    },
    {
      id: "kadiyalu-sarees",
      text: "Kadiyalu Sarees",
      path: "/categories#kadiyalu-sarees",
    },
    {
      id: "soft-silk-sarees",
      text: "Soft Silk Sarees",
      path: "/categories#soft-silk-sarees",
    },
    {
      id: "line-butta-sarees",
      text: "Line Butta Sarees",
      path: "/categories#line-butta-sarees",
    },
    {
      id: "half-mix-sarees",
      text: "Half Mix Sarees",
      path: "/categories#half-mix-sarees",
    },
    {
      id: "full-mix-sarees",
      text: "Full Mix Sarees",
      path: "/categories#full-mix-sarees",
    },
    {
      id: "plain-butta-sarees",
      text: "Plain Butta Sarees",
      path: "/categories#plain-butta-sarees",
    },
    {
      id: "pure-silk-sarees",
      text: "Pure Silk Sarees",
      path: "/categories#pure-silk-sarees",
    },
  ];

  const mobileScrollRef = useRef(null);
  const desktopScrollRef = useRef(null);
  const animationRef = useRef(null);
  const bgIntervalRef = useRef(null);

  // Check for mobile view
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Background image carousel effect
  useEffect(() => {
    bgIntervalRef.current = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);

    return () => {
      if (bgIntervalRef.current) {
        clearInterval(bgIntervalRef.current);
      }
    };
  }, [backgroundImages.length]);

  // Auto-scroll effect for categories
  useEffect(() => {
    const scrollContainer = isMobile
      ? mobileScrollRef.current
      : desktopScrollRef.current;
    if (!scrollContainer) return;

    const containerWidth = scrollContainer.scrollWidth / 2;
    const scrollSpeed = isMobile ? 1 : 1.5;

    const scroll = () => {
      if (paused) {
        return;
      }

      scrollPosition.current += scrollSpeed;

      if (scrollPosition.current >= containerWidth) {
        scrollPosition.current = 0;
        scrollContainer.scrollLeft = 0;
      }

      scrollContainer.scrollLeft = scrollPosition.current;
      animationRef.current = requestAnimationFrame(scroll);
    };

    if (scrollPosition.current === 0) {
      scrollContainer.scrollLeft = 0;
    }

    animationRef.current = requestAnimationFrame(scroll);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [paused, isMobile]);

  // Handle indicator click
  const handleIndicatorClick = (index) => {
    // Change background image
    setCurrentBgIndex(index);

    // Scroll categories to corresponding position
    const scrollContainer = isMobile
      ? mobileScrollRef.current
      : desktopScrollRef.current;
    if (scrollContainer) {
      const itemWidth = scrollContainer.scrollWidth / (categories.length * 2);
      const targetPosition = index * (categories.length / 4) * itemWidth;

      // Temporarily pause auto-scroll
      setPaused(true);
      scrollPosition.current = targetPosition;
      scrollContainer.scrollLeft = targetPosition;

      // Reset the background carousel timer
      if (bgIntervalRef.current) {
        clearInterval(bgIntervalRef.current);
      }
      bgIntervalRef.current = setInterval(() => {
        setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length);
      }, 5000);

      // Resume auto-scroll after a delay
      setTimeout(() => {
        setPaused(false);
      }, 3000);
    }
  };

  // Handle navigation arrows
  const handlePrev = () => {
    setCurrentBgIndex((prev) =>
      prev === 0 ? backgroundImages.length - 1 : prev - 1
    );
    resetTimer();
  };

  const handleNext = () => {
    setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length);
    resetTimer();
  };

  const resetTimer = () => {
    if (bgIntervalRef.current) {
      clearInterval(bgIntervalRef.current);
    }
    bgIntervalRef.current = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
  };

  return (
    <section
      className="relative w-full"
      style={{ height: isMobile ? "85vh" : "90vh", minHeight: "300px" }}
    >
      {/* Background Carousel */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {(isMobile ? mobileBackgroundImages : backgroundImages).map(
          (image, index) => (
            <div
              key={index}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
                index === currentBgIndex ? "opacity-100" : "opacity-0"
              }`}
              style={{
                backgroundImage: `url('${image}')`,
                backgroundPosition: "center center",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            />
          )
        )}
      </div>

      {/* Gradient overlay */}
      <div
        className={`absolute inset-0 ${
          isMobile
            ? "bg-gradient-to-t from-black/70 via-black/50 to-black/30"
            : "bg-gradient-to-t from-black/60 via-black/40 to-black/10"
        }`}
      ></div>

      {/* Navigation Arrows */}
      {!isMobile && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
            aria-label="Previous banner"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
            aria-label="Next banner"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </>
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full px-6 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Empty space to push content to bottom */}
        <div className="flex-grow"></div>

        {/* Indicators at the top */}
        <div className="pb-5 flex justify-center">
          <div className="flex space-x-3">
            {[0, 1, 2, 3].map((index) => (
              <button
                key={`indicator-${index}`}
                onClick={() => handleIndicatorClick(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentBgIndex
                    ? "bg-white"
                    : "bg-white/50 hover:bg-white/70"
                }`}
                aria-label={`Show banner ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Bottom section with button and categories */}
        <div className="pb-6 lg:pb-3 w-full">
          {/* Explore Collections Button */}
          <div className="w-full flex justify-center mb-5 lg:mt-5">
            <Link
              to="/categories"
              className="inline-flex items-center justify-center bg-transparent border-2 border-white hover:border-[#D4AF37] text-white hover:text-[#D4AF37] px-6 py-3 sm:px-8 sm:py-3 rounded-full text-base sm:text-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-95"
            >
              Explore Collection
            </Link>
          </div>
          {/* Auto-scrolling Categories */}
          <div className=" pb-25 lg:pb-20 w-full">
            <div
              ref={desktopScrollRef}
              className="hidden lg:block overflow-x-hidden whitespace-nowrap hide-scrollbar py-2 w-full"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="inline-flex gap-4 w-max">
                {[...categories, ...categories].map((item, index) => (
                  <Link
                    key={`desktop-${item.id}-${index}`}
                    to={item.path}
                    className="inline-flex items-center bg-black/40 text-white px-6 py-3 rounded-full border border-white/30 hover:bg-black/60 transition-colors duration-200 text-base sm:text-lg backdrop-blur-sm"
                  >
                    <span>{item.text}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile Scrolling Categories */}
            <div
              ref={mobileScrollRef}
              className="lg:hidden overflow-x-hidden whitespace-nowrap hide-scrollbar py-2 w-full"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onTouchStart={() => setPaused(true)}
              onTouchEnd={() => setTimeout(() => setPaused(false), 1000)}
            >
              <div className="inline-flex gap-3 w-max">
                {[...categories, ...categories].map((item, index) => (
                  <Link
                    key={`mobile-${item.id}-${index}`}
                    to={item.path}
                    className="inline-flex items-center bg-black/40 text-white px-4 py-2 rounded-full border border-white/30 hover:bg-black/60 transition-colors duration-200 text-sm backdrop-blur-sm"
                  >
                    <span>{item.text}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator - only on desktop */}
        {!isMobile && (
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        )}
      </div>

      {/* CSS for scrollbar hiding */}
      <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;

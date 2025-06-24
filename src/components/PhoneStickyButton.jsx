import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaPhone } from "react-icons/fa";

const HeroSection = () => {
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const scrollPosition = useRef(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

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
  const heroSectionRef = useRef(null);
  const phoneNumber = "+919876543210"; // Replace with your actual phone number

  const handleCallClick = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  // Check for mobile view
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle scroll event
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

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

  // Handle touch events for mobile swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;

    const difference = touchStartX.current - touchEndX.current;
    
    // Only consider it a swipe if the difference is significant enough
    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        // Swipe left - next image
        handleNext();
      } else {
        // Swipe right - previous image
        handlePrev();
      }
    }

    // Reset touch positions
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  // Handle indicator click
  const handleIndicatorClick = (index) => {
    setCurrentBgIndex(index);
    const scrollContainer = isMobile
      ? mobileScrollRef.current
      : desktopScrollRef.current;
    if (scrollContainer) {
      const itemWidth = scrollContainer.scrollWidth / (categories.length * 2);
      const targetPosition = index * (categories.length / 4) * itemWidth;

      setPaused(true);
      scrollPosition.current = targetPosition;
      scrollContainer.scrollLeft = targetPosition;

      if (bgIntervalRef.current) {
        clearInterval(bgIntervalRef.current);
      }
      bgIntervalRef.current = setInterval(() => {
        setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length);
      }, 5000);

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
    <>
      <section
        className="relative w-full"
        style={{ height: isMobile ? "70vh" : "90vh", minHeight: "300px" }}
        ref={heroSectionRef}
        onTouchStart={isMobile ? handleTouchStart : null}
        onTouchMove={isMobile ? handleTouchMove : null}
        onTouchEnd={isMobile ? handleTouchEnd : null}
      >
        {/* Background Carousel - Using img tags for better control */}
        <div className="absolute inset-0 w-full h-full overflow-hidden bg-black">
          {(isMobile ? mobileBackgroundImages : backgroundImages).map(
            (image, index) => (
              <img
                key={index}
                src={image}
                alt=""
                className={`absolute h-full w-full transition-opacity duration-1000 ${
                  index === currentBgIndex ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  objectFit: isMobile ? "contain" : "cover",
                  objectPosition: "center center",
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
            <div className="pb-2 lg:pb-20 w-full">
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

          {/* Phone Button - Replaces the scroll indicator */}
          {!isMobile && (
            <div className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 transition-all duration-300 ${scrolled ? 'fixed bottom-6 right-6 left-auto translate-x-0' : ''}`}>
              <div className="relative group">
                <div 
                  className="bg-[#D4AF37] text-white rounded-full p-3 shadow-lg hover:bg-[#D4AF37]/90 transition-all cursor-pointer flex items-center justify-center"
                  onClick={handleCallClick}
                >
                  <FaPhone size={20} />
                </div>
                <div className="absolute right-full top-1/2 transform -translate-y-1/2 mr-3 px-3 py-1 bg-[#D4AF37] text-white text-sm rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  Call Us
                  <div className="absolute left-full top-1/2 w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-4 border-l-[#D4AF37] transform -translate-y-1/2"></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Mobile-only phone button below hero section */}
      {isMobile && (
        <div className="w-full flex flex-col items-center pt-6 pb-6 bg-white relative overflow-hidden">
          <div className="relative group">
            <div 
              className="bg-[#D4AF37] text-white rounded-full p-4 shadow-lg hover:bg-[#D4AF37]/90 transition-all cursor-pointer flex items-center justify-center"
              onClick={handleCallClick}
            >
              <FaPhone size={24} />
            </div>
            <div className="absolute right-full top-1/2 transform -translate-y-1/2 mr-3 px-3 py-1 bg-[#D4AF37] text-white text-sm rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              Call Us
              <div className="absolute left-full top-1/2 w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-4 border-l-[#D4AF37] transform -translate-y-1/2"></div>
            </div>
          </div>
        </div>
      )}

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
    </>
  );
};

export default HeroSection;
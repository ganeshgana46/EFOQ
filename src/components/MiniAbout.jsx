import React from "react";
import { Link } from "react-router-dom";

const MiniAbout = () => {
  return (
    <div className="py-8 sm:py-12 bg-[#F9F5ED]">
      {" "}
      {/* Changed background color */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Card container with shadow and rounded corners */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {" "}
          {/* Card styling */}
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 p-6 sm:p-8">
            {" "}
            {/* Added padding */}
            {/* Image section */}
            <div className="w-full max-w-[280px] mx-auto md:w-2/5 lg:w-1/3 md:max-w-none">
              <div className="relative rounded-lg overflow-hidden aspect-[3/4] shadow-md">
                <img
                  src="/images/About-img1.jpg"
                  alt="Master weaver showcasing saree"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>
            {/* Content section */}
            <div className="w-full md:w-3/5 lg:w-2/3">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#3A2E32] mb-3 sm:mb-4 font-playfair">
                Computer Powerloom Sarees, Crafted with care and Precision
              </h2>
              <p className="text-[#5A4A3A] mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed">
                We collaborate closely with skilled weavers and use advanced
                computer powerloom technology to deliver high-quality,
                affordable sarees. Each saree combines traditional designs with
                modern automated weaving — offering you the perfect blend of
                style, durability, and value
              </p>
              <Link
                to="/about"
                className="inline-flex items-center px-5 py-1.5 sm:px-6 sm:py-2 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white rounded-full transition-colors duration-300 text-sm sm:text-base"
              >
                About Us
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4 ml-1.5 sm:ml-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiniAbout;

import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#ffffff] text-[#5A4A3A] pt-16 pb-10 border-t border-[#E6D3A3]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-5">
              <div className="w-14 h-14 rounded-full overflow-hidden mr-4 shadow-sm bg-[#F0D9A8] flex items-center justify-center">
                <img
                  src="/images/logo4.png"
                  alt="EFOQ Logo"
                  className="w-14 h-16 object-contain"
                />
              </div>

              <span className="text-xl md:text-2xl font-bold text-[#C4A45E] font-cormorant tracking-wider">
                EFOQ
              </span>
            </div>

            <p className="text-[#5A4A3A] text-base md:text-lg leading-relaxed max-w-md">
              Celebrating India's rich computer powerloom heritage with quality
              craftsmanship since 2005.
            </p>
          </div>

          {/* Quick Links */}
          <div className="pr-6">
            <h3 className="text-lg md:text-xl font-bold text-[#C4A45E] mb-6 font-cormorant tracking-wider">
              QUICK LINKS
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/"
                className="text-[#5A4A3A] hover:text-[#C4A45E] transition-colors text-base md:text-lg"
              >
                Home
              </Link>
              <Link
                to="/categories"
                className="text-[#5A4A3A] hover:text-[#C4A45E] transition-colors text-base md:text-lg"
              >
                Categories
              </Link>

              <Link
                to="/about"
                className="text-[#5A4A3A] hover:text-[#C4A45E] transition-colors text-base md:text-lg"
              >
                About
              </Link>
              <Link
                to="/wholesale"
                className="text-[#5A4A3A] hover:text-[#C4A45E] transition-colors text-base md:text-lg"
              >
                Wholesale Hub
              </Link>
              <Link
                to="/contact"
                className="text-[#5A4A3A] hover:text-[#C4A45E] transition-colors text-base md:text-lg"
              >
                Contact
              </Link>
              <Link
                to="/returns"
                className="text-[#5A4A3A] hover:text-[#C4A45E] transition-colors text-base md:text-lg"
              >
                Returns Policy
              </Link>
            </div>
          </div>
          {/* Social Media */}
          <div>
            <h3 className="text-lg md:text-xl font-bold text-[#C4A45E] mb-6 font-cormorant tracking-wider">
              CONNECT
            </h3>
            <div className="flex space-x-5">
              {/* Instagram */}
              <a
                href="#"
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white hover:bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md group"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 md:w-6 md:h-6"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id="igGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#F58529" />
                      <stop offset="50%" stopColor="#DD2A7B" />
                      <stop offset="75%" stopColor="#8134AF" />
                      <stop offset="100%" stopColor="#515BD4" />
                    </linearGradient>
                  </defs>
                  <path
                    className="fill-[url(#igGradient)] group-hover:fill-white"
                    d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm8.75 2.25a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V6.5a.75.75 0 0 1 .75-.75Zm-4 1.25a5 5 0 1 1 0 10a5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7Z"
                  />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="#"
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white hover:bg-[#4267B2] flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md group"
              >
                <svg
                  className="w-5 h-5 md:w-6 md:h-6 text-[#4267B2] group-hover:text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22.675 0h-21.35C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24h-1.918c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
                </svg>
              </a>
              {/* WhatsApp */}
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white hover:bg-[#25D366] flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md group"
              >
                <svg
                  className="w-5 h-5 md:w-6 md:h-6 text-[#25D366] group-hover:text-white"
                  fill="currentColor"
                  viewBox="0 0 32 32"
                >
                  <path d="M16.004 3C9.373 3 3.998 8.373 3.998 15.005c0 2.64.875 5.08 2.348 7.064L4 29l7.121-2.293A11.974 11.974 0 0016.003 27c6.631 0 12.004-5.373 12.004-12S22.635 3 16.004 3zm0 21.928a9.93 9.93 0 01-5.103-1.403l-.365-.216-4.211 1.356 1.391-4.107-.238-.377a9.919 9.919 0 01-1.59-5.176c0-5.495 4.469-9.963 9.963-9.963s9.963 4.468 9.963 9.963-4.468 9.963-9.963 9.963zm5.612-7.305c-.308-.154-1.82-.896-2.103-.998-.281-.103-.486-.154-.69.155-.205.309-.79.998-.968 1.203-.178.205-.356.231-.664.077-.308-.154-1.3-.478-2.478-1.524-.916-.816-1.534-1.825-1.714-2.134-.178-.309-.02-.475.134-.63.138-.138.308-.357.462-.536.154-.178.205-.309.308-.514.103-.205.051-.385-.026-.536-.077-.154-.69-1.663-.948-2.277-.248-.59-.5-.51-.69-.519-.178-.008-.385-.01-.59-.01-.205 0-.536.077-.817.385-.281.309-1.075 1.05-1.075 2.558s1.099 2.965 1.251 3.171c.154.205 2.158 3.3 5.227 4.63.73.314 1.3.501 1.744.641.733.233 1.4.2 1.925.121.587-.088 1.82-.743 2.08-1.463.257-.72.257-1.337.18-1.463-.077-.128-.282-.205-.59-.358z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#E6D3A3] pt-8 flex flex-col md:flex-row justify-center md:justify-between items-center">
          <p className="text-[#5A4A3A] mb-4 md:mb-0 text-center w-full md:w-auto text-base md:text-lg">
            © {new Date().getFullYear()} EFOQ. All rights reserved.
          </p>
          <div className="flex space-x-6">
            {/* Uncomment and use these links if needed */}
            {/* <Link to="/terms" className="text-[#5A4A3A] hover:text-[#C4A45E] transition-colors text-base md:text-lg">Terms</Link>
            <Link to="/shipping" className="text-[#5A4A3A] hover:text-[#C4A45E] transition-colors text-base md:text-lg">Shipping</Link>
            <Link to="/returns" className="text-[#5A4A3A] hover:text-[#C4A45E] transition-colors text-base md:text-lg">Returns</Link> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

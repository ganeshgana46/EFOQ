import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  // Fetch user info from backend
  useEffect(() => {
    fetch('http://localhost:5000/api/user', {
      credentials: 'include',
    })
      .then(res => {
        if (res.ok) return res.json();
        throw new Error('Not logged in');
      })
      .then(data => setUser(data))
      .catch(() => setUser(null));
  }, []);

  // Logout handler
  const handleLogout = () => {
    fetch('http://localhost:5000/logout', {
      credentials: 'include',
    })
      .then(() => {
        setUser(null);
        window.location.href = '/';
      });
  };

  // Disable body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  // Detect click outside the menu and button
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24 items-center">
          {/* Mobile Menu Button - Left aligned */}
          <div className="md:hidden" ref={buttonRef}>
            <button
              className="text-gray-700 focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Logo with EFOQ text */}
          <div className="flex items-center md:mr-auto">
            <Link to="/" className="flex items-center relative">
              <div className="w-[70px] h-[70px] rounded-full overflow-hidden drop-shadow-[0_0_60px_rgba(212,175,55,0.9)]">
                <img
                  src="/images/logo4.png"
                  alt="EFOQ Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="ml-3 -translate-x-2 text-2xl sm:text-3xl font-playfair tracking-wide uppercase font-extrabold bg-gradient-to-r from-[#D4AF37] to-[#bfa14e] text-transparent bg-clip-text">
                EFOQ
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10 mx-auto">
            <Link to="/" className="text-gray-700 hover:text-[#D4AF37] transition-colors duration-300">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-[#D4AF37] transition-colors duration-300">About Us</Link>
            <Link to="/categories" className="text-gray-700 hover:text-[#D4AF37] transition-colors duration-300">Collection</Link>
            <Link to="/wholesale-hub" className="text-gray-700 hover:text-[#D4AF37] transition-colors duration-300">Wholesale Hub</Link>
            <Link to="/contact" className="text-gray-700 hover:text-[#D4AF37] transition-colors duration-300">Contact Us</Link>
            {/* Login Button Desktop */}
            {user ? (
              <div className="flex items-center space-x-2 ml-4">
                <span className="text-gray-700 text-sm">{user.email}</span>
                <button className="login-btn" onClick={handleLogout}>Logout</button>
              </div>
            ) : (
              <button
                className="login-btn ml-4"
                onClick={() => {
                  window.location.href = 'http://localhost:5000/login/google';
                }}
              >
                Login with Google
              </button>
            )}
          </div>

          {/* WhatsApp Button */}
          <div className="hidden md:block">
            <a 
              href="https://wa.me/YOUR_PHONE_NUMBER" // Replace with your WhatsApp number
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2 rounded-full shadow-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(37,211,102,0.3)] font-medium"
            >
              <svg 
                className="w-5 h-5" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Sliding Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white/95 backdrop-blur-sm shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        ref={menuRef}
      >
        {/* Header with background */}
        <div className="bg-gradient-to-r from-[#F9F5F0] to-[#F5E6C8] px-4 py-4 border-b border-[#D4AF37]/20">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center" onClick={() => setIsMenuOpen(false)}>
              <div className="w-[50px] h-[50px] rounded-full overflow-hidden drop-shadow-[0_0_60px_rgba(212,175,55,0.9)]">
                <img
                  src="/images/logo4.png"
                  alt="EFOQ Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="ml-3 text-xl font-playfair tracking-wide uppercase font-extrabold bg-gradient-to-r from-[#D4AF37] to-[#bfa14e] text-transparent bg-clip-text">
                EFOQ
              </span>
            </Link>
            
            <button
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-700 hover:text-[#D4AF37] transition-colors duration-200 p-1 rounded-full"
              aria-label="Close menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Menu Items */}
        <div className="flex flex-col h-full pt-2 px-4 space-y-2 overflow-y-auto">
          <Link 
            to="/" 
            className="text-gray-700 hover:text-[#D4AF37] px-3 py-3 rounded-lg hover:bg-[#F9F5F0] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/about" 
            className="text-gray-700 hover:text-[#D4AF37] px-3 py-3 rounded-lg hover:bg-[#F9F5F0] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            About Us
          </Link>
          <Link 
            to="/categories" 
            className="text-gray-700 hover:text-[#D4AF37] px-3 py-3 rounded-lg hover:bg-[#F9F5F0] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Collection
          </Link>
          <Link 
            to="/wholesale-hub" 
            className="text-gray-700 hover:text-[#D4AF37] px-3 py-3 rounded-lg hover:bg-[#F9F5F0] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Wholesale Hub
          </Link>
          <Link 
            to="/contact" 
            className="text-gray-700 hover:text-[#D4AF37] px-3 py-3 rounded-lg hover:bg-[#F9F5F0] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact Us
          </Link>
          {/* Login Button Mobile */}
          {user ? (
            <div className="flex flex-col items-start my-2">
              <span className="text-gray-700 text-sm mb-1">{user.email}</span>
              <button className="login-btn" onClick={() => { handleLogout(); setIsMenuOpen(false); }}>Logout</button>
            </div>
          ) : (
            <button
              className="login-btn my-2"
              onClick={() => {
                window.location.href = 'http://localhost:5000/login/google';
                setIsMenuOpen(false);
              }}
            >
              Login with Google
            </button>
          )}
          <a 
            href="https://wa.me/YOUR_PHONE_NUMBER" // Replace with your WhatsApp number
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 mt-4 mb-6 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-full font-medium transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            <svg 
              className="w-5 h-5" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Blurred overlay when menu is open */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Login Modal */}
      {/* No modal needed for Google login, so modal code removed */}
    </nav>
  );
};

export default Navbar;
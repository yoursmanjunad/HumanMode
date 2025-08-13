import React from 'react';

const GlassmorphicNavbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <span className="text-white text-sm font-bold">✦</span>
              </div>
              <span className="text-white font-semibold text-lg">Stay Human</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <a
                href="#home"
                className="text-white/90 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                Home
              </a>
              <a
                href="#features"
                className="text-white/90 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                Features
              </a>
              <a
                href="#about"
                className="text-white/90 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                About
              </a>
              <a
                href="#contact"
                className="text-white/90 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                Contact
              </a>
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex items-center space-x-4">
            <button className="hidden sm:block bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border border-white/30 hover:border-white/40">
              Get Started
            </button>
            
            {/* Mobile menu button */}
            <button className="md:hidden bg-white/20 backdrop-blur-sm p-2 rounded-lg border border-white/30">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation - Hidden by default */}
      <div className="md:hidden bg-white/5 backdrop-blur-md border-t border-white/20">
        <div className="px-6 py-4 space-y-3">
          <a
            href="#home"
            className="block text-white/90 hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            Home
          </a>
          <a
            href="#features"
            className="block text-white/90 hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            Features
          </a>
          <a
            href="#about"
            className="block text-white/90 hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            About
          </a>
          <a
            href="#contact"
            className="block text-white/90 hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            Contact
          </a>
          <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border border-white/30 hover:border-white/40 mt-4">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default GlassmorphicNavbar;
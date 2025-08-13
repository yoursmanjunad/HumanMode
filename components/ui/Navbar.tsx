"use client";
import React, { useState } from "react";

const GlassmorphicNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] sm:w-[50rem] bg-white/10 backdrop-blur-xl border border-white/20 rounded-full shadow-lg transition-all duration-300">
      <div className="flex items-center justify-between h-16 px-6 sm:px-8">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          
          <span className="text-white font-semibold text-lg">HumanMode</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:block">
          <div className="flex items-center space-x-8">
            <a href="#home" className="nav-link">
              Home
            </a>
            <a href="#features" className="nav-link">
              Features
            </a>
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </div>
        </div>

        {/* CTA + Mobile Menu Toggle */}
        <div className="flex items-center space-x-4">
          <button className="hidden sm:block btn-glass">Get Started</button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden bg-white/20 backdrop-blur-sm p-2 rounded-lg border border-white/30"
          >
            {isOpen ? (
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Floating Centered */}
      {isOpen && (
        <div className="md:hidden fixed top-20 left-1/2 -translate-x-1/2 w-[90%] bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg p-5 z-50">
          <div className="flex flex-col items-center space-y-4">
            <a href="#home" className="nav-link text-center">
              Home
            </a>
            <a href="#features" className="nav-link text-center">
              Features
            </a>
            <a href="#about" className="nav-link text-center">
              About
            </a>
            <a href="#contact" className="nav-link text-center">
              Contact
            </a>
            <button className="btn-glass px-6">Get Started</button>
          </div>
        </div>
      )}
    </nav>
  );
};

// Tailwind helper classes
const linkClass =
  "text-white/90 hover:text-white transition-colors duration-200 text-sm font-medium";
const buttonClass =
  "bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border border-white/30 hover:border-white/40";

export default GlassmorphicNavbar;

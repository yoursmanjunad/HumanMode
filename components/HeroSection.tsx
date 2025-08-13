import React from "react";
import Galaxy from "./Galaxy";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen w-full bg-black text-white overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 w-full h-full">
        <Galaxy />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-2 md:px-5 text-center">
        <div className="flex flex-col items-center justify-center space-y-6">
          
          {/* Small Pill Badge */}
          <span className="inline-block bg-black/50 border border-gray-700 text-sm font-medium px-4 py-1 rounded-full backdrop-blur-sm">
            ✨ Stay Human
          </span>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-snug bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent drop-shadow-lg max-w-4xl">
            Stay Human in the{" "}
            <span className="block">Age of AI</span>
          </h1>

          {/* Subheading */}
          <div className="max-w-3xl space-y-2">
            <p className="text-lg md:text-xl lg:text-2xl leading-snug opacity-95 font-light">
              AI tools are making us faster but also less human. HumanMode helps you reclaim focus, creativity, and independent thought.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full max-w-2xl">
            <Button
              className="bg-white text-black font-semibold text-base px-8 py-4 rounded-full shadow-lg 
                         flex items-center justify-center gap-3 transition-all duration-300 ease-out
                         hover:bg-gray-100 hover:shadow-xl hover:scale-105 group w-full sm:w-auto min-w-[180px]"
            >
              Join the Waitlist
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            <Button
              variant="outline"
              className="bg-black/50 border border-gray-700 text-white font-medium text-base px-8 py-4 rounded-full 
                         backdrop-blur-sm hover:bg-black/70 hover:text-white  transition-all duration-300 w-full sm:w-auto min-w-[180px]"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

"use client";
import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { TextGenerateEffect } from './ui/text-generate-effect';

const headingWords = "The Hidden Cost of AI Over-Dependence.";
const bodyWords = `Generative AI is a powerful aid, but its constant presence creates a 'digital fog' a state of passive reliance that stifles original thought. This isn't just a challenge for individuals; it's a systemic issue impacting innovation and education worldwide.`;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.5,
    },
  },
};

const itemVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    },
  },
};

const ProblemSection = () => {
  return (
    <AnimatePresence>
      <section className="container mx-auto py-20 px-6">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          {/* Left Column: Image with animation */}
          <motion.div
            className="w-full md:w-1/2 flex justify-center p-4"
            variants={itemVariants}
          >
            <div className="relative w-full max-w-lg h-96 md:h-[32rem] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/AI Brain Rot.jpg"
                alt="Person in a state of contemplation or stress, representing the problem of AI over-dependence."
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-white/5 backdrop-blur-sm"></div>
            </div>
          </motion.div>

          {/* Right Column: Text Generate Effect with separate Heading and Body */}
          <motion.div
            className="w-full md:w-1/2 p-4 text-left md:text-left"
            variants={itemVariants}
          >
            {/* Heading with a distinct animation and style */}
            <h2 className="mb-4">
              <TextGenerateEffect
                words={headingWords}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight"
              />
            </h2>
            
            {/* Body text with its own animation and style */}
            <p>
              <TextGenerateEffect
                words={bodyWords}
                className="text-lg sm:text-xl md:text-2xl font-light text-white leading-relaxed"
              />
            </p>
          </motion.div>
        </motion.div>
      </section>
    </AnimatePresence>
  );
};

export default ProblemSection;
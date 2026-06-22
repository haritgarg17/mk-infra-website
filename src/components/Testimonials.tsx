"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rajesh Mehta",
    role: "Managing Director",
    company: "Vanguard Infracorp",
    quote:
      "MK Infra transformed our expressway layout with absolute precision. Their engineering compliance, timeline discipline, and strict commitment to safety set a new standard in high-impact industrial construction.",
  },
  {
    id: 2,
    name: "Ananya Sen",
    role: "Executive Director",
    company: "Nexus Property Group",
    quote:
      "For our corporate headquarters in Bangalore, we wanted a construction partner who understood both modern luxury aesthetics and zero-defect execution. MK Infra delivered a landmark ahead of schedule.",
  },
  {
    id: 3,
    name: "Vikramaditya Roy",
    role: "Vice President of Operations",
    company: "Gujarat Steelworks Ltd",
    quote:
      "Their heavy-engineering solutions and on-site scheduling logistics are flawless. From deep foundations to final occupancy sign-off, MK Infra operated with complete transparency and top quality.",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      nextSlide();
    }, 6000); // Auto-slide every 6 seconds

    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section
      id="testimonials"
      className="relative bg-slate-900 text-white py-24 md:py-32 z-10 overflow-hidden"
    >
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate-800/50 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-accent text-xs font-bold tracking-[0.25em] uppercase mb-4 block">
            Endorsements
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
            Client <span className="text-accent">Testimonials</span>
          </h2>
          <div className="mt-3 w-12 h-1 bg-accent mx-auto" />
        </div>

        {/* Carousel Container */}
        <div
          className="relative min-h-[300px] flex items-center justify-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Big quotation icon */}
          <div className="absolute top-0 left-0 text-accent/15 z-0 select-none">
            <Quote className="w-24 h-24 md:w-32 md:h-32 rotate-180" />
          </div>

          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.3 },
              }}
              className="relative z-10 max-w-4xl text-center px-4 md:px-12 flex flex-col items-center"
            >
              {/* Testimonial Quote */}
              <blockquote className="text-lg sm:text-xl md:text-2xl font-light leading-relaxed italic text-slate-200 mb-8 select-none">
                "{testimonials[currentIndex].quote}"
              </blockquote>

              {/* Author Info */}
              <cite className="not-italic flex flex-col items-center">
                <span className="text-base sm:text-lg font-bold uppercase tracking-wider text-accent">
                  {testimonials[currentIndex].name}
                </span>
                <span className="text-xs sm:text-sm text-slate-400 font-semibold tracking-wide mt-1 uppercase">
                  {testimonials[currentIndex].role} — {testimonials[currentIndex].company}
                </span>
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex justify-between items-center mt-12 md:mt-16 max-w-xs mx-auto">
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="w-12 h-12 border border-white/10 bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary hover:border-accent transition-all duration-300 active:scale-95 focus:outline-none"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2.5">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`h-1.5 transition-all duration-300 rounded-full focus:outline-none ${
                  currentIndex === idx ? "w-6 bg-accent" : "w-2 bg-slate-600"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="w-12 h-12 border border-white/10 bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary hover:border-accent transition-all duration-300 active:scale-95 focus:outline-none"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}

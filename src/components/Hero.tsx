"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Subtle zoom animation on video background when page loads
    if (videoRef.current) {
      gsap.fromTo(
        videoRef.current,
        { scale: 1.15, filter: "brightness(0.35)" },
        { scale: 1.0, filter: "brightness(0.55)", duration: 3.5, ease: "power2.out" }
      );
    }

    // 2. Smooth fade-up animation for text overlay content
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    tl.fromTo(
      [labelRef.current, titleRef.current, subtitleRef.current, buttonsRef.current],
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.18 },
      "-=0.8"
    );

    // 3. Floating scroll indicator at the bottom
    if (scrollIndicatorRef.current) {
      gsap.fromTo(
        scrollIndicatorRef.current,
        { y: -6 },
        { y: 6, repeat: -1, yoyo: true, duration: 1.4, ease: "power1.inOut" }
      );
    }
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full h-screen min-h-[600px] overflow-hidden bg-primary flex items-center justify-center text-white"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0 pointer-events-none scale-110"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Grid Mesh Overlay for Premium Feel */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(15,23,42,0.85)_100%)] z-1" />

      {/* Main Overlay Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Small Gold Label */}
        <span
          ref={labelRef}
          className="inline-block text-accent text-xs font-semibold tracking-[0.25em] uppercase mb-4"
        >
          Engineering Excellence Since Day One
        </span>

        {/* Large Bold Headline */}
        <h1
          ref={titleRef}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight uppercase leading-[1.05] mb-6"
        >
          Building Infrastructure <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-accent">
            That Shapes The Future
          </span>
        </h1>

        {/* Descriptive Subheading */}
        <p
          ref={subtitleRef}
          className="text-slate-300 text-base sm:text-lg md:text-xl max-w-3xl font-light leading-relaxed mb-10"
        >
          MK Infra delivers world-class infrastructure, commercial construction,
          industrial projects, and engineering solutions with precision, quality,
          and reliability.
        </p>

        {/* Action Buttons */}
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto text-center text-xs font-bold uppercase tracking-widest bg-accent hover:bg-amber-500 text-primary px-8 py-4 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-accent/25"
          >
            Explore Projects
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto text-center text-xs font-bold uppercase tracking-widest bg-transparent hover:bg-white hover:text-primary text-white border border-white/40 px-8 py-4 transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-2"
          >
            Get Consultation <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none opacity-80"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Scroll Down
        </span>
        <div className="w-[1.5px] h-10 bg-gradient-to-b from-accent to-transparent flex justify-center">
          <ArrowDown className="w-3.5 h-3.5 text-accent -mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

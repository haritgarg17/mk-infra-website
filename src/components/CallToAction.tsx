"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

export default function CallToAction() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Subtle background parallax effect
    if (bgRef.current) {
      gsap.to(bgRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // Text fade-in stagger
    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll(".cta-fade");
      gsap.fromTo(
        elements,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-28 md:py-36 overflow-hidden bg-slate-950 text-white z-10 flex items-center justify-center"
    >
      {/* Background Image Container */}
      <div
        ref={bgRef}
        className="absolute top-[-15%] left-0 w-full h-[130%] z-0 pointer-events-none"
      >
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80"
          alt="MK Infra Construction Site scaffolding at dusk"
          className="w-full h-full object-cover filter brightness-[0.2] contrast-[1.1] saturate-[0.8]"
        />
      </div>

      {/* Modern Radial Dark Gradient Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,23,42,0.4)_0%,rgba(9,15,30,0.9)_100%)] z-1" />

      {/* Main Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Label */}
        <span className="cta-fade text-accent text-xs font-bold tracking-[0.25em] uppercase mb-4 block">
          Get in Touch Today
        </span>

        {/* Heading */}
        <h2 className="cta-fade text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[1.1] mb-6">
          Ready To Build Your Next <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-accent">
            Landmark Project?
          </span>
        </h2>

        {/* Subtitle */}
        <p className="cta-fade text-slate-300 font-light text-base sm:text-lg max-w-2xl leading-relaxed mb-10">
          Partner with MK Infra for world-class structural engineering, civil developments, 
          and commercial construction executed with safety and precision.
        </p>

        {/* Buttons */}
        <div className="cta-fade flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto">
          <a
            href="#contact"
            className="w-full sm:w-auto text-center text-xs font-bold uppercase tracking-widest bg-accent hover:bg-amber-500 text-primary px-8 py-4 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-accent/25"
          >
            Get a Quote
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto text-center text-xs font-bold uppercase tracking-widest bg-transparent hover:bg-white hover:text-primary text-white border border-white/35 px-8 py-4 transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-2"
          >
            Contact Us <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}

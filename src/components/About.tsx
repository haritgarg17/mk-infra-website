"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck, Award, Zap } from "lucide-react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Image reveal animation (clip-path inset slide-down to full)
    if (imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
      
      // Parallax effect on image scroll
      const innerImg = imageRef.current.querySelector("img");
      if (innerImg) {
        gsap.to(innerImg, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        });
      }
    }

    // Content reveal animation
    if (contentRef.current) {
      const elements = contentRef.current.children;
      gsap.fromTo(
        elements,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative bg-slate-50 py-24 md:py-32 overflow-hidden z-10"
    >
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Image Reveal */}
          <div className="lg:col-span-6">
            <div
              ref={imageRef}
              className="relative aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] overflow-hidden bg-slate-900 shadow-2xl group"
              style={{ clipPath: "inset(100% 0% 0% 0%)" }}
            >
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
                alt="MK Infra Landmark Architectural Construction"
                className="w-full h-full object-cover scale-110 select-none pointer-events-none"
              />
              {/* Golden Overlay Frame */}
              <div className="absolute inset-0 border-[10px] border-accent/20 pointer-events-none transition-transform duration-500 group-hover:scale-[0.98]" />
              {/* Tag overlay */}
              <div className="absolute bottom-6 left-6 bg-primary text-white p-6 shadow-xl hidden sm:block">
                <p className="text-accent text-xs font-bold uppercase tracking-wider mb-1">Our Philosophy</p>
                <p className="text-lg font-bold tracking-tight">Precision in Every Joint.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Company Story */}
          <div ref={contentRef} className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase mb-3">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-primary uppercase tracking-tight leading-[1.1] mb-6">
              Building More <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-slate-600">
                Than Structures
              </span>
            </h2>
            <p className="text-slate-600 font-light leading-relaxed text-base sm:text-lg mb-8">
              At MK Infra, we have built a reputation on engineering excellence and structural integrity. 
              We deliver world-class infrastructure projects that define skylines and empower communities. 
              Our commitment goes beyond concrete and steel; we forge long-term partnerships built on transparency, safety, and performance.
            </p>

            {/* Core Values Icons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 bg-accent/10 flex items-center justify-center text-accent">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Uncompromised Safety</h3>
                <p className="text-xs text-slate-500 font-light">Zero incident layouts, certified systems.</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 bg-accent/10 flex items-center justify-center text-accent">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Elite Quality</h3>
                <p className="text-xs text-slate-500 font-light">Premium material sourcing and testing.</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 bg-accent/10 flex items-center justify-center text-accent">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary">On-Time Delivery</h3>
                <p className="text-xs text-slate-500 font-light">Fast-track management, zero delays.</p>
              </div>
            </div>

            <div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-primary hover:bg-slate-800 text-white px-8 py-4 transition-colors duration-300 shadow-md"
              >
                Learn More About Our Team
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

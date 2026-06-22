"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CalendarDays,
  ShieldCheck,
  Users2,
  Cpu,
  HeartPulse,
  HeartHandshake,
} from "lucide-react";

export default function WhyChooseUs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Left column slide-in
    if (leftColRef.current) {
      gsap.fromTo(
        leftColRef.current.children,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftColRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // Right column cards stagger
    if (rightColRef.current) {
      const items = rightColRef.current.querySelectorAll(".feature-item");
      gsap.fromTo(
        items,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: rightColRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, []);

  const features = [
    {
      title: "On-Time Delivery",
      description:
        "We respect timeline schedules rigorously, implementing fast-track path planning methods to avoid delays.",
      icon: CalendarDays,
    },
    {
      title: "Quality Assurance",
      description:
        "Every cubic meter of concrete and structural steel node is tested to exceed industry guidelines.",
      icon: ShieldCheck,
    },
    {
      title: "Experienced Engineers",
      description:
        "Our teams include senior engineering specialists, architectural consultants, and veteran site managers.",
      icon: Users2,
    },
    {
      title: "Advanced Technology",
      description:
        "Leveraging BIM modeling, drone site-monitoring, and high-performance equipment to drive accuracy.",
      icon: Cpu,
    },
    {
      title: "Safety Standards",
      description:
        "We enforce a zero-accident site policy, providing comprehensive safety training and gear for all personnel.",
      icon: HeartPulse,
    },
    {
      title: "Transparent Communication",
      description:
        "Real-time portal updates, material checklists, and regular reporting ensure client trust throughout.",
      icon: HeartHandshake,
    },
  ];

  return (
    <section
      id="why-choose-us"
      ref={containerRef}
      className="relative bg-primary text-white py-24 md:py-32 overflow-hidden z-10"
    >
      {/* Structural abstract line grid background for premium feeling */}
      <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-10 pointer-events-none select-none">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full stroke-white fill-none stroke-[0.25]"
        >
          <path d="M0,0 L100,100 M100,0 L0,100 M50,0 L50,100 M0,50 L100,50" />
          <circle cx="50" cy="50" r="30" />
          <circle cx="50" cy="50" r="15" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Bold text */}
          <div ref={leftColRef} className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-accent text-xs font-bold tracking-[0.25em] uppercase mb-4">
              Our Principles
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[1.05] mb-6">
              Engineering <br />
              Without <br />
              <span className="text-accent">Compromise</span>
            </h2>
            <p className="text-slate-400 font-light leading-relaxed mb-8">
              We design and construct landmarks with absolute structural safety and design integrity. 
              Our clients select MK Infra because we bridge the gap between complex conceptual blueprints and real-world durability.
            </p>

            {/* Micro statistic panel */}
            <div className="border-l-2 border-accent pl-6 py-2">
              <span className="block text-3xl font-extrabold text-white tracking-tight">100%</span>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">
                Regulatory & Safety Compliance
              </span>
            </div>
          </div>

          {/* Right Column: Grid list of 6 items */}
          <div
            ref={rightColRef}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12"
          >
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="feature-item flex flex-col items-start opacity-0 group"
                >
                  {/* Icon */}
                  <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-accent mb-4 transition-all duration-300 group-hover:bg-accent group-hover:text-primary group-hover:scale-105">
                    <IconComponent className="w-5 h-5 transition-transform duration-500 group-hover:rotate-12" />
                  </div>
                  {/* Title & Description */}
                  <h3 className="text-base font-bold uppercase tracking-wider text-white mb-2 group-hover:text-accent transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

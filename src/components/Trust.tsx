"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Trust() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register ScrollTrigger plugin on client-side
    gsap.registerPlugin(ScrollTrigger);

    const statsElements = sectionRef.current?.querySelectorAll(".stat-item");
    if (!statsElements) return;

    // Fade up each item sequentially
    gsap.fromTo(
      statsElements,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    // Number counter animation
    const counters = sectionRef.current?.querySelectorAll(".counter-val");
    if (counters) {
      counters.forEach((counter) => {
        const targetVal = parseInt(counter.getAttribute("data-target") || "0", 10);
        const suffix = counter.getAttribute("data-suffix") || "";

        const countObj = { value: 0 };

        gsap.to(countObj, {
          value: targetVal,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: counter,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            counter.textContent = Math.floor(countObj.value).toString() + suffix;
          },
        });
      });
    }
  }, []);

  const stats = [
    {
      label: "Years Experience",
      value: "15",
      suffix: "+",
      isNumeric: true,
    },
    {
      label: "Projects Delivered",
      value: "100",
      suffix: "+",
      isNumeric: true,
    },
    {
      label: "Happy Clients",
      value: "50",
      suffix: "+",
      isNumeric: true,
    },
    {
      label: "Operations",
      value: "Pan India",
      suffix: "",
      isNumeric: false,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-white border-b border-slate-100 py-12 md:py-16 z-10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y-0 divide-x-0 md:divide-x divide-slate-100">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item flex flex-col items-center md:items-start text-center md:text-left px-2 md:px-8 opacity-0"
            >
              {stat.isNumeric ? (
                <span
                  className="counter-val text-4xl sm:text-5xl lg:text-6xl font-black text-primary tracking-tight font-sans"
                  data-target={stat.value}
                  data-suffix={stat.suffix}
                >
                  0{stat.suffix}
                </span>
              ) : (
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-primary tracking-tight font-sans uppercase">
                  {stat.value}
                </span>
              )}
              <span className="mt-2 text-xs md:text-sm font-semibold tracking-widest text-slate-500 uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

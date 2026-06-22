"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Hammer,
  Building2,
  Factory,
  HardHat,
  ClipboardList,
  Layers,
  ArrowUpRight,
} from "lucide-react";

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cards = containerRef.current?.querySelectorAll(".service-card");
    if (cards) {
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, []);

  const services = [
    {
      title: "Infrastructure Development",
      description:
        "Building critical transit systems, roads, highways, bridges, and public works with engineering systems designed to last generations.",
      icon: Hammer,
      tag: "CIVIL WORK",
    },
    {
      title: "Commercial Construction",
      description:
        "Delivering high-end corporate complexes, retail hubs, skyscrapers, and custom administrative offices with luxury designs.",
      icon: Building2,
      tag: "REAL ESTATE",
    },
    {
      title: "Industrial Projects",
      description:
        "Setting up large-scale factories, assembly units, power generation stations, and complex manufacturing plants with heavy machinery integration.",
      icon: Factory,
      tag: "HEAVY INDUSTRY",
    },
    {
      title: "Civil Engineering",
      description:
        "Conducting structural analyses, geodetic surveys, soil testing, foundation design, and urban layouts with scientific precision.",
      icon: HardHat,
      tag: "ENGINEERING",
    },
    {
      title: "Project Management",
      description:
        "Handling full-lifecycle project logistics, scheduling, budgeting, materials sourcing, and on-site oversight from start to handover.",
      icon: ClipboardList,
      tag: "CONSULTING",
    },
    {
      title: "Structural Solutions",
      description:
        "Reinforcing aging structures, seismic retrofitting, structural repairs, concrete strengthening, and custom structural designs.",
      icon: Layers,
      tag: "INTEGRITY",
    },
  ];

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative bg-white py-24 md:py-32 z-10 border-b border-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase mb-3 block">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-primary uppercase tracking-tight leading-[1.1]">
            Our Engineering & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-slate-600 to-accent">
              Construction Services
            </span>
          </h2>
          <p className="mt-4 text-slate-500 font-light text-base sm:text-lg leading-relaxed">
            MK Infra combines deep domain expertise with cutting-edge construction technology to execute high-impact infrastructure and civil works.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="service-card glow-card group relative bg-white border border-slate-100 p-8 md:p-10 hover:-translate-y-2 hover:shadow-2xl transition-all duration-400 flex flex-col justify-between opacity-0"
              >
                <div>
                  {/* Tag and Icon */}
                  <div className="flex justify-between items-start mb-8">
                    <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                      {service.tag}
                    </span>
                    <div className="w-12 h-12 bg-slate-50 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-primary transition-all duration-400">
                      <IconComponent className="w-5 h-5 transition-transform duration-500 group-hover:scale-110" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold uppercase tracking-tight text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 font-light text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Arrow CTA */}
                <div className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary group-hover:text-accent transition-colors duration-300">
                  <span>Explore Details</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

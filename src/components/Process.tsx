"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Step {
  num: string;
  title: string;
  subtitle: string;
  description: string;
}

const steps: Step[] = [
  {
    num: "01",
    title: "Consultation",
    subtitle: "Understanding the Vision",
    description:
      "We conduct exhaustive feasibility studies, coordinate client needs, analyze budgets, and review regulatory layouts for the upcoming landmark.",
  },
  {
    num: "02",
    title: "Planning",
    subtitle: "Timeline & Logistics",
    description:
      "Drafting critical paths, resource allocation models, and contingency frameworks to prevent bottlenecks, ensuring on-time project kickoff.",
  },
  {
    num: "03",
    title: "Design & Engineering",
    subtitle: "Blueprint Integrity",
    description:
      "Deploying BIM software and structural engineering checks to optimize load patterns, environmental footprints, and architectural layouts.",
  },
  {
    num: "04",
    title: "Construction",
    subtitle: "Precision Assembly",
    description:
      "Mobilizing specialized site machinery, heavy steel framings, and veteran construction crews under strict quality and security standards.",
  },
  {
    num: "05",
    title: "Quality Inspection",
    subtitle: "Zero Defects Goal",
    description:
      "Executing standard compression checks, core drill reviews, and layout compliance checks before proceeding with final handovers.",
  },
  {
    num: "06",
    title: "Handover",
    subtitle: "Final Commisioning",
    description:
      "Signing off occupancy clearances, documentation logs, and handing over the functional modern landmark structure to our clients.",
  },
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const fillLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Draw the timeline line on scroll
    if (fillLineRef.current && containerRef.current) {
      gsap.fromTo(
        fillLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: true,
          },
        }
      );
    }

    // 2. Light up step elements as they scroll past
    const stepNodes = containerRef.current?.querySelectorAll(".timeline-node");
    if (stepNodes) {
      stepNodes.forEach((node) => {
        gsap.fromTo(
          node,
          { backgroundColor: "#FFFFFF", borderColor: "#E2E8F0", scale: 1 },
          {
            backgroundColor: "#0F172A",
            borderColor: "#F59E0B",
            scale: 1.15,
            scrollTrigger: {
              trigger: node,
              start: "top 65%",
              end: "bottom 65%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });
    }

    // 3. Stagger-fade in the text content blocks
    const contentBlocks = containerRef.current?.querySelectorAll(".timeline-content");
    if (contentBlocks) {
      contentBlocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: block,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }
  }, []);

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative bg-white py-24 md:py-32 z-10 overflow-hidden border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20 md:mb-28 text-center md:text-left">
          <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase mb-3 block">
            Execution Method
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-primary uppercase tracking-tight leading-[1.1]">
            Our Phased <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-slate-600">
              Construction Process
            </span>
          </h2>
          <p className="mt-4 text-slate-500 font-light text-base sm:text-lg leading-relaxed">
            From initial consultation to final landmark commissioning, our structured workflow guarantees control, safety, and speed.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative max-w-5xl mx-auto pl-12 md:pl-24">
          
          {/* Vertical Track Line */}
          <div className="absolute left-4 md:left-8 top-2 bottom-2 w-[2px] bg-slate-100" />

          {/* Vertical Fill Line (GSAP Animated) */}
          <div
            ref={fillLineRef}
            className="absolute left-4 md:left-8 top-2 bottom-2 w-[2px] bg-accent origin-top scale-y-0"
          />

          {/* Timeline steps */}
          <div className="flex flex-col gap-16 md:gap-24">
            {steps.map((step, index) => (
              <div key={index} className="relative flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                
                {/* Node Indicator */}
                <div className="absolute -left-[45px] md:-left-[77px] top-1 z-20">
                  <div
                    className="timeline-node w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-slate-200 bg-white flex items-center justify-center text-xs md:text-sm font-black text-primary transition-all duration-300 shadow-sm"
                  >
                    {step.num}
                  </div>
                </div>

                {/* Step Content */}
                <div className="timeline-content flex-1 opacity-0">
                  <span className="text-[10px] font-bold tracking-widest text-accent uppercase block mb-1">
                    Phase {step.num} — {step.subtitle}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-primary mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 font-light text-sm sm:text-base leading-relaxed max-w-3xl">
                    {step.description}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

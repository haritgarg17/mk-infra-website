"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

interface Project {
  id: number;
  title: string;
  location: string;
  category: "Infrastructure" | "Commercial" | "Industrial";
  year: string;
  image: string;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: "Vanguard Expressway",
    location: "Mumbai, Maharashtra",
    category: "Infrastructure",
    year: "2025",
    image: "https://images.unsplash.com/photo-1545628289-7fa34fc9b65e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Nexus Corporate Tower",
    location: "Bangalore, Karnataka",
    category: "Commercial",
    year: "2024",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Mega-Logistics Industrial Park",
    location: "Chennai, Tamil Nadu",
    category: "Industrial",
    year: "2025",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Apex Metro Viaduct",
    location: "New Delhi, NCR",
    category: "Infrastructure",
    year: "2023",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    title: "Aura Premium Suites",
    location: "Hyderabad, Telangana",
    category: "Commercial",
    year: "2024",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    title: "Gujarat Steelworks Plant",
    location: "Hazira, Gujarat",
    category: "Industrial",
    year: "2022",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Infrastructure", "Commercial", "Industrial"];

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="relative bg-slate-50 py-24 md:py-32 z-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header and Filter Menu */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 md:mb-20">
          <div className="max-w-xl">
            <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase mb-3 block">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-primary uppercase tracking-tight leading-[1.1]">
              Landmark <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-slate-600">
                Infrastructure Projects
              </span>
            </h2>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2 lg:pb-0 lg:border-none">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-300 focus:outline-none`}
              >
                <span
                  className={`relative z-10 ${
                    selectedCategory === category
                      ? "text-primary font-extrabold"
                      : "text-slate-500 hover:text-primary"
                  }`}
                >
                  {category}
                </span>
                {selectedCategory === category && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-accent z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid Container with AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group relative aspect-[4/5] bg-slate-900 overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500"
              >
                {/* Background Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />
                
                {/* Gold Highlight Line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-accent transition-all duration-500 group-hover:w-full" />

                {/* Content Container */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  {/* Category and Year */}
                  <div className="flex justify-between items-center text-[10px] font-bold tracking-widest text-accent uppercase mb-2">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  {/* Project Name */}
                  <h3 className="text-2xl font-black uppercase tracking-tight leading-none mb-3 group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Location & Interactive Indicator */}
                  <div className="flex justify-between items-center pt-2 border-t border-white/10 mt-1">
                    <span className="flex items-center gap-1 text-xs text-slate-400 font-light">
                      <MapPin className="w-3.5 h-3.5 text-accent" />
                      {project.location}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center bg-white/5 transition-all duration-300 group-hover:bg-accent group-hover:text-primary group-hover:border-accent translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

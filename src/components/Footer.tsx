"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-950 text-white pt-20 pb-8 z-10 overflow-hidden border-t border-slate-900">
      
      {/* Footer Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-slate-900">
        
        {/* Brand Column (Col Span 4) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <a href="#home" className="inline-block group">
            <span className="text-2xl font-black tracking-wider text-white">
              MK <span className="text-accent group-hover:text-amber-500 transition-colors duration-300">INFRA</span>
            </span>
          </a>
          <p className="text-slate-400 font-light text-sm leading-relaxed max-w-sm">
            Delivering elite civil developments, high-rise commercial spaces, 
            and complex industrial hubs with safety, speed, and structural integrity.
          </p>
          {/* Social Icons */}
          <div className="flex gap-4">
            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-slate-900 bg-slate-900/50 flex items-center justify-center text-slate-400 hover:text-accent hover:border-accent transition-all duration-300 rounded-none"
              aria-label="Facebook Link"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>
            {/* Twitter */}
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-slate-900 bg-slate-900/50 flex items-center justify-center text-slate-400 hover:text-accent hover:border-accent transition-all duration-300 rounded-none"
              aria-label="Twitter Link"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-slate-900 bg-slate-900/50 flex items-center justify-center text-slate-400 hover:text-accent hover:border-accent transition-all duration-300 rounded-none"
              aria-label="Linkedin Link"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-slate-900 bg-slate-900/50 flex items-center justify-center text-slate-400 hover:text-accent hover:border-accent transition-all duration-300 rounded-none"
              aria-label="Instagram Link"
            >
              <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Company Links (Col Span 2) */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-6">Company</h4>
          <ul className="flex flex-col gap-4 text-sm font-light text-slate-400">
            <li>
              <a href="#home" className="hover:text-white transition-colors duration-300">Home</a>
            </li>
            <li>
              <a href="#about" className="hover:text-white transition-colors duration-300">About Story</a>
            </li>
            <li>
              <a href="#why-choose-us" className="hover:text-white transition-colors duration-300">Why Us</a>
            </li>
            <li>
              <a href="#process" className="hover:text-white transition-colors duration-300">Our Process</a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white transition-colors duration-300 font-semibold text-accent/95">Get Estimate</a>
            </li>
          </ul>
        </div>

        {/* Services Links (Col Span-3) */}
        <div className="lg:col-span-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-6">Services</h4>
          <ul className="flex flex-col gap-4 text-sm font-light text-slate-400">
            <li>
              <a href="#services" className="hover:text-white transition-colors duration-300">Infrastructure Development</a>
            </li>
            <li>
              <a href="#services" className="hover:text-white transition-colors duration-300">Commercial Construction</a>
            </li>
            <li>
              <a href="#services" className="hover:text-white transition-colors duration-300">Industrial Projects</a>
            </li>
            <li>
              <a href="#services" className="hover:text-white transition-colors duration-300">Civil Engineering Solutions</a>
            </li>
            <li>
              <a href="#services" className="hover:text-white transition-colors duration-300">Structural Restorations</a>
            </li>
          </ul>
        </div>

        {/* Project Links (Col Span-3) */}
        <div className="lg:col-span-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-6">Recent Work</h4>
          <ul className="flex flex-col gap-4 text-sm font-light text-slate-400 font-sans">
            <li>
              <a href="#projects" className="hover:text-white transition-colors duration-300">Vanguard Expressway</a>
            </li>
            <li>
              <a href="#projects" className="hover:text-white transition-colors duration-300">Nexus Corporate Tower</a>
            </li>
            <li>
              <a href="#projects" className="hover:text-white transition-colors duration-300">Mega-Logistics Park</a>
            </li>
            <li>
              <a href="#projects" className="hover:text-white transition-colors duration-300">Apex Metro Viaduct</a>
            </li>
            <li>
              <a href="#projects" className="hover:text-white transition-colors duration-300">Gujarat Steelworks Plant</a>
            </li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom Block */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Copyright notice */}
        <p className="text-xs font-light text-slate-500 tracking-wide text-center sm:text-left select-none">
          © {currentYear} MK Infra. All Rights Reserved. Designed for Luxury Architecture & Infrastructure Brands.
        </p>

        {/* Scroll Back to Top */}
        <button
          onClick={handleScrollToTop}
          className="w-10 h-10 border border-slate-900 bg-slate-900/50 hover:bg-accent hover:text-primary hover:border-accent flex items-center justify-center transition-all duration-300 active:scale-95 group focus:outline-none"
          aria-label="Scroll to top of the page"
        >
          <ArrowUp size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>

      </div>
    </footer>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Why MK Infra", href: "#why-choose-us" },
    { name: "Process", href: "#process" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? "bg-white py-4 shadow-md border-b border-slate-100"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <span
              className={`text-2xl font-extrabold tracking-wider transition-colors duration-500 ${
                isScrolled ? "text-primary" : "text-white"
              }`}
            >
              MK{" "}
              <span className="text-accent transition-colors duration-500 group-hover:text-amber-500">
                INFRA
              </span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative text-sm font-medium tracking-wide uppercase transition-colors duration-300 py-1 group ${
                  isScrolled
                    ? "text-slate-700 hover:text-primary"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Consultation Button */}
          <div className="hidden lg:flex items-center">
            <a
              href="#contact"
              className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-5 py-2.5 border transition-all duration-300 ${
                isScrolled
                  ? "border-primary text-primary hover:bg-primary hover:text-white"
                  : "border-white/30 text-white hover:bg-white hover:text-primary"
              }`}
            >
              Consultation <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded-md focus:outline-none transition-colors duration-300"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? "text-primary" : "text-white"} size={26} />
            ) : (
              <Menu className={isScrolled ? "text-primary" : "text-white"} size={26} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-primary/95 backdrop-blur-md flex flex-col justify-center items-center transition-all duration-500 ease-in-out md:hidden ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-8"
        }`}
      >
        <div className="flex flex-col gap-6 text-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-bold tracking-widest text-slate-300 hover:text-accent uppercase transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary bg-accent hover:bg-amber-500 px-8 py-3 transition-colors duration-300"
          >
            Get Consultation <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </>
  );
}

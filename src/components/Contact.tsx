"use client";

import React, { useState, FormEvent } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "Infrastructure",
    message: "",
  });

  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [validationError, setValidationError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError(""); // clear errors
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError("");

    // Simple validation
    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      setValidationError("Please fill out all required fields.");
      return;
    }

    setFormStatus("submitting");

    // Simulate Server Action delay
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setFormStatus("success");
      setFormData({
        name: "",
        phone: "",
        email: "",
        projectType: "Infrastructure",
        message: "",
      });
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-white py-24 md:py-32 z-10 overflow-hidden border-b border-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase mb-3 block">
            Partner With Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-primary uppercase tracking-tight leading-[1.1]">
            Start Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-slate-600">
              Landmark Journey
            </span>
          </h2>
          <p className="mt-4 text-slate-500 font-light text-base sm:text-lg leading-relaxed">
            Get in touch with our commercial engineers and project estimators to schedule your complimentary structural consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* Left Column: Info & Google Maps */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            {/* Contact cards */}
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-slate-50 border border-slate-100 flex items-center justify-center text-accent shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-wider text-primary uppercase mb-1">Headquarters</h4>
                  <p className="text-slate-500 font-light text-sm">
                    MK Tower, Sector 62, Noida, <br />
                    Uttar Pradesh 201301, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-slate-50 border border-slate-100 flex items-center justify-center text-accent shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-wider text-primary uppercase mb-1">Phone Estimates</h4>
                  <p className="text-slate-500 font-light text-sm hover:text-accent transition-colors duration-300">
                    <a href="tel:+919876543210">+91 98765 43210</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-slate-50 border border-slate-100 flex items-center justify-center text-accent shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-wider text-primary uppercase mb-1">Corporate Inquiries</h4>
                  <p className="text-slate-500 font-light text-sm hover:text-accent transition-colors duration-300">
                    <a href="mailto:contact@mkinfra.com">contact@mkinfra.com</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Google Map Container with premium Grayscale Overlay */}
            <div className="relative w-full h-[250px] bg-slate-100 border border-slate-200 overflow-hidden shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5620135113944!2d77.36224157522501!3d28.612911975674846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce544c7e6c4e7%3A0xe949a71f0df28642!2sSector%2062%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1718873041920!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-map select-none"
                title="MK Infra Head Office Map Location"
              />
            </div>
          </div>

          {/* Right Column: Premium Contact Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-100 p-8 md:p-12 flex flex-col justify-center">
            {formStatus === "success" ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-accent/10 text-accent flex items-center justify-center rounded-full mx-auto mb-6">
                  <Send className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black uppercase text-primary mb-2">Message Sent!</h3>
                <p className="text-slate-500 font-light text-sm max-w-sm mx-auto">
                  Thank you for contacting MK Infra. Our engineering estimation department will follow up with you within 24 hours.
                </p>
                <button
                  onClick={() => setFormStatus("idle")}
                  className="mt-6 text-xs font-bold uppercase tracking-widest text-accent hover:text-primary transition-colors duration-300"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                {/* Form header message */}
                <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                  Consultation Request Form
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-primary">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full bg-white border border-slate-200 px-4 py-3 text-sm text-primary focus:outline-none focus:border-accent font-light"
                      required
                    />
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-primary">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 9876543210"
                      className="w-full bg-white border border-slate-200 px-4 py-3 text-sm text-primary focus:outline-none focus:border-accent font-light"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-primary">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. name@company.com"
                      className="w-full bg-white border border-slate-200 px-4 py-3 text-sm text-primary focus:outline-none focus:border-accent font-light"
                      required
                    />
                  </div>

                  {/* Project Type field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="projectType" className="text-xs font-bold uppercase tracking-wider text-primary">
                      Project Type *
                    </label>
                    <div className="relative">
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full bg-white border border-slate-200 px-4 py-3 text-sm text-primary focus:outline-none focus:border-accent font-light appearance-none"
                      >
                        <option value="Infrastructure">Infrastructure Development</option>
                        <option value="Commercial">Commercial Construction</option>
                        <option value="Industrial">Industrial Projects</option>
                        <option value="CivilEngineering">Civil Engineering</option>
                        <option value="StructuralSolutions">Structural Solutions</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
                        ▼
                      </div>
                    </div>
                  </div>
                </div>

                {/* Message field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-primary">
                    Project Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Provide details about size, location, and structural parameters..."
                    className="w-full bg-white border border-slate-200 px-4 py-3 text-sm text-primary focus:outline-none focus:border-accent font-light resize-none"
                    required
                  />
                </div>

                {/* Form feedback */}
                {validationError && (
                  <span className="text-xs text-red-600 font-semibold">{validationError}</span>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className="w-full text-center text-xs font-bold uppercase tracking-widest bg-primary hover:bg-slate-800 text-white py-4 transition-colors duration-300 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95 disabled:bg-slate-400 disabled:pointer-events-none"
                >
                  {formStatus === "submitting" ? "Processing Estimates..." : "Submit Consultation Request"}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* Pulsing Floating WhatsApp Shortcut button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center hover:bg-[#20ba5a] group"
        aria-label="Contact MK Infra via WhatsApp"
      >
        <span className="absolute inset-0 rounded-full border border-[#25D366] opacity-75 animate-ping group-hover:hidden" />
        <MessageCircle size={24} className="fill-white text-[#25D366] stroke-1" />
      </a>
    </section>
  );
}

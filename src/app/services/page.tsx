"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, MessageSquare, Check, ShieldAlert, CornerDownRight, HelpCircle } from "lucide-react";
import { SERVICES } from "@/lib/data";
import AnimatedSection from "@/components/UI/AnimatedSection";

export default function Services() {
  const [activeSection, setActiveSection] = useState(SERVICES[0].id);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (const service of SERVICES) {
        const element = document.getElementById(service.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(service.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 100;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
      setActiveSection(id);
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-light py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">Premium Treatments</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-darkGreen leading-tight">
            Our Pest Management Services
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed">
            Professional, scientific, and eco-friendly solutions covering 14 key treatments for residential, commercial, and construction requirements.
          </p>
        </div>

        {/* Outer Flex Container for Sidebar & Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sticky Left Sidebar Navigation */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28 bg-white border border-slate-200/60 rounded-2xl p-4 shadow-sm max-h-[75vh] overflow-y-auto">
            <h3 className="font-heading font-bold text-brand-darkGreen text-sm uppercase tracking-wider mb-4 px-2">
              All Services
            </h3>
            <nav className="flex flex-col gap-1">
              {SERVICES.map((service) => {
                const isActive = activeSection === service.id;
                return (
                  <a
                    key={service.id}
                    href={`#${service.id}`}
                    onClick={(e) => handleAnchorClick(e, service.id)}
                    className={`px-3 py-2 text-xs font-bold rounded-lg text-left transition-colors truncate ${
                      isActive
                        ? "bg-brand-500 text-white"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    {service.title}
                  </a>
                );
              })}
            </nav>
          </aside>

          {/* Detailed Content Pane */}
          <section className="lg:col-span-9 space-y-20">
            {SERVICES.map((service, index) => (
              <AnimatedSection
                key={service.id}
                direction="up"
                className="bg-white rounded-2xl border border-slate-200/60 shadow-md overflow-hidden scroll-mt-28"
              >
                <div id={service.id} className="relative">
                  {/* Service Image Section */}
                  <div className="relative h-64 sm:h-96 w-full bg-slate-100">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                    <div className="absolute bottom-6 left-6 text-white space-y-1">
                      <span className="text-brand-300 font-heading font-bold text-xs uppercase tracking-widest block">
                        Service #{index + 1}
                      </span>
                      <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  {/* Content details */}
                  <div className="p-6 sm:p-8 space-y-8">
                    
                    {/* Overview */}
                    <div className="space-y-3">
                      <h3 className="font-heading font-bold text-lg text-brand-darkGreen border-b border-slate-100 pb-2">
                        Service Overview
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {service.overview}
                      </p>
                    </div>

                    {/* Benefits & Process Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Benefits */}
                      <div className="space-y-4">
                        <h4 className="font-heading font-bold text-base text-brand-darkGreen flex items-center gap-2">
                          <Check className="w-5 h-5 text-brand-600" />
                          <span>Key Benefits</span>
                        </h4>
                        <ul className="space-y-2.5">
                          {service.benefits.map((benefit, bIdx) => (
                            <li key={bIdx} className="flex gap-2.5 items-start text-slate-600 text-xs sm:text-sm">
                              <CornerDownRight className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Treatment Process */}
                      <div className="space-y-4">
                        <h4 className="font-heading font-bold text-base text-brand-darkGreen flex items-center gap-2">
                          <ShieldAlert className="w-5 h-5 text-brand-600" />
                          <span>Treatment Process</span>
                        </h4>
                        <ol className="space-y-3">
                          {service.process.map((step, sIdx) => (
                            <li key={sIdx} className="flex gap-3 items-start text-slate-600 text-xs sm:text-sm">
                              <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-800 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                                {sIdx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    {/* Service specific FAQs */}
                    {service.faqs && service.faqs.length > 0 && (
                      <div className="space-y-4 pt-4 border-t border-slate-100">
                        <h4 className="font-heading font-bold text-base text-brand-darkGreen flex items-center gap-2 mb-3">
                          <HelpCircle className="w-5 h-5 text-brand-600" />
                          <span>FAQs for {service.title}</span>
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {service.faqs.map((faq, fIdx) => (
                            <div key={fIdx} className="bg-slate-50 rounded-xl p-4 border border-slate-200/40 space-y-2">
                              <h5 className="font-heading font-bold text-xs sm:text-sm text-brand-darkGreen">
                                {faq.question}
                              </h5>
                              <p className="text-slate-500 text-xs leading-relaxed">
                                {faq.answer}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action buttons */}
                    <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
                      <button
                        onClick={() => window.dispatchEvent(new CustomEvent('open-call-modal'))}
                        className="btn-primary w-full sm:w-auto px-6 py-3 rounded-full text-center text-xs font-semibold flex items-center justify-center gap-2 shadow-sm focus:outline-none cursor-pointer"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Call Helpline</span>
                      </button>
                      <a
                        href={`https://wa.me/919642180800?text=Hello%20Butterfly%20Pest%20Control,%20I%20have%20an%20inquiry%20regarding%20${encodeURIComponent(service.title)}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/50 text-emerald-800 px-6 py-3 rounded-full text-center text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                      >
                        <MessageSquare className="w-4 h-4 text-emerald-600 fill-emerald-600/10" />
                        <span>WhatsApp Inquiry</span>
                      </a>
                    </div>

                  </div>
                </div>
              </AnimatedSection>
            ))}
          </section>

        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, MessageSquare, ShieldCheck, Clock, CheckCircle } from "lucide-react";
import { SERVICE_AREAS, COMPANY_INFO } from "@/lib/data";
import AnimatedSection from "@/components/UI/AnimatedSection";

export default function ServiceAreas() {
  return (
    <div className="relative overflow-hidden bg-gradient-light py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">Operational Areas</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-darkGreen leading-tight">
            Service Areas in Hyderabad
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed">
            Providing reliable residential and commercial pest management solutions in multiple localities across Twin Cities.
          </p>
        </div>

        {/* Coverage Highlights Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white border border-slate-200/60 rounded-3xl p-8 md:p-12 shadow-sm">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/50 px-3.5 py-1 rounded-full text-emerald-700 text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>24-Hour Fast Turnaround</span>
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-darkGreen leading-tight">
                Prompt Service Delivery Where You Need It
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm">
                Pest threats can occur suddenly, risking health and assets. To serve you better, our teams are stationed locally, ensuring quick response times within Serilingampally, Madhapur, Hitech City, and neighboring sectors.
              </p>
              <ul className="space-y-3">
                {[
                  "Equipped mobile vans for quick site reaches.",
                  "Localized technicians who understand pest patterns of specific areas.",
                  "Zero travel surcharge for scheduled inspections.",
                  "Flexible slots (morning surveys, evening treatments)."
                ].map((highlight, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start text-xs sm:text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Actions Panel */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-6 md:p-8 space-y-6">
              <h3 className="font-heading font-bold text-brand-darkGreen text-lg">Need Immediate Assistance?</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Connect with our local service manager right now to secure the earliest appointment slot in your area.
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => window.dispatchEvent(new CustomEvent('open-call-modal'))}
                  className="btn-primary w-full py-3.5 px-6 rounded-xl font-bold flex items-center justify-center gap-2 text-sm focus:outline-none cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Helpline</span>
                </button>
                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 py-3.5 px-6 rounded-xl font-bold flex items-center justify-center gap-2 text-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600 fill-emerald-600/10" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed local areas grid */}
        <section className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-heading text-xl font-bold text-brand-darkGreen">Locality Coverage Details</h3>
            <p className="text-slate-500 text-xs mt-1">
              Select list of major regions covered by our active inspection networks:
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {SERVICE_AREAS.map((area, idx) => (
              <AnimatedSection
                key={area}
                delay={idx * 0.05}
                className="bg-white hover:bg-brand-50/20 border border-slate-200/60 rounded-xl p-5 text-center flex flex-col items-center justify-center shadow-sm group hover:border-brand-300 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 mb-3 group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-sm text-slate-800 group-hover:text-brand-darkGreen transition-colors">
                  {area}
                </h4>
                <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-semibold">Active Coverage</p>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* Service area check callout */}
        <section className="text-center bg-slate-900 text-white rounded-3xl p-8 md:p-12 max-w-4xl mx-auto border border-slate-800 shadow-xl">
          <div className="max-w-2xl mx-auto space-y-6">
            <h3 className="font-heading text-2xl font-bold">Outside These Areas?</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              We frequently expand our schedules to cover areas around Secunderabad and outskirts of Hyderabad for large-scale commercial programs and anti-termite projects. Contact our help desk to arrange custom technician visits.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary px-8 py-3.5 rounded-full font-bold text-sm flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Request Custom Check</span>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

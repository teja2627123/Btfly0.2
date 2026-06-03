"use client";

import React from "react";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import { COMPANY_INFO } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import AnimatedSection from "@/components/UI/AnimatedSection";

export default function Contact() {
  return (
    <div className="relative overflow-hidden bg-gradient-light py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">Get Connected</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
            Contact Butterfly Pest Control
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed">
            Reach out to our Hyderabad team for instant scheduling, consultation, or custom corporate service contracts.
          </p>
        </div>

        {/* Contact Grid Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="font-heading text-2xl font-bold text-slate-900 mb-6">Contact Information</h2>
            
            {/* Cards List */}
            <div className="space-y-6">
              
              {/* Phone Card */}
              <div className="flex gap-4 p-5 bg-white border border-slate-200/60 rounded-2xl shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Immediate Helpline</p>
                  <a href={`tel:${COMPANY_INFO.phone}`} className="font-heading font-bold text-slate-900 text-base hover:text-brand-600 transition-colors block">
                    {COMPANY_INFO.phone}
                  </a>
                  <a href={`tel:${COMPANY_INFO.phone}`} className="text-xs text-slate-500 hover:underline">
                    Click to place call
                  </a>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="flex gap-4 p-5 bg-white border border-slate-200/60 rounded-2xl shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <MessageSquare className="w-6 h-6 fill-emerald-600/10" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">WhatsApp Chat Support</p>
                  <a href={COMPANY_INFO.whatsappLink} target="_blank" rel="noopener noreferrer" className="font-heading font-bold text-slate-900 text-base hover:text-brand-600 transition-colors block">
                    {COMPANY_INFO.phone}
                  </a>
                  <a href={COMPANY_INFO.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-500 hover:underline">
                    Start live conversation
                  </a>
                </div>
              </div>

              {/* Email Card */}
              <div className="flex gap-4 p-5 bg-white border border-slate-200/60 rounded-2xl shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Email Desk</p>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="font-heading font-bold text-slate-900 text-sm sm:text-base hover:text-brand-600 transition-colors block break-all">
                    {COMPANY_INFO.email}
                  </a>
                  <p className="text-xs text-slate-400">Response time: within 2 hours</p>
                </div>
              </div>

              {/* Address Card */}
              <div className="flex gap-4 p-5 bg-white border border-slate-200/60 rounded-2xl shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1 text-sm text-slate-600 leading-relaxed">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1">Corporate Address</p>
                  <span className="font-heading font-bold text-slate-900 block text-xs sm:text-sm">
                    {COMPANY_INFO.name}
                  </span>
                  <span>{COMPANY_INFO.address.line1}</span><br />
                  <span>{COMPANY_INFO.address.line2}</span><br />
                  <span>{COMPANY_INFO.address.line3}</span><br />
                  <span>{COMPANY_INFO.address.line4}</span>
                </div>
              </div>

              {/* Working Hours Card */}
              <div className="flex gap-4 p-5 bg-white border border-slate-200/60 rounded-2xl shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="space-y-1 text-sm text-slate-600">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Business Hours</p>
                  <span className="font-bold text-slate-800 block text-xs sm:text-sm">
                    {COMPANY_INFO.workingHours}
                  </span>
                  <p className="text-xs text-slate-400">Open on all public holidays</p>
                </div>
              </div>

            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </section>

        {/* Embedded Map Section */}
        <section className="mb-20">
          <AnimatedSection direction="up" className="bg-white border border-slate-200/60 p-4 rounded-3xl shadow-md overflow-hidden">
            <h3 className="font-heading font-bold text-slate-900 text-lg mb-4 px-2">Find Us On Google Maps</h3>
            <div className="relative w-full h-[400px] rounded-2xl overflow-hidden bg-slate-100">
              <iframe
                title="Butterfly Pest Control Location Map"
                src="https://maps.google.com/maps?q=Flat%20104,%20Opposite%20Hanuman%20Temple,%20Jawahar%20Nagar,%20Yousufguda,%20Hyderabad,%20Telangana%20500045&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>
          </AnimatedSection>
        </section>

      </div>
    </div>
  );
}

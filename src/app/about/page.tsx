"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Target, Eye, Quote, ArrowRight, Award, Heart, ShieldCheck } from "lucide-react";
import { TEAM_MEMBERS } from "@/lib/data";
import AnimatedSection from "@/components/UI/AnimatedSection";

export default function About() {
  return (
    <div className="relative overflow-hidden bg-gradient-light py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Hero Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 flex flex-col items-center">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">About Our Firm</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-darkGreen leading-tight">
            About Butterfly Pest Control
          </h1>
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/50 px-4 py-2 rounded-full text-brand-darkGreen text-xs font-bold shadow-sm my-1">
            <ShieldCheck className="w-4 h-4 text-brand-darkGreen shrink-0" />
            <span>Government Approved & Licensed Pest Control Company</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">
            Delivering safe, eco-friendly, and highly effective pest management services across Hyderabad.
          </p>
        </div>

        {/* Company Introduction Section */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-brand-200/40 rounded-2xl transform -rotate-2 blur-sm" />
              <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-white">
                <Image
                  src="/about_company.png"
                  alt="Butterfly Pest Control Services"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Intro Text Column */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-darkGreen">
                Professional Pest Management With A Personal Commitment
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Butterfly Pest Control Services Pvt Ltd was established with the vision of safeguarding homes and commercial buildings in Hyderabad from destructive and disease-carrying pests. Our reputation is built on providing targeted treatments that resolve pest outbreaks at their nesting source.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                As a fully registered and certified pest control provider, we work closely with property developers, corporate facilities managers, and homeowners. Our methods combine advanced biological baiting techniques, chemical barriers, and exclusion methods to ensure that spaces remain clean, safe, and hygienic.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex gap-2.5 items-start">
                  <div className="w-9 h-9 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-brand-darkGreen">Expert Exterminators</h4>
                    <p className="text-xs text-slate-400">Certified technicians</p>
                  </div>
                </div>
                <div className="flex gap-2.5 items-start">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-brand-darkGreen">Eco-Friendly</h4>
                    <p className="text-xs text-slate-400">Low toxicity chemicals</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Cards */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission Card */}
            <AnimatedSection
              direction="right"
              className="bg-white rounded-2xl p-8 border border-slate-200/60 shadow-sm relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-50/50 rounded-bl-full flex items-center justify-center transition-colors group-hover:bg-brand-50">
                <Target className="w-8 h-8 text-brand-500 mr-2 mb-2" />
              </div>
              <div className="space-y-4 max-w-lg">
                <h3 className="font-heading font-bold text-2xl text-brand-darkGreen">Our Mission</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Our mission is to deliver safe, reliable, eco-friendly, and effective pest control services that create cleaner, healthier, and pest-free environments for our clients. We strive to provide peace of mind by employing scientific pest management methods that pose zero hazards to families, pets, and workplace personnel.
                </p>
              </div>
            </AnimatedSection>

            {/* Vision Card */}
            <AnimatedSection
              direction="left"
              className="bg-white rounded-2xl p-8 border border-slate-200/60 shadow-sm relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50/50 rounded-bl-full flex items-center justify-center transition-colors group-hover:bg-emerald-50">
                <Eye className="w-8 h-8 text-emerald-600 mr-2 mb-2" />
              </div>
              <div className="space-y-4 max-w-lg">
                <h3 className="font-heading font-bold text-2xl text-brand-darkGreen">Our Vision</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  To be recognized as Hyderabad&apos;s most trusted, eco-friendly, and result-oriented pest management partner. We aspire to set the standard for operational integrity, service quality, and biological safety, helping homes and businesses flourish in pest-free environments.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Leadership Team Section */}
        <section className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">Executive Team</span>
            <h2 className="font-heading text-3xl font-bold text-brand-darkGreen">Meet Our Leadership</h2>
            <p className="text-slate-500 text-sm">
              The core professionals driving quality standards and customer support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {TEAM_MEMBERS.map((member, idx) => (
              <AnimatedSection
                key={idx}
                delay={idx * 0.1}
                className="bg-white rounded-3xl border border-slate-200/60 shadow-md hover:shadow-xl p-8 flex flex-col items-center text-center group hover:border-brand-400 transition-all duration-300 relative overflow-hidden"
              >
                {/* Visual Accent Top Bar */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-400 to-emerald-600" />
                
                <div className="relative w-36 h-36 rounded-full overflow-hidden border-4 border-white ring-4 ring-brand-100 mb-6 bg-brand-50 shadow-inner group-hover:ring-brand-200 transition-all duration-300">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-heading font-bold text-2xl text-brand-darkGreen mb-1.5 transition-colors">
                  {member.name}
                </h3>
                <span className="text-xs text-brand-600 uppercase tracking-widest font-bold mb-4 bg-brand-50 border border-brand-200/50 px-3.5 py-1 rounded-full">
                  {member.role}
                </span>
                <p className="text-slate-500 text-sm leading-relaxed font-normal">
                  {member.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* Leadership Message Card */}
        <AnimatedSection className="max-w-4xl mx-auto mb-20 bg-slate-900 text-white rounded-2xl p-8 md:p-12 relative overflow-hidden border border-slate-800 shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-800/10 rounded-bl-full pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="w-14 h-14 rounded-full bg-brand-600/30 flex items-center justify-center shrink-0">
              <Quote className="w-7 h-7 text-brand-400 fill-brand-400/20" />
            </div>
            <div className="space-y-4">
              <h4 className="font-heading text-lg md:text-xl font-semibold italic text-slate-100">
                &quot;Together, our leadership team is committed to providing trusted, eco-friendly, and result-oriented pest control services throughout Hyderabad.&quot;
              </h4>
              <p className="text-xs text-slate-400">
                — Karthik Kumar Gandikota & Hemanth Kumar Gandikota
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* CTA to Booking */}
        <AnimatedSection className="text-center bg-brand-50 border border-brand-200/60 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
          <h3 className="font-heading text-2xl font-bold text-brand-darkGreen mb-3">Ready to Secure Your Space?</h3>
          <p className="text-slate-600 text-sm max-w-xl mx-auto mb-6">
            Contact Butterfly Pest Control today. Schedule a free site visit and get a professional, custom chemical barrier or gel bait plan tailored for your premises.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary px-8 py-3.5 rounded-full font-bold text-sm flex items-center gap-2">
              <span>Book Free Inspection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-call-modal'))}
              className="btn-outline bg-white px-8 py-3.5 rounded-full font-bold text-sm focus:outline-none cursor-pointer"
            >
              Call Helpline
            </button>
          </div>
        </AnimatedSection>

      </div>
    </div>
  );
}

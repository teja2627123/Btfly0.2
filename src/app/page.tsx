"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MessageSquare,
  ShieldCheck,
  CheckCircle,
  Clock,
  Award,
  Users,
  Home as HomeIcon,
  Briefcase,
  ChevronDown,
  ChevronUp,
  MapPin,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  COMPANY_INFO,
  PROCESS_STEPS,
  TESTIMONIALS,
  FAQS,
  SERVICES,
  SERVICE_AREAS
} from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import AnimatedSection from "@/components/UI/AnimatedSection";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Select top 3 services for display on home page
  const featuredServices = SERVICES.slice(0, 3);


  return (
    <div className="relative overflow-hidden bg-gradient-light">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-8 pb-16 overflow-hidden">
        {/* Background Imagery / Ambient lights */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/clean_home_bg.png"
            alt="Pest Control Treatment Background"
            fill
            className="object-cover object-center opacity-10 filter brightness-[0.8] contrast-[1.1]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-50 via-slate-50/90 to-brand-50/40" />
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-200/30 blur-3xl" />
          <div className="absolute bottom-10 -left-20 w-80 h-80 rounded-full bg-emerald-200/20 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-brand-100/60 border border-brand-200/80 px-4 py-1.5 rounded-full text-brand-700 text-xs font-semibold uppercase tracking-wider"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Top-Rated Pest Control in Hyderabad</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-darkGreen tracking-tight leading-none"
              >
                Serving Hyderabad with <span className="text-gradient">Silent Wings</span>, Powerful Results.
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/50 px-4 py-2 rounded-full text-brand-darkGreen text-xs sm:text-sm font-bold shadow-sm"
              >
                <ShieldCheck className="w-4 h-4 sm:w-5 h-5 text-brand-darkGreen shrink-0" />
                <span>Government Approved & Licensed Pest Control Company</span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                Professional, eco-friendly, and safe pest management services for your home and office. Clear your spaces of termites, cockroaches, rodents, bed bugs, and more today.
              </motion.p>

              {/* Call to Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
              >
                <Link
                  href="/contact"
                  className="btn-primary w-full sm:w-auto px-8 py-4 rounded-full text-center font-bold flex items-center justify-center gap-2.5 shadow-lg shadow-brand-500/20"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>Book Free Inspection</span>
                </Link>

                <button
                  onClick={() => window.dispatchEvent(new CustomEvent('open-call-modal'))}
                  className="w-full sm:w-auto bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold px-8 py-4 rounded-full flex items-center justify-center gap-2 transition-all shadow-sm focus:outline-none cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-brand-500" />
                  <span>Call Now</span>
                </button>

                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200/50 text-emerald-700 font-bold px-8 py-4 rounded-full flex items-center justify-center gap-2 transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-500 fill-emerald-500/10" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </motion.div>

              {/* USP mini-labels */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/60 max-w-lg mx-auto lg:mx-0"
              >
                <div className="text-center lg:text-left">
                  <h4 className="font-heading font-bold text-xl sm:text-2xl text-brand-600">100%</h4>
                  <p className="text-slate-500 text-xs font-medium">Safe & Eco-Safe</p>
                </div>
                <div className="text-center lg:text-left">
                  <h4 className="font-heading font-bold text-xl sm:text-2xl text-brand-600">10+</h4>
                  <p className="text-slate-500 text-xs font-medium">Local Areas</p>
                </div>
                <div className="text-center lg:text-left">
                  <h4 className="font-heading font-bold text-xl sm:text-2xl text-brand-600">5-Star</h4>
                  <p className="text-slate-500 text-xs font-medium">Client Reviews</p>
                </div>
              </motion.div>
            </div>

            {/* Right Card / Visual Column */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-brand-400 to-brand-600 rounded-2xl transform rotate-2 opacity-5 blur-sm" />
              <div className="relative bg-white rounded-2xl p-4 shadow-xl border border-slate-100">
                <div className="relative h-64 sm:h-80 w-full rounded-xl overflow-hidden mb-4 bg-brand-50">
                  <Image
                    src="/exterminator_hero.png"
                    alt="Certified Professional Exterminator"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3 text-center">
                  <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-1">Our Team</span>
                  <h3 className="font-heading text-lg font-bold text-slate-900">Certified Professional Exterminators</h3>
                  <p className="text-xs text-slate-500 mt-1">Providing state-of-the-art residential and commercial hygiene standards.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT BRIEF */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="right" className="relative h-96 rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-brand-50">
              <Image
                src="/residential_pest.png"
                alt="Pest Control Service Technicians"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md px-4 py-3 rounded-lg border border-slate-800 text-white flex items-center gap-3">
                <Award className="w-8 h-8 text-brand-400" />
                <div>
                  <h4 className="font-bold text-sm">CIB Approved</h4>
                  <p className="text-[11px] text-slate-300">Certified Green Chemicals Only</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">About Our Company</span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brand-darkGreen">
                  Complete Pest Solutions With Safe, Silent Efficiency
                </h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Butterfly Pest Control Services Pvt Ltd provides professional, certified pest management solutions for residential, commercial, and industrial properties across Hyderabad.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Our mission is to deliver safe, reliable, eco-friendly, and effective pest control services that create cleaner, healthier, and pest-free environments for our clients. We use modern methods that remove pests cleanly while keeping your family, pets, and workplace safe.
              </p>
              <div className="flex gap-4 pt-2">
                <Link href="/about" className="btn-primary px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2">
                  <span>Learn More About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">Our Standards</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brand-darkGreen">Why Choose Butterfly Pest Control?</h2>
            <p className="text-slate-500 text-sm">
              We stand apart through our commitment to environment safety, prompt delivery, and long-term results.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="w-6 h-6 text-brand-600" />,
                title: "Experienced Professionals",
                desc: "Our technicians are highly trained, background-checked, and experts in locating and solving target pest problems."
              },
              {
                icon: <ShieldCheck className="w-6 h-6 text-brand-600" />,
                title: "Safe & Eco-Friendly Solutions",
                desc: "We use only government-approved (CIB), low-toxicity, and odourless chemicals safe for children, pets, and plants."
              },
              {
                icon: <Award className="w-6 h-6 text-brand-600" />,
                title: "Affordable Pricing",
                desc: "Transparent quotes with no hidden charges. We offer highly cost-efficient packages for annual maintenance contracts."
              },
              {
                icon: <Clock className="w-6 h-6 text-brand-600" />,
                title: "Fast Response Time",
                desc: "Emergency pest infestations require instant responses. We arrange site inspections within 24 hours of contact."
              },
              {
                icon: <HomeIcon className="w-6 h-6 text-brand-600" />,
                title: "Residential Services",
                desc: "Full sanitization, gel baiting, and sprays for villas, flats, and standalone houses designed around household routines."
              },
              {
                icon: <Briefcase className="w-6 h-6 text-brand-600" />,
                title: "Commercial Services",
                desc: "Integrated Pest Management (IPM) designed for restaurants, corporate offices, warehouses, and factories with compliance audits."
              },
              {
                icon: <CheckCircle className="w-6 h-6 text-brand-600" />,
                title: "Customer Satisfaction",
                desc: "We prioritize complete resolution. If pests return during the warranty period, we retreat your space for free."
              }
            ].map((feature, idx) => (
              <AnimatedSection
                key={idx}
                delay={idx * 0.05}
                className="bg-white rounded-2xl p-6 border border-slate-200/50 hover:border-brand-300 shadow-sm hover:shadow-md transition-all duration-300 flex gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                  {feature.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="font-heading font-bold text-lg text-brand-darkGreen">{feature.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES GRID (FEATURED) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">Extermination & Defense</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brand-darkGreen">Our Professional Services</h2>
              <p className="text-slate-500 text-sm max-w-xl">
                We handle a broad range of residential and commercial pest threats with targeted, effective treatments.
              </p>
            </div>
            <Link
              href="/services"
              className="btn-outline px-6 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 hover:bg-brand-50"
            >
              <span>View All 14 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, idx) => (
              <AnimatedSection
                key={service.id}
                delay={idx * 0.1}
                className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full"
              >
                <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="font-heading font-bold text-xl text-brand-darkGreen group-hover:text-brand-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed">
                      {service.overview}
                    </p>
                  </div>
                  <div className="pt-6 border-t border-slate-200/50 mt-6 flex items-center justify-between">
                    <Link
                      href={`/services#${service.id}`}
                      className="text-brand-600 hover:text-brand-700 text-sm font-bold inline-flex items-center gap-1.5"
                    >
                      <span>Read Treatment Plan</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROCESS SECTION */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-brand-800/20 blur-3xl" />
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-emerald-800/10 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-brand-400 uppercase tracking-widest block">How We Work</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">Our 4-Step Scientific Process</h2>
            <p className="text-slate-400 text-sm">
              We apply systematic steps to ensure that pests are not just cleared temporarily, but kept away for good.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connector Line for Desktop */}
            <div className="hidden md:block absolute top-12 left-1/8 right-1/8 h-0.5 bg-gradient-to-r from-brand-800 via-brand-500 to-brand-800 z-0" />

            {PROCESS_STEPS.map((step, idx) => (
              <AnimatedSection
                key={idx}
                delay={idx * 0.1}
                className="relative bg-slate-800/50 border border-slate-800 hover:border-brand-700 p-6 rounded-2xl text-center group transition-all duration-300 z-10"
              >
                <div className="w-14 h-14 rounded-full bg-brand-600 text-white font-bold font-heading text-lg flex items-center justify-center mx-auto mb-5 shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform duration-200">
                  {step.step}
                </div>
                <h3 className="font-heading font-bold text-lg text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{step.description}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">Reviews</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brand-darkGreen">What Our Clients Say</h2>
            <p className="text-slate-500 text-sm">
              Read verified testimonials from commercial managers and residential homeowners in Hyderabad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test, idx) => (
              <AnimatedSection
                key={test.id}
                delay={idx * 0.1}
                className="bg-slate-50 border border-slate-200/50 rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-sm relative"
              >
                <div className="space-y-4">
                  {/* Rating stars */}
                  <div className="flex gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <span key={i} className="text-amber-400 text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm italic leading-relaxed">
                    &ldquo;{test.text}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200/50">
                  <h4 className="font-bold text-slate-900 text-sm">{test.name}</h4>
                  <p className="text-xs text-slate-400">{test.role}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQS */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">Common Inquiries</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brand-darkGreen">Frequently Asked Questions</h2>
            <p className="text-slate-500 text-sm">
              Got questions? We have compiled responses to typical concerns regarding safe pest treatments.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200/60 rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-4.5 text-left flex justify-between items-center font-heading font-bold text-sm sm:text-base text-slate-900 hover:bg-slate-50 focus:outline-none transition-colors"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-brand-500 shrink-0 ml-4" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 ml-4" />}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-6 pb-5 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. SERVICE AREAS SUMMARY */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">Coverage Regions</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brand-darkGreen">Serving Hyderabad & Secunderabad</h2>
            <p className="text-slate-500 text-sm">
              We provide rapid response inspection services in all key operational zones across the Twin Cities.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 max-w-4xl mx-auto">
            {SERVICE_AREAS.map((area) => (
              <Link
                key={area}
                href="/service-areas"
                className="flex items-center gap-2 bg-slate-50 hover:bg-brand-50 border border-slate-200/80 hover:border-brand-200 px-4 py-2.5 rounded-full text-slate-700 hover:text-brand-700 font-semibold text-sm transition-all shadow-sm"
              >
                <MapPin className="w-4 h-4 text-brand-500 shrink-0" />
                <span>{area}</span>
              </Link>
            ))}
          </div>

          <p className="text-slate-400 text-xs mt-8">
            Don&apos;t see your locality? <Link href="/contact" className="text-brand-600 font-semibold underline">Contact us</Link> to check if our technicians can visit your area.
          </p>
        </div>
      </section>

      {/* 9. BOOKING FORM SECTION */}
      <section id="inspection-form" className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Info block */}
            <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
              <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">Get in Touch</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brand-darkGreen leading-tight">
                Schedule Your Free Property Inspection Today
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Take the first step towards a clean and hygienic property. Our certified pest management experts will visit your space, audit the risk levels, and design a customized eradication plan entirely for free.
              </p>
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Immediate Helpline</p>
                    <button
                      onClick={() => window.dispatchEvent(new CustomEvent('open-call-modal'))}
                      className="font-heading font-bold text-brand-darkGreen hover:text-brand-600 transition-colors text-left focus:outline-none"
                    >
                      {COMPANY_INFO.phone} / {COMPANY_INFO.phoneSecondary}
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">WhatsApp Desk</p>
                    <a href={COMPANY_INFO.whatsappLink} target="_blank" rel="noopener noreferrer" className="font-heading font-bold text-slate-900 hover:text-brand-600 transition-colors">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Form container */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

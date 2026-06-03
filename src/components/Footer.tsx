import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";
import { COMPANY_INFO } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-brand-800 bg-white p-0.5 shadow-sm">
                <Image
                  src="/logo.png"
                  alt="Butterfly Pest Control Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-white leading-tight">
                  BUTTERFLY
                </span>
                <span className="text-[10px] uppercase tracking-wider text-brand-400 font-semibold leading-none">
                  Pest Control Services
                </span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed pt-2">
              Serving Hyderabad with Silent Wings, Powerful Results. Safe, eco-friendly, and highly effective pest control solutions for home and business.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-brand-600 hover:text-white flex items-center justify-center transition-colors duration-200"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-brand-600 hover:text-white flex items-center justify-center transition-colors duration-200"
                aria-label="Phone"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-brand-600 hover:text-white flex items-center justify-center transition-colors duration-200"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-semibold text-base mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-brand-500">
              Quick Links
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link href="/" className="hover:text-brand-400 transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-400 transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-brand-400 transition-colors duration-200">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/service-areas" className="hover:text-brand-400 transition-colors duration-200">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-400 transition-colors duration-200">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-heading font-semibold text-base mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-brand-500">
              Contact Info
            </h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-brand-400 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-brand-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors break-all">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-5 h-5 text-brand-400 shrink-0" />
                <span>{COMPANY_INFO.workingHours}</span>
              </li>
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-brand-400 shrink-0" />
                <span className="leading-relaxed">
                  {COMPANY_INFO.address.line1},<br />
                  {COMPANY_INFO.address.line2},<br />
                  {COMPANY_INFO.address.line3},<br />
                  {COMPANY_INFO.address.line4}
                </span>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-white font-heading font-semibold text-base mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-brand-500">
              Locations Covered
            </h3>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              Providing top-rated pest management solutions throughout key locations in Hyderabad:
            </p>
            <div className="flex flex-wrap gap-2">
              {["Yousufguda", "Madhapur", "Hitech City", "Gachibowli", "Kondapur", "Jubilee Hills", "Banjara Hills"].map((area) => (
                <Link
                  key={area}
                  href="/service-areas"
                  className="text-[12px] bg-slate-800 hover:bg-brand-900/60 hover:text-white px-2.5 py-1 rounded text-slate-400 transition-colors"
                >
                  {area}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} Butterfly Pest Control Services Pvt Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/services" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="/services" className="hover:text-slate-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

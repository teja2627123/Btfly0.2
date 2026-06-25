"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/lib/data";

export default function MobileStickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-3 py-3 md:hidden flex items-center gap-2 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
      {/* Call Button */}
      <button
        onClick={() => window.dispatchEvent(new CustomEvent('open-call-modal'))}
        className="flex-1 flex flex-col items-center justify-center gap-0.5 bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 px-1 rounded-xl text-xs font-semibold transition-colors focus:outline-none"
      >
        <Phone className="w-4 h-4 text-brand-600" />
        <span>Call Now</span>
      </button>

      {/* WhatsApp Button */}
      <a
        href={COMPANY_INFO.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center gap-0.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 py-2.5 px-1 rounded-xl text-xs font-semibold transition-colors"
      >
        <MessageSquare className="w-4 h-4 text-emerald-600 fill-emerald-600/10" />
        <span>WhatsApp</span>
      </a>

      {/* Get Free Inspection Button */}
      <Link
        href="/contact"
        className="flex-[1.5] flex items-center justify-center gap-1.5 bg-brand-500 hover:bg-brand-600 text-white py-3 px-2 rounded-xl text-xs font-bold shadow-md shadow-brand-500/10 transition-colors"
      >
        <ShieldCheck className="w-4 h-4" />
        <span>Free Inspection</span>
      </Link>
    </div>
  );
}

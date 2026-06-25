"use client";

import React from "react";
import { MessageSquare, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { COMPANY_INFO } from "@/lib/data";

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-24 right-6 z-40 flex flex-col gap-4 md:bottom-6 md:right-6">
      {/* WhatsApp Button */}
      <motion.a
        href={COMPANY_INFO.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg flex items-center justify-center relative group cursor-pointer"
        aria-label="WhatsApp Us"
      >
        <span className="absolute right-16 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-md">
          Chat on WhatsApp
        </span>
        <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping pointer-events-none" />
        <MessageSquare className="w-6 h-6 fill-white" />
      </motion.a>

      {/* Call Button */}
      <motion.button
        onClick={() => window.dispatchEvent(new CustomEvent('open-call-modal'))}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.7 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 rounded-full bg-brand-500 hover:bg-brand-600 text-white shadow-lg flex items-center justify-center relative group cursor-pointer focus:outline-none"
        aria-label="Call Us"
      >
        <span className="absolute right-16 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-md">
          Call: 9642180800 / 7671080105
        </span>
        <span className="absolute inset-0 rounded-full bg-brand-500/30 animate-pulse pointer-events-none" />
        <Phone className="w-6 h-6 fill-white" />
      </motion.button>
    </div>
  );
}

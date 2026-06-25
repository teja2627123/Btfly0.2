"use client";

import React, { useState, useEffect } from "react";
import { X, Phone, MessageSquare, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { COMPANY_INFO } from "@/lib/data";

export default function CallModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-call-modal", handleOpen);
    return () => window.removeEventListener("open-call-modal", handleOpen);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative bg-white w-full max-w-md rounded-3xl border border-slate-200 shadow-2xl p-6 md:p-8 overflow-hidden z-10"
          >
            {/* Close Trigger */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header info */}
            <div className="text-center space-y-4 mb-6">
              <div className="flex justify-center">
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200/50 px-3 py-1 rounded-full text-emerald-800 text-[11px] font-bold shadow-sm uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-darkGreen" />
                  <span>Licensed & Approved</span>
                </span>
              </div>
              <h3 className="font-heading font-bold text-xl text-brand-darkGreen">
                Contact Butterfly Pest Control
              </h3>
              <p className="text-slate-500 text-xs leading-relaxed max-w-xs mx-auto">
                Government Approved & Licensed Pest Control Company. Connect directly with our active operational support desk.
              </p>
            </div>

            {/* Dialing Options */}
            <div className="space-y-3.5">
              {/* Primary Helpline */}
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                className="flex items-center justify-between gap-4 p-4 bg-brand-50 hover:bg-brand-100/80 border border-brand-200/50 rounded-2xl group transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center shadow-md shadow-brand-500/10 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-brand-700 uppercase tracking-wider font-semibold">Primary Helpline</p>
                    <span className="font-heading font-bold text-slate-800 text-sm group-hover:text-brand-800 transition-colors">
                      {COMPANY_INFO.phone}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-brand-600 font-semibold group-hover:translate-x-1 transition-transform">Call Now &rarr;</span>
              </a>

              {/* Secondary Line */}
              <a
                href={`tel:${COMPANY_INFO.phoneSecondary?.replace(/\s+/g, "")}`}
                className="flex items-center justify-between gap-4 p-4 bg-slate-50 hover:bg-slate-100/80 border border-slate-200/60 rounded-2xl group transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 text-white flex items-center justify-center shadow-md shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Secondary Line</p>
                    <span className="font-heading font-bold text-slate-800 text-sm group-hover:text-slate-900 transition-colors">
                      {COMPANY_INFO.phoneSecondary}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-slate-500 font-semibold group-hover:translate-x-1 transition-transform">Call Now &rarr;</span>
              </a>

              {/* WhatsApp Support */}
              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-4 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200/50 rounded-2xl group transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/10 shrink-0">
                    <MessageSquare className="w-5 h-5 fill-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-emerald-700 uppercase tracking-wider font-semibold">WhatsApp Chat</p>
                    <span className="font-heading font-bold text-slate-800 text-sm group-hover:text-emerald-800 transition-colors">
                      {COMPANY_INFO.phone}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-emerald-600 font-semibold group-hover:translate-x-1 transition-transform">Chat Now &rarr;</span>
              </a>
            </div>

            {/* Operating Hours Details */}
            <div className="mt-6 pt-4 border-t border-slate-100 text-center">
              <p className="text-[10px] text-slate-400">
                Operating Hours: {COMPANY_INFO.workingHours}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

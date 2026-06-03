"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { SERVICES, SERVICE_AREAS } from "@/lib/data";

interface ContactFormData {
  fullName: string;
  mobile: string;
  email: string;
  location: string;
  serviceRequired: string;
  message: string;
}

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormData>({
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      location: "",
      serviceRequired: "",
      message: ""
    }
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError("");
    setSubmitSuccess(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitSuccess(true);
        reset();
      } else {
        setSubmitError(result.error || "Something went wrong. Please try again.");
      }
    } catch {
      setSubmitError("Failed to submit form. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 p-6 md:p-8 shadow-md">
      {submitSuccess ? (
        <div className="text-center py-8 px-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 mb-4">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="font-heading font-bold text-2xl text-slate-900 mb-3">Inquiry Received!</h3>
          <p className="text-slate-600 max-w-md mx-auto leading-relaxed">
            Thank you for contacting Butterfly Pest Control. Our team will contact you shortly.
          </p>
          <button
            onClick={() => setSubmitSuccess(false)}
            className="mt-6 btn-outline px-6 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-2"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <h3 className="font-heading font-bold text-xl text-slate-900 mb-1">Book Free Inspection</h3>
          <p className="text-slate-500 text-sm mb-4">
            Enter your details and our specialists will arrange a zero-cost site survey.
          </p>

          {submitError && (
            <div className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              id="fullName"
              placeholder="Enter your full name"
              {...register("fullName", { required: "Full name is required" })}
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.fullName ? "border-red-300 focus:ring-red-100" : "border-slate-200 focus:border-brand-500 focus:ring-brand-100"
              } focus:outline-none focus:ring-4 transition-all text-sm text-slate-800 placeholder:text-slate-400`}
            />
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
          </div>

          {/* Contact Fields (Grid on Desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Mobile Number */}
            <div>
              <label htmlFor="mobile" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Mobile Number *
              </label>
              <input
                type="tel"
                id="mobile"
                placeholder="10 digit number"
                {...register("mobile", {
                  required: "Mobile number is required",
                  pattern: {
                    value: /^[6-9]\d{9}$/,
                    message: "Please enter a valid 10-digit mobile number"
                  }
                })}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.mobile ? "border-red-300 focus:ring-red-100" : "border-slate-200 focus:border-brand-500 focus:ring-brand-100"
                } focus:outline-none focus:ring-4 transition-all text-sm text-slate-800 placeholder:text-slate-400`}
              />
              {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile.message}</p>}
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                placeholder="name@example.com"
                {...register("email", {
                  required: "Email address is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.email ? "border-red-300 focus:ring-red-100" : "border-slate-200 focus:border-brand-500 focus:ring-brand-100"
                } focus:outline-none focus:ring-4 transition-all text-sm text-slate-800 placeholder:text-slate-400`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Location */}
            <div>
              <label htmlFor="location" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Your Location *
              </label>
              <select
                id="location"
                {...register("location", { required: "Please select a location" })}
                className={`w-full px-4 py-3 rounded-xl border bg-white ${
                  errors.location ? "border-red-300 focus:ring-red-100" : "border-slate-200 focus:border-brand-500 focus:ring-brand-100"
                } focus:outline-none focus:ring-4 transition-all text-sm text-slate-800`}
              >
                <option value="">Select your area</option>
                {SERVICE_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
              {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
            </div>

            {/* Service Required */}
            <div>
              <label htmlFor="serviceRequired" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Service Required *
              </label>
              <select
                id="serviceRequired"
                {...register("serviceRequired", { required: "Please select a service" })}
                className={`w-full px-4 py-3 rounded-xl border bg-white ${
                  errors.serviceRequired ? "border-red-300 focus:ring-red-100" : "border-slate-200 focus:border-brand-500 focus:ring-brand-100"
                } focus:outline-none focus:ring-4 transition-all text-sm text-slate-800`}
              >
                <option value="">Select a service</option>
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
              {errors.serviceRequired && <p className="text-red-500 text-xs mt-1">{errors.serviceRequired.message}</p>}
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
              Additional Details / Message
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Describe your pest issue (optional)"
              {...register("message")}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-brand-100 focus:outline-none focus:ring-4 transition-all text-sm text-slate-800 placeholder:text-slate-400 resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary py-3.5 px-6 rounded-xl font-bold flex items-center justify-center gap-2 text-sm disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Submitting request...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Free Inspection Request</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

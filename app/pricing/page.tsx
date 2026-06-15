"use client";

import Link from "next/link";
import { Check, MessageSquare, Phone, ShieldCheck } from "lucide-react";

export default function PricingPage() {
  const plans = [
    {
      name: "Starter ATS CV",
      price: "AED 20",
      description: "Ideal for fresh graduates or professionals with existing content looking for formatting compliance.",
      features: [
        "ATS-Friendly Format Layout",
        "Chronological structure",
        "Delivered in Editable Word Format",
        "Suitable for UAE local boards",
        "Standard email delivery (3 days)"
      ],
      whatsappMsg: "Hi NextUp Careers! I am interested in the Starter ATS CV Package (AED 20). Please guide me on the next steps."
    },
    {
      name: "Premium Professional CV",
      price: "AED 45",
      description: "Our most popular plan. Full keyword rewrite mapping your experience directly to job descriptions.",
      features: [
        "Everything in Starter",
        "Strategic Keyword Optimization",
        "Core Industry Terminology Mapping",
        "Professional Summary Rewrite",
        "Suitable for UAE & Global Portals",
        "Delivered in 48 Hours"
      ],
      whatsappMsg: "Hi NextUp Careers! I am interested in the Premium Professional CV Package (AED 45). Please guide me on the next steps."
    },
    {
      name: "Executive Career Bundle",
      price: "AED 85",
      description: "Ultimate package including resume, cover letter, and direct LinkedIn profile alignment.",
      features: [
        "Everything in Premium",
        "Tailored Professional Cover Letter",
        "LinkedIn Profile Audit & Keywords",
        "UAE & International Job Compliance",
        "Express Delivery (24 Hours)",
        "Priority Support Response"
      ],
      whatsappMsg: "Hi NextUp Careers! I am interested in the Executive Career Bundle (AED 85). Please guide me on the next steps."
    }
  ];

  const getWhatsAppLink = (message: string) => {
    const phoneNumber = "971501234567"; // Infographic number placeholder
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="w-full py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/10">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 xl:px-20 space-y-16">
        
        {/* Page Title & Intro */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-primary dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-4.5 py-1.5 rounded-full border border-blue-100/50 dark:border-blue-500/10">
            Investment Packages
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
            Plans Fitted For Your Budget
          </h1>
          <div className="w-12 h-1 bg-primary dark:bg-blue-500 mx-auto rounded-full mt-4" />
          <p className="text-lg text-slate-550 dark:text-slate-400 font-normal leading-relaxed">
            Get an ATS-Optimized CV from NextUp Careers. Pick your plan below to get started immediately via direct WhatsApp consultation.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={plan.name}
              className={`bg-white dark:bg-slate-900 rounded-3xl p-8 border shadow-lg flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-xl relative overflow-hidden ${
                index === 1 
                  ? "border-primary dark:border-blue-500 ring-2 ring-primary/20 dark:ring-blue-500/10" 
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              {index === 1 && (
                <div className="absolute top-0 right-0 bg-primary text-white dark:bg-blue-600 px-4 py-1.5 rounded-bl-xl text-[10px] font-black uppercase tracking-widest">
                  Best Value
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">{plan.name}</h4>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{plan.description}</p>
                </div>

                <div className="py-4 border-y border-slate-100 dark:border-slate-800/80">
                  <p className="text-4xl font-black text-primary dark:text-blue-400 tracking-tight">{plan.price}</p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-semibold">Gulf Regional Rates</p>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check className="w-4 h-4 text-emerald-550 shrink-0 mt-0.5" />
                      <span className="text-slate-600 dark:text-slate-350 leading-relaxed font-normal">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={getWhatsAppLink(plan.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all text-xs uppercase tracking-wider"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Order via WhatsApp</span>
                </a>
                
                <Link
                  href="/contact"
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 text-center py-3 px-4 rounded-xl font-bold transition-all text-xs uppercase tracking-wider block"
                >
                  Request Consultation
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Global Highlight Footer Banner */}
        <div className="max-w-3xl mx-auto bg-primary/5 dark:bg-slate-900/40 p-6 rounded-2xl border border-primary/10 dark:border-slate-800/50 flex items-center gap-4 text-left">
          <ShieldCheck className="w-8 h-8 text-primary dark:text-blue-400 shrink-0" />
          <div className="text-xs">
            <p className="font-extrabold text-slate-900 dark:text-white">Our Formatting Assurance</p>
            <p className="text-slate-500 mt-0.5">All NextUp Careers documents adhere strictly to UAE Applicant Tracking System parsers and are compatible with international recruitment software.</p>
          </div>
        </div>

      </div>
    </div>
  );
}

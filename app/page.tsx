"use client";

import Image from "next/image";
import Link from "next/link";
import { 
  Globe, 
  FileText, 
  Compass, 
  Users, 
  ArrowRight, 
  Sparkles, 
  Award, 
  TrendingUp, 
  ChevronRight, 
  CheckCircle2,
  Phone,
  Mail,
  Zap,
  Shield,
  Search
} from "lucide-react";

export default function Home() {
  return (
    <div className="relative overflow-hidden w-full">
      {/* 1. Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden flex items-center justify-center bg-gradient-to-b from-blue-50/30 to-white dark:from-[#0b1220]/20 dark:to-transparent">
        {/* Background Gradients */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,rgba(0,45,114,0.03),transparent_40%)] pointer-events-none" />

        <div className="max-w-[1920px] mx-auto px-6 lg:px-12 xl:px-20 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 xl:gap-28 items-center">
            
            {/* Left Column: Headline & Messaging */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              {/* Premium Badge */}
              <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-550/10 text-primary dark:text-blue-400 px-4 py-2 rounded-full text-xs font-extrabold tracking-widest border border-blue-100/50 dark:border-blue-500/10 uppercase">
                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                <span>Elevate Your Future</span>
              </div>

              {/* Catchy Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[1.08] lg:leading-[1.1] text-slate-900 dark:text-white">
                YOUR NEXT STEP <br />
                TOWARDS A <br />
                <span className="text-primary dark:text-blue-450">
                  BETTER FUTURE.
                </span>
              </h1>

              {/* Subheading */}
              <p className="max-w-xl mx-auto lg:mx-0 text-lg sm:text-xl text-slate-500 dark:text-slate-400 font-normal leading-relaxed">
                We design high-converting ATS-optimized resumes and provide career coaching to help you pass the screening software and land the interviews you deserve.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link 
                  href="/pricing" 
                  className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white dark:bg-blue-600 dark:hover:bg-blue-700 px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
                >
                  <span>Get ATS-Optimized CV</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link 
                  href="/ats-cv" 
                  className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-200 dark:border-slate-700 px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wider shadow-sm"
                >
                  <span>Learn ATS Screening</span>
                </Link>
              </div>

              {/* Core Features Overview */}
              <div className="pt-8 border-t border-slate-200/50 dark:border-slate-800/80 flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-4 text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary dark:text-blue-400" />
                  <span>ATS-Friendly Layouts</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary dark:text-blue-400" />
                  <span>Expert HR Writers</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary dark:text-blue-400" />
                  <span>Fast Delivery</span>
                </div>
              </div>
            </div>

            {/* Right Column: Premium AI Illustration */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-tr from-slate-200/50 to-blue-50 dark:from-slate-800/20 dark:to-blue-900/10 border border-slate-200/50 dark:border-slate-800/30 p-2 animate-float">
                <Image
                  src="/hero_professional.png"
                  alt="Professional Consultant representation"
                  fill
                  sizes="(max-w-768px) 100vw, 40vw"
                  className="object-cover rounded-2xl"
                  priority
                />
                
                {/* Visual Indicator Cards */}
                <div className="absolute top-6 right-6 bg-slate-900/90 text-white px-4 py-2 rounded-2xl shadow-lg flex items-center gap-2 border border-slate-800">
                  <TrendingUp className="w-4 h-4 text-blue-400" />
                  <span className="text-[10px] font-black uppercase tracking-wider">Interview Rate +85%</span>
                </div>
                
                <div className="absolute bottom-6 left-6 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100 px-5 py-3 rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-800 flex items-center gap-3">
                  <Award className="w-6 h-6 text-primary dark:text-blue-400 shrink-0" />
                  <div>
                    <p className="text-xs font-black leading-none">100% Parsable</p>
                    <p className="text-[9px] text-slate-400 mt-1 uppercase tracking-wider font-semibold">Gulf Recruiting Standard</p>
                  </div>
                </div>
              </div>

              {/* Background Dots */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[radial-gradient(#002d72_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-20 dark:opacity-40 pointer-events-none" />
            </div>

          </div>
        </div>
      </section>

      {/* 2. Services Grid Section */}
      <section className="py-24 bg-white dark:bg-[#070b13] border-y border-slate-200/50 dark:border-slate-800/40">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12 xl:px-20">
          
          {/* Section Heading */}
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-20">
            <h2 className="text-xs uppercase tracking-[0.25em] font-extrabold text-primary dark:text-blue-400">Services Directory</h2>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white leading-tight">
              Helping You Land The Job You Deserve
            </h3>
            <div className="w-12 h-1 bg-primary dark:bg-blue-500 mx-auto rounded-full mt-4" />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Global Jobs */}
            <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 hover:bg-primary hover:text-white dark:hover:bg-blue-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 text-primary dark:text-blue-400 flex items-center justify-center mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors">
                <Globe className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-3 tracking-tight">Global Job Openings</h4>
              <p className="text-sm text-slate-550 dark:text-slate-400 group-hover:text-white/80 transition-colors leading-relaxed font-normal">
                Access international jobs and tailored vacancies. Land employment worldwide with direct connection lines.
              </p>
            </div>

            {/* CV Writing */}
            <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 hover:bg-primary hover:text-white dark:hover:bg-blue-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 text-primary dark:text-blue-400 flex items-center justify-center mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors">
                <FileText className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-3 tracking-tight">Professional CV Writing</h4>
              <p className="text-sm text-slate-550 dark:text-slate-400 group-hover:text-white/80 transition-colors leading-relaxed font-normal">
                Stand out with an industry-tailored, ATS-compliant CV configured to successfully navigate applicant ranking trackers.
              </p>
            </div>

            {/* Career Guidance */}
            <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 hover:bg-primary hover:text-white dark:hover:bg-blue-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 text-primary dark:text-blue-400 flex items-center justify-center mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors">
                <Compass className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-3 tracking-tight">Career Guidance</h4>
              <p className="text-sm text-slate-550 dark:text-slate-400 group-hover:text-white/80 transition-colors leading-relaxed font-normal">
                Align your career milestones with expert mentoring. Formulate pathways backed by professional consultants.
              </p>
            </div>

            {/* Interview Prep */}
            <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 hover:bg-primary hover:text-white dark:hover:bg-blue-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 text-primary dark:text-blue-400 flex items-center justify-center mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-3 tracking-tight">Interview Preparation</h4>
              <p className="text-sm text-slate-550 dark:text-slate-400 group-hover:text-white/80 transition-colors leading-relaxed font-normal">
                Prepare with mock interview modules, body language training, and standard response parameters to build complete confidence.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Modern ATS Explanation / Infographic teaser */}
      <section className="py-24 bg-slate-50 dark:bg-[#0b111e]/20">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Visual Flow diagram representation */}
            <div className="space-y-4 relative order-last lg:order-first">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/60 dark:border-slate-800/60 shadow-xl space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80">
                  <h4 className="font-extrabold text-slate-900 dark:text-white text-base">Automatic Applicant Screening Flow</h4>
                  <span className="text-[10px] bg-blue-50 dark:bg-blue-500/10 text-primary dark:text-blue-400 font-bold px-3 py-1 rounded-full uppercase tracking-wider">Tracking Logic</span>
                </div>

                {/* Flow items */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/50">
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">1</div>
                    <div className="text-xs">
                      <p className="font-extrabold text-slate-800 dark:text-slate-200">You Apply Online</p>
                      <p className="text-slate-400 mt-0.5">Resume is uploaded to the portal database.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/50">
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">2</div>
                    <div className="text-xs">
                      <p className="font-extrabold text-slate-800 dark:text-slate-200">ATS Bot Scans and Parses</p>
                      <p className="text-slate-400 mt-0.5">Scans layout structure and text characters.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 rounded-2xl border-2 border-primary/20 bg-blue-50/20 dark:bg-blue-500/5">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs animate-pulse">3</div>
                    <div className="text-xs">
                      <p className="font-extrabold text-primary dark:text-blue-400 flex items-center gap-1.5">
                        <span>Keyword & Format Check</span>
                        <span className="text-[9px] bg-primary/10 text-primary dark:bg-blue-500/20 dark:text-blue-400 px-2 py-0.5 rounded-full font-bold">MATCH</span>
                      </p>
                      <p className="text-slate-450 dark:text-slate-400 mt-0.5 font-medium">Keywords matched against job descriptions. Non-parsable elements auto-rejected.</p>
                    </div>
                  </div>
                </div>

                <div className="text-center pt-2">
                  <Link 
                    href="/ats-cv" 
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-blue-400 hover:underline"
                  >
                    <span>View Interactive ATS CV vs Normal CV Comparison</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Explanation text */}
            <div className="space-y-6 text-left">
              <span className="text-xs uppercase tracking-widest font-extrabold text-primary dark:text-blue-400">Why ATS-Friendly Layouts?</span>
              <h3 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
                90% of Medium to Large Employers Use Screening Bots
              </h3>
              <p className="text-slate-550 dark:text-slate-350 leading-relaxed font-normal">
                Applicant Tracking Systems (ATS) scan, sort, and rank resume profiles. If your CV uses tables, graphic design grids, or lacks targeted keywords, the bot scanner will read it as empty, failing the match query automatically.
              </p>
              <div className="space-y-3 font-semibold text-sm text-slate-700 dark:text-slate-300">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-primary dark:text-blue-400 shrink-0 mt-0.5" />
                  <span>Verified parser-readable structural layouts</span>
                </div>
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-primary dark:text-blue-400 shrink-0 mt-0.5" />
                  <span>Strategic keyword mapping to score high on matching metrics</span>
                </div>
              </div>
              <div className="pt-2">
                <Link 
                  href="/ats-cv" 
                  className="bg-primary hover:bg-primary-hover text-white dark:bg-blue-600 dark:hover:bg-blue-700 px-8 py-4.5 rounded-full font-bold shadow-md hover:shadow-lg transition-all text-xs uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <span>See How ATS Reads Your CV</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Pricing / Packages teaser */}
      <section className="py-24 bg-white dark:bg-[#070b13] border-t border-slate-200/50 dark:border-slate-800/40">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12 xl:px-20 text-center">
          
          <div className="space-y-4 max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-[0.25em] font-extrabold text-primary dark:text-blue-400">Packages Overview</h2>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white leading-tight">
              Invest in Your Career Today
            </h3>
            <div className="w-12 h-1 bg-primary dark:bg-blue-500 mx-auto rounded-full mt-4" />
            <p className="text-slate-550 dark:text-slate-350 pt-2 font-normal">
              High-quality, budget-friendly resume packages tailored for UAE and international jobs.
            </p>
          </div>

          {/* Single highlighting banner */}
          <div className="max-w-4xl mx-auto bg-slate-50 dark:bg-slate-900/40 p-8 sm:p-12 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-8 text-left shadow-md">
            <div className="space-y-4">
              <span className="bg-primary/5 dark:bg-blue-500/10 text-primary dark:text-blue-400 border border-primary/10 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                ATS Optimized CV Package
              </span>
              <h4 className="text-2xl font-black text-slate-900 dark:text-white">Professional CV Package</h4>
              <p className="text-sm text-slate-500 dark:text-slate-450 leading-relaxed max-w-lg">
                Includes keyword optimization, ATS-compliant docx formats, professional layout structuring, and global alignment.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold text-slate-500">
                <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> Editable Word File</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> UAE Formatted</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> Multi-Industry</span>
              </div>
            </div>

            <div className="text-center md:text-right shrink-0 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800/50 shadow-sm w-full md:w-auto">
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Prices From</p>
              <p className="text-4xl font-black text-primary dark:text-blue-400 tracking-tight mt-1">AED 20</p>
              <p className="text-[10px] text-slate-400 mt-1">Promotional launch rate</p>
              <Link 
                href="/pricing"
                className="mt-6 bg-primary hover:bg-primary-hover text-white dark:bg-blue-600 dark:hover:bg-blue-700 px-6 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition-all text-xs uppercase tracking-wider block text-center"
              >
                View Packages
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 5. Contact CTA banner */}
      <section className="py-20 bg-gradient-to-br from-primary to-slate-900 text-white text-center relative overflow-hidden">
        {/* Background visual accents */}
        <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none w-1/3 h-full">
          <svg viewBox="0 0 100 100" className="w-full h-full text-white" fill="currentColor">
            <path d="M10 80 L60 80 L30 50 M60 80 L90 20 L75 20 M90 20 L90 35" />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-8">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Ready to Land the Job You Deserve?
          </h3>
          <p className="text-base sm:text-lg text-blue-100 max-w-xl mx-auto font-normal leading-relaxed">
            Get connected with our recruitment counselors today for a direct assessment. Discuss your profile requirements.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/contact" 
              className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-900 font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all text-xs uppercase tracking-wider"
            >
              Get Free Assessment
            </Link>
            <a 
              href="https://wa.me/971501234567?text=Hi%20NextUp%20Careers!%20I%2527d%20like%20to%20get%20started%20with%20an%20ATS-friendly%20CV."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>WhatsApp DM</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, FileText, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";

export default function AtsCvPage() {
  const [activeTab, setActiveTab] = useState<"features" | "previews">("features");

  return (
    <div className="w-full py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/10">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 xl:px-20 space-y-16">
        
        {/* Page Title & Intro */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-primary dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-4.5 py-1.5 rounded-full border border-blue-100/50 dark:border-blue-500/10">
            Education Center
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
            ATS CV vs Normal CV
          </h1>
          <div className="w-12 h-1 bg-primary dark:bg-blue-500 mx-auto rounded-full mt-4" />
          <p className="text-lg text-slate-550 dark:text-slate-400 font-normal leading-relaxed">
            Discover why design-heavy templates get filtered out automatically by Applicant Tracking Systems, and how a professional text-first format secures interviews.
          </p>
        </div>

        {/* Dynamic Tab Selector */}
        <div className="flex justify-center">
          <div className="inline-flex bg-slate-200/60 dark:bg-slate-900 p-1 rounded-full border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setActiveTab("features")}
              className={`px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all ${
                activeTab === "features"
                  ? "bg-primary text-white shadow-md"
                  : "text-slate-655 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Key Differences
            </button>
            <button
              onClick={() => setActiveTab("previews")}
              className={`px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all ${
                activeTab === "previews"
                  ? "bg-primary text-white shadow-md"
                  : "text-slate-655 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Layout Previews
            </button>
          </div>
        </div>

        {/* Tab 1: Key Differences */}
        {activeTab === "features" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch max-w-5xl mx-auto">
            
            {/* ATS CV Card */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-xl relative flex flex-col justify-between group">
              <div className="space-y-8">
                {/* Header Tag */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80">
                  <span className="text-[10px] font-extrabold text-blue-650 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-primary dark:text-blue-400" />
                    <span>ATS Compatible</span>
                  </span>
                  <span className="text-[9px] bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                    Recommended
                  </span>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">The Optimized ATS CV</h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-normal">
                    This document structure is coded specifically to assist candidate-indexing software. Content parses accurately, resulting in high matching scores.
                  </p>

                  <ul className="space-y-4 pt-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-extrabold text-slate-800 dark:text-slate-200">Targeted Job Keywords</p>
                        <p className="text-slate-500 mt-0.5">Integrates exact phrases from job descriptions to rank in search results.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-extrabold text-slate-800 dark:text-slate-200">Standard Typography</p>
                        <p className="text-slate-500 mt-0.5">Uses fonts and formats (like Arial, Calibri) that bots translate correctly.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-extrabold text-slate-800 dark:text-slate-200">Single Column Layout</p>
                        <p className="text-slate-500 mt-0.5">Reads linearly from top to bottom, keeping text order intact.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-extrabold text-slate-800 dark:text-slate-200">Standard Heading Labels</p>
                        <p className="text-slate-500 mt-0.5">Identifies clear dividers like &ldquo;Work Experience&rdquo; rather than creative titles.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-150 dark:border-slate-800/80">
                <Link 
                  href="/pricing"
                  className="w-full bg-primary hover:bg-primary-hover text-white text-center py-3.5 rounded-xl font-bold shadow-sm transition-all text-xs uppercase tracking-wider block"
                >
                  Order ATS Optimized CV
                </Link>
              </div>
            </div>

            {/* Normal CV Card */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-xl relative flex flex-col justify-between opacity-85">
              <div className="space-y-8">
                {/* Header Tag */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-slate-400" />
                    <span>Traditional Format</span>
                  </span>
                  <span className="text-[9px] bg-slate-100 text-slate-550 dark:bg-slate-800 dark:text-slate-400 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                    High Risk
                  </span>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">The Traditional / Fancy CV</h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-normal">
                    Designed primarily for visual human readers. Bots struggle to decode tables, grids, and progress indicators, often resulting in blank or rejected profiles.
                  </p>

                  <ul className="space-y-4 pt-4">
                    <li className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-extrabold text-slate-855 dark:text-slate-350">Graphic Elements & Charts</p>
                        <p className="text-slate-500 mt-0.5">Circular graphs, stars, or skill scales look like unreadable scripts to scanner bots.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-extrabold text-slate-855 dark:text-slate-350">Multi-Column Grids</p>
                        <p className="text-slate-500 mt-0.5">Parsers read across columns from left to right, scrambled-reading experience and details.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-extrabold text-slate-855 dark:text-slate-350">Uncommon Section Labels</p>
                        <p className="text-slate-500 mt-0.5">Creatively labeled section titles confuse parsing bots (e.g. &ldquo;Where I've Been&rdquo;).</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-extrabold text-slate-855 dark:text-slate-350">Text Boxes & Headers</p>
                        <p className="text-slate-500 mt-0.5">Information stored in nested shapes or headers is frequently ignored completely.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-150 dark:border-slate-800/80">
                <Link 
                  href="/contact"
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 text-center py-3.5 rounded-xl font-bold transition-all text-xs uppercase tracking-wider block"
                >
                  Request CV Check
                </Link>
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Previews */}
        {activeTab === "previews" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            
            {/* ATS Mockup Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                    Linear Structure
                  </span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 font-extrabold px-2.5 py-0.5 rounded-full">Approved</span>
                </div>

                <div className="space-y-5 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <div className="text-center space-y-1 pb-4 border-b border-dashed border-slate-200 dark:border-slate-800">
                    <p className="font-bold text-slate-800 dark:text-slate-250 text-sm">MOHAMMED ALI</p>
                    <p className="text-[10px]">Dubai, UAE | +971 50 123 4567 | linkedin.com/in/mohammedali</p>
                  </div>

                  <div className="space-y-1">
                    <p className="font-bold text-slate-850 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 pb-0.5">PROFESSIONAL SUMMARY</p>
                    <p className="text-[10px] leading-relaxed font-sans text-slate-600 dark:text-slate-400">
                      Results-driven Marketing Executive with 4+ years of experience in campaign management and brand development. Skilled in SEO keywords, social media architecture, and Gulf regional campaign metrics.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-bold text-slate-850 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 pb-0.5">WORK EXPERIENCE</p>
                    <div className="flex justify-between font-bold text-[10px] text-slate-700 dark:text-slate-300">
                      <span>Marketing Executive | ABC Company</span>
                      <span>2021 – Present</span>
                    </div>
                    <ul className="list-disc list-inside text-[10px] font-sans pl-1 text-slate-600 dark:text-slate-400 space-y-0.5">
                      <li>Designed digital campaigns which increased organic traffic by 40% using targeted keywords.</li>
                      <li>Spearheaded social marketing structures to increase conversion ratios.</li>
                    </ul>
                  </div>

                  <div className="space-y-1">
                    <p className="font-bold text-slate-850 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 pb-0.5">EDUCATION</p>
                    <div className="flex justify-between text-[10px]">
                      <span className="font-bold text-slate-700 dark:text-slate-300">Bachelor of Business Administration</span>
                      <span>University of Dubai | 2019</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
                <p className="text-xs text-slate-400 font-sans">
                  * Clean linear reading, no grids, standard labels. Ideal for parsers.
                </p>
              </div>
            </div>

            {/* Normal Mockup Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg flex flex-col justify-between opacity-80">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    Multi-Column Setup
                  </span>
                  <span className="text-[10px] bg-slate-100 text-slate-500 dark:bg-slate-800 font-extrabold px-2.5 py-0.5 rounded-full">Scrambled</span>
                </div>

                <div className="grid grid-cols-3 gap-4 text-[10px]">
                  
                  {/* Left Column (Graphics) */}
                  <div className="col-span-1 bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded-xl space-y-4 border-r border-slate-100 dark:border-slate-800/50">
                    <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700 mx-auto" />
                    
                    <div className="space-y-1 text-center">
                      <p className="font-bold text-slate-800 dark:text-slate-300">INFO</p>
                      <div className="h-0.5 w-6 bg-primary mx-auto" />
                      <p className="text-[8px] truncate">📞 Phone</p>
                      <p className="text-[8px] truncate">✉ Mail</p>
                    </div>

                    <div className="space-y-1">
                      <p className="font-bold text-slate-800 dark:text-slate-300 text-center text-[8px]">RATING</p>
                      <div className="h-1 bg-slate-200 dark:bg-slate-700 rounded-full w-full"><div className="bg-primary h-full w-[80%] rounded-full"></div></div>
                      <div className="h-1 bg-slate-200 dark:bg-slate-700 rounded-full w-full"><div className="bg-primary h-full w-[60%] rounded-full"></div></div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="col-span-2 space-y-4">
                    <div className="pb-1 border-b border-slate-100 dark:border-slate-800">
                      <h4 className="font-bold text-slate-850 dark:text-slate-200 text-xs">Mohammed Ali</h4>
                      <p className="text-[8px] text-slate-405">Marketing Executive</p>
                    </div>

                    <div className="space-y-1">
                      <p className="font-bold text-slate-850 dark:text-slate-300 text-[8px]">PROFILE</p>
                      <p className="text-[8px] leading-snug">Experienced candidate seeking new challenges.</p>
                    </div>

                    <div className="space-y-1">
                      <p className="font-bold text-slate-855 dark:text-slate-300 text-[8px]">EXPERIENCE</p>
                      <p className="font-bold text-[8px]">ABC Company</p>
                      <p className="text-[8px] text-slate-400">Handled digital campaign segments.</p>
                    </div>
                  </div>

                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
                <p className="text-xs text-slate-400 font-sans">
                  * Multi-column text read ordering is scrambled, charts are un-parsable.
                </p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

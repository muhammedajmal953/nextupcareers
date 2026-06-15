"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "ATS vs Normal CV", href: "/ats-cv" },
    { name: "Pricing", href: "/pricing" },
    { name: "Contact", href: "/contact" }
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 glassmorphic border-b border-slate-200/50 dark:border-slate-800/20 shadow-sm transition-all duration-300">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 xl:px-20 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center bg-primary/5 dark:bg-blue-500/10 rounded-xl transition-all group-hover:scale-105">
            <svg viewBox="0 0 100 100" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M25 78 V25" stroke="currentColor" strokeWidth="12" strokeLinecap="round" className="text-primary dark:text-blue-500" />
              <path d="M25 28 L65 72 V15" stroke="currentColor" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" className="text-accent dark:text-sky-400" />
              <path d="M48 30 L65 15 L82 30" stroke="currentColor" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" className="text-accent dark:text-sky-400" />
            </svg>
          </div>
          <div className="flex flex-col">
            <div className="flex items-baseline font-bold tracking-tight text-xl leading-none">
              <span className="text-primary dark:text-blue-405 font-black text-2xl">Next</span>
              <span className="text-accent dark:text-sky-450 font-black text-2xl">Up</span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-slate-500 dark:text-slate-400 mt-1 leading-none">Careers</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10 lg:gap-14 xl:gap-18 font-bold text-sm">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`transition-colors ${
                isActive(item.href)
                  ? "text-primary dark:text-blue-400 font-extrabold"
                  : "text-slate-550 hover:text-primary dark:text-slate-350 dark:hover:text-blue-400"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center">
          <Link 
            href="/contact" 
            className="bg-primary hover:bg-primary-hover text-white dark:bg-blue-600 dark:hover:bg-blue-700 px-6 py-2.5 rounded-full font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-xs uppercase tracking-wider"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile menu button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b111e] animate-in slide-in-from-top duration-200">
          <div className="px-6 py-6 space-y-4 flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 font-bold text-lg border-b border-slate-100 dark:border-slate-800/80 transition-colors ${
                  isActive(item.href)
                    ? "text-primary dark:text-blue-400 border-primary/20"
                    : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-400"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link 
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-primary text-white text-center py-3 rounded-xl font-bold shadow-md hover:bg-primary-hover dark:bg-blue-600 dark:hover:bg-blue-700 mt-4 block"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

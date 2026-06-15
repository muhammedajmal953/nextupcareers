import Link from "next/link";
import { Globe, Compass, Users, CheckCircle2, MapPin, MessageSquare } from "lucide-react";

// Custom SVG Instagram Icon
const InstagramIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 dark:bg-[#070b13] border-t border-slate-800 py-16 relative overflow-hidden mt-auto">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        
        {/* Footer Highlights (From Infographic 1) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-800 text-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <p className="font-extrabold text-white leading-tight text-base">Global Reach</p>
              <p className="text-xs text-slate-500 mt-0.5">Opportunities Worldwide</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <p className="font-extrabold text-white leading-tight text-base">Personalized Guidance</p>
              <p className="text-xs text-slate-500 mt-0.5">For Your Specific Growth</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="font-extrabold text-white leading-tight text-base">Expert Support</p>
              <p className="text-xs text-slate-500 mt-0.5">From Industry Recruiter Professionals</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="font-extrabold text-white leading-tight text-base">Your Success</p>
              <p className="text-xs text-slate-500 mt-0.5">Is Our Absolute Commitment</p>
            </div>
          </div>
        </div>

        {/* Footer Main */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-12">
          
          {/* Left: Brand info */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-10 flex items-center justify-center bg-blue-500/10 rounded-xl">
                <svg viewBox="0 0 100 100" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M25 78 V25" stroke="currentColor" strokeWidth="12" strokeLinecap="round" className="text-blue-500" />
                  <path d="M25 28 L65 72 V15" stroke="currentColor" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" className="text-sky-400" />
                  <path d="M48 30 L65 15 L82 30" stroke="currentColor" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" className="text-sky-400" />
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline font-bold tracking-tight text-xl leading-none">
                  <span className="text-blue-400 font-extrabold text-2xl">Next</span>
                  <span className="text-sky-400 font-extrabold text-2xl">Up</span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-slate-400 mt-1 leading-none">Careers</span>
              </div>
            </Link>

            <p className="text-sm text-slate-500 leading-relaxed font-normal">
              We help you discover opportunities, build skills, and achieve your career goals with optimized CV packages, interview training, and career counsel.
            </p>
          </div>

          {/* Middle: Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-xs uppercase font-extrabold text-white tracking-widest">Explore</p>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/ats-cv" className="hover:text-white transition-colors">ATS vs Normal</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <p className="text-xs uppercase font-extrabold text-white tracking-widest">Connect</p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a 
                    href="https://instagram.com/next.upcareers" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-white transition-colors flex items-center gap-2"
                  >
                    <InstagramIcon className="w-4 h-4 text-pink-500" />
                    <span>@next.upcareers</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="https://wa.me/971501234567" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-white transition-colors flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-500" />
                    <span>WhatsApp Help</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Regional Badge */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-xs uppercase font-extrabold text-white tracking-widest">Regional Standards</p>
            <div className="flex items-center gap-3 bg-slate-800/40 p-4 rounded-2xl border border-slate-800">
              <MapPin className="w-6 h-6 text-sky-400 shrink-0" />
              <div className="text-left leading-tight">
                <p className="text-xs font-extrabold text-white">UAE & Gulf Compliant</p>
                <p className="text-[10px] text-slate-500 mt-1">Formatted for local applicant channels</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {new Date().getFullYear()} NextUp Careers. All rights reserved.</p>
          <p>Designed with professional ATS-compliant layout rules.</p>
        </div>

      </div>
    </footer>
  );
}

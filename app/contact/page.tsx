"use client";

import { useState } from "react";
import { MessageSquare, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

// Custom SVG Instagram Icon
const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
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

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "CV Writing",
    message: ""
  });

  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field once typing starts
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const validateForm = () => {
    const newErrors: { name?: string; email?: string; message?: string } = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message details are required.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getWhatsAppLink = () => {
    const phoneNumber = "971501234567"; // Infographic number placeholder
    const text = `Hi NextUp Careers! 🎯\n\nI want to get started with your services.\n\n*My Details:*\n👤 *Name:* ${formData.name}\n📧 *Email:* ${formData.email}\n📞 *Phone:* ${formData.phone || "Not provided"}\n🛠️ *Service:* ${formData.service}\n\n*Message:*\n${formData.message}`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
  };

  const getEmailLink = () => {
    const emailAddress = "info@nextupcareers.com";
    const subject = `NextUp Careers Inquiry - ${formData.name}`;
    const body = `Hi NextUp Careers team,\n\nI am interested in your services.\n\nDetails:\n- Name: ${formData.name}\n- Email: ${formData.email}\n- Phone: ${formData.phone || "Not provided"}\n- Service of Interest: ${formData.service}\n\nMessage:\n${formData.message}\n\nBest regards,\n${formData.name}`;
    return `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleWhatsAppSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (validateForm()) {
      window.open(getWhatsAppLink(), "_blank");
    }
  };

  const handleEmailSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (validateForm()) {
      window.location.href = getEmailLink();
    }
  };

  return (
    <div className="w-full py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/10">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 xl:px-20 space-y-16">
        
        {/* Page Title & Intro */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-primary dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-4.5 py-1.5 rounded-full border border-blue-100/50 dark:border-blue-500/10">
            Consultation Channel
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
            Connect With Our Recruiters
          </h1>
          <div className="w-12 h-1 bg-primary dark:bg-blue-500 mx-auto rounded-full mt-4" />
          <p className="text-lg text-slate-550 dark:text-slate-400 font-normal leading-relaxed">
            Ready to upgrade your job prospects? Input your details below to instantly formulate your inquiry and connect via WhatsApp or Email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-slate-900 dark:text-white">Start Your Assessment</h4>
              <p className="text-sm text-slate-500 leading-relaxed font-normal">
                Submit your CV draft to our advisors. We review your document structures and suggest keyword mapping strategies.
              </p>

              <div className="space-y-4 pt-4">
                {/* Channels */}
                <a 
                  href="https://wa.me/971501234567" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition-colors group shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-extrabold">WhatsApp Hotline</p>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-650 transition-colors">+971 50 123 4567</p>
                  </div>
                </a>

                <a 
                  href="mailto:info@nextupcareers.com" 
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary transition-colors group shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-primary dark:text-blue-400 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-extrabold">Email Support</p>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors">info@nextupcareers.com</p>
                  </div>
                </a>

                <a 
                  href="https://instagram.com/next.upcareers" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-pink-500 transition-colors group shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-pink-50 dark:bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center shrink-0">
                    <InstagramIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-extrabold">Follow Instagram</p>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-pink-600 transition-colors">@next.upcareers</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Gulf Compliance footer */}
            <div className="bg-primary/5 dark:bg-slate-900/40 p-6 rounded-2xl border border-primary/10 dark:border-slate-800/50 flex items-start gap-4">
              <MapPin className="w-6 h-6 text-primary dark:text-blue-400 shrink-0 mt-0.5" />
              <div className="text-xs">
                <p className="font-extrabold text-slate-900 dark:text-white">Regional Office Location</p>
                <p className="text-slate-500 mt-0.5">Assisting candidates across UAE, Dubai, Abu Dhabi, Saudi Arabia, and international job markets.</p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">Submit Inquiry Details</h4>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Pre-fills your inquiry text for WhatsApp or Email draft client launch.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-550 dark:text-slate-400">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-50 dark:bg-slate-900 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all text-slate-850 dark:text-slate-100 ${
                      errors.name
                        ? "border-red-500 focus:ring-red-550/20"
                        : "border-slate-200 dark:border-slate-800 focus:ring-primary"
                    }`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.name}</p>}
                </div>

                <div className="space-y-1.5 text-left">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-550 dark:text-slate-400">Your Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-50 dark:bg-slate-900 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all text-slate-850 dark:text-slate-100 ${
                      errors.email
                        ? "border-red-500 focus:ring-red-550/20"
                        : "border-slate-200 dark:border-slate-800 focus:ring-primary"
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-slate-550 dark:text-slate-400">Phone/WhatsApp (Optional)</label>
                  <input 
                    type="text" 
                    id="phone" 
                    name="phone"
                    placeholder="+971 50 123 4567"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-slate-850 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="service" className="text-xs font-bold uppercase tracking-wider text-slate-500">Service Required</label>
                  <select 
                    id="service" 
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-slate-850 dark:text-slate-100"
                  >
                    <option value="CV Writing">CV Writing Services</option>
                    <option value="Global Jobs">Global Job Opportunities</option>
                    <option value="Career Guidance">Career Guidance Coaching</option>
                    <option value="Interview Prep">Interview Preparation</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-550 dark:text-slate-400">Message details</label>
                <textarea 
                  id="message" 
                  name="message"
                  rows={4}
                  placeholder="Hello! I would like to get my resume reviewed..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full bg-slate-50 dark:bg-slate-900 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all text-slate-850 dark:text-slate-100 resize-none ${
                    errors.message
                      ? "border-red-500 focus:ring-red-550/20"
                      : "border-slate-200 dark:border-slate-800 focus:ring-primary"
                  }`}
                />
                {errors.message && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <button 
                type="button"
                onClick={handleWhatsAppSubmit}
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg text-xs uppercase tracking-wider cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Send via WhatsApp</span>
              </button>
              
              <button 
                type="button"
                onClick={handleEmailSubmit}
                className="bg-primary hover:bg-primary-hover text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg text-xs uppercase tracking-wider cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Send via Email</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

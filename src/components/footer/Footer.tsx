"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  MessageSquare,
  X,
  Send,
  CheckCircle2,
} from "lucide-react";
import navigationData from "@/data/navigation.json";
import type { NavigationData } from "@/types";

const nav = navigationData as NavigationData;

function SocialIcon({ platform }: { platform: string }) {
  switch (platform) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19C2 8.9 2 12 2 12s0 3.1.42 4.81a2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94C22 15.1 22 12 22 12s0-3.1-.42-4.81zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
        </svg>
      );
  }
}

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [enquiry, setEnquiry] = useState({ name: "", email: "", number: "", message: "" });
  const [enquiryStatus, setEnquiryStatus] = useState<{ loading: boolean; msg: string | null; ok: boolean }>({
    loading: false,
    msg: null,
    ok: false,
  });

  async function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "newsletter", email: newsletterEmail }),
      });
      const data = await res.json();
      setNewsletterMsg(data.msg);
      setNewsletterEmail("");
    } catch {
      setNewsletterMsg("Unable to subscribe right now. Please try again later.");
    }
  }

  async function handleEnquiry(e: React.FormEvent) {
    e.preventDefault();
    setEnquiryStatus({ loading: true, msg: null, ok: false });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "quote", ...enquiry }),
      });
      const data = await res.json();
      setEnquiryStatus({ loading: false, msg: data.msg, ok: data.status === 1 });
      if (data.status === 1) {
        setEnquiry({ name: "", email: "", number: "", message: "" });
      }
    } catch {
      setEnquiryStatus({
        loading: false,
        msg: "Unable to send enquiry. Please call +91 7353945999.",
        ok: false,
      });
    }
  }

  return (
    <>
      <footer className="relative bg-gradient-to-b from-[#051226] via-[#071936] to-[#040d1c] text-slate-300 overflow-hidden">
        {/* Top Brand Gradient Accent Bar */}
        <div className="h-1 w-full bg-gradient-to-r from-[#08387f] via-[#eb1f22] to-[#08387f]" />

        {/* Newsletter Band */}
        <div className="bg-white/[0.04] backdrop-blur-md border-b border-white/10">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#eb1f22]/15 border border-[#eb1f22]/35 flex items-center justify-center shrink-0 shadow-md">
                <Mail className="w-5 h-5 text-[#ff5255]" />
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#ff6b6d] font-extrabold">
                  Subscribe For Our
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Latest Updates
                </h3>
              </div>
            </div>

            <form
              onSubmit={handleNewsletter}
              className="w-full lg:w-auto flex flex-col sm:flex-row gap-2.5 sm:min-w-[440px]"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter Your E-mail Address"
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-[#eb1f22] transition-colors"
              />
              <button
                type="submit"
                className="px-7 py-3 rounded-xl bg-[#eb1f22] hover:bg-white text-white hover:text-[#08387f] font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
          {newsletterMsg && (
            <div className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-4 text-sm text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{newsletterMsg}</span>
            </div>
          )}
        </div>

        {/* Main Footer Columns */}
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 lg:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Contact */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <img
                src="/assets/images/logos/seacet-emblem.png?v=2"
                alt="S.E.A College of Engineering & Technology"
                className="h-14 w-auto object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] group-hover:scale-105 transition-transform"
              />
              <div className="leading-tight">
                <span className="block text-lg font-extrabold text-white tracking-tight">
                  S.E.A. College of
                </span>
                <span className="block text-xs font-bold text-[#ff6b6d]">
                  Engineering &amp; Technology
                </span>
                <span className="block text-[10px] text-slate-400 mt-0.5">
                  NAAC B++ &bull; AICTE Approved &bull; VTU Affiliated
                </span>
              </div>
            </Link>

            <div className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
              <MapPin className="w-4 h-4 text-gold-400 mt-1 shrink-0" />
              <p>{nav.footer.address}</p>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {nav.footer.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/\s+/g, "")}`}
                      className="hover:text-gold-400 transition-colors"
                    >
                      {ph}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {nav.footer.emails.map((em) => (
                    <a
                      key={em}
                      href={`mailto:${em}`}
                      className="hover:text-gold-400 transition-colors"
                    >
                      {em}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              {nav.footer.social.map((s) => (
                <a
                  key={s.platform}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.platform}
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/15 hover:bg-[#eb1f22] hover:border-[#eb1f22] hover:-translate-y-0.5 text-white flex items-center justify-center transition-all"
                >
                  <SocialIcon platform={s.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {nav.footer.columns.map((col, idx) => (
            <div
              key={col.title}
              className={idx === 2 ? "lg:col-span-2" : "lg:col-span-3"}
            >
              <div className="mb-4">
                <h4 className="text-white font-extrabold text-base tracking-tight">
                  {col.title}
                </h4>
                <span className="block w-8 h-[2px] bg-[#eb1f22] rounded-full mt-2" />
              </div>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((lnk) => (
                  <li key={lnk.label}>
                    {lnk.href === "#" ? (
                      <span className="text-slate-300 inline-flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#eb1f22]/70" />
                        <span>{lnk.label}</span>
                      </span>
                    ) : (
                      <Link
                        href={lnk.href}
                        className="text-slate-300 hover:text-white transition-colors inline-flex items-center gap-2 group"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#eb1f22]/70 group-hover:bg-[#eb1f22] group-hover:scale-125 transition-all" />
                        <span>{lnk.label}</span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright Bar (Clear of Floating Buttons) */}
        <div className="border-t border-white/10 bg-black/30">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-36 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <span>{nav.footer.copyright}</span>
            <nav className="flex flex-wrap items-center gap-5">
              {nav.footer.barLinks.map((lnk) => (
                <Link
                  key={lnk.label}
                  href={lnk.href}
                  className="hover:text-white transition-colors"
                >
                  {lnk.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>

      {/* Floating Enquire Now (Left) */}
      <div className="fixed left-4 bottom-4 z-40">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-full bg-[#eb1f22] hover:bg-[#c91619] text-white font-bold text-xs shadow-lg flex items-center gap-2 transition-transform hover:scale-105 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Enquire Now</span>
        </button>
      </div>

      {/* Floating Scroll to Top (Right, Single Column) */}
      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-center">
        <button
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-10 h-10 rounded-full bg-navy-900 hover:bg-navy-800 text-white border border-white/15 shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>

      {/* Enquire Now Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-navy-900 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-navy-900 mb-1">Enquiry Now</h3>
            <p className="text-sm text-slate-500 mb-5">
              Connect with our admissions and academic counsellors.
            </p>

            {enquiryStatus.ok && enquiryStatus.msg ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{enquiryStatus.msg}</span>
              </div>
            ) : (
              <form onSubmit={handleEnquiry} className="space-y-3.5">
                <input
                  type="text"
                  required
                  placeholder="Enter Name*"
                  value={enquiry.name}
                  onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-royal-700"
                />
                <input
                  type="email"
                  required
                  placeholder="Enter Email id *"
                  value={enquiry.email}
                  onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-royal-700"
                />
                <input
                  type="tel"
                  required
                  placeholder="Enter Mobile Number *"
                  value={enquiry.number}
                  onChange={(e) => setEnquiry({ ...enquiry, number: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-royal-700"
                />
                <textarea
                  rows={3}
                  placeholder="Message..."
                  value={enquiry.message}
                  onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-royal-700"
                />
                {enquiryStatus.msg && !enquiryStatus.ok && (
                  <p className="text-xs text-red-600">{enquiryStatus.msg}</p>
                )}
                <button
                  type="submit"
                  disabled={enquiryStatus.loading}
                  className="w-full py-3 rounded-lg bg-navy-900 hover:bg-royal-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{enquiryStatus.loading ? "Sending..." : "Submit"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

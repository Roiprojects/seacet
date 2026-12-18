"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Building2,
  ArrowRight,
  Send,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import navigationData from "@/data/navigation.json";
import type { NavigationData } from "@/types";

const nav = navigationData as NavigationData;

interface RecentEvent {
  title: string;
  href: string;
  image: string;
  date: string;
  meta: string[];
  description: string;
}

export default function RecentEventsAndEnquiry({
  recentEvents: _recentEvents,
}: {
  recentEvents?: RecentEvent[];
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });
  const [status, setStatus] = useState<{ loading: boolean; msg: string | null; ok: boolean }>({
    loading: false,
    msg: null,
    ok: false,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus({ loading: true, msg: null, ok: false });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "country", ...form }),
      });
      const data = await res.json();
      setStatus({ loading: false, msg: data.msg, ok: data.status === 1 });
      if (data.status === 1) {
        setForm({ name: "", email: "", phone: "", course: "", message: "" });
      }
    } catch {
      setStatus({
        loading: false,
        msg: "Unable to submit right now. Please call +91 7353945999.",
        ok: false,
      });
    }
  }

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* College Contact Information Column (White Background) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5 bg-white">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#eb1f22]">
                Connect With Us
              </span>
              <h2 className="text-3xl font-bold text-navy-900 mt-1">
                S.E.A. College of <span className="text-[#08387f]">Engineering &amp; Technology</span>
              </h2>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            Approved by All India Council for Technical Education (AICTE), New Delhi &bull; Affiliated to Visvesvaraya Technological University (VTU), Belagavi &bull; Recognised by Government of Karnataka.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Address Card */}
            <div className="sm:col-span-2 bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#08387f]/10 text-[#08387f] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#eb1f22] mb-1">
                  Campus Address
                </h3>
                <p className="text-sm font-medium text-slate-700 leading-relaxed">
                  {nav.footer.address}
                </p>
              </div>
            </div>

            {/* Phone Numbers Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#eb1f22]/10 text-[#eb1f22] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#08387f]">
                  Contact Numbers
                </h3>
                <div className="flex flex-col gap-1">
                  {nav.footer.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/\s+/g, "")}`}
                      className="text-sm font-semibold text-slate-700 hover:text-[#eb1f22] transition-colors"
                    >
                      {ph}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Email IDs Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#08387f]/10 text-[#08387f] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 min-w-0">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#eb1f22]">
                  Email Addresses
                </h3>
                <div className="flex flex-col gap-1">
                  {nav.footer.emails.map((em) => (
                    <a
                      key={em}
                      href={`mailto:${em}`}
                      className="text-sm font-semibold text-slate-700 hover:text-[#08387f] transition-colors break-all"
                    >
                      {em}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Counselling Codes & Quick Links */}
            <div className="sm:col-span-2 bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#08387f] text-white flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Counselling Codes
                  </span>
                  <span className="text-sm font-extrabold text-[#08387f]">
                    CET Code E153 &nbsp;|&nbsp; COMED-K E109
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/campus-tour"
                  className="px-4 py-2 rounded-xl bg-[#08387f] hover:bg-[#0b1f3a] text-white text-xs font-bold transition-colors"
                >
                  Campus Tour
                </Link>
                <Link
                  href="/admission-overview"
                  className="px-4 py-2 rounded-xl bg-[#eb1f22] hover:bg-[#c41215] text-white text-xs font-bold transition-colors"
                >
                  Admissions
                </Link>
              </div>
            </div>
            {/* Interactive Google Map Card */}
            <div className="sm:col-span-2 rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs bg-slate-50 flex flex-col">
              <div className="relative h-36 sm:h-40 w-full">
                <iframe
                  title="S.E.A. College of Engineering & Technology Location Map"
                  src="https://www.google.com/maps?q=SEA+College+of+Engineering+and+Technology,+KR+Puram,+Bengaluru&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="px-4 py-2.5 bg-white border-t border-slate-200/80 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-600 truncate">
                  Ekta Nagar, K.R. Puram, Bengaluru – 560049
                </span>
                <a
                  href="https://maps.google.com/?q=SEA+College+of+Engineering+and+Technology,+KR+Puram,+Bengaluru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#08387f] hover:text-[#eb1f22] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Career Guidance Enquiry Form */}
        <div className="lg:col-span-5 bg-navy-900 text-white rounded-2xl p-7 sm:p-8 shadow-xl border border-white/10 flex flex-col">
          <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Get Free access for</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Career Guidance
          </h3>
          <p className="text-sm text-slate-300 mb-6">
            Have questions about B.E., M.Tech, MBA, or Research admissions? Fill out the form and our counsellors will assist you.
          </p>

          {status.ok && status.msg ? (
            <div className="p-5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-100 text-sm flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <span>{status.msg}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Your Full Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-gold-400"
              />
              <input
                type="email"
                required
                placeholder="Email Address *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-gold-400"
              />
              <input
                type="tel"
                required
                placeholder="Phone / Mobile Number *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-gold-400"
              />
              <select
                value={form.course}
                onChange={(e) => setForm({ ...form, course: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-navy-800 border border-white/15 text-white text-sm focus:outline-none focus:border-gold-400"
              >
                <option value="">Select Interested Programme</option>
                <option value="B.E - Computer Science & Engineering">B.E - Computer Science &amp; Engineering</option>
                <option value="B.E - Information Science & Engineering">B.E - Information Science &amp; Engineering</option>
                <option value="B.E - Electronics & Communication Engineering">B.E - Electronics &amp; Communication Engineering</option>
                <option value="B.E - Mechanical Engineering">B.E - Mechanical Engineering</option>
                <option value="B.E - Civil Engineering">B.E - Civil Engineering</option>
                <option value="B.E - AI & Machine Learning">B.E - AI &amp; Machine Learning</option>
                <option value="B.E - AI & Data Science">B.E - AI &amp; Data Science</option>
                <option value="B.E - CSE (IoT & Cyber Security)">B.E - CSE (IoT &amp; Cyber Security)</option>
                <option value="B.E - Agricultural Engineering">B.E - Agricultural Engineering</option>
                <option value="M.Tech - VLSI & Embedded Systems">M.Tech - VLSI &amp; Embedded Systems</option>
                <option value="M.Tech - Computer Science & Engineering">M.Tech - Computer Science &amp; Engineering</option>
                <option value="MBA - Dual Specialization">MBA - Dual Specialization</option>
                <option value="Ph.D / Research">Ph.D / Research</option>
              </select>
              <textarea
                rows={3}
                placeholder="Your Query / Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-gold-400"
              />
              {status.msg && !status.ok && (
                <p className="text-xs text-red-300">{status.msg}</p>
              )}
              <button
                type="submit"
                disabled={status.loading}
                className="w-full py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>{status.loading ? "Submitting..." : "Submit Enquiry"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

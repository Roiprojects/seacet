"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Briefcase, CheckCircle2 } from "lucide-react";

export default function RecruitersSection({
  recruiters,
}: {
  recruiters: { image: string; alt: string }[];
}) {
  if (!recruiters.length) return null;

  const uniqueRecruiters = recruiters.filter(
    (rec, idx, arr) => arr.findIndex((r) => r.image === rec.image) === idx
  );
  const half = Math.ceil(uniqueRecruiters.length / 2);
  const rowOne = uniqueRecruiters.slice(0, half);
  const rowTwo = uniqueRecruiters.slice(half);

  return (
    <section className="relative py-16 lg:py-24 bg-gradient-to-br from-[#08387f] via-[#0b316b] to-[#c8191c] text-white overflow-hidden border-y border-white/15">
      {/* Large Background Watermark Text (Positioned Above Cards) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-4 lg:top-6 flex items-start justify-end pr-4 sm:pr-10 overflow-hidden select-none"
      >
        <span className="text-[54px] sm:text-[96px] lg:text-[132px] font-black uppercase tracking-[0.1em] text-white/[0.07] whitespace-nowrap leading-none">
          OUR RECRUITERS
        </span>
      </div>
      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Unique Glassmorphic Editorial Cards, Highlights & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-5"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
            <span className="w-2 h-2 rounded-full bg-[#ff5255] animate-pulse" />
            <span className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-slate-100">
              Campus Placements
            </span>
          </div>

          {/* Glassmorphic Policy & Drive Cards */}
          <div className="space-y-3">
            <div className="group relative bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 hover:bg-white/15 transition-all">
              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-xl bg-[#eb1f22]/90 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-md">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#ff8587] mb-1">
                    Transparent Placement Policy
                  </span>
                  <p className="text-slate-100/95 leading-relaxed text-[13.5px]">
                    The campus placement policy ensures our recruitment process is
                    transparent, fair, and beneficial for all stakeholders—especially
                    students and recruiting companies.
                  </p>
                </div>
              </div>
            </div>

            <div className="group relative bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 hover:bg-white/15 transition-all">
              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-xl bg-white/15 text-white border border-white/25 flex items-center justify-center shrink-0 mt-0.5">
                  <Briefcase className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-200 mb-1">
                    Training &amp; Corporate Drives
                  </span>
                  <p className="text-slate-100/95 leading-relaxed text-[13.5px]">
                    Recruiting partners share job descriptions with our Placement
                    Cell, supported by dedicated Placement Training and Industrial
                    Collaborations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Mini Highlight Chips */}
          <div className="grid grid-cols-3 gap-2">
            {["100% Assistance", "Top MNC Drives", "Skill Training"].map((chip) => (
              <div
                key={chip}
                className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-white/10 border border-white/15 text-[11px] font-bold text-white"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#ff5255] shrink-0" />
                <span className="truncate">{chip}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <Link
              href="/recruiting-companies"
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#eb1f22] hover:bg-white text-white hover:text-[#08387f] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span>View Recruiters</span>
              <span className="w-8 h-8 rounded-full bg-[#08387f] text-white flex items-center justify-center transition-colors">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            <Link
              href="/placement-overview"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/12 hover:bg-white/25 text-white border border-white/25 font-bold text-xs sm:text-sm transition-all"
            >
              <span>Placement Overview</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Continuously Sliding Bigger Recruiter Logo Cards */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7 bg-white/12 rounded-3xl border border-white/20 p-5 sm:p-7 shadow-2xl overflow-hidden space-y-5"
        >
          {/* Row 1: Sliding Left */}
          <div className="relative overflow-hidden py-1">
            <div className="animate-logos flex items-center gap-5">
              {[...rowOne, ...rowOne, ...rowOne].map((rec, idx) => (
                <div
                  key={`r1-${idx}`}
                  className="w-52 sm:w-56 h-28 sm:h-32 shrink-0 bg-white rounded-2xl border border-white/80 p-5 flex items-center justify-center shadow-md hover:scale-105 transition-transform"
                >
                  <img
                    src={rec.image}
                    alt={rec.alt || `Recruiter Logo ${idx + 1}`}
                    className="max-h-16 sm:max-h-20 max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Sliding Right */}
          <div className="relative overflow-hidden py-1">
            <div className="animate-gallery-right flex items-center gap-5">
              {[...rowTwo, ...rowTwo, ...rowTwo].map((rec, idx) => (
                <div
                  key={`r2-${idx}`}
                  className="w-52 sm:w-56 h-28 sm:h-32 shrink-0 bg-white rounded-2xl border border-white/80 p-5 flex items-center justify-center shadow-md hover:scale-105 transition-transform"
                >
                  <img
                    src={rec.image}
                    alt={rec.alt || `Recruiter Logo ${idx + 1}`}
                    className="max-h-16 sm:max-h-20 max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

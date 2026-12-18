"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Target, Quote } from "lucide-react";

export default function VisionMissionSection({
  vision,
  missions,
}: {
  vision: string;
  missions: string[];
}) {
  return (
    <section className="py-16 lg:py-24 bg-ivory-50 border-b border-slate-200/70">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="w-8 h-[1px] bg-gold-500" />
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-500">
              Institutional Purpose
            </span>
            <span className="w-8 h-[1px] bg-gold-500" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#08387f]">
            Our Vision &amp; Mission
          </h2>
        </div>

        {/* Equal-Height 50/50 Split Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left Card: Our Vision */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 flex flex-col justify-between relative"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#08387f] via-[#00adef] to-gold-500" />

            <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3.5 pb-5 border-b border-slate-100">
                  <div className="w-12 h-12 rounded-2xl bg-[#08387f] text-gold-400 flex items-center justify-center shadow-sm shrink-0">
                    <Compass className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-royal-700 font-bold block">
                      Our Guiding Star
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-[#08387f] leading-tight">
                      Our Vision
                    </h3>
                  </div>
                </div>

                <div className="space-y-4">
                  <Quote className="w-9 h-9 text-gold-500/40" />
                  <p className="text-lg sm:text-xl font-serif text-[#08387f] leading-relaxed">
                    {vision}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-7 sm:px-9 py-5 bg-ivory-50/70 border-t border-slate-100 flex items-center justify-between gap-4">
              <img
                src="/assets/images/9/img-02.png"
                alt="Institutional Signature"
                className="h-9 w-auto object-contain opacity-90"
              />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                SEACET &bull; Est. 2007
              </span>
            </div>
          </motion.div>

          {/* Right Card: Our Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="bg-[#08387f] text-white rounded-3xl overflow-hidden shadow-lg border border-[#08387f] flex flex-col justify-between"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-gold-500 via-[#00adef] to-white/40" />

            <div className="p-7 sm:p-9 flex-1 space-y-6">
              <div className="flex items-center gap-3.5 pb-5 border-b border-white/10">
                <div className="w-12 h-12 rounded-2xl bg-gold-500 text-white flex items-center justify-center shadow-sm shrink-0">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-gold-400 font-bold block">
                    Core Commitments
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-white leading-tight">
                    Our Mission
                  </h3>
                </div>
              </div>

              <div className="space-y-3.5">
                {missions.map((m, idx) => {
                  const cleanText = m.replace(/^M\d+\s*:\s*/i, "");
                  return (
                    <div
                      key={idx}
                      className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/8 border border-white/10 hover:bg-white/12 transition-colors"
                    >
                      <span className="px-2.5 py-1 rounded-lg bg-gold-500 text-white text-xs font-extrabold shrink-0">
                        M{idx + 1}
                      </span>
                      <p className="text-sm sm:text-[15px] text-slate-100 leading-relaxed">
                        {cleanText}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="px-7 sm:px-9 py-5 bg-black/15 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
              <span>Outcome-Based Education (OBE)</span>
              <span className="text-gold-400 font-bold uppercase tracking-wider">
                NAAC B++ Accredited
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

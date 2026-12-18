"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ReasonsToChooseUsSection({
  reasons,
}: {
  reasons: { title: string; description: string }[];
}) {
  if (!reasons.length) return null;

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-10">
        {/* Heading matching classic SEACET style */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            <span className="text-[#08387f]">Reasons to </span>
            <span className="text-[#eb1f22]">Choose Us</span>
          </h2>
          <div className="flex items-center gap-1.5 mt-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#08387f]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#eb1f22]" />
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
            <span className="w-32 h-[2px] bg-[#08387f]/30 ml-1" />
          </div>
        </div>

        {/* 2x2 Grid of 4 Original Reasons with Complete Descriptions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {reasons.map((r, idx) => {
            const match = r.title.match(/^(\d+\.)\s*(.*)$/);
            const num = match ? match[1] : `0${idx + 1}.`;
            const label = match ? match[2] : r.title;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="p-5 rounded-2xl bg-ivory-50/70 border border-slate-200/80 hover:border-[#08387f]/40 hover:shadow-md transition-all"
              >
                <h3 className="text-lg sm:text-xl font-bold mb-2">
                  <span className="text-[#08387f] mr-1.5">{num}</span>
                  <span className="text-[#eb1f22]">{label}</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {r.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

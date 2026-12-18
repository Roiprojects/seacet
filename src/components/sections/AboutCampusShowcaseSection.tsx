"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play, X, ArrowRight } from "lucide-react";

const CAMPUS_CARDS = [
  {
    id: "campus-life",
    image: "/assets/images/recent-event/Inaugurate1.jpg",
    caption:
      "S.E.A. College of Engineering & Technology — K.R. Puram, Bengaluru (B.E, M.Tech & MBA)",
    modalTitle: "Academic & Student Life at SEACET",
    modalDesc:
      "Explore modern classrooms, R&D laboratories, innovation cells, and vibrant student activities at S.E.A. College of Engineering & Technology, Bangalore.",
    href: "/campur-tour",
  },
  {
    id: "campus-building",
    image: "/assets/images/campus/seacet-campus-building.jpg",
    caption:
      "SEACET Main Campus — Ekta Nagar, Basavanapura, K.R. Puram, Bangalore – 560049",
    modalTitle: "SEACET Campus Infrastructure",
    modalDesc:
      "Spread across a lush green campus in K.R. Puram, Bengaluru, SEACET blends modern engineering infrastructure with traditional Indian values.",
    href: "/campus-infrastructure",
  },
];

export default function AboutCampusShowcaseSection() {
  const [activeCard, setActiveCard] = useState<(typeof CAMPUS_CARDS)[number] | null>(
    null
  );

  return (
    <section className="relative py-14 lg:py-20 bg-gradient-to-b from-[#fdf5f5] via-[#faf4f4] to-[#fdf6f6] border-b border-slate-200/70 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Centered Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-serif font-bold uppercase tracking-wide text-[#a31d21]">
            About Us
          </h2>
        </motion.div>

        {/* 3-Column Layout: Left Video Card | Center Text + CTA | Right Building Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-center">
          {/* Left Campus Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 text-center"
          >
            <button
              type="button"
              onClick={() => setActiveCard(CAMPUS_CARDS[0])}
              className="group relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-xl border-2 border-white bg-[#08172e] cursor-pointer block"
            >
              <img
                src={CAMPUS_CARDS[0].image}
                alt={CAMPUS_CARDS[0].caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/55 via-black/15 to-transparent" />

              {/* Top-Left SEACET Mini Emblem */}
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1.5 shadow-md">
                <img
                  src="/assets/images/logos/seacet-emblem.png?v=2"
                  alt="SEACET"
                  className="w-5 h-5 object-contain"
                />
                <span className="text-[10px] font-extrabold text-[#08387f] tracking-wider">
                  SEACET
                </span>
              </div>

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-white/90 bg-white/20 backdrop-blur-xs flex items-center justify-center text-white shadow-2xl group-hover:scale-110 group-hover:bg-[#eb1f22] group-hover:border-[#eb1f22] transition-all duration-300">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </span>
              </div>
            </button>

            <p className="mt-3 text-xs sm:text-[13px] font-medium text-slate-700 leading-snug px-2">
              {CAMPUS_CARDS[0].caption}
            </p>
          </motion.div>

          {/* Center Institutional Summary + Red CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4 space-y-5 px-1 sm:px-2"
          >
            <p className="text-[14.5px] sm:text-[15.5px] text-slate-700 leading-relaxed text-left">
              The{" "}
              <strong className="text-[#08387f] font-bold">
                S.E.A. College of Engineering &amp; Technology (SEACET)
              </strong>
              , Bengaluru, established in 2007 under the South East Asian Education
              Trust, is a NAAC B++ accredited, AICTE-approved &amp; VTU-affiliated
              institution shaping industry-ready engineers and leaders through
              outcome-based education and innovation.
            </p>

            <Link
              href="/about-us"
              className="group w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#a31d21] hover:bg-[#08387f] text-white font-bold text-xs sm:text-sm text-center shadow-lg transition-all duration-300"
            >
              <span>SEACET Outcome-Based Learning Systems</span>
              <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Right Campus Building Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 text-center"
          >
            <button
              type="button"
              onClick={() => setActiveCard(CAMPUS_CARDS[1])}
              className="group relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-xl border-2 border-white bg-[#08172e] cursor-pointer block"
            >
              <img
                src={CAMPUS_CARDS[1].image}
                alt={CAMPUS_CARDS[1].caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/55 via-black/15 to-transparent" />

              {/* Top-Left SEACET Mini Emblem */}
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1.5 shadow-md">
                <img
                  src="/assets/images/logos/seacet-emblem.png?v=2"
                  alt="SEACET"
                  className="w-5 h-5 object-contain"
                />
                <span className="text-[10px] font-extrabold text-[#08387f] tracking-wider">
                  SEACET
                </span>
              </div>

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-white/90 bg-white/20 backdrop-blur-xs flex items-center justify-center text-white shadow-2xl group-hover:scale-110 group-hover:bg-[#eb1f22] group-hover:border-[#eb1f22] transition-all duration-300">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </span>
              </div>
            </button>

            <p className="mt-3 text-xs sm:text-[13px] font-medium text-slate-700 leading-snug px-2">
              {CAMPUS_CARDS[1].caption}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Campus Preview Modal */}
      {activeCard && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveCard(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#08172e]">
              <img
                src={activeCard.image}
                alt={activeCard.modalTitle}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveCard(null)}
                aria-label="Close campus preview"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-[#eb1f22] text-slate-900 hover:text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-[#08387f]">
                  {activeCard.modalTitle}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{activeCard.modalDesc}</p>
              </div>
              <Link
                href={activeCard.href}
                onClick={() => setActiveCard(null)}
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#eb1f22] hover:bg-[#08387f] text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

interface TestimonialItem {
  name: string;
  course: string;
  quote: string;
  image: string;
}

export default function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = testimonials.length;

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, count]);

  if (!count) return null;

  const getIndex = (offset: number) => (activeIdx + offset + count) % count;
  const visiblePair =
    count > 1
      ? [
          { item: testimonials[activeIdx], idx: activeIdx },
          { item: testimonials[getIndex(1)], idx: getIndex(1) },
        ]
      : [{ item: testimonials[activeIdx], idx: activeIdx }];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="py-12 lg:py-16 relative overflow-hidden bg-gradient-to-br from-[#08387f] via-[#0b1f3a] to-[#c41215]"
    >
      <div className="relative z-10 max-w-[1340px] mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.22em] text-gold-400 mb-1">
            Student Stories
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
            Real Students. Real Voices.
          </h2>
        </div>

        {/* 2-Card Side-by-Side Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {visiblePair.map(({ item, idx }) => (
              <div
                key={`${item.name}-${idx}`}
                className="w-full md:h-[310px] bg-white rounded-2xl shadow-[0_20px_50px_-15px_rgba(6,19,38,0.45)] border border-white/80 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch"
              >
                {/* Left: Student Quote & Attribution */}
                <div className="md:col-span-7 flex flex-col justify-between h-full overflow-hidden">
                  <div className="flex-1 min-h-0 flex flex-col">
                    <div className="flex items-center gap-2 mb-2 shrink-0">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#08387f]/10 text-[#08387f] text-[10px] font-bold uppercase tracking-wider">
                        {item.course}
                      </span>
                    </div>

                    <Quote className="w-4 h-4 text-[#eb1f22] mb-1.5 shrink-0" />
                    <blockquote className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-medium overflow-y-auto pr-1">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="pt-2.5 mt-2.5 border-t border-slate-100 flex flex-wrap items-center gap-1.5 shrink-0">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#08387f] text-white text-[10px] font-bold">
                      {item.name}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-ivory-100 text-slate-700 text-[10px] font-semibold">
                      {item.course}
                    </span>
                  </div>
                </div>

                {/* Right: Student Portrait */}
                <div className="md:col-span-5 relative rounded-xl overflow-hidden bg-slate-100 min-h-[210px] h-full shadow-md">
                  <img
                    src={item.image || "/assets/images/logo.png"}
                    alt={item.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08387f]/95 via-[#08387f]/45 to-transparent p-3 text-white">
                    <p className="font-bold text-xs">{item.name}</p>
                    <p className="text-[10px] text-[#ff4d4f] font-semibold">
                      {item.course}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Controls: Prev / Dots / Next + All Testimonials Link */}
        <div className="mt-7 flex flex-col items-center gap-3">
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setActiveIdx(getIndex(-1))}
              className="w-9 h-9 rounded-full bg-white hover:bg-[#eb1f22] text-[#08387f] hover:text-white shadow flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show testimonial ${idx + 1}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIdx
                      ? "w-6 bg-[#eb1f22]"
                      : "w-2 bg-white/40 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setActiveIdx(getIndex(1))}
              className="w-9 h-9 rounded-full bg-white hover:bg-[#eb1f22] text-[#08387f] hover:text-white shadow flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <Link
            href="/testimonial"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/90 hover:text-gold-400 transition-colors"
          >
            <span>View All Testimonials</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

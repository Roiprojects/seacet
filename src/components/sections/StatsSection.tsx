"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Clock, Rocket, Award, Users, GraduationCap, Trophy } from "lucide-react";

interface StatItem {
  value: string;
  label: string;
  image: string;
}

const STAT_ICONS = [Clock, Rocket, Award, Users, GraduationCap, Trophy];

function AnimatedNumber({ target }: { target: string }) {
  const num = parseInt(target.replace(/[^0-9]/g, ""), 10);
  const suffix = target.replace(/[0-9,]/g, "");
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView || isNaN(num)) return;
    const duration = 1200;
    const startTime = performance.now();

    function step(now: number) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * num));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [isInView, num]);

  if (isNaN(num)) return <span ref={ref}>{target}</span>;
  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsSection({ stats }: { stats: StatItem[] }) {
  if (!stats.length) return null;

  return (
    <section className="relative py-16 lg:py-24 bg-gradient-to-br from-[#08387f] via-[#0b316b] to-[#c8191c] text-white overflow-hidden border-y border-white/15">
      {/* Large SEACET Watermark Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      >
        <span className="text-[110px] sm:text-[180px] lg:text-[240px] font-black tracking-[0.18em] text-white/[0.06] leading-none">
          SEACET
        </span>
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#eb1f22] text-white text-[11px] font-extrabold uppercase tracking-[0.2em] shadow-sm">
            By The Numbers
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white mt-3">
            S.E.A College of Engineering &amp; Technology at a Glance
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {stats.map((st, idx) => {
            const Icon = STAT_ICONS[idx % STAT_ICONS.length];
            return (
              <div
                key={idx}
                className="group relative bg-white/10 hover:bg-white/15 border border-white/20 hover:border-gold-400/70 rounded-2xl overflow-hidden p-6 text-center shadow-lg hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#eb1f22] via-gold-400 to-[#00adef]" />
                <div className="w-11 h-11 rounded-xl bg-white/15 text-gold-400 mx-auto mb-4 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                  <AnimatedNumber target={st.value} />
                </div>
                <p className="text-xs sm:text-sm text-slate-100 font-semibold mt-2 leading-snug">
                  {st.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  Home,
  Building2,
  HeartPulse,
  Users,
  Trophy,
  Sparkles,
} from "lucide-react";

const LEFT_LINKS = [
  { label: "Hostel & Housing", href: "/hostel", icon: Home, cardIdx: 3 },
  { label: "Campus Facilities", href: "/campus-infrastructure", icon: Building2, cardIdx: 0 },
  { label: "Hospital & Health", href: "/hospital", icon: HeartPulse, cardIdx: 5 },
  { label: "NSS Cell", href: "/nss", icon: Users, cardIdx: 3 },
  { label: "Sports & Fitness", href: "/sports-and-fitness-center", icon: Trophy, cardIdx: 1 },
  { label: "Cultural", href: "/cultural", icon: Sparkles, cardIdx: 2 },
];

const RIGHT_CARDS = [
  {
    title: "S.E.A Conferences",
    subtitle: "Innovations & Ideas for Success",
    tag: "Academic",
    href: "/s.e.a-conference",
    image: "/assets/images/recent-event/Conferences1.jpg",
  },
  {
    title: "Sports Activities",
    subtitle: "Play • Compete • Excel",
    tag: "Athletics",
    href: "/sport-activity",
    image: "/assets/images/recent-event/Excellence1.jpg",
  },
  {
    title: "Cultural & Freshers",
    subtitle: "Tradition • Talent • Culture",
    tag: "Festivals",
    href: "/cultural",
    image: "/assets/images/recent-event/Inaugurate1.jpg",
  },
  {
    title: "NSS Activities",
    subtitle: "Service Beyond Self",
    tag: "Outreach",
    href: "/nss-activity",
    image: "/assets/images/recent-event/Pravartana1.jpg",
  },
  {
    title: "Graduation Day",
    subtitle: "A New Chapter Begins",
    tag: "Milestone",
    href: "/graduation-day-2024",
    image: "/assets/images/recent-event/gradu3.jpg",
  },
  {
    title: "Monthly Magazine",
    subtitle: "Ideas • Insights • Inspiration",
    tag: "Publications",
    href: "/magazine",
    image: "/assets/images/recent-event/Conferences2.jpg",
  },
];

export default function LifeAtSeacetSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [activeCard, setActiveCard] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!isInView || paused) return;
    const t = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % RIGHT_CARDS.length);
    }, 3000);
    return () => clearInterval(t);
  }, [isInView, paused]);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-br from-[#071e46] via-[#0b2f6b] to-[#9e1b1e] border-b border-white/15"
    >
      {/* Animated Blue & Red Atmospheric Glows + Subtle Dot Grid */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#1d5bb3]/35 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.28, 0.48, 0.28] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#eb1f22]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1.25px, transparent 1.25px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Glassmorphic White Ecosystem Card */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -28 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="bg-white/95 backdrop-blur-md border border-white rounded-3xl p-7 sm:p-9 shadow-[0_28px_70px_-15px_rgba(4,13,28,0.5)] space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eb1f22]/10 text-[#eb1f22] text-[10.5px] font-extrabold uppercase tracking-[0.18em] mb-3.5">
                <GraduationCap className="w-4 h-4 text-[#eb1f22]" />
                <span>Student Ecosystem</span>
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight">
                <span className="text-[#08387f]">Life at </span>
                <span className="text-[#eb1f22]">S.E.A.C.E.T</span>
              </h2>
              <div className="mt-2.5 flex items-center gap-1.5">
                <span className="w-12 h-1 rounded-full bg-[#eb1f22]" />
                <span className="w-4 h-1 rounded-full bg-[#08387f]" />
              </div>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              At S.E.A.C.E.T, organized events help students cultivate emotional
              intelligence, relationship building, communication skills, teamwork,
              work ethic, and career readiness.
            </p>

            {/* 2-Column Interactive Icon Links */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-3.5 pt-1">
              {LEFT_LINKS.map((lnk) => {
                const Icon = lnk.icon;
                const isLinkedActive = activeCard === lnk.cardIdx;
                return (
                  <Link
                    key={lnk.label}
                    href={lnk.href}
                    onMouseEnter={() => setActiveCard(lnk.cardIdx)}
                    className={`group flex items-center gap-3 p-1.5 rounded-2xl text-xs sm:text-[13.5px] font-bold transition-all ${
                      isLinkedActive
                        ? "bg-[#eb1f22]/8 text-[#eb1f22]"
                        : "text-[#08387f] hover:text-[#eb1f22]"
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all shadow-xs ${
                        isLinkedActive
                          ? "bg-[#eb1f22] text-white scale-105"
                          : "bg-[#eb1f22]/10 group-hover:bg-[#eb1f22] text-[#eb1f22] group-hover:text-white"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="truncate">{lnk.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Bottom CTA */}
            <div className="pt-3 border-t border-slate-100">
              <Link
                href="/news-events"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#eb1f22] to-[#b91c1c] hover:from-[#08387f] hover:to-[#0d47a1] text-white text-xs font-extrabold uppercase tracking-wider shadow-lg transition-all duration-300"
              >
                <span>Explore Campus Life</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Staggered Interactive 3x2 Photo Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {RIGHT_CARDS.map((card, idx) => {
            const isSpotlit = activeCard === idx;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 22, scale: 0.94 }}
                animate={
                  isInView
                    ? {
                        opacity: 1,
                        y: isSpotlit ? -4 : 0,
                        scale: isSpotlit ? 1.03 : 1,
                      }
                    : { opacity: 0, y: 22, scale: 0.94 }
                }
                transition={{
                  opacity: { duration: 0.45, delay: idx * 0.08 },
                  y: { type: "spring", stiffness: 220, damping: 18 },
                  scale: { type: "spring", stiffness: 220, damping: 18 },
                }}
              >
                <Link
                  href={card.href}
                  onMouseEnter={() => setActiveCard(idx)}
                  className={`group relative h-52 sm:h-56 rounded-2xl overflow-hidden bg-[#08172e] border-2 transition-all duration-300 flex flex-col justify-between ${
                    isSpotlit
                      ? "border-[#ff5255] shadow-[0_20px_45px_rgba(235,31,34,0.35)]"
                      : "border-white/80 shadow-xl hover:border-[#ff5255]"
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ${
                      isSpotlit ? "scale-108" : "group-hover:scale-108"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051226]/95 via-[#051226]/30 via-45% to-transparent" />

                  {/* Top Row: Number & Category Tag */}
                  <div className="relative z-10 p-3 flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-[10px] font-extrabold text-white">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[9.5px] font-extrabold uppercase tracking-wider transition-colors ${
                        isSpotlit
                          ? "bg-[#eb1f22] text-white"
                          : "bg-white/90 text-[#08387f]"
                      }`}
                    >
                      {card.tag}
                    </span>
                  </div>

                  {/* Bottom Title + Circular Arrow */}
                  <div className="relative z-10 p-4 flex items-end justify-between gap-2 text-white">
                    <div className="min-w-0">
                      <h3
                        className={`font-bold text-sm sm:text-[15px] leading-snug truncate transition-colors ${
                          isSpotlit ? "text-[#ff8587]" : "group-hover:text-[#ff8587]"
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p className="text-[10.5px] text-slate-200 mt-0.5 truncate">
                        {card.subtitle}
                      </p>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-md transition-colors ${
                        isSpotlit
                          ? "bg-[#eb1f22] text-white"
                          : "bg-white group-hover:bg-[#eb1f22] text-[#08387f] group-hover:text-white"
                      }`}
                    >
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

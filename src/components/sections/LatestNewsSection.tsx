"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Calendar,
  ArrowRight,
  ChevronRight,
  X,
  MapPin,
} from "lucide-react";
import type { HomepageData } from "@/types";

interface NewsCardData {
  id: string;
  title: string;
  date: string;
  venue: string;
  summary: string;
  details: string[];
  image: string;
  category: "Campus Life" | "Industry & Tech";
  tag: string;
}

const HD_NEWS_IMAGES = [
  "/assets/images/recent-event/Inaugurate1.jpg",
  "/assets/images/recent-event/Conferences1.jpg",
  "/assets/images/recent-event/Excellence1.jpg",
  "/assets/images/recent-event/Pravartana1.jpg",
  "/assets/images/recent-event/Conferences2.jpg",
];

export default function LatestNewsSection({
  upcomingEvents = [],
  recentEvents,
}: {
  upcomingEvents?: HomepageData["upcomingEvents"];
  recentEvents: HomepageData["recentEvents"];
}) {
  const fromRecent: NewsCardData[] = recentEvents.slice(0, 2).map((ev, i) => {
    const isIndustry =
      /industrial|visit|conference|workshop|hackathon|seminar/i.test(ev.title);
    return {
      id: `recent-${i}`,
      title: ev.title,
      date: ev.date || "2026",
      venue: ev.meta?.[0] || "SEACET Events • Bengaluru",
      summary:
        ev.description ||
        "Official highlights and campus news from S.E.A. College of Engineering & Technology.",
      details: ev.description
        ? [ev.date, ev.meta?.[0] || "", ev.description, ...(ev.meta?.slice(1) || [])]
        : ev.meta || [],
      image: HD_NEWS_IMAGES[i],
      category: isIndustry ? "Industry & Tech" : "Campus Life",
      tag: isIndustry ? "INDUSTRY" : "CAMPUS",
    };
  });

  const fromUpcoming: NewsCardData[] = upcomingEvents.slice(0, 3).map((ev, i) => {
    const cleanTitle = ev.title.replace(/>$/, "");
    const isIndustry =
      /ieee|robotics|hackathon|conference|workshop|seminar/i.test(cleanTitle);
    return {
      id: `upcoming-${i}`,
      title: cleanTitle,
      date: ev.details?.[0] || "2026",
      venue: ev.details?.[1] || "SEACET Campus • Bengaluru",
      summary:
        ev.details?.[2] ||
        "Upcoming academic and cultural highlight at S.E.A. College of Engineering & Technology.",
      details: ev.details || [],
      image: HD_NEWS_IMAGES[(i + 2) % HD_NEWS_IMAGES.length],
      category: isIndustry ? "Industry & Tech" : "Campus Life",
      tag: isIndustry ? "ACADEMIC" : "EVENTS",
    };
  });

  const allNews: NewsCardData[] = [...fromRecent, ...fromUpcoming].slice(0, 5);

  const [filter, setFilter] = useState<"All" | "Campus Life" | "Industry & Tech">("All");
  const filtered =
    filter === "All"
      ? allNews
      : allNews.filter((n) => n.category === filter);

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [modalItem, setModalItem] = useState<NewsCardData | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  useEffect(() => {
    setActiveIdx(0);
  }, [filter]);

  useEffect(() => {
    if (!isInView || paused || filtered.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % filtered.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [isInView, paused, filtered.length]);

  if (!filtered.length) return null;

  const safeIdx = activeIdx % filtered.length;
  const featured = filtered[safeIdx];

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative py-14 lg:py-20 bg-gradient-to-br from-[#f8faff] via-white to-[#f1f5fc] overflow-hidden border-b border-slate-200/80"
    >
      {/* Background Sweeping Ribbons & Subtle Dot Matrix (Matches Reference) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 700"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover"
        preserveAspectRatio="none"
      >
        <defs>
          <radialGradient id="news-dot-fade" cx="15%" cy="20%" r="35%">
            <stop offset="0%" stopColor="#08387f" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#08387f" stopOpacity="0" />
          </radialGradient>
          <pattern id="news-dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="#08387f" fillOpacity="0.14" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="420" height="320" fill="url(#news-dots)" opacity="0.6" />
        <path
          d="M-60 440 C 120 350, 260 660, 520 690 L -60 720 Z"
          fill="#08387f"
          fillOpacity="0.06"
        />
        <path
          d="M 1050 -20 C 1200 120, 1340 160, 1480 40 L 1480 -20 Z"
          fill="#eb1f22"
          fillOpacity="0.06"
        />
        <path
          d="M 560 700 C 760 610, 940 690, 1140 580"
          stroke="#eb1f22"
          strokeOpacity="0.14"
          strokeWidth="2"
        />
      </svg>

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Top Header Row with Line-Art Illustration */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.55 }}
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs mb-3">
              <span className="w-5 h-[1px] bg-[#08387f]/40" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#08387f]">
                Stay Informed
              </span>
              <span className="w-5 h-[1px] bg-[#08387f]/40" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight">
              <span className="text-[#08387f]">Latest </span>
              <span className="text-[#eb1f22]">News &amp; Stories</span>
            </h2>

            <p className="text-sm text-slate-600 mt-1.5 max-w-xl">
              Discover the latest updates, events and inspiring stories from our campus community.
            </p>
          </motion.div>

          {/* Decorative Detailed Editorial Line-Art Illustration (Desktop) */}
          <div className="hidden lg:flex items-end gap-4 pb-1">
            <img
              src="/assets/images/illustrations/students-collab-lineart.png"
              alt=""
              aria-hidden="true"
              className="h-28 w-auto object-contain opacity-85 select-none pointer-events-none"
            />
            <div className="flex items-center pb-3">
              <span className="w-2 h-2 rounded-full bg-[#eb1f22]" />
              <span className="w-28 h-[1.5px] bg-[#08387f]/25" />
            </div>
          </div>
        </div>

        {/* Main 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Highlighted Spotlight Card (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative rounded-[24px] overflow-hidden border-4 border-white shadow-[0_24px_60px_-15px_rgba(8,56,127,0.22)] bg-[#0b1f3a] min-h-[410px] sm:min-h-[465px] flex flex-col justify-end group"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={featured.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/95 via-[#061326]/40 via-45% to-transparent" />
                {/* Crisp Curved Red & Navy Ribbon Swoop (Bottom-Right Corner) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 140"
                  className="pointer-events-none absolute bottom-0 right-0 w-64 sm:w-72 h-auto"
                >
                  <path
                    d="M320 140 L320 18 C255 68, 175 112, 40 140 Z"
                    fill="#eb1f22"
                    fillOpacity="0.82"
                  />
                  <path
                    d="M320 140 L320 52 C265 92, 195 122, 95 140 Z"
                    fill="#081b38"
                    fillOpacity="0.92"
                  />
                </svg>
              </motion.div>
            </AnimatePresence>

            {/* Top Badges */}
            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#eb1f22] text-white text-[10.5px] font-extrabold uppercase tracking-wider shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                Highlight
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#091c36]/75 backdrop-blur-md text-white text-[11px] font-bold shadow-md">
                <Calendar className="w-3.5 h-3.5 text-slate-200" />
                {featured.date}
              </span>
            </div>

            {/* Bottom Content Overlay */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`body-${featured.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="relative z-20 p-6 sm:p-7 text-white"
              >
                <div className="border-l-2 border-[#eb1f22] pl-2.5 text-xs font-semibold text-slate-200 mb-2">
                  {featured.venue}
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight leading-snug mb-2 line-clamp-2">
                  {featured.title}
                </h3>

                <p className="text-xs sm:text-[13.5px] text-slate-200/90 leading-relaxed line-clamp-2 mb-5">
                  {featured.summary}
                </p>

                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setModalItem(featured)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#eb1f22] text-[#08387f] hover:text-white font-extrabold text-[11px] uppercase tracking-wider shadow-lg transition-all cursor-pointer group/btn"
                  >
                    <span>View Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#eb1f22] group-hover/btn:text-white transition-colors" />
                  </button>

                  {/* Indicator Dots */}
                  <div className="flex items-center gap-1.5">
                    {filtered.map((item, i) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Select story ${i + 1}`}
                        onClick={() => setActiveIdx(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          i === safeIdx
                            ? "w-6 bg-[#eb1f22]"
                            : "w-1.5 bg-white/45 hover:bg-white/80"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right Column: Filter Bar + White Timeline News Cards (6 Cols) */}
          <div className="lg:col-span-6 space-y-4">
            {/* Filter Pills + All News */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 bg-white p-1 rounded-full border border-slate-200/80 shadow-xs">
                {(["All", "Campus Life", "Industry & Tech"] as const).map((tab) => {
                  const active = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? "text-white"
                          : "text-slate-600 hover:text-[#08387f]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="newsEditorialTab"
                          transition={{ type: "spring", stiffness: 320, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#eb1f22] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>

              <Link
                href="/news-and-events"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#08387f] text-[#08387f] hover:text-white border border-slate-200 hover:border-[#08387f] text-[11px] font-extrabold uppercase tracking-wider shadow-xs transition-all"
              >
                <span>All News</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#eb1f22]" />
              </Link>
            </div>

            {/* Timeline Cards Stack */}
            <div className="relative pl-6 space-y-3">
              {/* Vertical Timeline Rail */}
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-6 bottom-6 w-[1.5px] bg-slate-200"
              />

              {filtered.map((item, idx) => {
                const isSelected = idx === safeIdx;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 18 }}
                    animate={
                      isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 18 }
                    }
                    transition={{
                      duration: 0.45,
                      delay: 0.06 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ x: 4 }}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => {
                      setActiveIdx(idx);
                      setModalItem(item);
                    }}
                    className={`group relative flex items-center gap-3.5 p-2.5 pr-4 rounded-2xl bg-white border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "border-[#eb1f22] ring-1 ring-[#eb1f22]/20 shadow-md"
                        : "border-slate-200/80 shadow-xs hover:border-[#08387f]/35 hover:shadow-sm"
                    }`}
                  >
                    {/* Timeline Node Dot */}
                    <span
                      className={`absolute -left-[22px] w-3 h-3 rounded-full border-2 bg-white transition-all duration-300 flex items-center justify-center ${
                        isSelected
                          ? "border-[#eb1f22] scale-115 shadow-sm"
                          : "border-slate-300 group-hover:border-[#08387f]"
                      }`}
                    >
                      {isSelected && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#eb1f22]" />
                      )}
                    </span>

                    <div className="w-16 h-14 sm:w-[72px] sm:h-[58px] rounded-xl overflow-hidden shrink-0 bg-slate-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[9.5px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            isSelected
                              ? "bg-[#eb1f22] text-white"
                              : "bg-[#08387f]/10 text-[#08387f]"
                          }`}
                        >
                          {item.tag}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          {item.date}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-[#08387f] group-hover:text-[#eb1f22] transition-colors truncate">
                        {item.title}
                      </h4>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected
                          ? "text-[#eb1f22] translate-x-0.5"
                          : "text-slate-400 group-hover:text-[#08387f] group-hover:translate-x-0.5"
                      }`}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Story Modal */}
      <AnimatePresence>
        {modalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setModalItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              className="bg-white text-slate-900 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[88vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 sm:h-72 bg-[#08172e]">
                <img
                  src={modalItem.image}
                  alt={modalItem.title}
                  className="w-full h-full object-cover object-center"
                />
                <button
                  type="button"
                  onClick={() => setModalItem(null)}
                  aria-label="Close news modal"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-[#eb1f22] text-slate-900 hover:text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="absolute bottom-4 left-5 px-3 py-1 rounded-full bg-[#eb1f22] text-white text-[10.5px] font-extrabold uppercase tracking-wider shadow">
                  {modalItem.date} &bull; {modalItem.tag}
                </span>
              </div>

              <div className="p-6 overflow-y-auto space-y-3">
                <h3 className="text-xl font-bold text-[#08387f] leading-snug">
                  {modalItem.title}
                </h3>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-[#eb1f22]" />
                  <span>{modalItem.venue}</span>
                </div>
                <div className="pt-2 space-y-2 text-sm text-slate-700 leading-relaxed">
                  {modalItem.details.slice(2).map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

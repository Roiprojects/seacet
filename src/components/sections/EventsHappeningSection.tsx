"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, ArrowRight, Calendar } from "lucide-react";

interface UpcomingEvent {
  title: string;
  details: string[];
  image: string;
  links: { label: string; href: string }[];
}

function parseDateBadge(details: string[], idx: number): { day: string; month: string } {
  const first = details[0] || "";
  const m = first.match(/^(\d{1,2}(?:-\d{1,2})?)\s+([A-Za-z]+)/);
  if (m) {
    return { day: m[1], month: m[2].slice(0, 3).toUpperCase() };
  }
  return { day: String(idx + 1).padStart(2, "0"), month: "EVT" };
}

const TYPING_PHRASES = ["Happening", "New at SEACET", "Upcoming"];

function TypingHighlight() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPING_PHRASES[phraseIdx];
    const speed = deleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!deleting && charCount < currentPhrase.length) {
        setCharCount((c) => c + 1);
      } else if (!deleting && charCount === currentPhrase.length) {
        setTimeout(() => setDeleting(true), 1600);
      } else if (deleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else if (deleting && charCount === 0) {
        setDeleting(false);
        setPhraseIdx((p) => (p + 1) % TYPING_PHRASES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charCount, deleting, phraseIdx]);

  const text = TYPING_PHRASES[phraseIdx].slice(0, charCount);

  return (
    <span className="inline-flex items-center mt-1 px-4 py-1.5 bg-[#08387f] text-white text-3xl sm:text-4xl font-serif font-bold tracking-wide min-w-[210px] sm:min-w-[260px]">
      <span>{text || "\u00A0"}</span>
      <span className="inline-block w-[3px] h-7 sm:h-8 bg-gold-400 ml-1 animate-pulse" />
    </span>
  );
}

export default function EventsHappeningSection({
  upcomingEvents,
}: {
  upcomingEvents: UpcomingEvent[];
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = upcomingEvents.length;

  useEffect(() => {
    if (paused || total <= 1) return;
    const interval = setInterval(() => {
      setSelectedIdx((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(interval);
  }, [paused, total]);

  if (!total) return null;

  const activeEvent = upcomingEvents[selectedIdx] || upcomingEvents[0];

  // Show a sliding window of 4 upcoming events starting from selectedIdx
  const windowEvents = Array.from({ length: Math.min(4, total) }, (_, offset) => {
    const idx = (selectedIdx + offset) % total;
    return { ev: upcomingEvents[idx], idx };
  });

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="py-16 lg:py-24 bg-white border-b border-slate-200/70"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Top Editorial Heading with Typing Animation */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#08387f] leading-tight">
              What&apos;s
            </h2>
            <TypingHighlight />
          </div>
          <Link
            href="/news-events"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#08387f] hover:text-royal-700"
          >
            <span>View All News &amp; Events</span>
            <ArrowRight className="w-4 h-4 text-[#eb1f22]" />
          </Link>
        </div>

        {/* Equal-Height 2-Column Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Featured Event HD Poster Card (Proportioned to Portrait Poster) */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gold-500" />
                <h3 className="text-xl font-serif font-bold text-[#08387f]">
                  Featured Events
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">
                  {selectedIdx + 1} / {total}
                </span>
                <button
                  type="button"
                  aria-label="Previous event"
                  onClick={() =>
                    setSelectedIdx((prev) => (prev === 0 ? total - 1 : prev - 1))
                  }
                  className="p-1.5 rounded-md border border-slate-200 text-slate-600 hover:bg-[#08387f] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next event"
                  onClick={() => setSelectedIdx((prev) => (prev + 1) % total)}
                  className="p-1.5 rounded-md border border-slate-200 text-slate-600 hover:bg-[#08387f] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 lg:h-[560px] bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedIdx}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 flex flex-col justify-between h-full"
                >
                  {/* Full-Bleed Portrait Poster Container */}
                  <div className="relative flex-1 bg-white overflow-hidden">
                    {activeEvent.image && (
                      <img
                        src={activeEvent.image}
                        alt={activeEvent.title.replace(/>$/, "")}
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                    )}
                  </div>

                  {/* Card Footer Info */}
                  <div className="p-4 bg-white border-t border-slate-100 space-y-1.5 shrink-0">
                    <h4 className="font-bold text-sm text-[#08387f] line-clamp-1">
                      {activeEvent.title.replace(/>$/, "")}
                    </h4>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-slate-600">
                      {activeEvent.details.slice(0, 2).map((d, di) => (
                        <span key={di}>{d}</span>
                      ))}
                    </div>
                    {activeEvent.links.length > 0 && (
                      <div className="flex flex-wrap gap-3 pt-0.5">
                        {activeEvent.links.map((lnk, li) => {
                          const label = (lnk.label || "More Details").replace(/>$/, "");
                          return lnk.href.startsWith("http") || lnk.href.endsWith(".pdf") ? (
                            <a
                              key={li}
                              href={lnk.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#08387f] hover:text-[#eb1f22]"
                            >
                              <span>{label}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : (
                            <Link
                              key={li}
                              href={lnk.href}
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#08387f] hover:text-[#eb1f22]"
                            >
                              <span>{label}</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Continuously Sliding Upcoming Events List (Matching Height) */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
              <h3 className="text-xl font-serif font-bold text-[#08387f]">
                Upcoming Events
              </h3>
              <span className="text-xs font-semibold text-slate-400">
                Auto-Sliding &bull; {total} Events
              </span>
            </div>

            <div className="flex-1 lg:h-[560px] flex flex-col justify-between gap-3">
              {windowEvents.map(({ ev, idx }, pos) => {
                const badge = parseDateBadge(ev.details, idx);
                const isSelected = pos === 0;
                return (
                  <motion.div
                    key={`${idx}-${selectedIdx}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: pos * 0.04 }}
                    onClick={() => setSelectedIdx(idx)}
                    className={`flex-1 rounded-xl border p-4 flex items-center gap-4 transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#08387f] bg-[#08387f]/[0.04] shadow-sm"
                        : "border-slate-200 bg-white hover:border-[#08387f]/50 hover:shadow-xs"
                    }`}
                  >
                    {/* Date Badge Box */}
                    <div className="w-16 shrink-0 text-center border-r border-slate-200 pr-3 py-1">
                      <span className="block text-xl font-extrabold text-[#08387f] leading-tight">
                        {badge.day}
                      </span>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-gold-500 mt-0.5">
                        {badge.month}
                      </span>
                    </div>

                    {/* Event Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm sm:text-[15px] text-slate-900 leading-snug line-clamp-1">
                        {ev.title.replace(/>$/, "")}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">
                        {ev.details.slice(0, 2).join(" • ")}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3">
                        {ev.links.length > 0 ? (
                          ev.links.slice(0, 1).map((lnk, li) =>
                            lnk.href.startsWith("http") || lnk.href.endsWith(".pdf") ? (
                              <a
                                key={li}
                                href={lnk.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#08387f] hover:text-[#eb1f22]"
                              >
                                <span>More Details</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <Link
                                key={li}
                                href={lnk.href}
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#08387f] hover:text-[#eb1f22]"
                              >
                                <span>More Details</span>
                                <ExternalLink className="w-3 h-3" />
                              </Link>
                            )
                          )
                        ) : (
                          <span className="text-xs font-semibold text-[#08387f]">
                            View Poster &rarr;
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

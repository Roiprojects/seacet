"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Target,
  Compass,
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

interface UpcomingEvent {
  title: string;
  details: string[];
  image: string;
  links: { label: string; href: string }[];
}

export default function VisionMissionEvents({
  vision,
  missions,
  upcomingEvents,
}: {
  vision: string;
  missions: string[];
  upcomingEvents: UpcomingEvent[];
}) {
  const [vmMode, setVmMode] = useState<"vision" | "mission">("vision");
  const [eventIdx, setEventIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const currentEvent = upcomingEvents[eventIdx] || upcomingEvents[0];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setVmMode((prev) => (prev === "vision" ? "mission" : "vision"));
    }, 5500);
    return () => clearInterval(t);
  }, [paused]);

  useEffect(() => {
    if (paused || upcomingEvents.length <= 1) return;
    const t = setInterval(() => {
      setEventIdx((prev) => (prev + 1) % upcomingEvents.length);
    }, 4500);
    return () => clearInterval(t);
  }, [paused, upcomingEvents.length]);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="py-14 lg:py-20 bg-gradient-to-br from-[#f6f8fc] via-white to-[#eef3fa] border-b border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* Left Column: Unique Kinetic Vision / Mission Showcase Card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-4 relative rounded-3xl p-[2px] bg-gradient-to-br from-[#eb1f22] via-[#1d5bb3] to-[#06152d] shadow-[0_24px_60px_-15px_rgba(8,56,127,0.45)] flex"
        >
          <div className="relative w-full rounded-[22px] overflow-hidden bg-[#051226] text-white p-7 sm:p-8 flex flex-col justify-between min-h-[430px]">
            {/* Animated Ambient Glows */}
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#eb1f22]/30 blur-3xl"
            />
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-[#00adef]/20 blur-3xl"
            />

            <div className="relative z-10">
              {/* Top Mode Switcher Header */}
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <motion.div
                    key={`icon-${vmMode}`}
                    initial={{ rotate: -20, scale: 0.8 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 14 }}
                    className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#eb1f22] to-[#9e1b1e] flex items-center justify-center shadow-lg shadow-[#eb1f22]/30"
                  >
                    {vmMode === "vision" ? (
                      <Target className="w-5 h-5 text-white" />
                    ) : (
                      <Compass className="w-5 h-5 text-white" />
                    )}
                  </motion.div>
                  <div>
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#ff6b6d]">
                      Institutional Ethos
                    </span>
                    <h2 className="text-2xl font-extrabold leading-none text-white">
                      {vmMode === "vision" ? "Our Vision" : "Our Mission"}
                    </h2>
                  </div>
                </div>

                {/* Spring Animated Pill Switcher */}
                <div className="inline-flex p-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
                  {(["vision", "mission"] as const).map((mode) => {
                    const active = vmMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setVmMode(mode)}
                        className={`relative px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                          active ? "text-white" : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="vmPillBg"
                            transition={{ type: "spring", stiffness: 320, damping: 26 }}
                            className="absolute inset-0 rounded-full bg-[#eb1f22] shadow"
                          />
                        )}
                        <span className="relative z-10">{mode}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Vision / Mission Content */}
              <AnimatePresence mode="wait">
                {vmMode === "vision" ? (
                  <motion.div
                    key="vision-text"
                    initial={{ opacity: 0, rotateX: -12, y: 12 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    exit={{ opacity: 0, rotateX: 12, y: -12 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-5"
                  >
                    <div className="relative bg-white/[0.06] backdrop-blur-md rounded-2xl p-5 border border-white/15">
                      <span className="block text-4xl font-serif leading-none text-[#eb1f22] mb-1">
                        &ldquo;
                      </span>
                      <p className="text-slate-100 leading-relaxed text-[15px] sm:text-base font-medium">
                        {vision}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {["Values & Ethics", "Research", "Excellence"].map((pill) => (
                        <div
                          key={pill}
                          className="text-center py-2 px-2 rounded-xl bg-white/[0.06] border border-white/10 text-[10.5px] font-bold text-slate-200"
                        >
                          {pill}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="mission-list"
                    initial={{ opacity: 0, rotateX: -12, y: 12 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    exit={{ opacity: 0, rotateX: 12, y: -12 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-2.5"
                  >
                    {missions.map((m, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/[0.06] border border-white/10"
                      >
                        <span className="px-2 py-0.5 rounded-md bg-[#eb1f22] text-white text-[10px] font-extrabold shrink-0 mt-0.5">
                          M{idx + 1}
                        </span>
                        <p className="text-[12.5px] text-slate-200 leading-snug">
                          {m.replace(/^M\d+:\s*/, "")}
                        </p>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Emblem & Dots */}
            <div className="relative z-10 pt-5 mt-5 border-t border-white/15 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/images/logos/seacet-emblem.png?v=2"
                  alt="SEACET Emblem"
                  className="h-10 w-auto object-contain drop-shadow-[0_0_6px_rgba(255,255,255,0.45)]"
                />
                <span className="text-[11px] font-bold tracking-wider uppercase text-slate-300">
                  SEACET Bangalore
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Show Vision"
                  onClick={() => setVmMode("vision")}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    vmMode === "vision" ? "w-6 bg-[#eb1f22]" : "w-2 bg-white/40"
                  }`}
                />
                <button
                  type="button"
                  aria-label="Show Mission"
                  onClick={() => setVmMode("mission")}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    vmMode === "mission" ? "w-6 bg-[#eb1f22]" : "w-2 bg-white/40"
                  }`}
                />
              </div>
            </div>

            {/* Auto-Switch Progress Bar */}
            {!paused && (
              <motion.div
                key={`vm-prog-${vmMode}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 5.5, ease: "linear" }}
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#eb1f22] via-[#ff6b6d] to-[#38bdf8] origin-left"
              />
            )}
          </div>
        </motion.div>

        {/* Right Column: Upgraded Upcoming Events Showcase */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-8 bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden flex flex-col"
        >
          {/* Red Editorial Header Bar */}
          <div className="bg-gradient-to-r from-[#c41215] via-[#eb1f22] to-[#c41215] px-6 py-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-5 h-5 text-white/90" />
              <h2 className="text-base sm:text-lg font-extrabold tracking-[0.14em] uppercase">
                Upcoming Events
              </h2>
            </div>

            {upcomingEvents.length > 1 && (
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold">
                  {eventIdx + 1} / {upcomingEvents.length}
                </span>
                <button
                  type="button"
                  aria-label="Previous event"
                  onClick={() =>
                    setEventIdx((prev) =>
                      prev === 0 ? upcomingEvents.length - 1 : prev - 1
                    )
                  }
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#eb1f22] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next event"
                  onClick={() =>
                    setEventIdx((prev) => (prev + 1) % upcomingEvents.length)
                  }
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#eb1f22] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* 2-Column Event Content (Horizontal Card Slide Animation) */}
          {currentEvent && (
            <div className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={eventIdx}
                  initial={{ opacity: 0, x: 56 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -56 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
                >
                {/* Left Poster / Flyer */}
                {currentEvent.image && (
                  <div className="md:col-span-5 rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/90 shadow-sm">
                    <img
                      src={currentEvent.image}
                      alt={currentEvent.title.replace(/>$/, "")}
                      className="w-full h-auto max-h-[340px] object-contain mx-auto"
                    />
                  </div>
                )}

                {/* Right Event Details */}
                <div
                  className={`${
                    currentEvent.image ? "md:col-span-7" : "md:col-span-12"
                  } space-y-4`}
                >
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#08387f] leading-snug">
                    {currentEvent.title.replace(/>$/, "")}
                  </h3>

                  {/* Date & Venue Chips */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    {currentEvent.details[0] && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eb1f22]/10 text-[#eb1f22] text-xs font-bold">
                        <Calendar className="w-3.5 h-3.5" />
                        {currentEvent.details[0]}
                      </span>
                    )}
                    {currentEvent.details[1] && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#08387f]/10 text-[#08387f] text-xs font-bold">
                        <MapPin className="w-3.5 h-3.5" />
                        {currentEvent.details[1]}
                      </span>
                    )}
                  </div>

                  {/* Formatted Details Cards */}
                  <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                    {currentEvent.details.slice(2).map((line, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs sm:text-[13px] text-slate-700 leading-relaxed"
                      >
                        {line}
                      </div>
                    ))}
                  </div>

                  {currentEvent.links.length > 0 && (
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {currentEvent.links.map((lnk, i) => (
                        <a
                          key={i}
                          href={lnk.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#08387f] hover:bg-[#eb1f22] text-white text-xs font-bold shadow-sm transition-colors"
                        >
                          <span>{lnk.label.replace(/>$/, "")}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

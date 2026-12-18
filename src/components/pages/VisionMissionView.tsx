"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Compass,
  Eye,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Lightbulb,
  Quote,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";

interface VMSection {
  title: string;
  image?: string;
  paragraphs: string[];
}

const MISSION_ICONS = [GraduationCap, BookOpen, Lightbulb, Handshake];
const VALUE_TITLES = [
  "Truth & Integrity",
  "Academic Excellence",
  "Professional Ethics",
];
const VALUE_ICONS = [ShieldCheck, Award, HeartHandshake];

export default function VisionMissionView({
  sections,
}: {
  sections: VMSection[];
}) {
  const visionSec = sections[0];
  const missionSec = sections[1];
  const valuesSec = sections[2];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="space-y-12">
      {/* Interactive Quick-Jump Anchor Bar */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {[
          { id: "vm-vision", label: "Our Vision", icon: Eye },
          { id: "vm-mission", label: "Our Mission", icon: Target },
          { id: "vm-values", label: "Core Values", icon: HeartHandshake },
        ].map((tab, idx) => {
          const TabIcon = tab.icon;
          const isRed = idx === 1;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => scrollToSection(tab.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                isRed
                  ? "border-[#eb1f22]/25 bg-[#fdf2f2] text-[#eb1f22] hover:bg-[#eb1f22] hover:text-white"
                  : "border-[#08387f]/20 bg-slate-50 text-[#08387f] hover:bg-[#08387f] hover:text-white"
              }`}
            >
              <TabIcon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. OUR VISION — Architectural Navy Showcase */}
      {visionSec && (
        <motion.section
          id="vm-vision"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="scroll-mt-28 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061326] via-[#082556] to-[#08387f] p-8 text-white shadow-xl sm:p-12"
        >
          {/* Decorative Grid & Ambient Glows */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#eb1f22]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-blue-400/15 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Image Above */}
            <div className="mb-5 flex h-32 w-32 items-center justify-center rounded-2xl border border-white/20 bg-white p-2.5 shadow-lg">
              {visionSec.image ? (
                <img
                  src={visionSec.image}
                  alt={visionSec.title}
                  className="h-full w-full rounded-xl object-contain"
                />
              ) : (
                <Eye className="h-14 w-14 text-[#08387f]" />
              )}
            </div>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#ff6b6d] backdrop-blur-sm">
              <Compass className="h-3.5 w-3.5" />
              <span>Institutional Direction</span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {visionSec.title}
            </h2>

            <div className="mt-6 max-w-3xl rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md sm:p-8">
              <Quote className="mx-auto mb-3 h-7 w-7 text-[#ff6b6d]" />
              {visionSec.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-lg font-semibold leading-relaxed text-white sm:text-xl"
                >
                  &ldquo;{p}&rdquo;
                </p>
              ))}
            </div>

            {/* Key Vision Pillars */}
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              {[
                "Values & Ethics",
                "Research & Innovation",
                "Academic Excellence",
                "Betterment of Mankind",
              ].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold text-blue-100"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* 2. OUR MISSION — Image Above + Interactive 2x2 Milestone Grid Below */}
      {missionSec && (
        <motion.section
          id="vm-mission"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="scroll-mt-28 rounded-3xl border border-slate-200/90 bg-gradient-to-b from-slate-50/70 to-white p-6 shadow-sm sm:p-10"
        >
          {/* Image Above + Centered Heading */}
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="mb-4 flex h-32 w-32 items-center justify-center rounded-2xl border border-slate-200 bg-white p-2.5 shadow-md">
              {missionSec.image ? (
                <img
                  src={missionSec.image}
                  alt={missionSec.title}
                  className="h-full w-full rounded-xl object-contain"
                />
              ) : (
                <Target className="h-14 w-14 text-[#eb1f22]" />
              )}
            </div>

            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#fdf2f2] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#eb1f22]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Four Core Milestones</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#08387f] sm:text-4xl">
              {missionSec.title}
            </h2>
          </div>

          {/* 2x2 Mission Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {missionSec.paragraphs.map((raw, idx) => {
              const match = raw.match(/^(M\d+)\s*:\s*(.*)$/i);
              const code = match ? match[1].toUpperCase() : `M${idx + 1}`;
              const text = match ? match[2] : raw;
              const Icon = MISSION_ICONS[idx % MISSION_ICONS.length];
              const isNavy = idx % 2 === 0;

              return (
                <motion.div
                  key={code + idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#08387f]/35 hover:shadow-lg"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 ${
                      isNavy ? "bg-[#08387f]" : "bg-[#eb1f22]"
                    }`}
                  />
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm transition-transform duration-300 group-hover:scale-105 ${
                        isNavy ? "bg-[#08387f]" : "bg-[#eb1f22]"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="space-y-1.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${
                          isNavy
                            ? "bg-blue-50 text-[#08387f]"
                            : "bg-[#fdf2f2] text-[#eb1f22]"
                        }`}
                      >
                        Mission {code}
                      </span>
                      <p className="text-[15px] font-medium leading-relaxed text-slate-700">
                        {text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>
      )}

      {/* 3. CORE VALUES — Image Above + 3-Column Elevated Cards Below */}
      {valuesSec && (
        <motion.section
          id="vm-values"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="scroll-mt-28 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-10"
        >
          {/* Image Above + Centered Heading */}
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="mb-4 flex h-32 w-32 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-2.5 shadow-md">
              {valuesSec.image ? (
                <img
                  src={valuesSec.image}
                  alt={valuesSec.title}
                  className="h-full w-full rounded-xl object-contain"
                />
              ) : (
                <HeartHandshake className="h-14 w-14 text-[#08387f]" />
              )}
            </div>

            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#08387f]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#eb1f22]" />
              <span>Guiding Principles</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#08387f] sm:text-4xl">
              {valuesSec.title}
            </h2>
          </div>

          {/* 3-Column Equal-Height Core Value Cards */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {valuesSec.paragraphs.map((p, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              const title =
                VALUE_TITLES[idx] || `Core Principle 0${idx + 1}`;
              const isRed = idx === 1;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50/70 to-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#08387f]/35 hover:shadow-lg"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-xs ${
                          isRed ? "bg-[#eb1f22]" : "bg-[#08387f]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-2xl font-black text-slate-200 transition-colors group-hover:text-[#08387f]/25">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#08387f]">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.75] text-slate-700">
                      {p}
                    </p>
                  </div>

                  <div
                    className={`mt-5 h-1 w-12 rounded-full transition-all duration-300 group-hover:w-full ${
                      isRed ? "bg-[#eb1f22]" : "bg-[#08387f]"
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.section>
      )}
    </div>
  );
}

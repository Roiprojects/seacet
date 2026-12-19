"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Award,
  BarChart3,
  Briefcase,
  Building2,
  ClipboardCheck,
  Eye,
  FileText,
  Handshake,
  Laptop,
  Megaphone,
  MessageSquare,
  Rocket,
  TrendingUp,
  UserCheck,
  Users,
  X,
  ZoomIn,
} from "lucide-react";

const SUMMARY_PARAGRAPH =
  'We take pleasure in our successful placement record since our founding. Our students have been deemed "industry-ready" by the majority of prominent corporations. Our students are capable business leaders with the ability to make choices that will ultimately result in a dramatic increase in an organization\'s profitability. We make sure that the course has the ideal mix of practical and theoretical instruction.';

const KEY_STATS = [
  {
    value: "210+",
    label: "Companies for Placements",
    accent: "navy" as const,
    icon: Building2,
  },
  {
    value: "8.9 LPA",
    label: "Avg Package",
    accent: "red" as const,
    icon: Briefcase,
  },
  {
    value: "22.5 LPA",
    label: "Highest Package",
    accent: "navy" as const,
    icon: Award,
  },
  {
    value: "40+",
    label: "Companies for Internship",
    accent: "red" as const,
    icon: Laptop,
  },
  {
    value: "25+",
    label: "Startups from Campus",
    accent: "navy" as const,
    icon: Rocket,
  },
  {
    value: "100%",
    label: "Job Placement",
    accent: "red" as const,
    icon: UserCheck,
  },
];

const PLACEMENT_PROCESS = [
  {
    step: "01",
    title: "Announcement",
    subtitle: "Job Opportunities",
    icon: Megaphone,
    accent: "red" as const,
  },
  {
    step: "02",
    title: "Registration",
    subtitle: "Submit form",
    icon: ClipboardCheck,
    accent: "navy" as const,
  },
  {
    step: "03",
    title: "Pre-Placement",
    subtitle: "talks with Company",
    icon: MessageSquare,
    accent: "red" as const,
  },
  {
    step: "04",
    title: "Evaluation",
    subtitle: "Written Test",
    icon: FileText,
    accent: "navy" as const,
  },
  {
    step: "05",
    title: "Group",
    subtitle: "Discussion",
    icon: Users,
    accent: "red" as const,
  },
  {
    step: "06",
    title: "Company",
    subtitle: "Interview",
    icon: Briefcase,
    accent: "navy" as const,
  },
  {
    step: "07",
    title: "Final",
    subtitle: "Selection",
    icon: Handshake,
    accent: "red" as const,
  },
];

const YEARLY_PLACEMENT_STATS = [
  { year: "2018-19", pct: 70.0, gradient: "from-[#22d3ee] to-[#0ea5e9]" },
  { year: "2019-20", pct: 78.0, gradient: "from-[#60a5fa] to-[#2563eb]" },
  { year: "2020-21", pct: 82.0, gradient: "from-[#fb923c] to-[#f97316]" },
  { year: "2021-22", pct: 93.0, gradient: "from-[#f87171] to-[#dc2626]" },
  { year: "2022-23", pct: 95.0, gradient: "from-[#eb1f22] to-[#991b1b]" },
];

export default function PlacementStatisticsView({
  pdfMissing = false,
}: {
  pdfMissing?: boolean;
}) {
  const [lightboxSrc, setLightboxSrc] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    if (!lightboxSrc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxSrc(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxSrc]);

  return (
    <div className="space-y-10">
      {/* 1. Hero Showcase Band (Exact Content + PDF Button + Floating Nano Banana 3D Artwork) */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative overflow-hidden rounded-3xl border border-[#08387f]/20 bg-gradient-to-br from-[#061326] via-[#08387f] to-[#a31d21] p-6 text-white shadow-lg sm:p-8 lg:p-10"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
          style={{
            backgroundImage:
              "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
          }}
        />
        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-red-200 backdrop-blur-xs">
              <TrendingUp className="h-3.5 w-3.5 text-[#ff6b6d]" />
              Career Track Record &amp; Analytics
            </span>

            <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              100% PLACEMENT SINCE INCEPTION WITH 27% SALARY HIKE COMPARED TO
              LAST YEAR.
            </h2>

            <p className="text-[15.5px] leading-[1.8] text-blue-100">
              {SUMMARY_PARAGRAPH}
            </p>

            {/* Original PDF Link Card */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eb1f22] text-white shadow-sm">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-white">
                    PLACEMENT STATISTICS FOR AY 2022-23
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                    Official PDF Report
                  </p>
                </div>
              </div>
              {pdfMissing ? (
                <a
                  href="#"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#eb1f22] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-white hover:text-[#08387f]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>View</span>
                </a>
              ) : (
                <a
                  href="/assets/mandatory-documents/PLACEMENT-STATISTICS-2023.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#eb1f22] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-white hover:text-[#08387f]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>View</span>
                </a>
              )}
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex w-full max-w-[360px] items-center justify-center rounded-3xl border border-white/25 bg-white/95 p-5 shadow-2xl"
            >
              <img
                src="/assets/images/illustrations/placement-hero-artwork.png"
                alt="SEACET Placement Growth Illustration"
                className="max-h-64 w-auto object-contain"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 2. Animated Key Figures Grid + Nano Banana Redesigned Hub Diagram */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {KEY_STATS.map((stat, idx) => {
            const Icon = stat.icon;
            const isNavy = stat.accent === "navy";
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: idx * 0.06 }}
                className={`group relative overflow-hidden rounded-2xl border p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  isNavy
                    ? "border-[#08387f]/20 bg-gradient-to-br from-[#eef4fc] via-white to-[#f6f9fe]"
                    : "border-[#eb1f22]/20 bg-gradient-to-br from-[#fff3f4] via-white to-[#fdf2f2]"
                }`}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 ${
                    isNavy
                      ? "bg-gradient-to-r from-[#08387f] to-[#1d5ec4]"
                      : "bg-gradient-to-r from-[#a31d21] to-[#eb1f22]"
                  }`}
                />
                <div className="flex items-center gap-4">
                  <span
                    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm transition-transform duration-300 group-hover:scale-110 ${
                      isNavy ? "bg-[#08387f]" : "bg-[#eb1f22]"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p
                      className={`text-2xl font-black tracking-tight ${
                        isNavy ? "text-[#08387f]" : "text-[#a31d21]"
                      }`}
                    >
                      {stat.value}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Redesigned Nano Banana Swiss Infographic Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45 }}
          className="overflow-hidden rounded-3xl border border-[#08387f]/20 bg-white p-3 shadow-sm sm:p-5"
        >
          <div className="mb-3 flex items-center justify-between px-2">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#08387f]">
              <Award className="h-4 w-4 text-[#eb1f22]" />
              Successful Placement Overview
            </span>
            <span className="text-[11px] font-semibold text-slate-400">
              Click to expand
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              setLightboxSrc({
                src: "/assets/images/illustrations/placement-stats-hub.jpg",
                alt: "SEACET Successful Placement Statistics Infographic",
              })
            }
            className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white"
          >
            <img
              src="/assets/images/illustrations/placement-stats-hub.jpg"
              alt="SEACET Successful Placement Statistics Infographic"
              loading="lazy"
              className="mx-auto max-h-[460px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
            />
            <span className="pointer-events-none absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#08387f]/85 text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
              <ZoomIn className="h-4 w-4" />
            </span>
          </button>
        </motion.div>
      </section>

      {/* 3. Animated Interactive Placement Process Pipeline (7 Exact Steps) */}
      <section className="space-y-5">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] px-5 py-4 text-white shadow-md sm:px-6">
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
            style={{
              backgroundImage:
                "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
            }}
          />
          <div className="relative z-10 flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
              <ClipboardCheck className="h-5 w-5" />
            </span>
            <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Placement Process.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {PLACEMENT_PROCESS.map((stage, idx) => {
            const Icon = stage.icon;
            const isNavy = stage.accent === "navy";
            return (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                className={`group relative flex flex-col items-center rounded-2xl border p-4 text-center shadow-xs transition-shadow hover:shadow-lg ${
                  isNavy
                    ? "border-[#08387f]/25 bg-gradient-to-b from-[#eef4fc] to-white"
                    : "border-[#eb1f22]/25 bg-gradient-to-b from-[#fff3f4] to-white"
                }`}
              >
                <span
                  className={`mb-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-black tracking-wider text-white ${
                    isNavy ? "bg-[#08387f]" : "bg-[#eb1f22]"
                  }`}
                >
                  STEP {stage.step}
                </span>
                <div
                  className={`my-2 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                    isNavy
                      ? "bg-gradient-to-br from-[#08387f] to-[#1d5ec4]"
                      : "bg-gradient-to-br from-[#a31d21] to-[#eb1f22]"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3
                  className={`mt-2 text-sm font-extrabold ${
                    isNavy ? "text-[#08387f]" : "text-[#a31d21]"
                  }`}
                >
                  {stage.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-600">
                  {stage.subtitle}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. Animated Year-by-Year Placement Growth Chart + Hologram Showcase */}
      <section className="relative overflow-hidden rounded-3xl border border-[#08387f]/25 bg-gradient-to-br from-[#061326] via-[#082556] to-[#08387f] p-6 text-white shadow-xl sm:p-8 lg:p-10">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('/assets/images/illustrations/placement-analytics-backdrop.jpg')",
          }}
        />
        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#eb1f22] text-white shadow-md">
                <BarChart3 className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-red-200">
                  Consistent Year-on-Year Growth
                </span>
                <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                  Placement Statistics (2018–2023)
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {YEARLY_PLACEMENT_STATS.map((item, idx) => (
                <div key={item.year} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-extrabold tracking-wider">
                    <span className="text-blue-100">AY {item.year}</span>
                    <span className="text-sm text-white">
                      {item.pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-6 w-full overflow-hidden rounded-full border border-white/15 bg-white/10 p-0.5 backdrop-blur-xs">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.pct}%` }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.9,
                        delay: idx * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`flex h-full items-center justify-end rounded-full bg-gradient-to-r ${item.gradient} px-3 shadow-sm`}
                    >
                      <span className="text-[11px] font-black text-white drop-shadow-xs">
                        {item.pct.toFixed(1)}%
                      </span>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/recruiting-companies"
                className="inline-flex items-center gap-2 rounded-xl bg-[#eb1f22] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-white hover:text-[#08387f]"
              >
                <Building2 className="h-4 w-4" />
                <span>View Recruiting Companies</span>
              </Link>
              <Link
                href="/placement-overview"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#08387f]"
              >
                <Briefcase className="h-4 w-4" />
                <span>Campus Placement Policy</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              onClick={() =>
                setLightboxSrc({
                  src: "/assets/images/illustrations/placement-analytics-backdrop.jpg",
                  alt: "SEACET Placement Analytics Dashboard Visual",
                })
              }
              className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-white/25 bg-[#061326]/70 p-2 shadow-2xl"
            >
              <img
                src="/assets/images/illustrations/placement-analytics-backdrop.jpg"
                alt="SEACET Placement Analytics Dashboard Visual"
                loading="lazy"
                className="w-full rounded-xl object-cover"
              />
              <span className="pointer-events-none absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#eb1f22] text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close preview"
            className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#eb1f22]"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxSrc.src}
            alt={lightboxSrc.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-2xl bg-white object-contain p-2 shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}

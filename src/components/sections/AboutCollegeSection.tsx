"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowRight, Calendar, Award, MapPin, Sparkles, Building2, CheckCircle2, X } from "lucide-react";

const LEFT_WING_IMAGES = [
  { src: "/assets/images/recent-event/Conferences1.jpg", alt: "SEACET Conferences & Seminars" },
  { src: "/assets/images/recent-event/Inaugurate1.jpg", alt: "SEACET Campus Activities" },
];

const RIGHT_WING_IMAGES = [
  { src: "/assets/images/recent-event/gradu3.jpg", alt: "SEACET Student Achievers" },
  { src: "/assets/images/recent-event/gradu4.jpg", alt: "SEACET Graduation Celebrations" },
];

function sectorPath(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startDeg: number,
  endDeg: number
) {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const x1 = cx + rOuter * Math.cos(rad(startDeg));
  const y1 = cy + rOuter * Math.sin(rad(startDeg));
  const x2 = cx + rOuter * Math.cos(rad(endDeg));
  const y2 = cy + rOuter * Math.sin(rad(endDeg));
  const x3 = cx + rInner * Math.cos(rad(endDeg));
  const y3 = cy + rInner * Math.sin(rad(endDeg));
  const x4 = cx + rInner * Math.cos(rad(startDeg));
  const y4 = cy + rInner * Math.sin(rad(startDeg));
  return [
    `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
    `A ${rOuter} ${rOuter} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    `L ${x3.toFixed(1)} ${y3.toFixed(1)}`,
    `A ${rInner} ${rInner} 0 0 0 ${x4.toFixed(1)} ${y4.toFixed(1)}`,
    "Z",
  ].join(" ");
}

const FAN_LEFT_PATH = sectorPath(280, 360, 275, 40, 195, 241.5);
const FAN_CENTER_PATH = sectorPath(280, 360, 285, 40, 245, 295);
const FAN_RIGHT_PATH = sectorPath(280, 360, 275, 40, 298.5, 345);

export default function AboutCollegeSection({
  about,
}: {
  about: { title: string; paragraphs: string[]; ctaHref: string };
}) {
  const [wingIdx, setWingIdx] = useState(0);
  const [phase, setPhase] = useState<"idle" | "center" | "split">("idle");
  const [cardIdx, setCardIdx] = useState(0);
  const [viewMode, setViewMode] = useState<"hero" | "about">("hero");
  const [previewCard, setPreviewCard] = useState<{
    image: string;
    title: string;
    desc: string;
    href: string;
  } | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!isInView || phase !== "idle" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.9) return;
    setPhase("center");
  }, [isInView, phase]);

  useEffect(() => {
    if (phase !== "center") return;
    const t = setTimeout(() => setPhase("split"), 850);
    return () => clearTimeout(t);
  }, [phase]);

  // 1st display Box 1, then move to Box 2, then transition to About Us showcase
  useEffect(() => {
    if (phase !== "split") return;
    setCardIdx(0);
    const t1 = setTimeout(() => setCardIdx(1), 1900);
    const t2 = setTimeout(() => setViewMode("about"), 3900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [phase]);

  useEffect(() => {
    const timer = setInterval(() => {
      setWingIdx((prev) => (prev + 1) % LEFT_WING_IMAGES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const leftPhoto = LEFT_WING_IMAGES[wingIdx];
  const rightPhoto = RIGHT_WING_IMAGES[wingIdx];

  return (
    <section
      ref={sectionRef}
      className={`relative py-14 lg:py-16 lg:min-h-[640px] flex flex-col justify-center overflow-hidden border-b border-slate-200/70 transition-colors duration-700 ${
        viewMode === "about"
          ? "bg-gradient-to-b from-[#fdf5f5] via-[#faf4f4] to-[#fdf6f6]"
          : "bg-white"
      }`}
    >
      {/* Subtle decorative background rings */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#08387f]/[0.04]" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-[#eb1f22]/[0.04]" />

      <AnimatePresence mode="wait">
        {viewMode === "hero" ? (
          <motion.div
            key="about-hero-stage"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
          >
        {/* Left Column: Enters Center-Stage First, Then Glides Left */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 0 }}
          animate={
            phase === "idle"
              ? { opacity: 0, scale: 0.9, x: isDesktop ? "52%" : 0 }
              : phase === "center"
              ? { opacity: 1, scale: 1.05, x: isDesktop ? "52%" : 0 }
              : { opacity: 1, scale: 1, x: 0 }
          }
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative flex items-center justify-center pt-2 pb-2"
        >
        <div className="relative w-full max-w-[640px] h-[440px] sm:h-[480px] flex items-end justify-center">
            {/* Soft Glowing Radial Halo Behind Fan */}
            <div className="pointer-events-none absolute bottom-10 w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full bg-gradient-to-tr from-[#08387f]/15 via-[#eb1f22]/10 to-slate-100/60 blur-2xl" />

            {/* Top-Left Floating SEACET Crest + NAAC B++ Pill */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute top-0 left-0 sm:left-2 z-30 bg-white/95 backdrop-blur-md rounded-2xl px-3.5 py-2 shadow-xl border border-slate-200/80 flex items-center gap-2.5"
            >
              <img
                src="/assets/images/logos/seacet-emblem.png"
                alt="SEACET Emblem"
                className="w-10 h-10 object-contain shrink-0"
              />
              <div className="leading-tight">
                <span className="block text-[9px] font-extrabold uppercase tracking-widest text-[#eb1f22]">
                  NAAC Grade B++
                </span>
                <span className="block text-xs font-extrabold text-[#08387f]">
                  SEA Group of Institutions
                </span>
              </div>
            </motion.div>

            {/* Top-Right Floating Accreditation Seal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hidden sm:flex absolute top-2 right-2 z-30 bg-white/95 backdrop-blur-md rounded-2xl px-3 py-2 shadow-lg border border-slate-200/80 items-center gap-2"
            >
              <img
                src="/assets/images/accreditations/naac.png"
                alt="NAAC B++"
                className="w-9 h-9 object-contain"
              />
              <div className="leading-tight">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  Est. 2007
                </span>
                <span className="block text-[11px] font-extrabold text-[#08387f]">
                  VTU Affiliated
                </span>
              </div>
            </motion.div>

            {/* UNIFIED 3-SLICE RADIAL FAN (Centered Vertically Between Top Pills & Bottom Bar) */}
            <div className="relative z-10 w-full h-[380px] sm:h-[430px] mb-5 flex items-end justify-center">
              <svg
                viewBox="0 0 560 380"
                className="w-full h-full overflow-visible drop-shadow-[0_18px_40px_rgba(8,56,127,0.16)]"
                aria-hidden="true"
              >
                <defs>
                  <clipPath id="about-fan-left">
                    <path d={FAN_LEFT_PATH} />
                  </clipPath>
                  <clipPath id="about-fan-center">
                    <path d={FAN_CENTER_PATH} />
                  </clipPath>
                  <clipPath id="about-fan-right">
                    <path d={FAN_RIGHT_PATH} />
                  </clipPath>
                  <linearGradient id="fan-bottom-fade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.96" />
                  </linearGradient>
                </defs>

                {/* Left Curved Wing */}
                <motion.g
                  initial={{ opacity: 0, rotate: 10 }}
                  whileInView={{ opacity: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "280px 360px" }}
                  clipPath="url(#about-fan-left)"
                >
                  <image
                    href={leftPhoto.src}
                    x="0"
                    y="70"
                    width="270"
                    height="290"
                    preserveAspectRatio="xMidYMid slice"
                  />
                  <rect x="0" y="70" width="270" height="290" fill="url(#fan-bottom-fade)" />
                </motion.g>

                {/* Center Campus Dome */}
                <motion.g
                  initial={{ opacity: 0, y: 24, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "280px 360px" }}
                  clipPath="url(#about-fan-center)"
                >
                  <image
                    href="/assets/images/campus/seacet-campus-building.jpg"
                    x="140"
                    y="65"
                    width="280"
                    height="300"
                    preserveAspectRatio="xMidYMid slice"
                  />
                  <rect x="140" y="65" width="280" height="300" fill="url(#fan-bottom-fade)" />
                </motion.g>

                {/* Right Curved Wing */}
                <motion.g
                  initial={{ opacity: 0, rotate: -10 }}
                  whileInView={{ opacity: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "280px 360px" }}
                  clipPath="url(#about-fan-right)"
                >
                  <image
                    href={rightPhoto.src}
                    x="290"
                    y="70"
                    width="270"
                    height="290"
                    preserveAspectRatio="xMidYMid slice"
                  />
                  <rect x="290" y="70" width="270" height="290" fill="url(#fan-bottom-fade)" />
                </motion.g>
              </svg>
            </div>

            {/* FOREGROUND HD STUDENT CUTOUT (Centered Above the Bottom Info Capsule) */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute bottom-6 z-20 flex justify-center w-full"
            >
              <img
                src="/assets/images/campus/seacet-student-girl.png?v=5"
                alt="SEACET Engineering Student"
                className="h-[290px] sm:h-[340px] w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(6,19,38,0.38)]"
              />
            </motion.div>

            {/* Bottom Overlapping Institutional Info Capsule */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="absolute bottom-0 inset-x-2 sm:inset-x-4 z-30 bg-[#0b1f3a]/95 backdrop-blur-md text-white rounded-2xl shadow-2xl border border-white/15 px-4 py-3 grid grid-cols-3 gap-2 items-center"
            >
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#eb1f22]/20 text-[#ff4d4f] flex items-center justify-center shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                </span>
                <div className="leading-tight">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-300">
                    Established
                  </span>
                  <strong className="text-xs font-extrabold text-white">2007</strong>
                </div>
              </div>

              <div className="flex items-center gap-2 border-l border-white/15 pl-2.5">
                <span className="w-8 h-8 rounded-full bg-[#eb1f22]/20 text-[#ff4d4f] flex items-center justify-center shrink-0">
                  <Award className="w-3.5 h-3.5" />
                </span>
                <div className="leading-tight min-w-0">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-300">
                    CET | COMED-K
                  </span>
                  <strong className="text-[11px] font-extrabold text-white truncate block">
                    E153 | E109
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-2 border-l border-white/15 pl-2.5">
                <span className="w-8 h-8 rounded-full bg-[#eb1f22]/20 text-[#ff4d4f] flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <div className="leading-tight">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-300">
                    Campus
                  </span>
                  <strong className="text-xs font-extrabold text-white">Bangalore</strong>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Reveals After Image Glides to Left */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={
            phase === "split" ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }
          }
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-5"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#eb1f22]/10 border border-[#eb1f22]/20">
            <span className="w-2 h-2 rounded-full bg-[#eb1f22] animate-pulse" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#eb1f22]">
              Welcome to SEACET
            </span>
          </div>

          {/* Two-Tone Heading with Animated Underline */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-tight">
              <span className="text-[#08387f] block">S.E.A. College of</span>
              <span className="text-[#eb1f22] block">Engineering &amp; Technology</span>
            </h2>
            <div className="mt-3 flex items-center gap-2">
              <span className="w-14 h-1 rounded-full bg-[#eb1f22]" />
              <span className="w-4 h-1 rounded-full bg-[#08387f]" />
              <span className="w-2 h-1 rounded-full bg-[#08387f]/40" />
            </div>
          </div>

          {/* Sequenced Single Editorial Story Card (Box 1 -> Box 2, Fixed Height) */}
          <div className="min-h-[175px] flex items-center">
            <AnimatePresence mode="wait">
              {cardIdx === 0 && about.paragraphs[0] ? (
                <motion.div
                  key="story-card-1"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full group relative bg-gradient-to-br from-[#f8faff] to-white rounded-2xl p-4 sm:p-5 border border-[#08387f]/12 shadow-sm"
                >
                  <span className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-[#08387f]" />
                  <div className="flex items-start gap-3.5 pl-2">
                    <span className="w-9 h-9 rounded-xl bg-[#08387f]/10 text-[#08387f] flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#08387f] mb-1">
                        Our Legacy &amp; Vision (1 / 2)
                      </span>
                      <p className="text-slate-600 leading-relaxed text-[14px] sm:text-[14.5px]">
                        {about.paragraphs[0]}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="story-card-2"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full group relative bg-gradient-to-br from-[#fff8f8] to-white rounded-2xl p-4 sm:p-5 border border-[#eb1f22]/12 shadow-sm"
                >
                  <span className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-[#eb1f22]" />
                  <div className="flex items-start gap-3.5 pl-2">
                    <span className="w-9 h-9 rounded-xl bg-[#eb1f22]/10 text-[#eb1f22] flex items-center justify-center shrink-0 mt-0.5">
                      <Building2 className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#eb1f22] mb-1">
                        Modern Infrastructure &amp; Values (2 / 2)
                      </span>
                      <p className="text-slate-600 leading-relaxed text-[14px] sm:text-[14.5px]">
                        {about.paragraphs[1] || about.paragraphs[0]}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick Trust Highlights Strip */}
          <div className="grid grid-cols-3 gap-2.5 pt-1">
            {[
              "AICTE Approved",
              "VTU Affiliated",
              "NAAC Grade B++",
            ].map((tag) => (
              <div
                key={tag}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] font-bold text-[#08387f]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#eb1f22] shrink-0" />
                <span className="truncate">{tag}</span>
              </div>
            ))}
          </div>

          {/* Dual CTA Row */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <Link
              href={about.ctaHref || "/about-us"}
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#eb1f22] hover:bg-[#08387f] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-xl transition-all duration-300"
            >
              <span>Know More</span>
              <span className="w-8 h-8 rounded-full bg-[#08387f] group-hover:bg-[#eb1f22] text-white flex items-center justify-center transition-colors">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            <Link
              href="/admission-overview"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#08387f] text-[#08387f] hover:text-white border border-[#08387f]/25 font-bold text-xs sm:text-sm uppercase tracking-wider shadow-xs transition-all duration-300"
            >
              <span>Admissions 2026-27</span>
            </Link>
          </div>
        </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="about-showcase-stage"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6"
          >
            {/* Centered Editorial Heading */}
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold uppercase tracking-wide text-[#a31d21]">
                About Us
              </h2>
            </div>

            {/* 3-Column Layout: Left Campus Photo | Center Text + CTA | Right Building Photo (No Video Play Button) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-center">
              {/* Left Campus Card */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:col-span-4 text-center"
              >
                <button
                  type="button"
                  onClick={() =>
                    setPreviewCard({
                      image: "/assets/images/recent-event/Inaugurate1.jpg",
                      title: "Academic & Student Life at SEACET",
                      desc: "Explore modern classrooms, R&D laboratories, innovation cells, and vibrant student activities at S.E.A. College of Engineering & Technology, Bangalore.",
                      href: "/campur-tour",
                    })
                  }
                  className="group relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-xl border-2 border-white bg-[#08172e] cursor-pointer block"
                >
                  <img
                    src="/assets/images/recent-event/Inaugurate1.jpg"
                    alt="S.E.A. College of Engineering & Technology — K.R. Puram, Bengaluru"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/45 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-lg px-2.5 py-1 flex items-center gap-1.5 shadow-md">
                    <img
                      src="/assets/images/logos/seacet-emblem.png?v=2"
                      alt="SEACET"
                      className="w-5 h-5 object-contain"
                    />
                    <span className="text-[10px] font-extrabold text-[#08387f] tracking-wider">
                      SEACET
                    </span>
                  </div>
                </button>
                <p className="mt-3 text-xs sm:text-[13px] font-medium text-slate-700 leading-snug px-2">
                  S.E.A. College of Engineering &amp; Technology — K.R. Puram, Bengaluru (B.E, M.Tech &amp; MBA)
                </p>
              </motion.div>

              {/* Center Institutional Summary + Red CTA */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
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
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:col-span-4 text-center"
              >
                <button
                  type="button"
                  onClick={() =>
                    setPreviewCard({
                      image: "/assets/images/campus/seacet-campus-building.jpg",
                      title: "SEACET Campus Infrastructure",
                      desc: "Spread across a lush green campus in K.R. Puram, Bengaluru, SEACET blends modern engineering infrastructure with traditional Indian values.",
                      href: "/campus-infrastructure",
                    })
                  }
                  className="group relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-xl border-2 border-white bg-[#08172e] cursor-pointer block"
                >
                  <img
                    src="/assets/images/campus/seacet-campus-building.jpg"
                    alt="SEACET Main Campus — Ekta Nagar, K.R. Puram, Bangalore"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/45 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-lg px-2.5 py-1 flex items-center gap-1.5 shadow-md">
                    <img
                      src="/assets/images/logos/seacet-emblem.png?v=2"
                      alt="SEACET"
                      className="w-5 h-5 object-contain"
                    />
                    <span className="text-[10px] font-extrabold text-[#08387f] tracking-wider">
                      SEACET
                    </span>
                  </div>
                </button>
                <p className="mt-3 text-xs sm:text-[13px] font-medium text-slate-700 leading-snug px-2">
                  SEACET Main Campus — Ekta Nagar, Basavanapura, K.R. Puram, Bangalore – 560049
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Stage Indicator Dots to Replay/Switch Between Views */}
      <div className="relative z-10 flex items-center justify-center gap-2 mt-8">
        <button
          type="button"
          aria-label="Show Student Showcase"
          onClick={() => setViewMode("hero")}
          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
            viewMode === "hero" ? "w-7 bg-[#08387f]" : "w-2 bg-slate-300 hover:bg-slate-400"
          }`}
        />
        <button
          type="button"
          aria-label="Show About Us Campus Showcase"
          onClick={() => setViewMode("about")}
          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
            viewMode === "about" ? "w-7 bg-[#a31d21]" : "w-2 bg-slate-300 hover:bg-slate-400"
          }`}
        />
      </div>

      {/* Campus Preview Modal */}
      {previewCard && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewCard(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#08172e]">
              <img
                src={previewCard.image}
                alt={previewCard.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setPreviewCard(null)}
                aria-label="Close campus preview"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-[#eb1f22] text-slate-900 hover:text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-[#08387f]">{previewCard.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{previewCard.desc}</p>
              </div>
              <Link
                href={previewCard.href}
                onClick={() => setPreviewCard(null)}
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

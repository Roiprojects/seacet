"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Users,
  Trophy,
  Sparkles,
  Mic2,
  Award,
  BookOpen,
  ArrowRight,
  Compass,
} from "lucide-react";

interface StatItem {
  value: string;
  label: string;
  image: string;
}

const ORBIT_NODES = [
  {
    id: "sports",
    title: "Sports",
    subtitle: "Play Hard. Stay Fit.",
    tag: "Athletics & Fitness",
    href: "/sport-activity",
    image: "/assets/images/recent-event/Excellence1.jpg",
    icon: Trophy,
    posClass: "top-0 left-1/2 -translate-x-1/2",
    lineAngle: -90,
  },
  {
    id: "cultural",
    title: "Cultural",
    subtitle: "Tech Fests & Celebrations",
    tag: "Arts & Festivities",
    href: "/cultural",
    image: "/assets/images/recent-event/gradu4.jpg",
    icon: Sparkles,
    posClass: "top-[21%] right-0 sm:right-1",
    lineAngle: -30,
  },
  {
    id: "awards",
    title: "Achievers",
    subtitle: "Toppers & Student Awards",
    tag: "Academic Excellence",
    href: "/student-achievments",
    image: "/assets/images/recent-event/gradu3.jpg",
    icon: Award,
    posClass: "bottom-[21%] right-0 sm:right-1",
    lineAngle: 30,
  },
  {
    id: "nss",
    title: "NSS Cell",
    subtitle: "Community & Outreach",
    tag: "Social Impact",
    href: "/nss",
    image: "/assets/images/recent-event/Inaugurate1.jpg",
    icon: Users,
    posClass: "bottom-0 left-1/2 -translate-x-1/2",
    lineAngle: 90,
  },
  {
    id: "conferences",
    title: "Conferences",
    subtitle: "Seminars & Symposia",
    tag: "Research & Talks",
    href: "/s.e.a-conference",
    image: "/assets/images/recent-event/Conferences1.jpg",
    icon: Mic2,
    posClass: "bottom-[21%] left-0 sm:left-1",
    lineAngle: 150,
  },
  {
    id: "library",
    title: "Library",
    subtitle: "Digital Knowledge Hub",
    tag: "24/7 Learning",
    href: "/library",
    image: "/assets/images/recent-event/gradu1.jpg",
    icon: BookOpen,
    posClass: "top-[21%] left-0 sm:left-1",
    lineAngle: -150,
  },
];

function AnimatedStatValue({
  value,
  isInView,
}: {
  value: string;
  isInView: boolean;
}) {
  const numericMatch = value.match(/^(\d+)(.*)$/);
  const target = numericMatch ? parseInt(numericMatch[1], 10) : null;
  const suffix = numericMatch ? numericMatch[2] : "";
  const [displayNum, setDisplayNum] = useState(0);

  useEffect(() => {
    if (!isInView || target === null) return;
    let frameId: number;
    const duration = 1400;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  if (target === null) return <>{value}</>;
  return (
    <>
      {displayNum.toLocaleString()}
      {suffix}
    </>
  );
}

export default function BeyondClassroomsSection({
  stats,
}: {
  stats: StatItem[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const activeNode = ORBIT_NODES[activeIndex];
  const displayStats = stats.slice(0, 5);

  // Auto-cycle through orbital pillars when not hovered
  useEffect(() => {
    if (!isInView || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ORBIT_NODES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isInView, isPaused]);

  return (
    <section
      ref={sectionRef}
      className="relative py-16 lg:py-24 bg-gradient-to-br from-[#f6f8fc] via-white to-[#eef3fb] overflow-hidden border-b border-slate-200/80"
    >
      {/* Subtle Ambient Background Orbs & Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#08387f]/[0.04] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#eb1f22]/[0.05] blur-3xl"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Narrative, Animated Stats & CTA */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -32 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#eb1f22] animate-pulse" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#08387f]">
              Beyond Classrooms
            </span>
          </div>

          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] tracking-tight">
              <span className="text-[#08387f]">Everything That Shapes </span>
              <span className="text-[#eb1f22] relative inline-block">
                Your Journey
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 -bottom-1 w-full h-1 bg-[#eb1f22]/80 rounded-full origin-left"
                />
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15.5px] text-slate-600 leading-relaxed max-w-xl">
            At S.E.A, organised events are designed to help students elevate their
            talents—building emotional intelligence, leadership, communication
            skills, teamwork, work ethic, and career readiness.
          </p>

          {/* Animated Stat Cards */}
          {displayStats.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
              {displayStats.map((st, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
                  }
                  transition={{
                    duration: 0.5,
                    delay: 0.15 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative bg-white/90 backdrop-blur-xs rounded-2xl p-3.5 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-[#08387f]/30 transition-all"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-[#eb1f22] font-heading tracking-tight">
                    <AnimatedStatValue value={st.value} isInView={isInView} />
                  </div>
                  <p className="text-[11px] font-semibold text-slate-600 leading-snug mt-1">
                    {st.label}
                  </p>
                  <span className="block w-5 h-0.5 bg-[#08387f]/20 group-hover:w-full group-hover:bg-[#eb1f22] rounded-full mt-2 transition-all duration-300" />
                </motion.div>
              ))}
            </div>
          )}

          {/* Action Row */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href="/cultural"
              className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#eb1f22] hover:bg-[#08387f] text-white font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#eb1f22]/20 hover:shadow-[#08387f]/25 transition-all duration-300 overflow-hidden"
            >
              <span>Explore Student Life</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href={activeNode.href}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#08387f] border border-slate-200 font-bold text-xs sm:text-sm shadow-xs transition-all"
            >
              <Compass className="w-4 h-4 text-[#eb1f22]" />
              <span>Visit {activeNode.title}</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Interactive Rotating Orbital Ecosystem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={
            isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }
          }
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="lg:col-span-6 flex justify-center py-4"
        >
          <div className="relative w-full max-w-[540px] aspect-square flex items-center justify-center">
            {/* Slow Rotating Outer Orbit Ring (Hugs the Center Image & Nodes) */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
              className="absolute inset-10 sm:inset-12 rounded-full border-2 border-dashed border-[#08387f]/20 pointer-events-none"
            >
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#08387f] shadow-md" />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#eb1f22] shadow-md" />
            </motion.div>

            {/* Active Radial Connector Beam */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: activeNode.lineAngle }}
              transition={{ type: "spring", stiffness: 90, damping: 16 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="w-1/2 h-[2px] origin-left translate-x-1/2 bg-gradient-to-r from-[#eb1f22]/70 via-[#08387f]/40 to-transparent" />
            </motion.div>

            {/* Center Interactive Showcase Hub */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-[#08387f]/12 via-transparent to-[#eb1f22]/12 blur-lg pointer-events-none" />

              <Link
                href={activeNode.href}
                className="group relative block w-60 h-60 sm:w-[272px] sm:h-[272px] rounded-full overflow-hidden border-[5px] border-white ring-1 ring-[#08387f]/15 shadow-[0_20px_50px_rgba(8,56,127,0.22)] bg-[#091c36]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeNode.image}
                      alt={activeNode.title}
                      className="w-full h-full object-cover object-top group-hover:scale-108 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/90 via-[#061326]/20 via-40% to-transparent" />
                  </motion.div>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`label-${activeNode.id}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="relative z-10 h-full flex flex-col items-center justify-end p-5 pb-6 text-center text-white"
                  >
                    <span className="px-2.5 py-0.5 rounded-full bg-[#eb1f22] text-[9.5px] uppercase tracking-widest font-extrabold shadow-sm mb-1.5">
                      {activeNode.tag}
                    </span>
                    <span className="text-xl sm:text-2xl font-bold leading-tight tracking-tight">
                      {activeNode.title}
                    </span>
                    <span className="text-[11px] text-slate-200 mt-0.5">
                      {activeNode.subtitle}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-white/90 group-hover:text-[#ff6b6d] transition-colors">
                      Explore <ArrowRight className="w-3 h-3" />
                    </span>
                  </motion.div>
                </AnimatePresence>
              </Link>
            </motion.div>

            {/* Surrounding 6 Interactive Orbital Nodes */}
            {ORBIT_NODES.map((node, idx) => {
              const Icon = node.icon;
              const isSelected = activeIndex === idx;
              return (
                <motion.button
                  key={node.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={
                    isInView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.7 }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 14,
                    delay: 0.2 + idx * 0.07,
                  }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`absolute z-20 ${node.posClass} flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border transition-colors duration-300 cursor-pointer backdrop-blur-md ${
                    isSelected
                      ? "bg-[#08387f] text-white border-[#08387f] shadow-[0_12px_28px_rgba(8,56,127,0.3)]"
                      : "bg-white/95 text-[#08387f] border-slate-200/90 shadow-md hover:border-[#08387f]/50"
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-[#eb1f22] text-white shadow-sm"
                        : "bg-[#08387f]/10 text-[#08387f]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="text-left hidden sm:block">
                    <span className="block text-[11.5px] font-bold leading-none">
                      {node.title}
                    </span>
                    <span
                      className={`block text-[9.5px] mt-1 leading-none ${
                        isSelected ? "text-slate-200" : "text-slate-500"
                      }`}
                    >
                      {node.subtitle}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

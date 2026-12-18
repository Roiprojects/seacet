"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Lightbulb,
  Target,
  Award,
  Building2,
  Briefcase,
  FlaskConical,
  Sparkles,
  BookOpen,
  Trophy,
  ArrowUpRight,
} from "lucide-react";

const EXTRA_ITEMS = [
  {
    title: "Industry-Focused Placements",
    description:
      "Dedicated placement training, mock interviews, and recruitment drives with leading MNCs and core engineering firms.",
    href: "/placement-overview",
    icon: Briefcase,
  },
  {
    title: "Research & Development",
    description:
      "VTU-recognized R&D centres fostering funded projects, patents, and scholarly publications across engineering domains.",
    href: "/R&D-activities",
    icon: FlaskConical,
  },
  {
    title: "Vibrant Campus & Cultural Life",
    description:
      "Annual fests, technical symposiums, and student clubs that build teamwork, leadership, and lifelong memories.",
    href: "/cultural",
    icon: Sparkles,
  },
  {
    title: "Library & Digital Infrastructure",
    description:
      "Extensive print collections, IEEE/Springer e-journals, and high-speed digital learning hubs for 24/7 academic growth.",
    href: "/library",
    icon: BookOpen,
  },
  {
    title: "NSS & Holistic Development",
    description:
      "Community outreach, sports championships, and social responsibility initiatives shaping well-rounded graduates.",
    href: "/nss",
    icon: Trophy,
  },
];

const REASON_META = [
  { href: "/R&D-activities", icon: Lightbulb },
  { href: "/iqac", icon: Target },
  { href: "/toppers-of-the-year", icon: Award },
  { href: "/campus-infrastructure", icon: Building2 },
];

const SEALS = [
  {
    src: "/assets/images/accreditations/naac.png",
    alt: "NAAC Accredited with Grade B++",
    href: "/naac",
  },
  {
    src: "/assets/images/accreditations/aicte.png",
    alt: "Approved by AICTE",
    href: "/aicte",
  },
  {
    src: "/assets/images/accreditations/vtu.png",
    alt: "Affiliated to Visvesvaraya Technological University (VTU)",
    href: "/vtu",
  },
  {
    src: "/assets/images/accreditations/iso.png",
    alt: "Certified ISO 9001:2015",
    href: "/iso",
  },
  {
    src: "/assets/images/iic.png",
    alt: "Institution's Innovation Council (IIC)",
    href: "/iic",
  },
];

export default function ReasonsSection({
  reasons,
}: {
  reasons: { title: string; description: string }[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const sealsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const sealsInView = useInView(sealsRef, { once: true, amount: 0.2 });
  const [movedLeft, setMovedLeft] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    const moveTimer = setTimeout(() => setMovedLeft(true), 950);
    return () => clearTimeout(moveTimer);
  }, [isInView]);

  const allCards = [
    ...reasons.map((r, idx) => ({
      title: r.title.replace(/^\d+\.\s*/, ""),
      description: r.description,
      href: REASON_META[idx % REASON_META.length].href,
      icon: REASON_META[idx % REASON_META.length].icon,
    })),
    ...EXTRA_ITEMS,
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-10 lg:py-14 bg-gradient-to-br from-[#eef4fc] via-white to-[#f6f9ff] border-b border-slate-200/70 overflow-hidden"
    >
      {/* Subtle Top-Left & Bottom-Right Soft Waves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <path
          d="M0 0 L480 0 C320 85, 160 65, 0 175 Z"
          fill="#d9e7fa"
          fillOpacity="0.55"
        />
        <path
          d="M920 720 C1120 630, 1290 610, 1440 530 L1440 720 Z"
          fill="#d9e7fa"
          fillOpacity="0.45"
        />
      </svg>

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 mb-6">
        {/* Smooth Word Reveal in Center, Then Smoothly Glides to Left */}
        <div
          className={`flex transition-all duration-700 ${
            movedLeft ? "justify-start text-left" : "justify-center text-center"
          }`}
        >
          <motion.div layout transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight flex flex-wrap items-center gap-x-2.5">
              {[
                { text: "Reasons", color: "text-[#08387f]" },
                { text: "to", color: "text-[#08387f]" },
                { text: "Choose", color: "text-[#a31d21]" },
                { text: "Us", color: "text-[#a31d21]" },
              ].map((w, i) => (
                <motion.span
                  key={w.text}
                  initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                  animate={
                    isInView
                      ? { opacity: 1, y: 0, filter: "blur(0px)" }
                      : { opacity: 0, y: 18, filter: "blur(4px)" }
                  }
                  transition={{
                    duration: 0.45,
                    delay: i * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={w.color}
                >
                  {w.text}
                </motion.span>
              ))}
            </h2>
            <motion.div
              layout
              className={`mt-2.5 flex items-center gap-1.5 ${
                movedLeft ? "justify-start" : "justify-center"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#08387f]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#08387f]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#08387f]" />
              <span className="w-36 h-[2px] bg-[#08387f]/80 rounded-full ml-1" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Compact Static Numbered Points Grid */}
      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {allCards.map((card, idx) => {
          const Icon = card.icon;
          const num = String(idx + 1).padStart(2, "0");
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              <Link
                href={card.href}
                className="group block h-full bg-white/90 hover:bg-white rounded-xl p-3.5 border border-slate-200/80 hover:border-[#08387f]/40 shadow-xs hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-extrabold text-[#08387f] shrink-0">
                      {num}.
                    </span>
                    <span className="w-6 h-6 rounded-md bg-[#a31d21]/10 group-hover:bg-[#a31d21] text-[#a31d21] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <h3 className="text-sm font-extrabold text-[#a31d21] group-hover:text-[#08387f] transition-colors truncate">
                      {card.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#08387f] shrink-0 transition-colors" />
                </div>
                <p className="text-xs text-slate-600 leading-snug line-clamp-2 pl-6">
                  {card.description}
                </p>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* 5 Larger Accreditation Logos Splitting Out from Left Side */}
      <div
        ref={sealsRef}
        className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
      >
        {SEALS.map((seal, idx) => (
          <motion.div
            key={seal.alt}
            initial={{ opacity: 0, x: -90 - idx * 35, scale: 0.85 }}
            animate={
              sealsInView
                ? { opacity: 1, x: 0, scale: 1 }
                : { opacity: 0, x: -90 - idx * 35, scale: 0.85 }
            }
            transition={{
              type: "spring",
              stiffness: 90,
              damping: 15,
              delay: idx * 0.1,
            }}
          >
            <Link href={seal.href} title={seal.alt} className="group block">
              <img
                src={seal.src}
                alt={seal.alt}
                className="h-32 sm:h-36 w-auto object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-sm"
              />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

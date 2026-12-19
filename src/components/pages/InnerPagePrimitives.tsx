"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Cpu,
  Eye,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartHandshake,
  Infinity as InfinityIcon,
  Info,
  Layers,
  Leaf,
  Lightbulb,
  MessageSquare,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";

export type ListVariant =
  | "checklist"
  | "steps"
  | "notice"
  | "resources"
  | "editorial";

export interface StyledListItemData {
  text: string;
  badge?: React.ReactNode;
}

export function getTopicIcon(title: string) {
  const t = title.toLowerCase();
  if (/vision/.test(t)) return Eye;
  if (/mission|compass/.test(t)) return Compass;
  if (/peo|objective/.test(t)) return Target;
  if (/pso|programming|software|computer|code|ai|data|iot|cyber/.test(t))
    return Cpu;
  if (/knowledge|engineering/.test(t)) return GraduationCap;
  if (/problem|analysis/.test(t)) return Search;
  if (/design|develop|solution|innovat/.test(t)) return Lightbulb;
  if (/investigat|experiment|research|lab/.test(t)) return FlaskConical;
  if (/tool|modern|tech|digital/.test(t)) return Wrench;
  if (/society|civic|nss|social|welfare/.test(t)) return HeartHandshake;
  if (/environment|sustain|green|agri/.test(t)) return Leaf;
  if (/ethic|rule|regulat|anti-ragging|policy|grievance/.test(t)) return Scale;
  if (/team|group|leader|committee|council|faculty|board/.test(t)) return Users;
  if (/communicat|speak|english|message|seminar/.test(t)) return MessageSquare;
  if (/management|finance|placement|career|industry|recruit/.test(t))
    return Briefcase;
  if (/life-long|lifelong|continu/.test(t)) return InfinityIcon;
  if (/global|world|inter/.test(t)) return Globe;
  if (/syllabus|document|pdf|brochure|report|disclosure|aqar|naac|nirf/.test(t))
    return FileText;
  if (/calendar|event|schedule|time|day/.test(t)) return CalendarDays;
  if (/library|book|study|course|academic|learn/.test(t)) return BookOpen;
  if (/achieve|award|medal|badge|rank|topper/.test(t)) return Award;
  if (/campus|hostel|canteen|hospital|building|infra|facility/.test(t))
    return Building2;
  if (/stat|growth|trend|package/.test(t)) return TrendingUp;
  if (/security|safety|iso|accredit/.test(t)) return ShieldCheck;
  if (/layer|program|structure|curriculum/.test(t)) return Layers;
  return Sparkles;
}

export function MotionReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroAnimateWrapper({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface OutcomeCardItem {
  title: string;
  content: React.ReactNode;
}

export function OutcomeCardGrid({
  items,
  columns = 3,
}: {
  items: OutcomeCardItem[];
  columns?: 2 | 3;
}) {
  if (items.length === 0) return null;
  const gridCols =
    columns === 2 || items.length === 2 || items.length === 4
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`my-5 grid gap-5 ${gridCols}`}>
      {items.map((item, idx) => {
        const isNavy = idx % 2 === 0;
        const Icon = getTopicIcon(item.title);
        const num = String(idx + 1).padStart(2, "0");

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{
              duration: 0.38,
              delay: Math.min(idx * 0.05, 0.25),
              ease: "easeOut",
            }}
            className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
              isNavy
                ? "border-[#08387f]/20 bg-gradient-to-br from-[#f3f7fe] via-white to-[#eef4fc]"
                : "border-[#eb1f22]/20 bg-gradient-to-br from-[#fff5f6] via-white to-[#fdf2f2]"
            }`}
          >
            {/* Top Gradient Accent Bar */}
            <div
              className={`h-1.5 w-full ${
                isNavy
                  ? "bg-gradient-to-r from-[#08387f] to-[#1d5ec4]"
                  : "bg-gradient-to-r from-[#a31d21] to-[#eb1f22]"
              }`}
            />

            <div className="flex flex-1 flex-col p-5">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm transition-transform duration-300 group-hover:scale-105 ${
                      isNavy ? "bg-[#08387f]" : "bg-[#eb1f22]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h4
                    className={`text-[15.5px] font-extrabold leading-snug ${
                      isNavy ? "text-[#08387f]" : "text-[#a31d21]"
                    }`}
                  >
                    {item.title}
                  </h4>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider ${
                    isNavy
                      ? "bg-[#08387f]/10 text-[#08387f]"
                      : "bg-[#eb1f22]/10 text-[#eb1f22]"
                  }`}
                >
                  {num}
                </span>
              </div>

              <div className="text-[14.5px] leading-[1.7] text-slate-700">
                {item.content}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function StyledList({
  items,
  variant = "editorial",
  ordered = false,
}: {
  items: StyledListItemData[];
  variant?: ListVariant;
  ordered?: boolean;
}) {
  if (items.length === 0) return null;

  // 1. Notice / Rules / Restrictions Callout List
  if (variant === "notice") {
    return (
      <MotionReveal>
        <div className="my-4 rounded-2xl border border-[#eb1f22]/25 bg-gradient-to-br from-[#fff5f6] via-white to-[#fdf2f2] p-5 shadow-xs sm:p-6">
          <ul className="space-y-3 text-[15px] leading-[1.75] text-slate-700">
            {items.map((it, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#eb1f22] text-white shadow-2xs">
                  <AlertTriangle className="h-3.5 w-3.5" />
                </span>
                <div className="space-y-1.5">
                  {it.text && <span>{it.text}</span>}
                  {it.badge && (
                    <div className="flex flex-wrap gap-2">{it.badge}</div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </MotionReveal>
    );
  }

  // 2. Numbered Step-by-Step Vertical Timeline
  if (variant === "steps" || ordered) {
    return (
      <ol className="relative my-5 space-y-3.5 pl-3 before:absolute before:top-3 before:bottom-3 before:left-[23px] before:w-[2px] before:bg-gradient-to-b before:from-[#08387f] before:via-[#eb1f22] before:to-transparent">
        {items.map((it, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.32, delay: Math.min(idx * 0.04, 0.2) }}
            className="relative flex items-start gap-4"
          >
            <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#08387f] to-[#eb1f22] text-[11px] font-extrabold text-white shadow-sm">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <div className="flex-1 rounded-2xl border border-[#08387f]/15 bg-gradient-to-r from-[#f3f7fe] to-white px-4 py-3 text-[15px] leading-[1.7] text-slate-700 shadow-2xs transition-all hover:border-[#08387f]/30 hover:shadow-sm">
              {it.text && <span>{it.text}</span>}
              {it.badge && (
                <div className="mt-1.5 flex flex-wrap gap-2">{it.badge}</div>
              )}
            </div>
          </motion.li>
        ))}
      </ol>
    );
  }

  // 3. Multi-Column Resource / Document Link Cards
  if (variant === "resources") {
    return (
      <div
        className={`my-4 grid gap-3.5 ${
          items.length >= 4
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1 sm:grid-cols-2"
        }`}
      >
        {items.map((it, idx) => {
          const isNavy = idx % 2 === 0;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.32, delay: Math.min(idx * 0.04, 0.2) }}
              className={`flex items-center justify-between gap-3 rounded-2xl border p-4 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                isNavy
                  ? "border-[#08387f]/20 bg-gradient-to-br from-[#f3f7fe] to-white hover:border-[#08387f]/45"
                  : "border-[#eb1f22]/20 bg-gradient-to-br from-[#fff5f6] to-white hover:border-[#eb1f22]/45"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-2xs ${
                    isNavy ? "bg-[#08387f]" : "bg-[#eb1f22]"
                  }`}
                >
                  <FileText className="h-4 w-4" />
                </span>
                {it.text ? (
                  <p className="text-sm font-bold leading-snug text-[#08387f]">
                    {it.text}
                  </p>
                ) : (
                  it.badge && <div className="min-w-0 text-sm">{it.badge}</div>
                )}
              </div>
              {it.text && it.badge && (
                <div className="flex shrink-0 flex-wrap gap-2">{it.badge}</div>
              )}
            </motion.div>
          );
        })}
      </div>
    );
  }

  // 4. Multi-Column Checkmark Feature List (for 4+ highlights / skills / facilities)
  if (variant === "checklist") {
    const twoCols = items.length >= 4;
    return (
      <ul
        className={`my-4 grid gap-3 ${
          twoCols ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {items.map((it, idx) => {
          const isNavy = idx % 2 === 0;
          return (
            <motion.li
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.2) }}
              className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-[14.5px] leading-[1.65] text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-sm ${
                isNavy
                  ? "border-[#08387f]/15 bg-gradient-to-r from-[#f4f7fc] to-white hover:border-[#08387f]/35"
                  : "border-[#eb1f22]/15 bg-gradient-to-r from-[#fff6f6] to-white hover:border-[#eb1f22]/35"
              }`}
            >
              <span
                className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-white ${
                  isNavy ? "bg-[#08387f]" : "bg-[#eb1f22]"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
              </span>
              <div className="space-y-1.5">
                {it.text && <span>{it.text}</span>}
                {it.badge && (
                  <div className="flex flex-wrap gap-2">{it.badge}</div>
                )}
              </div>
            </motion.li>
          );
        })}
      </ul>
    );
  }

  // 5. Refined Editorial Icon List
  return (
    <MotionReveal>
      <ul className="my-4 space-y-2.5 rounded-2xl border border-[#08387f]/12 bg-gradient-to-br from-[#f6f9fe] via-white to-[#fff8f8] p-4 text-[15px] leading-[1.75] text-slate-700 sm:p-5">
        {items.map((it, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#08387f]/10 text-[#eb1f22]">
              <ChevronRight className="h-4 w-4" />
            </span>
            <div className="space-y-1.5">
              {it.text && <span>{it.text}</span>}
              {it.badge && <div className="flex flex-wrap gap-2">{it.badge}</div>}
            </div>
          </li>
        ))}
      </ul>
    </MotionReveal>
  );
}

export function HighlightNotice({
  text,
  tone = "info",
}: {
  text: string;
  tone?: "info" | "highlight";
}) {
  const isHighlight = tone === "highlight";
  return (
    <MotionReveal>
      <div
        className={`my-4 flex items-start gap-3.5 rounded-2xl border-l-4 border p-4 shadow-xs sm:p-5 ${
          isHighlight
            ? "border-[#eb1f22]/30 border-l-[#eb1f22] bg-gradient-to-r from-[#fff3f4] via-white to-[#fdf2f2]"
            : "border-[#08387f]/25 border-l-[#08387f] bg-gradient-to-r from-[#eef4fc] via-white to-[#f6f9fe]"
        }`}
      >
        <span
          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm ${
            isHighlight ? "bg-[#eb1f22]" : "bg-[#08387f]"
          }`}
        >
          {isHighlight ? (
            <Sparkles className="h-4 w-4" />
          ) : (
            <Info className="h-4 w-4" />
          )}
        </span>
        <p className="text-[15px] font-semibold leading-[1.7] text-[#08387f]">
          {text}
        </p>
      </div>
    </MotionReveal>
  );
}

export interface AccordionSectionItem {
  id: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
}

export function EditorialAccordion({
  items,
  defaultOpenIndex = 0,
}: {
  items: AccordionSectionItem[];
  defaultOpenIndex?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="my-6 space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.id}
            className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
              isOpen
                ? "border-[#08387f]/35 bg-white shadow-sm"
                : "border-slate-200/90 bg-slate-50/60 hover:border-[#08387f]/25 hover:bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-colors ${
                    isOpen
                      ? "bg-[#eb1f22] text-white"
                      : "bg-[#08387f]/10 text-[#08387f]"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4
                    className={`text-base font-extrabold tracking-tight sm:text-[17px] ${
                      isOpen ? "text-[#08387f]" : "text-slate-800"
                    }`}
                  >
                    {item.title}
                  </h4>
                  {item.subtitle && (
                    <p className="text-xs font-medium text-slate-500">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </div>

              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                  isOpen
                    ? "rotate-180 border-[#08387f] bg-[#08387f] text-white"
                    : "border-slate-200 bg-white text-slate-500"
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-slate-100 bg-white px-5 py-5 sm:px-6 sm:py-6">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

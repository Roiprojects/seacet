"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Info,
  Sparkles,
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
      <div className="my-4 rounded-2xl border border-[#eb1f22]/20 bg-gradient-to-br from-[#fff8f8] to-white p-5 sm:p-6">
        <ul className="space-y-3 text-[15px] leading-[1.75] text-slate-700">
          {items.map((it, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#eb1f22]/10 text-[#eb1f22]">
                <AlertTriangle className="h-3.5 w-3.5" />
              </span>
              <div className="space-y-1.5">
                {it.text && <span>{it.text}</span>}
                {it.badge && <div className="flex flex-wrap gap-2">{it.badge}</div>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // 2. Numbered Step-by-Step Vertical Timeline
  if (variant === "steps" || ordered) {
    return (
      <ol className="relative my-5 space-y-4 pl-3 before:absolute before:top-3 before:bottom-3 before:left-[23px] before:w-[2px] before:bg-gradient-to-b before:from-[#08387f]/35 before:via-[#eb1f22]/30 before:to-transparent">
        {items.map((it, idx) => (
          <li key={idx} className="relative flex items-start gap-4">
            <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#08387f] bg-white text-[11px] font-extrabold text-[#08387f] shadow-xs">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <div className="flex-1 rounded-xl border border-slate-200/80 bg-slate-50/60 px-4 py-3 text-[15px] leading-[1.7] text-slate-700">
              {it.text && <span>{it.text}</span>}
              {it.badge && (
                <div className="mt-1.5 flex flex-wrap gap-2">{it.badge}</div>
              )}
            </div>
          </li>
        ))}
      </ol>
    );
  }

  // 3. Multi-Column Resource / Document Link Cards
  if (variant === "resources") {
    return (
      <div
        className={`my-4 grid gap-3 ${
          items.length >= 4 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"
        }`}
      >
        {items.map((it, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between gap-2.5 rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 transition-all hover:border-[#08387f]/35 hover:bg-white hover:shadow-xs"
          >
            {it.text && (
              <p className="text-sm font-bold leading-snug text-[#08387f]">
                {it.text}
              </p>
            )}
            {it.badge && <div className="flex flex-wrap gap-2">{it.badge}</div>}
          </div>
        ))}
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
        {items.map((it, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 px-4 py-3 text-[14.5px] leading-[1.65] text-slate-700 transition-colors hover:border-[#08387f]/30 hover:bg-white"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#eb1f22]" />
            <div className="space-y-1.5">
              {it.text && <span>{it.text}</span>}
              {it.badge && <div className="flex flex-wrap gap-2">{it.badge}</div>}
            </div>
          </li>
        ))}
      </ul>
    );
  }

  // 5. Refined Editorial Icon List (Default replacement for plain HTML bullets)
  return (
    <ul className="my-3 space-y-2.5 text-[15px] leading-[1.75] text-slate-700">
      {items.map((it, idx) => (
        <li key={idx} className="flex items-start gap-3">
          <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#08387f]/8 text-[#08387f]">
            <ChevronRight className="h-3.5 w-3.5 text-[#eb1f22]" />
          </span>
          <div className="space-y-1.5">
            {it.text && <span>{it.text}</span>}
            {it.badge && <div className="flex flex-wrap gap-2">{it.badge}</div>}
          </div>
        </li>
      ))}
    </ul>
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
    <div
      className={`my-4 flex items-start gap-3.5 rounded-2xl border p-4 sm:p-5 ${
        isHighlight
          ? "border-[#eb1f22]/25 bg-gradient-to-r from-[#fdf2f2] to-white"
          : "border-[#08387f]/20 bg-gradient-to-r from-blue-50/70 to-white"
      }`}
    >
      <span
        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white shadow-xs ${
          isHighlight ? "bg-[#eb1f22]" : "bg-[#08387f]"
        }`}
      >
        {isHighlight ? (
          <Sparkles className="h-4 w-4" />
        ) : (
          <Info className="h-4 w-4" />
        )}
      </span>
      <p className="text-[14.5px] font-semibold leading-[1.7] text-[#08387f]">
        {text}
      </p>
    </div>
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

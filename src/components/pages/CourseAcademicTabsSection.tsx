"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  BookOpen,
  CalendarDays,
  CalendarRange,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  ZoomIn,
} from "lucide-react";
import type { CourseAcademicTabItem, ImageItem } from "@/types";
import { MotionReveal } from "@/components/pages/InnerPagePrimitives";

function getTabIcon(label: string) {
  const l = label.toLowerCase();
  if (l.includes("syllabus")) return BookOpen;
  if (l.includes("time")) return Clock;
  if (l.includes("cal")) return CalendarRange;
  return FileText;
}

export default function CourseAcademicTabsSection({
  tabs,
  missingDocs = [],
  onOpenLightbox,
}: {
  tabs: CourseAcademicTabItem[];
  missingDocs?: string[];
  onOpenLightbox?: (items: ImageItem[], index: number) => void;
}) {
  const missingSet = new Set(missingDocs);
  const [activeTabId, setActiveTabId] = useState<string>(tabs[0]?.id || "syllabus");
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  const panes = activeTab?.panes || [];
  const [activePaneId, setActivePaneId] = useState<string>(panes[0]?.id || "");

  useEffect(() => {
    const firstPane = activeTab?.panes?.[0]?.id || "";
    setActivePaneId(firstPane);
  }, [activeTab]);

  if (!tabs.length || !activeTab) return null;

  const activePane = panes.find((p) => p.id === activePaneId) || panes[0];

  return (
    <MotionReveal>
      <section className="my-8 space-y-5" aria-label="Course Academic Resources">
        {/* Top Navigation Buttons (Syllabus | Time Table | Academic Calendar) */}
        <div className="flex flex-wrap items-center gap-3">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            const Icon = getTabIcon(tab.label);
            const displayLabel = /calender/i.test(tab.label)
              ? tab.label.replace(/calender/gi, "Calendar")
              : tab.label;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`group inline-flex min-w-[165px] cursor-pointer items-center justify-center gap-2.5 rounded-lg px-5 py-3 text-sm font-extrabold tracking-wide transition-all duration-200 sm:min-w-[195px] sm:px-6 sm:py-3.5 ${
                  isActive
                    ? "bg-[#eb1f22] text-white shadow-md shadow-[#eb1f22]/25 ring-2 ring-[#eb1f22]/30"
                    : "bg-[#08387f] text-white shadow-xs hover:bg-[#0c4aa6] hover:-translate-y-0.5"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{displayLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Body */}
        {activeTab.syllabusRows && activeTab.syllabusRows.length > 0 ? (
          <div className="overflow-hidden rounded-2xl border border-[#08387f]/25 bg-white shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3">
              <div className="flex items-center gap-2.5">
                <span className="h-5 w-1.5 rounded-full bg-[#eb1f22]" />
                <h3 className="text-base font-extrabold text-[#08387f] sm:text-lg">
                  Syllabus &amp; Schemes
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08387f]/10 px-3 py-1 text-xs font-extrabold text-[#08387f]">
                <FileText className="h-3.5 w-3.5 text-[#eb1f22]" />
                {activeTab.syllabusRows.length}{" "}
                {activeTab.syllabusRows.length === 1 ? "Document" : "Documents"}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-[#08387f] via-[#0d4aa6] to-[#a31d21] text-white">
                    <th className="border-r border-white/20 px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider">
                      Details
                    </th>
                    <th className="w-44 px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider">
                      Download
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {activeTab.syllabusRows.map((row, rIdx) => {
                    const isMissing =
                      !row.href || row.href === "#" || missingSet.has(row.href);
                    return (
                      <tr
                        key={`${row.title}-${rIdx}`}
                        className={
                          rIdx % 2 === 1
                            ? "bg-[#fdf2f2]/45 transition-colors hover:bg-[#08387f]/5"
                            : "bg-white transition-colors hover:bg-[#08387f]/5"
                        }
                      >
                        <td className="border-r border-slate-200 px-5 py-3.5 font-semibold text-slate-800">
                          {row.title}
                        </td>
                        <td className="px-5 py-3">
                          {isMissing ? (
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">
                              <AlertCircle className="h-3.5 w-3.5" />
                              Needs Upload
                            </span>
                          ) : (
                            <a
                              href={row.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-lg bg-[#08387f] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#eb1f22]"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>Download</span>
                            </a>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : activePane ? (
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
            {/* Left Vertical Navigation (Matches Reference Screenshot Sidebar) */}
            <nav
              aria-label={`${activeTab.label} Semesters and Sections`}
              className="overflow-hidden rounded-xl border border-[#08387f]/25 bg-[#08387f] shadow-md lg:sticky lg:top-24 lg:col-span-4"
            >
              <ul className="divide-y divide-white/15">
                {panes.map((pane) => {
                  const isSelected = pane.id === activePane.id;
                  return (
                    <li key={pane.id}>
                      <button
                        type="button"
                        onClick={() => setActivePaneId(pane.id)}
                        className={`flex w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-left text-xs font-extrabold uppercase tracking-wide transition-all duration-150 sm:text-sm ${
                          isSelected
                            ? "border-l-4 border-l-[#eb1f22] bg-slate-100 text-[#08387f]"
                            : "bg-[#08387f] text-white hover:bg-[#0d4aa6] hover:pl-5"
                        }`}
                      >
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
                            isSelected
                              ? "bg-[#eb1f22]/10 text-[#eb1f22]"
                              : "bg-white/10 text-white"
                          }`}
                        >
                          <CalendarDays className="h-3.5 w-3.5" />
                        </span>
                        <span className="flex-1 leading-snug">{pane.label}</span>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            isSelected ? "text-[#eb1f22]" : "text-white/60"
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Document / Schedule Viewer Frame */}
            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-2xl border-2 border-[#08387f]/35 bg-white shadow-lg">
                {/* Frame Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-[#08387f] via-[#0b4498] to-[#a31d21] px-4 py-3 text-white">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/15">
                      {React.createElement(getTabIcon(activeTab.label), {
                        className: "h-4 w-4 text-white",
                      })}
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-wider sm:text-sm">
                      {(/calender/i.test(activeTab.label)
                        ? activeTab.label.replace(/calender/gi, "Calendar")
                        : activeTab.label)}{" "}
                      &bull; {activePane.label}
                    </span>
                  </div>

                  {activePane.images[0] && (
                    <div className="flex items-center gap-2">
                      {onOpenLightbox && (
                        <button
                          type="button"
                          onClick={() => onOpenLightbox(activePane.images, 0)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1 text-xs font-bold text-white transition-colors hover:bg-white/25"
                        >
                          <ZoomIn className="h-3.5 w-3.5" />
                          <span>Zoom</span>
                        </button>
                      )}
                      <a
                        href={activePane.images[0].src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#eb1f22] px-3 py-1 text-xs font-bold text-white shadow-xs transition-colors hover:bg-white hover:text-[#08387f]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Open Full</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>

                {/* Full Uncropped Schedule / Calendar Sheet */}
                <div className="bg-slate-50/70 p-2 sm:p-4">
                  {activePane.images.length > 0 ? (
                    <div className="space-y-4">
                      {activePane.images.map((img, imgIdx) => (
                        <div
                          key={`${img.src}-${imgIdx}`}
                          onClick={() =>
                            onOpenLightbox && onOpenLightbox(activePane.images, imgIdx)
                          }
                          className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs ${
                            onOpenLightbox ? "cursor-zoom-in" : ""
                          }`}
                        >
                          <img
                            src={img.src}
                            alt={img.alt || `${activeTab.label} - ${activePane.label}`}
                            loading="lazy"
                            className="h-auto w-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-amber-300 bg-amber-50/70 px-6 py-12 text-center">
                      <AlertCircle className="mb-2 h-8 w-8 text-amber-600" />
                      <p className="text-sm font-bold text-amber-900">
                        {activePane.note ||
                          "Schedule document needs to be uploaded for this section."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </section>
    </MotionReveal>
  );
}

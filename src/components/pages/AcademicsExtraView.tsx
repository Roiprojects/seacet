"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  Clock,
  Users,
  Mail,
  Calendar,
  GraduationCap,
  Award,
  BookOpen,
  UserCheck,
  X,
  ChevronRight,
} from "lucide-react";
import BlockRenderer from "@/components/pages/BlockRenderer";
import { MotionReveal } from "@/components/pages/InnerPagePrimitives";
import type { PageBlock } from "@/types";

export interface FacultyDetailSection {
  label: string;
  paragraphs: string[];
  listItems: string[];
}

export interface FacultyMember {
  name: string;
  role: string;
  photo: string;
  email: string;
  joiningDate: string;
  details: FacultyDetailSection[];
}

export interface AcademicsExtraEntry {
  meta: {
    duration: string;
    intake: string;
  };
  faculty: {
    heading: string;
    members: FacultyMember[];
  };
  achievements: Array<{ img: string; title: string }>;
  achievementsTables?: Array<{
    heading: string;
    headers: string[];
    rows: string[][];
  }>;
  activitiesTables: Array<{
    heading: string;
    headers: string[];
    rows: string[][];
  }>;
  activityCards: Array<{ title: string; desc: string; img: string }>;
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(/^(dr\.?|mr\.?|mrs\.?|ms\.?|prof\.?)\s+/i, "")
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "F";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function AcademicsExtraView({
  blocks,
  missingDocs = [],
  extra,
}: {
  blocks: PageBlock[];
  missingDocs?: string[];
  extra?: AcademicsExtraEntry;
}) {
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyMember | null>(
    null
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!selectedFaculty) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedFaculty(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedFaculty]);

  const hasMeta = Boolean(extra?.meta?.duration || extra?.meta?.intake);
  const facultyMembers = extra?.faculty?.members || [];
  const achievements = (extra?.achievements || []).filter(
    (a) => a.title || a.img
  );
  const achievementsTables = extra?.achievementsTables || [];
  const activitiesTables = extra?.activitiesTables || [];
  const activityCards = extra?.activityCards || [];

  return (
    <div className="space-y-10">
      {/* Course Duration & Intake Strip */}
      {hasMeta && (
        <MotionReveal>
          <div className="relative flex flex-wrap items-center gap-4 overflow-hidden rounded-2xl border border-[#08387f]/15 bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] px-6 py-4.5 text-white shadow-md">
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
              style={{
                backgroundImage:
                  "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
              }}
            />
            {extra?.meta?.duration && (
              <div className="relative z-10 flex items-center gap-3 pr-4 sm:border-r sm:border-white/20">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-blue-100">
                    Course Duration
                  </p>
                  <p className="text-sm font-extrabold text-white">
                    {extra.meta.duration}
                  </p>
                </div>
              </div>
            )}
            {extra?.meta?.intake && (
              <div className="relative z-10 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
                  <Users className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-red-100">
                    Intake Capacity
                  </p>
                  <p className="text-sm font-extrabold text-white">
                    {extra.meta.intake}
                  </p>
                </div>
              </div>
            )}
          </div>
        </MotionReveal>
      )}

      {/* Existing Migrated Department Content (Vision, Mission, POs, PEOs, PSOs, Syllabus, Timetables) */}
      {blocks.length > 0 && (
        <BlockRenderer blocks={blocks} missingDocs={missingDocs} />
      )}

      {/* Head of the Department & Faculties */}
      {facultyMembers.length > 0 && (
        <MotionReveal>
          <section className="space-y-6 pt-4">
            <div className="relative flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] px-5 py-4 text-white shadow-md sm:px-6">
              <div
                className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
                style={{
                  backgroundImage:
                    "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
                }}
              />
              <div className="relative z-10 flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  {extra?.faculty?.heading || "Head of the Department & Faculties"}
                </h2>
              </div>
              <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-extrabold text-white backdrop-blur-xs">
                <Users className="h-3.5 w-3.5 text-red-200" />
                {facultyMembers.length} Faculty{" "}
                {facultyMembers.length === 1 ? "Member" : "Members"}
              </span>
            </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {facultyMembers.map((member, idx) => {
              const isHod = /\bhod\b|head/i.test(member.role);
              return (
                <article
                  key={`${member.name}-${idx}`}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                    isHod
                      ? "border-[#eb1f22]/30 bg-gradient-to-b from-[#fff5f6] via-white to-white hover:border-[#eb1f22]/55"
                      : "border-[#08387f]/20 bg-gradient-to-b from-[#f3f7fe] via-white to-white hover:border-[#08387f]/45"
                  }`}
                >
                  {/* Studio Decorative Top Banner */}
                  <div
                    className={`relative h-16 w-full overflow-hidden ${
                      isHod
                        ? "bg-gradient-to-r from-[#7b1113] via-[#a31d21] to-[#08387f]"
                        : "bg-gradient-to-r from-[#061326] via-[#08387f] to-[#1d5ec4]"
                    }`}
                  >
                    <div
                      className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
                      style={{
                        backgroundImage:
                          "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
                      }}
                    />
                    <span
                      className={`absolute top-2.5 right-3 rounded-full px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider backdrop-blur-xs ${
                        isHod
                          ? "bg-[#eb1f22] text-white shadow-xs"
                          : "bg-white/15 text-blue-100"
                      }`}
                    >
                      {isHod ? "HOD" : "Faculty"}
                    </span>
                  </div>

                  {/* Centered 1:1 Crisp Native Portrait Medallion (No Upscaling Blur) */}
                  <div className="relative z-10 -mt-11 flex justify-center px-4">
                    <div
                      className={`h-[169px] w-[160px] shrink-0 overflow-hidden rounded-2xl border-[3px] border-white bg-white shadow-md ring-2 transition-transform duration-300 group-hover:shadow-lg ${
                        isHod ? "ring-[#eb1f22]/30" : "ring-[#08387f]/20"
                      }`}
                    >
                      {member.photo ? (
                        <img
                          src={member.photo}
                          alt={member.name}
                          loading="lazy"
                          className="h-full w-full bg-white object-contain object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#08387f]/10 via-slate-50 to-[#eb1f22]/10">
                          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#08387f] text-xl font-extrabold text-white shadow-sm">
                            {getInitials(member.name)}
                          </span>
                          <span className="mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Photo Pending
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Centered Identity & Details */}
                  <div className="flex flex-1 flex-col justify-between px-4 pt-4 pb-5 text-center">
                    <div className="space-y-2.5">
                      <div>
                        <h3 className="text-base font-extrabold leading-snug text-[#08387f] transition-colors group-hover:text-[#eb1f22]">
                          {member.name}
                        </h3>
                        {member.role && (
                          <div className="mt-1.5 flex justify-center">
                            <span
                              className={`inline-block rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wide ${
                                isHod
                                  ? "bg-[#eb1f22]/10 text-[#b91c1c]"
                                  : "bg-[#08387f]/8 text-[#08387f]"
                              }`}
                            >
                              {member.role}
                            </span>
                          </div>
                        )}
                      </div>

                      {(member.email || member.joiningDate) && (
                        <div className="space-y-1.5 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                          {member.email && (
                            <div className="flex items-center justify-center gap-1.5 truncate px-1">
                              <Mail className="h-3.5 w-3.5 shrink-0 text-[#eb1f22]" />
                              <span className="truncate">{member.email}</span>
                            </div>
                          )}
                          {member.joiningDate && (
                            <div className="flex items-center justify-center gap-1.5 text-slate-500">
                              <Calendar className="h-3.5 w-3.5 shrink-0 text-[#08387f]" />
                              <span>Joined: {member.joiningDate}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedFaculty(member)}
                      className={`mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-extrabold uppercase tracking-wider transition-all ${
                        isHod
                          ? "bg-gradient-to-r from-[#eb1f22] to-[#b91c1c] text-white shadow-xs hover:from-[#08387f] hover:to-[#08387f]"
                          : "border border-[#08387f]/25 bg-white text-[#08387f] shadow-2xs hover:border-[#eb1f22] hover:bg-[#08387f] hover:text-white"
                      }`}
                    >
                      <span>View Full Profile</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        </MotionReveal>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <section className="space-y-5 border-t border-slate-200/80 pt-8">
          <div className="flex items-center gap-3">
            <span className="h-7 w-1.5 rounded-full bg-gradient-to-b from-[#08387f] to-[#eb1f22]" />
            <h2 className="text-xl font-extrabold tracking-tight text-[#08387f] sm:text-2xl">
              Achievements
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {achievements.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/60 p-4 shadow-2xs"
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eb1f22]/10 text-[#eb1f22]">
                  <Award className="h-4 w-4" />
                </span>
                <div className="space-y-1.5">
                  {item.img && (
                    <img
                      src={item.img}
                      alt={item.title || "Achievement"}
                      loading="lazy"
                      className="mb-2 max-h-48 rounded-lg object-contain"
                    />
                  )}
                  {item.title && (
                    <p className="text-sm font-medium leading-relaxed text-slate-700">
                      {item.title}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Achievements Tables (Rendered Above ACTIVITIES) */}
      {achievementsTables.map((tbl, tIdx) => (
        <MotionReveal key={`ach-tbl-${tIdx}`}>
          <section className="space-y-4 pt-4">
            <div className="relative flex items-center gap-3.5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] px-5 py-4 text-white shadow-md sm:px-6">
              <div
                className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
                style={{
                  backgroundImage:
                    "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
                }}
              />
              <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
                <Award className="h-5 w-5" />
              </span>
              <h2 className="relative z-10 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {tbl.heading || "Achievements"}
              </h2>
            </div>

          <div className="overflow-x-auto rounded-2xl border border-[#08387f]/25 shadow-sm">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-[#08387f] via-[#0d4aa6] to-[#a31d21] text-white">
                  {tbl.headers.map((h, hi) => (
                    <th
                      key={hi}
                      className="border-r border-white/20 px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider last:border-r-0"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {tbl.rows.map((row, ri) => (
                  <tr
                    key={ri}
                    className={
                      ri % 2 === 1
                        ? "bg-[#fdf2f2]/45 transition-colors hover:bg-[#08387f]/5"
                        : "bg-white transition-colors hover:bg-[#08387f]/5"
                    }
                  >
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className="border-r border-slate-200 px-4 py-3 text-slate-700 last:border-r-0"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        </MotionReveal>
      ))}

      {/* Activity Cards (if any) */}
      {activityCards.length > 0 && (
        <section className="space-y-5 border-t border-slate-200/80 pt-8">
          <div className="flex items-center gap-3">
            <span className="h-7 w-1.5 rounded-full bg-gradient-to-b from-[#08387f] to-[#eb1f22]" />
            <h2 className="text-xl font-extrabold tracking-tight text-[#08387f] sm:text-2xl">
              Department Activities
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {activityCards.map((card, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
              >
                <div className="h-1 w-full bg-gradient-to-r from-[#08387f] to-[#eb1f22]" />
                {card.img && (
                  <div className="aspect-[16/10] w-full bg-slate-50 p-2">
                    <img
                      src={card.img}
                      alt={card.title}
                      loading="lazy"
                      className="h-full w-full rounded-lg object-contain"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="text-base font-extrabold text-[#08387f]">
                    {card.title}
                  </h3>
                  {card.desc && (
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {card.desc}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Activities Tables */}
      {activitiesTables.map((tbl, tIdx) => (
        <MotionReveal key={tIdx}>
          <section className="space-y-4 pt-4">
            <div className="relative flex items-center gap-3.5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] px-5 py-4 text-white shadow-md sm:px-6">
              <div
                className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
                style={{
                  backgroundImage:
                    "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
                }}
              />
              <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
                <BookOpen className="h-5 w-5" />
              </span>
              <h2 className="relative z-10 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {tbl.heading || "ACTIVITIES"}
              </h2>
            </div>

          <div className="overflow-x-auto rounded-2xl border border-[#08387f]/25 shadow-sm">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-[#08387f] via-[#0d4aa6] to-[#a31d21] text-white">
                  {tbl.headers.map((h, hi) => (
                    <th
                      key={hi}
                      className="border-r border-white/20 px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider last:border-r-0"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {tbl.rows.map((row, ri) => (
                  <tr
                    key={ri}
                    className={
                      ri % 2 === 1
                        ? "bg-[#fdf2f2]/45 transition-colors hover:bg-[#08387f]/5"
                        : "bg-white transition-colors hover:bg-[#08387f]/5"
                    }
                  >
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className="border-r border-slate-200 px-4 py-3 text-slate-700 last:border-r-0"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        </MotionReveal>
      ))}

      {/* Faculty Full Profile Modal (Portaled to document.body) */}
      {mounted &&
        selectedFaculty &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedFaculty.name} profile`}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
            onClick={() => setSelectedFaculty(null)}
          >
            <div
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Header */}
              <div className="relative bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] p-6 text-white">
                <button
                  type="button"
                  onClick={() => setSelectedFaculty(null)}
                  className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#eb1f22]"
                  aria-label="Close faculty profile"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                  <div className="h-28 w-24 shrink-0 overflow-hidden rounded-xl border-2 border-white/30 bg-white shadow-md">
                    {selectedFaculty.photo ? (
                      <img
                        src={selectedFaculty.photo}
                        alt={selectedFaculty.name}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#08387f] text-2xl font-extrabold text-white">
                        {getInitials(selectedFaculty.name)}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 pr-8">
                    {selectedFaculty.role && (
                      <span className="inline-block rounded-full bg-[#eb1f22] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                        {selectedFaculty.role}
                      </span>
                    )}
                    <h3 className="text-xl font-extrabold sm:text-2xl">
                      {selectedFaculty.name}
                    </h3>
                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-blue-100">
                      {selectedFaculty.email && (
                        <span className="inline-flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5 text-red-200" />
                          {selectedFaculty.email}
                        </span>
                      )}
                      {selectedFaculty.joiningDate && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-red-200" />
                          Joining Date: {selectedFaculty.joiningDate}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="flex-1 space-y-4 overflow-y-auto p-6">
                {selectedFaculty.details.length > 0 ? (
                  selectedFaculty.details.map((sec, si) => (
                    <div
                      key={si}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                    >
                      <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#08387f]">
                        <BookOpen className="h-3.5 w-3.5 text-[#eb1f22]" />
                        {sec.label}
                      </h4>
                      {sec.paragraphs.length > 0 && (
                        <div className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-700">
                          {sec.paragraphs.map((p, pi) => (
                            <p key={pi}>{p}</p>
                          ))}
                        </div>
                      )}
                      {sec.listItems.length > 0 && (
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                          {sec.listItems.map((li, lii) => (
                            <li key={lii} className="flex items-start gap-2">
                              <UserCheck className="mt-1 h-3.5 w-3.5 shrink-0 text-[#eb1f22]" />
                              <span>{li}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">
                    Additional profile details were not listed on the source page.
                  </p>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

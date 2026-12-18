"use client";

import React, { useState } from "react";
import {
  Code2,
  Calculator,
  Users,
  MessageSquare,
  Laptop,
  Sparkles,
  CheckCircle2,
  ZoomIn,
  X,
} from "lucide-react";
import BlockRenderer from "@/components/pages/BlockRenderer";
import type { PageBlock } from "@/types";

interface SkillCategory {
  title: string;
  accent: "navy" | "red";
  icon: React.ComponentType<{ className?: string }>;
  items: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "TECHNICAL SKILLS",
    accent: "navy",
    icon: Code2,
    items: [
      "C, C++",
      "Java",
      "Python",
      "Design Thinking",
      "Problem Solving",
      "Machine Learning, AI",
      "IOT Basic Concepts",
      "Auto Cad 2D/3D",
      "Database & Hadoop",
      "Data Structures",
      "Algorithms",
      "Embedded systems",
      "Ansys, Hypermesh",
      "Unique Graphics",
      "QA and Safety",
      "& many more...",
    ],
  },
  {
    title: "APTITUDE",
    accent: "red",
    icon: Calculator,
    items: [
      "Property of Numbers",
      "Concepts of Multiples",
      "Factorial Concept",
      "Last Digit & Remainders",
      "Probability & Statistics",
      "Percentage, Proportions",
      "Mixture & Allegation",
      "Speed Distance Time",
      "Time & Work",
      "Clocks & Calendars",
      "Basics of Algebra",
      "Basic Trignometry",
      "Coding & Decoding",
      "Deductive Reasoning",
      "Family Tree & Directions",
      "& many more...",
    ],
  },
  {
    title: "SOFT SKILLS",
    accent: "navy",
    icon: Users,
    items: [
      "Grooming & Discipline",
      "Etiquette-oral and written",
      "Attitude",
      "Goal Setting",
      "Career Planning",
      "Resume Writing",
      "Goal & Career Plan",
      "Time Management",
      "Stress Management",
      "Problem Solving",
      "Leadership skills",
      "Public speaking",
      "Group Discussions",
      "Personal Interview",
      "Team Building",
      "& many more...",
    ],
  },
  {
    title: "COMMUNICATION SKILLS",
    accent: "red",
    icon: MessageSquare,
    items: [
      "English Grammar",
      "English Vocabulary",
      "Reading for Comprehension",
      "Writing for Communication",
      "Listening for Comprehension",
      "Listening for Information",
      "Tactical Speaking",
      "Business Communication",
      "& many more...",
    ],
  },
  {
    title: "DIGITAL SKILLS",
    accent: "navy",
    icon: Laptop,
    items: [
      "Microsoft Word",
      "Microsoft Excel (Level 1)",
      "MS PowerPoint(Level 1)",
      "MS PowerPoint(Level 2)",
      "Microsoft Excel (Level 2)",
      "Digital Marketing(Level 1)",
      "Digital Marketing (Level 2)",
      "Microsoft Excel (Level 3)",
      "& many more...",
    ],
  },
  {
    title: "LEARNING AT TALENT TRANSFORMATION HUB",
    accent: "red",
    icon: Sparkles,
    items: [
      "Understand and identify how you learn best",
      "Learn to learn individually, in small and large groups",
      "To get a competitive edge, increase employability",
      "Know your social obligations, their place in society",
      "Experience enough opportunities to identify your strength and capabilities through situational interactions",
    ],
  },
];

export default function PlacementTrainingView({
  blocks,
  missingDocs = [],
}: {
  blocks: PageBlock[];
  missingDocs?: string[];
}) {
  // Top blocks: [0] heading, [1] 6 training images, [2] Training Methodology heading, [3] table
  const introHeading =
    blocks[0]?.type === "heading" ? blocks[0].text : "Placement Training by Audaz Company";
  const trainingImages =
    blocks[1]?.type === "images" ? blocks[1].items : [];
  const tableBlocks = blocks.slice(2, 4);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; alt: string } | null>(null);

  return (
    <div className="space-y-12">
      {/* Placement Training by Audaz Company — 3-Column Card Grid (3x2 for 6 photos) */}
      {trainingImages.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="h-7 w-1.5 rounded-full bg-gradient-to-b from-[#08387f] to-[#eb1f22]" />
            <h2 className="text-xl font-extrabold tracking-tight text-[#08387f] sm:text-2xl">
              {introHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trainingImages.map((img, ii) => (
              <button
                key={ii}
                type="button"
                onClick={() =>
                  setLightboxImg({
                    src: img.src,
                    alt: img.alt || `Placement Training Photo ${ii + 1}`,
                  })
                }
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#08387f]/35 hover:shadow-lg cursor-pointer text-left"
              >
                <div className="h-1 w-full bg-gradient-to-r from-[#08387f] to-[#eb1f22]" />
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-50 p-2">
                  <img
                    src={img.src}
                    alt={img.alt || `Placement Training Photo ${ii + 1}`}
                    loading="lazy"
                    className="h-full w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#08387f]/85 text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Training Methodology Table */}
      {tableBlocks.length > 0 && (
        <BlockRenderer blocks={tableBlocks} missingDocs={missingDocs} />
      )}

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#eb1f22]"
            aria-label="Close image preview"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxImg.src}
            alt={lightboxImg.alt}
            className="max-h-[88vh] max-w-[92vw] rounded-2xl bg-white object-contain p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Skill Development Programmes Section (3x2 Elegant Grid) */}
      <section className="space-y-6">
        <div className="rounded-2xl border border-[#08387f]/15 bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] px-6 py-5 text-white shadow-sm">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-red-200">
                Training &amp; Placement Curriculum
              </span>
              <h2 className="mt-1 text-base font-extrabold tracking-wide uppercase sm:text-lg">
                DEPARTMENT OF TRAINING AND PLACEMENT FOCUSES ON THE FOLLOWING SKILL DEVELOPMENT PROGRAMMES:
              </h2>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = category.icon;
            const isNavy = category.accent === "navy";

            return (
              <div
                key={category.title}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#08387f]/30 hover:shadow-md"
              >
                {/* Top accent bar */}
                <div
                  className={`h-1.5 w-full ${
                    isNavy
                      ? "bg-gradient-to-r from-[#08387f] to-[#1d5ec4]"
                      : "bg-gradient-to-r from-[#a31d21] to-[#eb1f22]"
                  }`}
                />

                {/* Card Header */}
                <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-xs ${
                      isNavy ? "bg-[#08387f]" : "bg-[#eb1f22]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3
                    className={`text-sm font-extrabold uppercase tracking-wide ${
                      isNavy ? "text-[#08387f]" : "text-[#a31d21]"
                    }`}
                  >
                    {category.title}
                  </h3>
                </div>

                {/* Skill Items List */}
                <ul className="flex-1 space-y-2.5 px-5 py-5">
                  {category.items.map((item, idx) => {
                    const isMore = item.toLowerCase().includes("many more");
                    return (
                      <li
                        key={idx}
                        className={`flex items-start gap-2.5 text-[14px] leading-relaxed ${
                          isMore
                            ? `pt-1 font-semibold italic ${
                                isNavy ? "text-[#08387f]" : "text-[#eb1f22]"
                              }`
                            : "text-slate-700"
                        }`}
                      >
                        <CheckCircle2
                          className={`mt-1 h-3.5 w-3.5 shrink-0 ${
                            isNavy ? "text-[#08387f]/75" : "text-[#eb1f22]/80"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

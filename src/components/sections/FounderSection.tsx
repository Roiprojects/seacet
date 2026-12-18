"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronUp, Quote } from "lucide-react";

const FOUNDER_PARAGRAPHS = [
  "We believe that education is the bedrock of all transformation and progress. In pursuance of our belief, we forayed into the field of education in the year 1972 with Sri Venugopalswamy Educational Trust, and in the year 2000, South East Asian Education Trust (S.E.A.E.T.) was formed.",
  "Expanding into Arts & Science (2002), Nursing (2003), and Engineering & Technology (2007), the Management blends world-class infrastructure with traditional Indian values—striving for academic excellence, sports, arts, and character building.",
  "Our teaching-learning philosophy is rooted in Do, Feel, Learn, Reflect and Be—encouraging exploration, experimentation, field trips, and real-life problem solving so students develop an indefatigable willpower to face life's challenges.",
  "Alongside intellectual growth, we emphasize Atma Samskriti (refinement of the soul) so every student carries enduring values, impeccable character, and lives by our motto: Arise! Awake! And Stop Not Till The Goal Is Reached.",
];

export default function FounderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const [expanded, setExpanded] = useState(false);

  const visibleParagraphs = expanded
    ? FOUNDER_PARAGRAPHS
    : FOUNDER_PARAGRAPHS.slice(0, 3);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden border-b border-slate-200/80 bg-white py-16 lg:py-22"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial Concentric-Ring Founder Card (Splits from Center to Left) */}
        <motion.div
          initial={{ opacity: 0, x: 90, scale: 0.96 }}
          animate={
            isInView
              ? { opacity: 1, x: 0, scale: 1 }
              : { opacity: 0, x: 90, scale: 0.96 }
          }
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center lg:col-span-5"
        >
          <div className="relative aspect-[4/4.75] w-full max-w-[410px] overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-[#f5f5f5] via-[#f9f9f9] to-[#ececec] shadow-xl">
            {/* Subtle Paper Grain Overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(15,23,42,0.05) 1px, transparent 0)",
                backgroundSize: "14px 14px",
              }}
            />

            {/* Top-Left Editorial Stamp */}
            <div className="relative z-20 px-7 pt-6">
              <p className="text-xl font-black tracking-tight text-[#9e1b1e]">
                S.E.A.E.T.
              </p>
              <p className="-mt-1 text-[11px] font-semibold tracking-wider text-slate-600">
                Est. 1972 &bull; 2000
              </p>
            </div>

            {/* Name & Designation */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="relative z-20 mt-7 px-7"
            >
              <h3 className="text-2xl font-extrabold tracking-tight text-[#9e1b1e] sm:text-[27px]">
                Sri A. Krishnappa
              </h3>
              <p className="mt-0.5 text-sm font-medium text-slate-700">
                Founder, S.E.A.E.T.
              </p>
            </motion.div>

            {/* Curved Pointer Arrow SVG */}
            <svg
              viewBox="0 0 120 110"
              fill="none"
              className="pointer-events-none absolute left-[18%] top-[33%] z-20 h-24 w-24 text-[#9e1b1e]"
            >
              <motion.path
                d="M95 88 C 42 82, 22 46, 28 14"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={
                  isInView
                    ? { pathLength: 1, opacity: 1 }
                    : { pathLength: 0, opacity: 0 }
                }
                transition={{ duration: 0.7, delay: 0.45 }}
              />
              <motion.path
                d="M23 20 L28 12 L33 21"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.25, delay: 0.95 }}
              />
            </svg>

            {/* Concentric Orbit Rings + Deep Red Circle on Bottom-Right */}
            <motion.div
              initial={{ scale: 0.55, opacity: 0 }}
              animate={
                isInView
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.55, opacity: 0 }
              }
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="pointer-events-none absolute -bottom-20 -right-16 z-0 flex items-center justify-center"
            >
              {/* Outer Orbit Ring 3 */}
              <div className="flex h-[470px] w-[470px] items-center justify-center rounded-full border border-[#9e1b1e]/30">
                {/* Orbit Ring 2 */}
                <div className="flex h-[410px] w-[410px] items-center justify-center rounded-full border border-[#9e1b1e]/45">
                  {/* Orbit Ring 1 */}
                  <div className="flex h-[355px] w-[355px] items-center justify-center rounded-full border-[1.5px] border-[#9e1b1e]/80">
                    {/* Solid Deep Crimson Circle */}
                    <div className="h-[315px] w-[315px] rounded-full bg-[#9e1b1e] shadow-inner" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Transparent Studio Cutout Portrait Layered Cleanly in Front */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ duration: 0.65, delay: 0.25, ease: "easeOut" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[76%] items-end justify-end pr-1"
            >
              <img
                src="/assets/images/team/founder-editorial.png"
                alt="Sri A. Krishnappa - Founder, S.E.A.E.T."
                className="h-full w-[82%] object-contain object-bottom"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Refined Editorial Typography Matching the Left Card */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -70 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center space-y-5 lg:col-span-7"
        >
          <div className="space-y-4">
            {/* Editorial Eyebrow + Rule */}
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-10 bg-[#9e1b1e]" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#9e1b1e]">
                Founder&apos;s Legacy &bull; Est. 1972
              </span>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#08387f] sm:text-[42px] sm:leading-tight">
                Founder&apos;s <span className="text-[#9e1b1e]">Message</span>
              </h2>
              <p className="mt-1 text-sm font-semibold tracking-wide text-slate-500">
                Greetings from our Founder,
              </p>
            </div>

            {/* Matching Editorial Quote Card (Matches Left Card Surface & Crimson Tone) */}
            <blockquote className="relative overflow-hidden rounded-2xl border border-[#9e1b1e]/20 bg-gradient-to-br from-[#f8f8f8] to-[#f1f1f1] p-5 shadow-xs sm:p-6">
              <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#9e1b1e] to-[#08387f]" />
              <div className="flex items-start gap-4 pl-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#9e1b1e]/10 text-[#9e1b1e]">
                  <Quote className="h-4 w-4" />
                </span>
                <p className="text-base font-semibold leading-relaxed text-[#08387f] sm:text-[17px]">
                  &ldquo;Education is the bedrock of all transformation and
                  progress. Arise! Awake! And Stop Not Till The Goal Is
                  Reached.&rdquo;
                </p>
              </div>
            </blockquote>

            {/* Clean Editorial Paragraphs */}
            <div className="space-y-3.5 border-l border-slate-200 pl-4 text-[15px] leading-[1.75] text-slate-700 sm:pl-5">
              {visibleParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#08387f]/20 bg-[#08387f] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-xs transition-all hover:bg-[#062b63]"
            >
              <span>{expanded ? "Show Less" : "View More"}</span>
              {expanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>

            <Link
              href="/founder"
              className="inline-flex items-center gap-2 rounded-xl bg-[#9e1b1e] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-xs transition-all hover:bg-[#7d1417]"
            >
              <span>Read Founder&apos;s Page</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";

interface BoardMember {
  name: string;
  role: string;
  image: string;
  href: string;
  accent: "navy" | "red";
}

const BOARD_MEMBERS: BoardMember[] = [
  {
    name: "Mrs. Manjula Krishnappa",
    role: "Chairperson, S.E.A. Group",
    image: "/assets/images/governing-council/chairman-cutout.png?v=4",
    href: "/chairman-message",
    accent: "navy",
  },
  {
    name: "Mr. D.T Srinivas",
    role: "Secretary, S.E.A. Group",
    image: "/assets/images/governing-council/dtsrinivasa-cutout.png?v=4",
    href: "/secretary-message",
    accent: "red",
  },
  {
    name: "Mrs. Poornima K",
    role: "CEO, S.E.A. Group",
    image: "/assets/images/governing-council/poornimak-cutout.png?v=4",
    href: "/ceo-message",
    accent: "navy",
  },
  {
    name: "Mrs. Anupama K",
    role: "Joint Secretary, S.E.A. Group",
    image: "/assets/images/governing-council/anupamak-cutout.png?v=5",
    href: "/joint-secretary-message",
    accent: "red",
  },
];

// Initial horizontal offsets so cards split outward from center on scroll
const SPLIT_OFFSETS = [110, 40, -40, -110];

export default function BoardOfManagementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden border-b border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6">
        {/* Centered Header */}
        <div className="mb-12 text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#fdf2f2] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#eb1f22]">
            <Users className="h-3.5 w-3.5" />
            <span>Leadership &amp; Governance</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#08387f] sm:text-5xl">
            Board of <span className="text-[#eb1f22]">Management</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-base">
            Guiding S.E.A. College of Engineering &amp; Technology with
            visionary leadership, academic integrity, and a commitment to
            student excellence.
          </p>
        </div>

        {/* 4-Column Founder-Style Concentric-Ring Cards with Splitting Animation */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BOARD_MEMBERS.map((member, idx) => {
            const isNavy = member.accent === "navy";
            const textColor = isNavy ? "text-[#08387f]" : "text-[#9e1b1e]";
            const ring3Border = isNavy
              ? "border-[#08387f]/25"
              : "border-[#9e1b1e]/25";
            const ring2Border = isNavy
              ? "border-[#08387f]/45"
              : "border-[#9e1b1e]/45";
            const ring1Border = isNavy
              ? "border-[#08387f]/80"
              : "border-[#9e1b1e]/80";
            const circleBg = isNavy ? "bg-[#08387f]" : "bg-[#9e1b1e]";

            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, x: SPLIT_OFFSETS[idx], scale: 0.94 }}
                animate={
                  isInView
                    ? { opacity: 1, x: 0, scale: 1 }
                    : { opacity: 0, x: SPLIT_OFFSETS[idx], scale: 0.94 }
                }
                transition={{
                  duration: 0.75,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={member.href}
                  className="group relative block aspect-[4/4.85] w-full overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-[#f5f5f5] via-[#f9f9f9] to-[#ececec] shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  {/* Subtle Paper Grain Overlay */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.35]"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(15,23,42,0.05) 1px, transparent 0)",
                      backgroundSize: "14px 14px",
                    }}
                  />

                  {/* Top-Left Brand Stamp */}
                  <div className="relative z-20 px-6 pt-5">
                    <p className={`text-sm font-black tracking-tight ${textColor}`}>
                      S.E.A.E.T.
                    </p>
                  </div>

                  {/* Upper-Left Member Name & Position */}
                  <div className="relative z-20 mt-4 px-6">
                    <h3
                      className={`text-lg font-extrabold leading-snug tracking-tight ${textColor}`}
                    >
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-slate-600">
                      {member.role}
                    </p>
                  </div>

                  {/* Curved Pointer Arrow SVG */}
                  <svg
                    viewBox="0 0 120 110"
                    fill="none"
                    className={`pointer-events-none absolute left-[12%] top-[28%] z-20 h-20 w-20 ${textColor}`}
                  >
                    <motion.path
                      d="M95 88 C 42 82, 22 46, 28 14"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={
                        isInView
                          ? { pathLength: 1, opacity: 1 }
                          : { pathLength: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.7, delay: 0.35 + idx * 0.08 }}
                    />
                    <motion.path
                      d="M23 20 L28 12 L33 21"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.25, delay: 0.85 + idx * 0.08 }}
                    />
                  </svg>

                  {/* Concentric Orbit Rings + Solid Circle on Bottom-Right */}
                  <motion.div
                    initial={{ scale: 0.55, opacity: 0 }}
                    animate={
                      isInView
                        ? { scale: 1, opacity: 1 }
                        : { scale: 0.55, opacity: 0 }
                    }
                    transition={{
                      duration: 0.8,
                      delay: 0.2 + idx * 0.06,
                      ease: "easeOut",
                    }}
                    className="pointer-events-none absolute -bottom-16 -right-14 z-0 flex items-center justify-center"
                  >
                    <div
                      className={`flex h-[340px] w-[340px] items-center justify-center rounded-full border ${ring3Border}`}
                    >
                      <div
                        className={`flex h-[295px] w-[295px] items-center justify-center rounded-full border ${ring2Border}`}
                      >
                        <div
                          className={`flex h-[252px] w-[252px] items-center justify-center rounded-full border-[1.5px] ${ring1Border}`}
                        >
                          <div
                            className={`h-[222px] w-[222px] rounded-full ${circleBg} shadow-inner transition-transform duration-500 group-hover:scale-105`}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Transparent PNG Portrait Layered Cleanly in Front */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[74%] items-end justify-end pr-1">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-[86%] object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/board-of-management"
            className="inline-flex items-center gap-2 rounded-full bg-[#08387f] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[#eb1f22]"
          >
            <span>View Board of Management</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

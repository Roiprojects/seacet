"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileCheck,
  Hash,
} from "lucide-react";

const ACCREDITATION_TILES = [
  {
    id: "naac",
    label: "NAAC Grade B++",
    logo: "/assets/images/accreditations/naac.png",
    href: "/naac",
  },
  {
    id: "aicte",
    label: "AICTE Approved",
    logo: "/assets/images/accreditations/aicte.png",
    href: "/aicte",
  },
  {
    id: "vtu",
    label: "VTU Affiliated",
    logo: "/assets/images/accreditations/vtu.png",
    href: "/vtu",
  },
  {
    id: "iso",
    label: "ISO 9001:2015",
    logo: "/assets/images/accreditations/iso.png",
    href: "/iqac",
  },
  {
    id: "iic",
    label: "IIC Innovation Cell",
    logo: "/assets/images/iic.png",
    href: "/iic",
  },
  {
    id: "nirf",
    label: "NIRF",
    sublabel: "Participating",
    icon: BarChart3,
    color: "text-[#08387f]",
    href: "/NIRF",
  },
  {
    id: "iqac",
    label: "IQAC",
    sublabel: "Quality Cell",
    icon: CheckCircle2,
    color: "text-[#eb1f22]",
    href: "/iqac",
  },
  {
    id: "aqar",
    label: "AQAR",
    sublabel: "Annual Reports",
    icon: FileCheck,
    color: "text-[#08387f]",
    href: "/aqar",
  },
  {
    id: "cet",
    label: "CET E153",
    sublabel: "COMED-K E109",
    icon: Hash,
    color: "text-[#eb1f22]",
    href: "/admission-overview",
  },
];

export default function AccreditationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const [spotlightIdx, setSpotlightIdx] = useState<number>(-1);
  const [paused, setPaused] = useState(false);

  // After one-by-one reveal finishes, sequentially spotlight each card bigger one after another
  useEffect(() => {
    if (!isInView) return;
    const startDelay = setTimeout(() => {
      setSpotlightIdx(0);
    }, 1500);
    return () => clearTimeout(startDelay);
  }, [isInView]);

  useEffect(() => {
    if (spotlightIdx < 0 || paused) return;
    const timer = setInterval(() => {
      setSpotlightIdx((prev) => (prev + 1) % ACCREDITATION_TILES.length);
    }, 1400);
    return () => clearInterval(timer);
  }, [spotlightIdx, paused]);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative py-12 lg:py-16 bg-white border-b border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="relative rounded-[28px] overflow-hidden shadow-[0_24px_60px_-15px_rgba(11,31,58,0.35)] bg-gradient-to-r from-[#991b1e] via-[#6b1d3a] to-[#1a3358]">
          {/* Right-side Faded Campus Background Photo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%] overflow-hidden"
          >
            <img
              src="/assets/images/campus/seacet-campus-building.jpg"
              alt=""
              className="w-full h-full object-cover opacity-25 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#991b1e] via-[#6b1d3a]/65 to-[#1a3358]/55" />
          </div>

          {/* Subtle Decorative Dot Matrix Top-Right */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:grid grid-cols-6 gap-2 absolute top-6 right-8 opacity-25 z-10"
          >
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="w-1 h-1 rounded-full bg-white" />
            ))}
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Column: 3x3 White Accreditation & Association Cards */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-3 gap-3 sm:gap-3.5">
                {ACCREDITATION_TILES.map((item, idx) => {
                  const Icon = item.icon;
                  const isSpotlit = spotlightIdx === idx;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 18, scale: 0.75 }}
                      animate={
                        isInView
                          ? {
                              opacity: 1,
                              y: isSpotlit ? -4 : 0,
                              scale: isSpotlit ? 1.12 : 1,
                            }
                          : { opacity: 0, y: 18, scale: 0.75 }
                      }
                      transition={{
                        opacity: { duration: 0.35, delay: idx * 0.13 },
                        scale: { type: "spring", stiffness: 260, damping: 18, delay: spotlightIdx === -1 ? idx * 0.13 : 0 },
                        y: { type: "spring", stiffness: 260, damping: 18 },
                      }}
                      className={isSpotlit ? "relative z-20" : "relative z-10"}
                    >
                      <Link
                        href={item.href}
                        title={item.label}
                        onMouseEnter={() => setSpotlightIdx(idx)}
                        className={`group bg-white rounded-xl p-2.5 sm:p-3 h-20 sm:h-[92px] flex flex-col items-center justify-center text-center transition-all duration-300 ${
                          isSpotlit
                            ? "shadow-[0_18px_40px_rgba(0,0,0,0.38)] ring-2 ring-[#eb1f22]"
                            : "shadow-lg hover:-translate-y-1 hover:shadow-xl"
                        }`}
                      >
                        {item.logo ? (
                          <img
                            src={item.logo}
                            alt={item.label}
                            className="max-h-14 sm:max-h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <>
                            {Icon && (
                              <Icon
                                className={`w-6 h-6 mb-1 ${item.color} group-hover:scale-110 transition-transform`}
                              />
                            )}
                            <span
                              className={`text-xs sm:text-sm font-extrabold leading-tight ${item.color}`}
                            >
                              {item.label}
                            </span>
                            {item.sublabel && (
                              <span className="text-[9.5px] font-semibold text-slate-500 mt-0.5 leading-tight">
                                {item.sublabel}
                              </span>
                            )}
                          </>
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Center Column: Heading, Copy & View All CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 px-6 sm:px-8 lg:px-4 py-4 lg:py-10 text-left"
            >
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-7 h-[1px] bg-white/50" />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-white/90">
                  Accreditations &amp; Associations
                </span>
                <span className="w-7 h-[1px] bg-white/50" />
              </div>

              <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[40px] leading-[1.14] text-white">
                SEACET{" "}
                <span className="text-[#f7baba]">Accreditations</span>
                <br />
                &amp; Associations
              </h2>

              <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed mt-4 max-w-md">
                Our accreditations, affiliations, and memberships reflect our
                commitment to quality engineering education and global
                standards.
              </p>

              <div className="mt-7">
                <Link
                  href="/naac"
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-white hover:bg-[#f7baba] text-[#991b1e] font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all duration-300"
                >
                  <span>View All</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Foreground SEACET Student Model Cutout */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-3 self-end flex justify-center lg:justify-end pt-4 lg:pt-2 -mb-2 overflow-visible"
            >
              <img
                src="/assets/images/campus/seacet-student-girl.png?v=5"
                alt="SEACET Student Model"
                className="h-[340px] sm:h-[390px] lg:h-[430px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_14px_30px_rgba(0,0,0,0.45)] translate-y-2"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

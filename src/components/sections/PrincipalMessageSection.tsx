"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Quote, Phone, Mail, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

interface PrincipalData {
  name: string;
  designation: string;
  image: string;
  phone: string;
  officePhone: string;
  email: string;
  paragraphs: string[];
}

export default function PrincipalMessageSection({
  principal,
}: {
  principal?: PrincipalData;
}) {
  const [expanded, setExpanded] = useState(false);
  if (!principal) return null;

  const greeting = principal.paragraphs[0] || "Greetings from our Principal,";
  const openingQuote = principal.paragraphs[1] || "";
  const bodyParagraphs = principal.paragraphs.slice(2);
  const visibleParagraphs = expanded ? bodyParagraphs : bodyParagraphs.slice(0, 3);
  const hasMore = bodyParagraphs.length > 3;

  return (
    <section className="py-16 lg:py-24 bg-ivory-50 border-b border-slate-200/80">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Crisp Native-Resolution Portrait & Nameplate */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-4 lg:sticky lg:top-24"
        >
          <div className="max-w-[360px] mx-auto relative">
            {/* Offset Navy Backing */}
            <div className="absolute top-4 -right-3 bottom-12 left-4 bg-[#08387f] rounded-2xl z-0" />

            {/* Portrait Card */}
            <div className="relative z-10 bg-white rounded-2xl overflow-hidden border-4 border-white shadow-xl">
              <div className="aspect-[433/518] w-full bg-slate-100 overflow-hidden">
                <img
                  src={principal.image}
                  alt={`${principal.name} - ${principal.designation}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-5 bg-white border-t border-slate-100 space-y-2.5">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#08387f]/10 text-[#08387f] text-[11px] font-bold uppercase tracking-wider mb-1">
                    {principal.designation}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#08387f]">
                    {principal.name}
                  </h3>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <a
                    href={`tel:${principal.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2 hover:text-[#08387f] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                    <span>
                      {principal.phone} &bull; Office: {principal.officePhone}
                    </span>
                  </a>
                  <a
                    href={`mailto:${principal.email}`}
                    className="flex items-center gap-2 hover:text-[#08387f] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                    <span>{principal.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Principal's Message with View More Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-8 flex flex-col justify-between space-y-4"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-gold-500">
                Leadership &amp; Vision
              </span>
              <span className="h-[2px] w-14 bg-gold-500/70 rounded-full relative">
                <span className="w-2 h-2 rounded-full bg-gold-500 absolute right-0 -top-[3px]" />
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#08387f]">
              Principal&apos;s <span className="text-gold-500">Message</span>
            </h2>

            <p className="text-sm font-semibold text-royal-700">{greeting}</p>

            {openingQuote && (
              <blockquote className="bg-white rounded-2xl p-5 sm:p-6 border-l-4 border-gold-500 shadow-sm flex items-start gap-4">
                <Quote className="w-7 h-7 text-gold-500 shrink-0 mt-0.5" />
                <p className="text-base sm:text-lg font-serif italic text-[#08387f] leading-relaxed">
                  {openingQuote}
                </p>
              </blockquote>
            )}

            <div className="space-y-3.5 text-slate-700 leading-relaxed text-[15px]">
              {visibleParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            {hasMore && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#08387f] hover:bg-[#eb1f22] text-white text-xs font-extrabold uppercase tracking-wider shadow-md transition-colors cursor-pointer"
              >
                <span>{expanded ? "Show Less" : "View More"}</span>
                {expanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            )}

            <Link
              href="/principals-message"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#eb1f22] hover:bg-[#08387f] text-white text-xs font-extrabold uppercase tracking-wider shadow-md transition-colors"
            >
              <span>View Principal&apos;s Message Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import {
  LogIn,
  FileText,
  Building2,
  Briefcase,
  Calendar,
  Megaphone,
  PhoneCall,
} from "lucide-react";

const QUICK_TILES = [
  { label: "Admission Enquiry", href: "/admission-enquiry", icon: LogIn },
  { label: "Admissions", href: "/admission-overview", icon: FileText },
  { label: "Infrastructure", href: "/campus-infrastructure", icon: Building2 },
  { label: "Placements", href: "/placement-overview", icon: Briefcase },
  { label: "Calendar of Events", href: "/calendar-of-events", icon: Calendar },
  { label: "News & Events", href: "/news-events", icon: Megaphone },
  { label: "Contact Us", href: "/contact-us", icon: PhoneCall },
];

export default function QuickAccessStrip() {
  return (
    <section
      aria-label="Quick Access Links"
      className="py-8 sm:py-10 bg-slate-200/70 border-b border-slate-300/60"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5 sm:gap-4">
          {QUICK_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.label}
                href={tile.href}
                className="group bg-[#08387f] hover:bg-[#052352] rounded-xl px-3 py-5 flex flex-col items-center justify-center gap-2.5 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 border border-transparent hover:border-gold-400/60 transition-all duration-200"
              >
                <Icon className="w-6 h-6 text-gold-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs sm:text-[13px] font-semibold text-white leading-tight">
                  {tile.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

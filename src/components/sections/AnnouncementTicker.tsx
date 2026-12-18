"use client";

import React from "react";
import { Megaphone } from "lucide-react";

export default function AnnouncementTicker({
  announcements,
}: {
  announcements: string[];
}) {
  if (!announcements.length) return null;

  return (
    <div className="relative bg-gradient-to-r from-[#040d1c] via-[#0a1d3a] to-[#040d1c] text-white border-y border-white/10 overflow-hidden">
      <div className="w-full flex items-center">
        {/* Edge-anchored Live Announcements Badge */}
        <div className="relative shrink-0 bg-gradient-to-r from-[#c41215] to-[#eb1f22] text-white pl-4 sm:pl-8 pr-6 py-3 font-extrabold text-[11px] sm:text-xs uppercase tracking-[0.16em] flex items-center gap-2.5 z-10 shadow-[8px_0_24px_rgba(235,31,34,0.35)]">
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
          <Megaphone className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Announcements</span>
        </div>

        {/* Smooth Edge-Faded Marquee */}
        <div className="flex-1 overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
          <div className="animate-ticker flex items-center gap-12 whitespace-nowrap text-xs sm:text-[13px] font-medium text-slate-100">
            {[...announcements, ...announcements].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff5255] shrink-0" />
                <span className="tracking-wide">{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

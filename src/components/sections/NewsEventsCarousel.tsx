"use client";

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";

interface UpcomingEvent {
  title: string;
  details: string[];
  image: string;
  links: { label: string; href: string }[];
}

interface RecentEvent {
  title: string;
  href: string;
  image: string;
  date: string;
  meta: string[];
  description: string;
}

function parseDateParts(raw: string): { day: string; monthYear: string } {
  const m = raw.match(/(\d{1,2})\s+([A-Za-z]+)(?:\s+(\d{4}))?/);
  if (m) {
    const day = m[1].padStart(2, "0");
    const mon = m[2].slice(0, 3).toUpperCase();
    const yr = m[3] ? `'${m[3].slice(-2)}` : "";
    return { day, monthYear: `${mon} ${yr}`.trim() };
  }
  return { day: "NEW", monthYear: "EVENT" };
}

export default function NewsEventsCarousel({
  recentEvents,
  upcomingEvents,
}: {
  recentEvents: RecentEvent[];
  upcomingEvents: UpcomingEvent[];
}) {
  const combined = [
    ...recentEvents.map((ev) => ({
      title: ev.title,
      image: ev.image,
      href: ev.href && ev.href !== "#" ? ev.href : "/news-events",
      ...parseDateParts(ev.date),
    })),
    ...upcomingEvents.map((ev) => ({
      title: ev.title.replace(/>$/, ""),
      image: ev.image,
      href:
        ev.links?.[0]?.href && ev.links[0].href !== "#"
          ? ev.links[0].href
          : "/news-events",
      ...parseDateParts(ev.details?.[0] || ""),
    })),
  ].filter((item) => Boolean(item.image));

  if (!combined.length) return null;

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-[#faf6ee] via-[#f1f5fb] to-[#e4ecf8] text-[#08387f] relative overflow-hidden border-y border-slate-200">
      {/* Unique Subtle Diagonal Architectural Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(8,56,127,0.04) 0px, rgba(8,56,127,0.04) 1px, transparent 1px, transparent 28px)",
        }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Centered Two-Tone Heading */}
        <div className="text-center mb-12">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#eb1f22] mb-2">
            Campus Chronicles
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            <span className="text-[#08387f]">News &amp; </span>
            <span className="text-[#eb1f22]">Events</span>
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-[#08387f] to-[#eb1f22] mx-auto mt-3 rounded-full" />
        </div>

        {/* Carousel with Flanking Circular Arrows */}
        <div className="relative px-2 sm:px-5">
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={20}
            slidesPerView={1.2}
            breakpoints={{
              540: { slidesPerView: 2.2 },
              840: { slidesPerView: 3.2 },
              1180: { slidesPerView: 4.2 },
            }}
            autoplay={{ delay: 4800, disableOnInteraction: false }}
            navigation={{ prevEl: ".ne-prev", nextEl: ".ne-next" }}
            className="pb-4"
          >
            {combined.map((item, idx) => {
              const isExt = item.href.startsWith("http") || item.href.endsWith(".pdf");
              const CardInner = (
                <div className="group cursor-pointer bg-white rounded-2xl p-2.5 border border-slate-200/90 shadow-md hover:shadow-xl hover:border-[#08387f] transition-all">
                  <div className="relative aspect-[4/4.6] w-full rounded-xl overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08387f]/90 via-transparent to-transparent" />

                    {/* Bottom-Left Date Overlay */}
                    <div className="absolute bottom-3.5 left-3.5 text-white">
                      <span className="block text-2xl sm:text-3xl font-extrabold leading-none">
                        {item.day}
                      </span>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-gold-400 mt-1">
                        {item.monthYear}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 px-1 pb-1 text-sm font-bold text-[#08387f] group-hover:text-[#eb1f22] transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              );

              return (
                <SwiperSlide key={idx}>
                  {isExt ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {CardInner}
                    </a>
                  ) : (
                    <Link href={item.href}>{CardInner}</Link>
                  )}
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Left / Right Circular Buttons */}
          <button
            type="button"
            aria-label="Previous news and events"
            className="ne-prev hidden sm:flex absolute left-0 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#08387f] hover:bg-[#eb1f22] text-white shadow-xl items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Next news and events"
            className="ne-next hidden sm:flex absolute right-0 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#08387f] hover:bg-[#eb1f22] text-white shadow-xl items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* View All Link */}
        <div className="text-center mt-10">
          <Link
            href="/news-events"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#08387f] hover:bg-[#eb1f22] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all"
          >
            <span>View All News &amp; Events</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { ArrowRight, Compass, ChevronLeft, ChevronRight, Award, ShieldCheck, GraduationCap, Calendar } from "lucide-react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface HeroSlide {
  desktopImage: string;
  mobileImage: string;
  alt: string;
}

export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between bg-white overflow-hidden">
      <div className="relative flex-1 w-full flex items-center">
        <Swiper
          modules={[Autoplay, EffectFade, Navigation, Pagination]}
          effect="fade"
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          loop={true}
          pagination={{ clickable: true }}
          navigation={{
            prevEl: ".hero-prev",
            nextEl: ".hero-next",
          }}
          className="w-full h-full"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide
              key={idx}
              className={`relative w-full flex items-center justify-center ${
                idx === 0 ? "bg-[#f4f5f7]" : "bg-[#2b090e]"
              }`}
            >
              {/* Desktop Full-Screen Uncropped HD Banner */}
              <img
                src={slide.desktopImage}
                alt={slide.alt || `SEACET Campus Banner ${idx + 1}`}
                className="hidden md:block w-full h-screen object-fill"
              />
              {/* Mobile Banner (720x900 natural aspect, 0% crop) */}
              <img
                src={slide.mobileImage || slide.desktopImage}
                alt={slide.alt || `SEACET Campus Banner ${idx + 1}`}
                className="block md:hidden w-full h-auto object-contain"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Arrows */}
        <button
          type="button"
          aria-label="Previous slide"
          className="hero-prev hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#08387f]/75 hover:bg-[#08387f] text-white border border-white/25 backdrop-blur-sm items-center justify-center transition-colors cursor-pointer shadow-lg"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          className="hero-next hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#08387f]/75 hover:bg-[#08387f] text-white border border-white/25 backdrop-blur-sm items-center justify-center transition-colors cursor-pointer shadow-lg"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Enhanced Bottom Institutional Highlight Strip */}
      <div className="relative z-20 bg-gradient-to-r from-[#061326] via-[#08387f] to-[#0a2550] border-t border-white/15 text-white shadow-[0_-8px_30px_rgba(6,19,38,0.25)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3.5 flex flex-col xl:flex-row items-center justify-between gap-4">
          {/* 4 Institutional Highlight Pills */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full xl:w-auto">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eb1f22] text-white shadow-md">
              <Award className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[11px] sm:text-xs font-extrabold tracking-wide uppercase">
                NAAC B++ Accredited
              </span>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-slate-100">
              <ShieldCheck className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold">
                AICTE Approved &bull; VTU Affiliated
              </span>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-slate-100">
              <GraduationCap className="w-3.5 h-3.5 text-[#ff6b6d] shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold">
                CET: E153 &bull; COMED-K: E109
              </span>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-slate-100">
              <Calendar className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold">
                Est. 2007 &bull; Bengaluru
              </span>
            </div>
          </div>

          {/* Right Action CTAs */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/admission-overview"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#eb1f22] hover:bg-white text-white hover:text-[#08387f] text-xs sm:text-[13px] font-extrabold uppercase tracking-wider shadow-lg shadow-[#eb1f22]/30 transition-all duration-300"
            >
              <span>Admissions 2026–27</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              href="/campur-tour"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/12 hover:bg-white/25 text-white text-xs sm:text-[13px] font-bold border border-white/25 backdrop-blur-md transition-all duration-300"
            >
              <Compass className="w-4 h-4 text-[#38bdf8]" />
              <span>Campus Tour</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

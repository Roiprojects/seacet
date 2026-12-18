"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const ROW_ONE = [
  { src: "/assets/images/recent-event/gradu1.jpg", alt: "SEACET Graduation Day Ceremony" },
  { src: "/assets/images/recent-event/Conferences1.jpg", alt: "International Conference at SEACET" },
  { src: "/assets/images/recent-event/Inaugurate1.jpg", alt: "Inauguration Ceremony" },
  { src: "/assets/images/recent-event/Champion.jpg", alt: "SEACET Sports Champions" },
  { src: "/assets/images/recent-event/gradu4.jpg", alt: "Convocation Ceremony" },
  { src: "/assets/images/recent-event/Conferences3.jpg", alt: "Technical Symposium" },
  { src: "/assets/images/recent-event/Inaugurate3.jpg", alt: "Campus Leadership & Guests" },
  { src: "/assets/images/recent-event/gradu3.jpg", alt: "Graduating Engineers at SEACET" },
];

const ROW_TWO = [
  { src: "/assets/images/recent-event/gradu2.jpg", alt: "Convocation Moments" },
  { src: "/assets/images/recent-event/Conferences2.jpg", alt: "Academic Symposium & Keynote" },
  { src: "/assets/images/recent-event/Inaugurate2.jpg", alt: "Campus Leadership & Dignitaries" },
  { src: "/assets/images/recent-event/gradu5.jpg", alt: "Engineering Graduates" },
  { src: "/assets/images/recent-event/Conferences4.jpg", alt: "Expert Lecture & Seminar" },
  { src: "/assets/images/recent-event/gradu6.jpg", alt: "Graduation Celebration" },
  { src: "/assets/images/home_news/1.jpg", alt: "Cultural & Student Life" },
  { src: "/assets/images/home_news/2.jpg", alt: "Industrial Visit & Practical Learning" },
];

const ALL_IMAGES = [...ROW_ONE, ...ROW_TWO];

export default function GalleryShowcaseSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <section className="py-16 lg:py-24 bg-white text-[#08387f] overflow-hidden relative border-y border-slate-200/80">
      {/* Centered Editorial Heading */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center mb-12">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#eb1f22]/10 border border-[#eb1f22]/25 mb-3">
          <span className="w-2 h-2 rounded-full bg-[#eb1f22] animate-pulse" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#eb1f22]">
            Campus Gallery
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold leading-tight">
          <span className="text-[#08387f]">Explore a Campus Where </span>
          <span className="text-[#eb1f22]">Ideas Move Beyond the Classroom</span>
        </h2>
        <div className="mt-3.5 flex items-center justify-center gap-2">
          <span className="w-4 h-1 rounded-full bg-[#08387f]" />
          <span className="w-14 h-1 rounded-full bg-[#eb1f22]" />
          <span className="w-4 h-1 rounded-full bg-[#08387f]" />
        </div>
        <p className="text-xs sm:text-sm text-slate-600 mt-3.5 leading-relaxed">
          Conferences, graduations, technical fests, sports, and memorable milestones across S.E.A. College of Engineering &amp; Technology.
        </p>
      </div>

      {/* Curved Panoramic Dual-Track Gallery */}
      <div className="relative space-y-6">
        {/* Top White Curved Arc Mask */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -top-10 left-[-5%] right-[-5%] h-16 bg-white rounded-[100%] z-20"
        />

        {/* Track 1: Continuously Smooth Scrolling Left */}
        <div className="relative overflow-hidden py-2">
          <div className="animate-gallery-left flex items-center gap-5">
            {[...ROW_ONE, ...ROW_ONE].map((img, idx) => {
              const globalIdx = idx % ROW_ONE.length;
              return (
                <button
                  key={`r1-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(globalIdx)}
                  className="group relative w-64 sm:w-72 md:w-80 aspect-[4/3] shrink-0 rounded-2xl overflow-hidden border border-slate-200 hover:border-[#08387f] shadow-md hover:shadow-xl transition-all cursor-pointer bg-slate-100"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08387f]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3.5 text-left">
                    <span className="text-xs font-semibold text-white">{img.alt}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Track 2: Continuously Smooth Scrolling Right */}
        <div className="relative overflow-hidden py-2">
          <div className="animate-gallery-right flex items-center gap-5">
            {[...ROW_TWO, ...ROW_TWO].map((img, idx) => {
              const globalIdx = ROW_ONE.length + (idx % ROW_TWO.length);
              return (
                <button
                  key={`r2-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(globalIdx)}
                  className="group relative w-64 sm:w-72 md:w-80 aspect-[4/3] shrink-0 rounded-2xl overflow-hidden border border-slate-200 hover:border-[#08387f] shadow-md hover:shadow-xl transition-all cursor-pointer bg-slate-100"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08387f]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3.5 text-left">
                    <span className="text-xs font-semibold text-white">{img.alt}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom White Curved Arc Mask */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -bottom-10 left-[-5%] right-[-5%] h-16 bg-white rounded-[100%] z-20"
        />
      </div>

      {/* Bottom Action Link */}
      <div className="relative z-30 text-center mt-10 px-4">
        <Link
          href="/news-events"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#08387f] hover:bg-gold-500 text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md transition-colors"
        >
          <span>Explore Events &amp; Campus Gallery</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close gallery lightbox"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                lightboxIdx === 0 ? ALL_IMAGES.length - 1 : lightboxIdx - 1
              );
            }}
            className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % ALL_IMAGES.length);
            }}
            className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="max-w-5xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={ALL_IMAGES[lightboxIdx].src}
              alt={ALL_IMAGES[lightboxIdx].alt}
              className="max-h-[78vh] max-w-full object-contain rounded-xl"
            />
            <p className="text-white text-sm mt-3 font-medium">
              {ALL_IMAGES[lightboxIdx].alt}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

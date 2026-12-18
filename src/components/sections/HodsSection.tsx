"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { X, UserCheck, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface HodItem {
  name: string;
  role: string;
  image: string;
  bio: string[];
}

export default function HodsSection({ hods }: { hods: HodItem[] }) {
  const [selected, setSelected] = useState<HodItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  if (!hods.length) return null;

  return (
    <section
      ref={sectionRef}
      className="py-16 lg:py-24 bg-[#faf7f7] border-b border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Centered Header with Split Heading Animation & Top-Right Pill CTA */}
        <div className="relative mb-12">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-8 h-[1px] bg-[#eb1f22]/60" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#eb1f22]">
                Academic Leadership
              </span>
              <span className="w-8 h-[1px] bg-[#eb1f22]/60" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-[#08387f] mb-3 flex items-center justify-center gap-3 overflow-hidden">
              <motion.span
                initial={{ x: 40, opacity: 0 }}
                animate={isInView ? { x: 0, opacity: 1 } : { x: 40, opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                Department
              </motion.span>
              <motion.span
                initial={{ x: -40, opacity: 0 }}
                animate={isInView ? { x: 0, opacity: 1 } : { x: -40, opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="text-[#eb1f22]"
              >
                HOD&apos;s
              </motion.span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
              S.E.A is known for its high-quality education, and Our Professors are a combination of young and experienced, passionate and inquisitive individuals. They are not just renowned academics, but also experienced scholars with industry experience, offering a distinct practical approach to learning.
            </p>
          </div>

          <div className="mt-5 lg:mt-0 lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 flex justify-center">
            <Link
              href="/faculty-publications"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#eb1f22]/40 bg-white hover:bg-[#08387f] text-[#08387f] hover:text-white hover:border-[#08387f] text-xs font-bold uppercase tracking-wider shadow-xs transition-all"
            >
              <span>View All Faculty</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#eb1f22]" />
            </Link>
          </div>
        </div>

        {/* 6-Card Clean White Carousel */}
        <div className="relative px-2 sm:px-4">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={18}
            slidesPerView={1.2}
            breakpoints={{
              480: { slidesPerView: 2.2 },
              768: { slidesPerView: 3.2 },
              1024: { slidesPerView: 4 },
              1280: { slidesPerView: 6 },
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            navigation={{ prevEl: ".hod-prev", nextEl: ".hod-next" }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {hods.map((hod, idx) => {
              const mid = (hods.length - 1) / 2;
              const offsetFromCenter = (mid - idx) * 70;
              return (
                <SwiperSlide key={idx} className="h-auto">
                  <motion.div
                    initial={{ opacity: 0, x: offsetFromCenter, scale: 0.9 }}
                    animate={
                      isInView
                        ? { opacity: 1, x: 0, scale: 1 }
                        : { opacity: 0, x: offsetFromCenter, scale: 0.9 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 85,
                      damping: 16,
                      delay: Math.abs(idx - mid) * 0.07,
                    }}
                    onClick={() => setSelected(hod)}
                    className="group h-full bg-white rounded-2xl p-3 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#08387f]/40 transition-all duration-300 cursor-pointer flex flex-col justify-between text-center"
                  >
                    <div>
                      <div className="aspect-[4/4.5] w-full rounded-xl overflow-hidden bg-slate-100 mb-3.5">
                        <img
                          src={hod.image}
                          alt={hod.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <h3 className="font-bold text-sm text-[#08387f] group-hover:text-royal-700 transition-colors truncate px-1">
                        {hod.name}
                      </h3>
                      <p className="text-[11.5px] text-slate-500 mt-0.5 mb-3">
                        Head of Department
                      </p>
                    </div>

                    <div className="py-1.5 px-2.5 rounded-lg border border-slate-200 bg-slate-50/70 group-hover:bg-[#08387f] group-hover:border-[#08387f] transition-colors">
                      <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#eb1f22] group-hover:text-white transition-colors block truncate">
                        {hod.role}
                      </span>
                    </div>
                  </motion.div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Flanking Circular Prev / Next Buttons */}
          <button
            type="button"
            aria-label="Previous faculty"
            className="hod-prev hidden sm:flex absolute -left-2 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white hover:bg-[#08387f] text-[#08387f] hover:text-white border border-slate-200 shadow-md items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Next faculty"
            className="hod-next hidden sm:flex absolute -right-2 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white hover:bg-[#08387f] text-[#08387f] hover:text-white border border-slate-200 shadow-md items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* HOD Bio Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-navy-900 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-5">
              <img
                src={selected.image}
                alt={selected.name}
                className="w-20 h-20 rounded-xl object-cover object-top border border-slate-200"
              />
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#eb1f22] uppercase tracking-wider">
                  <UserCheck className="w-3.5 h-3.5" />
                  {selected.role}
                </span>
                <h3 className="text-xl font-bold text-[#08387f] mt-0.5">
                  {selected.name}
                </h3>
              </div>
            </div>

            {selected.bio.length > 0 ? (
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {selected.bio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600">
                Head of Department ({selected.role}) at S.E.A. College of Engineering &amp; Technology, Bangalore.
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

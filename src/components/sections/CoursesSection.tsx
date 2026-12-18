"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, FlaskConical, ArrowUpRight, ArrowRight } from "lucide-react";

interface CourseGroup {
  category: string;
  courses: { name: string; href: string }[];
}

interface PopularCourse {
  title: string;
  href: string;
  image: string;
}

const COURSE_IMAGE_MAP: Record<string, string> = {
  "/computer-science-and-engineering": "/assets/images/recent-event/Conferences1.jpg",
  "/information-science-and-engineering": "/assets/images/recent-event/Inaugurate1.jpg",
  "/electronics-and-communication-engineering": "/assets/images/recent-event/Excellence1.jpg",
  "/mechanical-engineering": "/assets/images/recent-event/Pravartana1.jpg",
  "/civil-engineering": "/assets/images/campus/seacet-campus-building.jpg",
  "/artificial-intelligence-and-machine-learning": "/assets/images/recent-event/Conferences2.jpg",
  "/cse-iot-cyber-security-including-blockchain-technology": "/assets/images/recent-event/gradu4.jpg",
  "/artificial-intelligence-and-data-science": "/assets/images/recent-event/gradu3.jpg",
  "/vlsi": "/assets/images/recent-event/Conferences1.jpg",
  "/mba": "/assets/images/recent-event/Inaugurate1.jpg",
  "/research-computer-science-and-engineering": "/assets/images/recent-event/Conferences2.jpg",
  "/research-mechanical-engineering": "/assets/images/recent-event/Pravartana1.jpg",
  "/research-electronics-and-communication-engineering": "/assets/images/recent-event/Excellence1.jpg",
  "/research-mba": "/assets/images/recent-event/gradu4.jpg",
  "/research-chemistry": "/assets/images/recent-event/gradu3.jpg",
};

const COURSE_TAGS = [
  "INNOVATION READY",
  "INDUSTRY READY",
  "TECH READY",
  "CAREER READY",
  "DESIGN READY",
  "AI READY",
  "CYBER READY",
  "DATA READY",
];

function getCourseDescription(name: string, cat: string) {
  const l = cat.toLowerCase();
  if (l.includes("pg")) {
    return `Advance your expertise in ${name} through specialized research, industry projects, and leadership training.`;
  }
  if (l.includes("research")) {
    return `Pursue cutting-edge doctoral and applied research in ${name} under experienced faculty mentors.`;
  }
  return `Build strong engineering fundamentals, hands-on lab skills, and industry readiness in ${name}.`;
}

export default function CoursesSection({
  coursesOffered,
  popularCourses,
}: {
  coursesOffered: CourseGroup[];
  popularCourses: PopularCourse[];
}) {
  const [activeTab, setActiveTab] = useState(0);
  const current = coursesOffered[activeTab] || coursesOffered[0];

  const getTabIcon = (cat: string) => {
    const l = cat.toLowerCase();
    if (l.includes("pg")) return BookOpen;
    if (l.includes("research")) return FlaskConical;
    return GraduationCap;
  };

  const getBadgeLabel = (cat: string) => {
    const l = cat.toLowerCase();
    if (l.includes("pg")) return "Postgraduate";
    if (l.includes("research")) return "Research Centre";
    return "B.E. Undergraduate";
  };

  return (
    <section className="relative py-16 lg:py-24 bg-gradient-to-br from-[#f6f9ff] via-white to-[#fff7f7] border-y border-slate-200/80 overflow-hidden">
      {/* Subtle Ambient Background Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#08387f]/[0.04] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#eb1f22]/[0.04] blur-3xl"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 space-y-20">
        {/* Courses Offered Tabbed Visual Card Grid */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs mb-3">
              <span className="w-2 h-2 rounded-full bg-[#eb1f22]" />
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#08387f]">
                Academic Programmes
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight">
              <span className="text-[#08387f]">Courses </span>
              <span className="text-[#eb1f22]">Offered</span>
            </h2>
          </div>

          {/* Animated Category Tabs */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
              {coursesOffered.map((group, idx) => {
                const Icon = getTabIcon(group.category);
                const active = idx === activeTab;
                return (
                  <button
                    key={group.category}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`relative px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "text-[#08387f] hover:text-[#eb1f22]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="coursesActiveTab"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#08387f] to-[#0d47a1] shadow-md"
                      />
                    )}
                    <Icon
                      className={`relative z-10 w-4 h-4 ${
                        active ? "text-[#ff6b6d]" : "text-[#eb1f22]"
                      }`}
                    />
                    <span className="relative z-10">{group.category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Visual Image Cards Grid */}
          {current && (
            <motion.div
              key={current.category}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`grid gap-6 ${
                current.courses.length <= 2
                  ? "grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto"
                  : current.courses.length <= 5
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {current.courses.map((course, idx) => {
                const imgSrc =
                  COURSE_IMAGE_MAP[course.href] || "/assets/images/campus/seacet-campus-building.jpg";
                const tag = COURSE_TAGS[idx % COURSE_TAGS.length];
                return (
                  <Link
                    key={`${course.name}-${idx}`}
                    href={course.href}
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-48 overflow-hidden bg-[#08172e]">
                        <img
                          src={imgSrc}
                          alt={course.name}
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>

                      <div className="p-5 pb-4">
                        <h3 className="text-lg sm:text-[19px] font-extrabold text-[#9e1b1e] group-hover:text-[#eb1f22] transition-colors leading-snug line-clamp-2">
                          {course.name}
                        </h3>
                        <p className="text-xs sm:text-[13px] font-bold text-[#08387f] mt-1">
                          {getBadgeLabel(current.category)}
                        </p>

                        <span className="inline-block mt-3.5 px-3 py-1 rounded-full bg-[#fdf2f2] text-[#9e1b1e] text-[10px] font-extrabold uppercase tracking-wider">
                          {tag}
                        </span>

                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-3 line-clamp-3">
                          {getCourseDescription(course.name, current.category)}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-1">
                      <div className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-[#0d2852] group-hover:bg-[#9e1b1e] text-white text-xs font-bold transition-colors duration-300">
                        <span>Explore Programme</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          )}
        </div>

        {/* Popular Courses Showcase */}
        {popularCourses.length > 0 && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-royal-700">
                  Featured Departments
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#08387f] mt-1">
                  Popular Courses
                </h2>
              </div>
              <Link
                href="/admission-overview"
                className="text-sm font-semibold text-royal-700 hover:text-[#08387f] inline-flex items-center gap-1"
              >
                <span>View Admission Details</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularCourses.map((course, idx) => {
                const imgSrc =
                  COURSE_IMAGE_MAP[course.href] ||
                  "/assets/images/campus/seacet-campus-building.jpg";
                const tag = COURSE_TAGS[idx % COURSE_TAGS.length];
                return (
                  <Link
                    key={idx}
                    href={course.href}
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-48 overflow-hidden bg-[#08172e]">
                        <img
                          src={imgSrc}
                          alt={course.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>

                      <div className="p-5 pb-4">
                        <h3 className="text-lg sm:text-[19px] font-extrabold text-[#9e1b1e] group-hover:text-[#eb1f22] transition-colors leading-snug line-clamp-2">
                          {course.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] font-bold text-[#08387f] mt-1">
                          Featured Department
                        </p>

                        <span className="inline-block mt-3.5 px-3 py-1 rounded-full bg-[#fdf2f2] text-[#9e1b1e] text-[10px] font-extrabold uppercase tracking-wider">
                          {tag}
                        </span>

                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-3 line-clamp-3">
                          {getCourseDescription(course.title, "UG")}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-1">
                      <div className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-[#0d2852] group-hover:bg-[#9e1b1e] text-white text-xs font-bold transition-colors duration-300">
                        <span>Explore Programme</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

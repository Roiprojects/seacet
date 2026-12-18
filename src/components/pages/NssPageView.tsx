"use client";

import React from "react";
import Link from "next/link";
import {
  HeartHandshake,
  Target,
  Eye,
  Compass,
  CalendarDays,
  Award,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const ABOUT_NSS = [
  "The NSS was launched in the year 1969, to commemorate the Birth Centenary of Mahatma Gandhiji.",
  "NSS is aimed at developing Student's personality through Community Service.",
  "The ideological orientation of the NSS is inspired by the ideals of Mahatma Gandhi. Very appropriately, the motto of NSS is \"NOT ME, BUT YOU\". An NSS volunteer places the 'community' before 'self'.",
  "The National Service Scheme (NSS) is a Central Sector Scheme of Government of India, Ministry of Youth Affairs & Sports.",
  "It provides opportunity to the student youth of 11th & 12th Class of schools at +2 Board level, Graduate & Post Graduate at college & University level of India to take part in various government led community service activities & programmes. The sole aim of the NSS is to provide hands on experience to young students in delivering community service.",
];

const AIM_NSS = [
  "To inculcate social welfare in students and to provide service to society without bias.",
  "To Ensure that everyone who is needy, gets help to enhance their standard of living and lead a life of dignity.",
  "To Learn from people in villages, How to lead a good life despite scarcity of Resources.",
  "To help in Natural or Any other Disasters, by providing food, clothing and First Aid to the disaster Victims.",
];

const NSS_VISION = [
  "To promote a sense of service to the Human Kind and Society.",
  "To develop Patriotic sense and Democratic attitude.",
  "To Strengthen Students Values & Virtues.",
  "To enrich Student's Participation in the Nation building.",
];

const NSS_MISSION = [
  "Develop a sense of Social and Civic responsibility among Students by Themselves.",
  "Utilise the Student's Knowledge in finding the practical solutions to individual and community problems.",
  "Develop Capacity to meet Emergency and Natural Disasters.",
  "Gain Skills in mobilizing Community Participation.",
  "Identify the needs and Problems of the community, and involve them in Problem solving.",
];

const NSS_DAY = [
  "NSS was formally launched on 24th September, 1969, the birth centenary year of the Father of the Nation.",
  "24 September is celebrated every year as NSS Day with appropriate programmes activities.",
];

const NSS_BADGE = [
  "The Konark Wheel in the symbol has 8 bars, which represent the 24 hours of the day.",
  "The Badge reminds the wearer to be in readiness for service to the nation round the clock i.e. 24 hours.",
  "The Red colour in the Badge indicates that the NSS volunteer's boldness i.e., liveliness, activeness, energetic and full of high spirit.",
  "The Navy Blue colour indicates the cosmos in which the NSS is a tiny part, ready to contribute its share for the welfare of the mankind.",
];

function SectionCard({
  title,
  accent,
  icon: Icon,
  items,
}: {
  title: string;
  accent: "navy" | "red";
  icon: React.ComponentType<{ className?: string }>;
  items: string[];
}) {
  const isNavy = accent === "navy";
  return (
    <section className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#08387f]/30 hover:shadow-md">
      <div
        className={`h-1.5 w-full ${
          isNavy
            ? "bg-gradient-to-r from-[#08387f] to-[#1d5ec4]"
            : "bg-gradient-to-r from-[#a31d21] to-[#eb1f22]"
        }`}
      />
      <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/70 px-6 py-4">
        <span
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-xs ${
            isNavy ? "bg-[#08387f]" : "bg-[#eb1f22]"
          }`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <h2
          className={`text-lg font-extrabold tracking-tight ${
            isNavy ? "text-[#08387f]" : "text-[#a31d21]"
          }`}
        >
          {title}
        </h2>
      </div>
      <ul className="flex-1 space-y-3 p-6">
        {items.map((text, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-700"
          >
            <CheckCircle2
              className={`mt-1 h-4 w-4 shrink-0 ${
                isNavy ? "text-[#08387f]" : "text-[#eb1f22]"
              }`}
            />
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function NssPageView() {
  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] p-6 text-white shadow-md sm:p-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-red-200">
              National Service Scheme &bull; Est. 1969
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Motto: &ldquo;NOT ME, BUT YOU&rdquo;
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-blue-100">
              Developing student personality, civic responsibility, and nation
              building through hands-on community service.
            </p>
          </div>
          <Link
            href="/nss-activity"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#eb1f22] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-white hover:text-[#08387f]"
          >
            <span>Explore NSS Activities</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Row 1: About NSS + AIM of NSS */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard
          title="About NSS"
          accent="navy"
          icon={HeartHandshake}
          items={ABOUT_NSS}
        />
        <SectionCard
          title="AIM of NSS"
          accent="red"
          icon={Target}
          items={AIM_NSS}
        />
      </div>

      {/* Row 2: NSS VISION + NSS MISSION */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard
          title="NSS VISION"
          accent="red"
          icon={Eye}
          items={NSS_VISION}
        />
        <SectionCard
          title="NSS MISSION"
          accent="navy"
          icon={Compass}
          items={NSS_MISSION}
        />
      </div>

      {/* Row 3: NSS Day + NSS Badge */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard
          title="NSS Day"
          accent="navy"
          icon={CalendarDays}
          items={NSS_DAY}
        />
        <SectionCard
          title="NSS Badge"
          accent="red"
          icon={Award}
          items={NSS_BADGE}
        />
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  ShieldAlert,
  TrendingUp,
  UserPlus,
} from "lucide-react";

const ELIGIBILITY_ITEMS = [
  "Should have completed all academic requirements for the degree program they are enrolled in.",
  "Should have attained at least the minimum academic criteria (pass percentage / CGPA) as specified.",
  "Should not have any backlogs.",
  "Should have good communication skill.",
];

const PACKAGE_TIERS = [
  {
    tier: "Tier 01",
    name: "Basic Package",
    range: "4 – 5+ LPA",
    accent: "from-[#08387f] to-[#16468a]",
    badge: "bg-blue-50 text-[#08387f]",
  },
  {
    tier: "Tier 02",
    name: "Medium Package",
    range: "6 – 8+ LPA",
    accent: "from-[#08387f] via-[#5a2954] to-[#c8181b]",
    badge: "bg-slate-100 text-[#08387f]",
  },
  {
    tier: "Tier 03",
    name: "Higher Package",
    range: "9+ LPA & Above",
    accent: "from-[#c8181b] to-[#eb1f22]",
    badge: "bg-[#fdf2f2] text-[#eb1f22]",
  },
];

const OPPORTUNITY_OFFERS = [
  "One Basic / Medium Package Offer",
  "One Medium Package Offer",
  "One Higher Package Offer",
  "Dream Package Offer",
];

export default function PlacementOverviewView() {
  return (
    <div className="space-y-8">
      {/* 1. Red & Blue Atmospheric Placement Policy Banner */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061326] via-[#08387f] to-[#a31d21] p-7 text-white shadow-xl sm:p-10"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#eb1f22]/30 blur-3xl" />

        <div className="relative z-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
              <Briefcase className="h-3.5 w-3.5 text-[#ff6b6d]" />
              <span>Campus Placement Policy</span>
            </span>

            <Link
              href="/placement-statistics"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#08387f] shadow-sm transition-colors hover:bg-[#eb1f22] hover:text-white"
            >
              <span>Placement Statistics</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Transparent, Fair &amp; Student-Focused Recruitment
          </h2>

          <p className="text-[15px] leading-[1.8] text-blue-50/95">
            The campus placement policy is defined so that recruitment process
            carried out in S.E.A. College of Engineering and Technology is
            transparent, fair, and beneficial for all the stakeholders,
            especially students and companies. It intends to create an
            atmosphere in which recruiters and students can interact freely and
            effectively, resulting in a fruitful recruitment process. This
            placement policy is applicable to all the students &amp; recruiters
            who are willing to participate in the placement recruitment drives
            organized at the department office. Placement Department facilitates
            and coordinates the placement related activities physical or virtual.
            It extends the platform for the students to get trained &amp;
            groomed for the selection process and also organizes the recruitment
            drives but does not guarantee the job. It is the sole responsibility
            of the students to enroll, prepare, participate, perform &amp; get
            placed.
          </p>
        </div>
      </motion.div>

      {/* 2. Registration & Enrollment Split Cards (Navy + Red Headers) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#08387f]/20 bg-white shadow-sm">
          <div className="flex items-center gap-3 bg-gradient-to-r from-[#061326] to-[#08387f] px-6 py-4 text-white">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <UserPlus className="h-4 w-4 text-[#ff6b6d]" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200">
                Step 01
              </p>
              <h3 className="text-base font-extrabold sm:text-lg">
                General Registration at Placement Department
              </h3>
            </div>
          </div>
          <div className="flex-1 space-y-3.5 p-6 text-[14.5px] leading-[1.75] text-slate-700">
            <p>
              To participate in the placement process, all the students must
              register for the same in the department of Placements providing
              all the details pertaining to previous &amp; current year academic
              performance, acquired skill sets, personal information,
              communication address, email-id, contact details etc,. Details
              provided should be flawless and should be updated in a timely
              manner. However, it is advised to retain the same email &amp;
              contact number to be in touch with the college as long as
              possible. Any information regarding placements &amp; training
              opportunities will be disseminated to these registered students.
              Registration is done both digitally &amp; manually.
            </p>
            <p className="rounded-xl border-l-4 border-[#08387f] bg-blue-50/50 px-4 py-3 text-sm font-semibold text-[#08387f]">
              Once registered, students should adhere to Rules, Regulations and
              Policies of the Placement Department strictly. Also students
              should attend all the activities insisted on by the department
              without fail.
            </p>
          </div>
        </div>

        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#eb1f22]/20 bg-white shadow-sm">
          <div className="flex items-center gap-3 bg-gradient-to-r from-[#a31d21] to-[#eb1f22] px-6 py-4 text-white">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <ClipboardCheck className="h-4 w-4 text-white" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-red-100">
                Step 02
              </p>
              <h3 className="text-base font-extrabold sm:text-lg">
                Enrollment for Placement
              </h3>
            </div>
          </div>
          <div className="flex-1 space-y-3.5 p-6 text-[14.5px] leading-[1.75] text-slate-700">
            <p>
              Companies interested in recruitment drives approach the college /
              Placement office and provide the details of Job description. Same
              will be circulated among the registered students.
            </p>
            <p>
              Students who are interested in participation in the placement
              process, shall go through the company&rsquo;s website and JD
              details thoroughly and assess the suitability depending on type,
              credentials &amp; location of the company, along with job role
              suitability, pay package, perks, work options, working shifts,
              working hours, skill requirements, eligibility etc. and then
              enroll themselves through the prescribed format.
            </p>
            <p className="rounded-xl border-l-4 border-[#eb1f22] bg-[#fdf2f2] px-4 py-3 text-sm font-semibold text-[#9e1b1e]">
              Once enrolled, he/she has to appear for the selection process
              without fail.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Eligibility Section (Red & Blue Accented) */}
      <div className="overflow-hidden rounded-2xl border border-[#08387f]/20 bg-gradient-to-br from-blue-50/50 via-white to-[#fdf2f2]/60 p-6 shadow-sm sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#08387f] to-[#eb1f22] text-white shadow-xs">
              <FileCheck2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-xl font-extrabold text-[#08387f] sm:text-2xl">
                Eligibility Criteria
              </h3>
              <p className="text-xs font-medium text-slate-500">
                An eligibility criterion varies from company to company.
                Generalized criteria are below:
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {ELIGIBILITY_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition-colors hover:border-[#08387f]/35"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#eb1f22]" />
              <span className="text-sm font-medium leading-relaxed text-slate-700">
                {item}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-[#08387f]/15 bg-[#08387f]/5 p-4 text-sm leading-relaxed text-slate-700">
          <span className="font-bold text-[#08387f]">
            Job Description (JD) Requirements:{" "}
          </span>
          Also there could be other desirable requirements. Generally, all the
          companies specify the eligibility criteria under Job Description (JD)
          title, during recruitment process. All the students who meet the
          criteria as provided in JD by the respective companies are eligible to
          participate in the selection process.
        </div>
      </div>

      {/* 4. Package Category & Offer Tiers */}
      <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#061326] via-[#0b2757] to-[#8d1619] p-6 text-white shadow-lg sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <TrendingUp className="h-5 w-5 text-[#ff6b6d]" />
            </span>
            <div>
              <h3 className="text-xl font-extrabold sm:text-2xl">
                Package Category &amp; Offer Policy
              </h3>
              <p className="text-xs text-blue-100/85">
                Employers visiting the campus will be categorized into the
                following packages based on their offer.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PACKAGE_TIERS.map((pkg) => (
            <div
              key={pkg.tier}
              className="overflow-hidden rounded-2xl bg-white text-slate-800 shadow-md"
            >
              <div
                className={`h-2 w-full bg-gradient-to-r ${pkg.accent}`}
              />
              <div className="p-5">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${pkg.badge}`}
                >
                  {pkg.tier}
                </span>
                <h4 className="mt-2 text-lg font-extrabold text-[#08387f]">
                  {pkg.name}
                </h4>
                <p className="mt-1 text-2xl font-black text-[#eb1f22]">
                  {pkg.range}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#ff6b6d]">
            Each student will be extended with an opportunity to be selected for:
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {OPPORTUNITY_OFFERS.map((offer) => (
              <div
                key={offer}
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white"
              >
                <Award className="h-4 w-4 shrink-0 text-[#ff6b6d]" />
                <span>{offer}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 border-t border-white/15 pt-4 text-xs leading-relaxed text-blue-50/90 sm:text-sm">
            <p>
              According to the above once the student gets selected for a
              company, then he / she will not be allowed to appear for the
              selection process of another company of the same package range.
            </p>
            <p>
              Also, if one gets selected to higher package then, their
              opportunity to appear for lower packages selection process gets
              ceased automatically. However, one opportunity will be extended
              for core company along with IT Companies of any package range.
            </p>
          </div>
        </div>
      </div>

      {/* 5. Important Responsibilities & Policy Disclaimer */}
      <div className="rounded-2xl border border-[#eb1f22]/25 bg-gradient-to-br from-[#fdf2f2] via-white to-blue-50/50 p-6 shadow-xs sm:p-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eb1f22] text-white shadow-xs">
            <ShieldAlert className="h-5 w-5" />
          </span>
          <h3 className="text-lg font-extrabold text-[#08387f] sm:text-xl">
            Student Responsibilities &amp; Policy Disclaimer
          </h3>
        </div>

        <div className="space-y-3 text-sm leading-[1.75] text-slate-700">
          <p>
            Enrolling for the placement process, preparation for the respective
            job role, performing in the selection process; confirmation about
            the company profile, credibility, rules &amp; regulations, job
            prospectus, pay packages, perks &amp; allowances, Internship
            availability, date of on-boarding, bond period, post selection
            training period, location, legal obligations, suitability of the
            company etc. is the sole responsibility of the students. Students
            must keep their parents informed and should have obtained permission
            for joining the company.
          </p>
          <p className="font-semibold text-[#08387f]">
            The Department of Placements does not guarantee a job nor assures
            100% placement for any student.
          </p>
          <p>
            If applying for a placement agency or through a placement agency; it
            is entirely the sole responsibility/decision of the student &amp;
            for that they should have taken the parent consent.
          </p>
          <p>
            Any agreement / bond / any type of commitment with companies or
            agencies is again the sole responsibility of the students and
            S.E.A.C.E.T does not stand guarantee for this type of agreement made
            by and between students and the company / agency. The Training and
            Placement team assures us of doing our best as far as providing
            placement service but does not promise/ guarantee to stand for any
            bilateral agreements.
          </p>
        </div>
      </div>
    </div>
  );
}

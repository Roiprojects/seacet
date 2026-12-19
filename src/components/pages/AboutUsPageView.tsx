import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  ExternalLink,
  HeartHandshake,
  Landmark,
  Quote,
  Sparkles,
  Users,
} from "lucide-react";
import type { PageBlock, PageContent } from "@/types";
import VisionMissionView from "@/components/pages/VisionMissionView";
import { MotionReveal, StyledList } from "@/components/pages/InnerPagePrimitives";

/** Fix common UTF-8/Win-1252 mojibake from scraped HTML without altering wording */
function cleanText(text: string): string {
  return text
    .replace(/â€œ/g, "“")
    .replace(/â€/g, "”")
    .replace(/â€˜/g, "‘")
    .replace(/â€™/g, "’")
    .replace(/â€“/g, "–")
    .replace(/â€”/g, "—")
    .replace(/â€ /g, "”")
    .trim();
}

const BOARD_META: Record<
  string,
  {
    role: string;
    href: string;
    greeting: string;
    paragraphs: string[];
  }
> = {
  "Mrs. Manjula Krishnappa": {
    role: "Chairperson, S.E.A. Group of Institutions",
    href: "/chairman-message",
    greeting: "Greetings from our Chairman,",
    paragraphs: [
      "Success is not a one-shot process. It is the result of a continuous improvement after each failure. The fear of failure needs to be captured in order for a person to learn from his failure too. It is an invaluable opportunity to rectify errors and move forward. Failure in working for a good cause is better than success in working for a wrong cause.",
      "Over the years now, S.E.A. C.E.T has built quite a special position in the private higher education sector. With its distinctive culture, it provides a clear student-centered environment in which to explore existing technical knowledge, and gain new learning at the leading edges of technology development.",
      "Our unique educational system ensures that you gain not just depth and breadth in your chosen area of specialization, but also a holistic set of skills that will equip you to face the real world.",
    ],
  },
  "Mr. D.T Srinivas": {
    role: "Secretary, S.E.A. Group of Institutions",
    href: "/secretary-message",
    greeting: "Greetings from our Secretary,",
    paragraphs: [
      "In the course of last 16 years, many technical & management institutes have sprung up all over the country. Graduates passing out every year are highly optimistic that technical courses ensure a rewarding career.",
      "The economic, corporate, and social environments are undergoing radical changes. To survive, manage, and excel in this dynamically changing atmosphere, it demands engagement of professionals who are well informed, competent, courageous, and versatile.",
      "Beyond the academics, the curriculum at S.E.A. C.E.T is strongly linked with several recent themes like latest technologies needed by organizations, soft skills, and communication—reinforced by industrial visits, summer training, and personality development sessions.",
    ],
  },
  "Mrs. Poornima K": {
    role: "CEO, S.E.A. Group of Institutions",
    href: "/ceo-message",
    greeting: "Greetings from our CEO,",
    paragraphs: [
      "This new generation is an interesting one. Most of them were born into a world where technology has always been at the forefront.",
      "S.E.A. C.E.T has been helping students write their own stories since its inception. Committed to providing the best jobs by creating life-changing educational opportunities and collaborative learning environments, we provide the tools our students need to make them industry ready from day one.",
      "S.E.A. C.E.T has a Pyramid Finishing Institute, which provides training to the students according to industry requirements giving each student 360-degree employability skills, alongside dedicated innovation labs for hands-on experiential learning.",
    ],
  },
  "Mrs. Anupama K": {
    role: "Joint Secretary, S.E.A. Group of Institutions",
    href: "/joint-secretary-message",
    greeting: "Greetings from our Joint Secretary,",
    paragraphs: [
      "“Educating the mind without educating the heart is no education at all”",
      "S.E.A. C.E.T, since its inception in the year 2007, has successfully created a niche for itself in private education. We at S.E.A. C.E.T sincerely believe in transforming lives of young budding students into socially responsible successful professionals.",
      "Proactive scanning of recent developments in technology, aligning with right partners across the globe, continuous upgradation of infrastructure, facilities, faculty, and curriculum designed for 360-degree development are the hallmark of our value chain.",
    ],
  },
};

const INSTITUTION_BY_SRC: Record<string, { name: string; tag: string }> = {
  "/assets/images/institutions/state-school.jpg": {
    name: "S.E.A. Primary & High School",
    tag: "State Board • Est. 2001",
  },
  "/assets/images/institutions/icse.jpg": {
    name: "S.E.A. International School",
    tag: "ICSE Syllabus • Est. 2000",
  },
  "/assets/images/institutions/puc.jpg": {
    name: "S.E.A. Pre-University College",
    tag: "PU Education • Est. 2002",
  },
  "/assets/images/institutions/iti.jpg": {
    name: "S.E.A. Industrial Training Institute",
    tag: "NCVT Affiliated • Est. 2000",
  },
  "/assets/images/institutions/degree.jpg": {
    name: "S.E.A. College of Science, Commerce & Arts",
    tag: "UG & PG Programmes",
  },
  "/assets/images/institutions/nursing.jpg": {
    name: "S.E.A. College of Nursing",
    tag: "B.Sc & M.Sc Nursing",
  },
  "/assets/images/institutions/llb.jpg": {
    name: "S.E.A. Law College",
    tag: "BA LL.B & LL.B",
  },
  "/assets/images/institutions/bed.jpg": {
    name: "S.E.A. College of Education",
    tag: "B.Ed Programme",
  },
};

export function isAboutUsSpecialSlug(slug: string): boolean {
  return [
    "about-us",
    "vision-mission",
    "founder",
    "board-of-management",
    "principals-message",
    "governing-council",
    "group-of-institutions",
    "chairman-message",
    "secretary-message",
    "ceo-message",
    "joint-secretary-message",
    "placement-director-message",
  ].includes(slug);
}

const GOVERNING_COUNCIL_TABLE = [
  {
    sl: 1,
    name: "Mrs. Manjula A Krishnappa",
    address: "No. 208, Devasandra Main Road, KR Puram, Bangalore – 560 036",
    background: "(M.A.)",
    designation: "Chairman",
  },
  {
    sl: 2,
    name: "Sri D. T. Srinivasa",
    address: "No. 208, Devasandra Main Road, KR Puram, Bangalore – 560 036",
    background: "B.E. (Civil) M.Tech., MBA, MA",
    designation: "Member (Secretary)",
  },
  {
    sl: 3,
    name: "Smt. Poornima K",
    address: "No. 208, Devasandra Main Road, KR Puram, Bangalore – 560 036",
    background: "M. A.",
    designation: "Member (CEO, SEAET)",
  },
  {
    sl: 4,
    name: "Smt. Anupama K",
    address: "No. 208, Devasandra Main Road, KR Puram, Bangalore – 560 036",
    background: "M. A.",
    designation: "Member (Jt. Sec & Treasurer.)",
  },
  {
    sl: 5,
    name: "Dr. Brijesh Yadav",
    address: "No. 208, Devasandra Main Road, KR Puram, Bangalore – 560 036",
    background: "MBBS.",
    designation: "Member",
  },
  {
    sl: 6,
    name: "Mr. Rohan Yadav",
    address: "No. 208, Devasandra Main Road, KR Puram, Bangalore – 560 036",
    background: "B.E",
    designation: "Member",
  },
  {
    sl: 7,
    name: "Ms. Vineesha Yadav",
    address: "No. 208, Devasandra Main Road, KR Puram, Bangalore – 560 036",
    background: "B.Com",
    designation: "Member",
  },
  {
    sl: 8,
    name: "Dr. K ViyannaRao",
    address: "Director, SEAET",
    background: "MBA., Ph.D.",
    designation: "Member",
  },
  {
    sl: 9,
    name: "Dr. Subramanya K N",
    address: "Principal, RVCE, Bangalore",
    background: "B.E. M.E. Ph.D.,",
    designation: "Member (Academician)",
  },
  {
    sl: 10,
    name: "Mr. Ravikumar",
    address: "1074, 11th Main, HAL 2nd Stage, Indira Nagar, Bangalore",
    background: "B.E.",
    designation: "Member (Industrialist)",
  },
  {
    sl: 11,
    name: "Mr. Gopal M K",
    address: "No. 208, Devasandra d, KR Puram, Bangalore",
    background: "B.A.",
    designation: "Member (Industrialist)",
  },
  {
    sl: 12,
    name: "Dr. MutheGowda T N",
    address: "Principal, S.E.A College of Arts, Commerce and Science, Bangalore",
    background: "Ph. D",
    designation: "Member (Academician)",
  },
  {
    sl: 13,
    name: "Dr. RekhaPriya M N",
    address: "Professor, Dept. of MBA, EPCET, Bangalore",
    background: "Ph. D",
    designation: "Member (Academician)",
  },
  {
    sl: 14,
    name: "The Director",
    address: "AICTE – SWRO, Palace Road, Bangalore",
    background: "-",
    designation: "Member Ex-Officio",
  },
  {
    sl: 15,
    name: "State Govt. Nominee",
    address: "DTE, Bangalore",
    background: "-",
    designation: "Member Ex-Officio",
  },
  {
    sl: 16,
    name: "Dr. Manjunatha",
    address: "Principal, New Horizon College of Engineering, Bangalore",
    background: "Ph. D",
    designation: "VTU Nominee",
  },
  {
    sl: 17,
    name: "Dr. Pradeep Kumar N S",
    address: "HoD – ECE, SEACET",
    background: "Ph. D",
    designation: "Faculty Representative",
  },
  {
    sl: 18,
    name: "Dr. Chidananda Prasad",
    address: "Placement Director, SEACET",
    background: "Ph. D",
    designation: "Faculty Representative",
  },
  {
    sl: 19,
    name: "Dr. Yogesh. G.S",
    address: "Principal, SEACET",
    background: "B.Tech., M.Tech., Ph.D.",
    designation: "Member -Secretary",
  },
];

export default function AboutUsPageView({ page }: { page: PageContent }) {
  const { slug, blocks } = page;

  // 1. SEACET Overview (/about-us)
  if (slug === "about-us") {
    const aboutSeacetParas: string[] = [];
    let campusImg = "/assets/images/clgbldg.jpg";
    const aboutTrustParas: string[] = [];
    let highlights: string[] = [];
    let section: "seacet" | "trust" | "highlights" = "seacet";

    for (const b of blocks) {
      if (b.type === "heading") {
        const lower = b.text.toLowerCase();
        if (lower.includes("trust")) section = "trust";
        else if (lower.includes("highlight")) section = "highlights";
        else section = "seacet";
      } else if (b.type === "paragraph" && b.text) {
        if (section === "seacet") aboutSeacetParas.push(cleanText(b.text));
        else if (section === "trust") aboutTrustParas.push(cleanText(b.text));
      } else if (b.type === "images" && b.items[0]?.src) {
        campusImg = b.items[0].src;
      } else if (b.type === "list") {
        highlights = b.items.map((it) => cleanText(it.text)).filter(Boolean);
      }
    }

    return (
      <div className="space-y-10">
        {/* Top Overview Split: Animated Narrative Cards + Sticky Full-Size Campus Image */}
        <MotionReveal>
          <div className="relative overflow-x-clip rounded-3xl border border-[#08387f]/20 bg-gradient-to-br from-[#f1f6fe] via-white to-[#fff5f6] p-6 shadow-sm sm:p-8">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] px-5 py-4 text-white shadow-md">
                  <div
                    className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
                    style={{
                      backgroundImage:
                        "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
                    }}
                  />
                  <div className="relative z-10 flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
                      <Building2 className="h-5 w-5" />
                    </span>
                    <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                      About SEACET
                    </h2>
                  </div>
                </div>

                <div className="space-y-3">
                  {aboutSeacetParas.map((p, idx) => {
                    const isNavy = idx % 2 === 0;
                    return (
                      <div
                        key={idx}
                        className={`flex items-start gap-3.5 rounded-2xl border p-4 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-sm ${
                          isNavy
                            ? "border-[#08387f]/18 border-l-4 border-l-[#08387f] bg-gradient-to-r from-[#eef4fc] to-white"
                            : "border-[#eb1f22]/18 border-l-4 border-l-[#eb1f22] bg-gradient-to-r from-[#fff3f4] to-white"
                        }`}
                      >
                        <span
                          className={`mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-black text-white ${
                            isNavy ? "bg-[#08387f]" : "bg-[#eb1f22]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <p className="text-[15px] leading-[1.75] text-slate-700">
                          {p}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border-2 border-white bg-white p-1.5 shadow-lg">
                  <img
                    src={campusImg}
                    alt="S.E.A. College of Engineering & Technology Campus"
                    className="h-auto w-full rounded-xl object-contain"
                  />
                  <div className="mt-1.5 flex items-center justify-between rounded-xl bg-gradient-to-r from-[#08387f] to-[#a31d21] px-4 py-2.5 text-xs font-bold text-white">
                    <span>S.E.A. College of Engineering &amp; Technology</span>
                    <span className="text-red-100">Bengaluru</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* About Trust Visual Card with Nano Banana Artwork */}
        {aboutTrustParas.length > 0 && (
          <MotionReveal>
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] px-5 py-4 text-white shadow-md sm:px-6">
                <div
                  className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
                  style={{
                    backgroundImage:
                      "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
                  }}
                />
                <div className="relative z-10 flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
                    <Landmark className="h-5 w-5" />
                  </span>
                  <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    About Trust
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-8">
                  {aboutTrustParas.map((p, idx) => {
                    const isNavy = idx % 2 === 0;
                    return (
                      <div
                        key={idx}
                        className={`flex items-start gap-3.5 rounded-2xl border p-4 shadow-2xs sm:p-5 ${
                          isNavy
                            ? "border-[#08387f]/18 border-l-4 border-l-[#08387f] bg-gradient-to-r from-[#f3f7fe] to-white"
                            : "border-[#eb1f22]/18 border-l-4 border-l-[#eb1f22] bg-gradient-to-r from-[#fff5f6] to-white"
                        }`}
                      >
                        <span
                          className={`mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white ${
                            isNavy ? "bg-[#08387f]" : "bg-[#eb1f22]"
                          }`}
                        >
                          <HeartHandshake className="h-3.5 w-3.5" />
                        </span>
                        <p className="text-[15px] leading-[1.75] text-slate-700">
                          {p}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#08387f]/20 bg-gradient-to-br from-[#eef4fc] via-white to-[#fdf2f3] p-6 shadow-sm lg:col-span-4">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#08387f]/10 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#08387f]">
                    <Sparkles className="h-3 w-3 text-[#eb1f22]" />
                    South East Asian Education Trust
                  </span>
                  <div className="my-4 flex flex-1 items-center justify-center">
                    <img
                      src="/assets/images/illustrations/campus-excellence.png"
                      alt="S.E.A. Education Trust Legacy"
                      loading="lazy"
                      className="max-h-52 w-auto object-contain"
                    />
                  </div>
                  <p className="border-t border-slate-200/80 pt-3 text-center text-xs font-extrabold uppercase tracking-wider text-[#08387f]">
                    Empowering Generations Since Inception
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>
        )}

        {/* Key Highlights Animated 2-Column Alternating Navy & Crimson Cards */}
        {highlights.length > 0 && (
          <div className="space-y-4">
            <MotionReveal>
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] px-5 py-4 text-white shadow-md sm:px-6">
                <div
                  className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
                  style={{
                    backgroundImage:
                      "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
                  }}
                />
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
                      <Award className="h-5 w-5" />
                    </span>
                    <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                      Key Highlights
                    </h2>
                  </div>
                  <span className="hidden rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-red-100 sm:inline-block">
                    {highlights.length} Institutional Strengths
                  </span>
                </div>
              </div>
            </MotionReveal>
            <StyledList
              variant="checklist"
              items={highlights.map((text) => ({ text }))}
            />
          </div>
        )}
      </div>
    );
  }

  // 2. Vision & Mission (/vision-mission)
  if (slug === "vision-mission") {
    type VMSection = { title: string; image?: string; paragraphs: string[] };
    const sections: VMSection[] = [];
    let pendingImg: string | undefined;

    for (const b of blocks) {
      if (b.type === "images" && b.items[0]?.src) {
        pendingImg = b.items[0].src;
      } else if (b.type === "heading") {
        sections.push({
          title: cleanText(b.text),
          image: pendingImg,
          paragraphs: [],
        });
        pendingImg = undefined;
      } else if (b.type === "paragraph" && b.text && sections.length > 0) {
        sections[sections.length - 1].paragraphs.push(cleanText(b.text));
      }
    }

    return <VisionMissionView sections={sections} />;
  }

  // 3. Leadership Message Pages (/founder, /principals-message, /chairman-message, /secretary-message, /ceo-message, /joint-secretary-message, /placement-director-message)
  if (
    slug === "founder" ||
    slug === "principals-message" ||
    slug === "chairman-message" ||
    slug === "secretary-message" ||
    slug === "ceo-message" ||
    slug === "joint-secretary-message" ||
    slug === "placement-director-message"
  ) {
    let portrait = "";
    let personLabel = "";
    let contactLine = "";
    const paragraphs: string[] = [];

    for (const b of blocks) {
      if (b.type === "images" && !portrait && b.items[0]?.src) {
        portrait = b.items[0].src;
      } else if (b.type === "list" && !personLabel && b.items[0]?.text) {
        personLabel = cleanText(b.items[0].text);
      } else if (b.type === "paragraph" && b.text) {
        const cleaned = cleanText(b.text);
        if (
          !contactLine &&
          paragraphs.length === 0 &&
          (cleaned.includes("@") || cleaned.includes("8095700789"))
        ) {
          contactLine = cleaned;
        } else {
          paragraphs.push(cleaned);
        }
      }
    }

    const greeting = paragraphs[0]?.toLowerCase().startsWith("greetings")
      ? paragraphs[0]
      : null;
    const bodyStart = greeting ? 1 : 0;
    const lastIdx = paragraphs.length - 1;
    const signoff =
      lastIdx > bodyStart &&
      paragraphs[lastIdx].toLowerCase().startsWith("with regards")
        ? paragraphs[lastIdx]
        : null;
    const bodyParagraphs = paragraphs.slice(
      bodyStart,
      signoff ? lastIdx : paragraphs.length
    );

    return (
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left Framed Portrait Card (Sticky while reading message) */}
        <div className="lg:sticky lg:top-28 lg:col-span-4">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#08387f] to-[#eb1f22]" />
            {portrait && (
              <div className="aspect-[4/4.3] w-full overflow-hidden bg-slate-100">
                <img
                  src={portrait}
                  alt={personLabel || page.heading}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            )}
            <div className="border-t border-slate-100 bg-white p-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf2f2] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#eb1f22]">
                <Award className="h-3 w-3" />
                <span>S.E.A.E.T. Leadership</span>
              </span>
              {personLabel && (
                <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#08387f]">
                  {personLabel}
                </h3>
              )}
              {contactLine && (
                <p className="mt-2 border-t border-slate-100 pt-2 text-xs leading-relaxed text-slate-600">
                  {contactLine}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Message Body */}
        <div className="space-y-4 lg:col-span-8">
          {greeting && (
            <div className="inline-flex items-center gap-2 rounded-full bg-[#eb1f22]/10 px-4 py-1.5 text-sm font-extrabold text-[#eb1f22]">
              <Sparkles className="h-4 w-4" />
              <span>{greeting}</span>
            </div>
          )}

          {bodyParagraphs.length > 0 &&
            (bodyParagraphs[0].startsWith("“") ||
              bodyParagraphs[0].startsWith('"')) && (
              <MotionReveal>
                <blockquote className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] p-6 text-white shadow-md">
                  <div
                    className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
                    style={{
                      backgroundImage:
                        "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
                    }}
                  />
                  <div className="relative z-10 flex items-start gap-3.5">
                    <Quote className="mt-0.5 h-6 w-6 shrink-0 text-[#ff6b6d]" />
                    <p className="text-base font-semibold italic leading-relaxed text-white">
                      {bodyParagraphs[0]}
                    </p>
                  </div>
                </blockquote>
              </MotionReveal>
            )}

          <div className="space-y-3 text-[15px] leading-[1.8] text-slate-700">
            {bodyParagraphs
              .slice(
                bodyParagraphs[0]?.startsWith("“") ||
                  bodyParagraphs[0]?.startsWith('"')
                  ? 1
                  : 0
              )
              .map((p, idx) => {
                const isNavy = idx % 2 === 0;
                return (
                  <MotionReveal key={idx} delay={Math.min(idx * 0.04, 0.2)}>
                    <p
                      className={`rounded-2xl border p-4 shadow-2xs sm:p-5 ${
                        isNavy
                          ? "border-[#08387f]/15 border-l-4 border-l-[#08387f] bg-gradient-to-r from-[#f3f7fe] to-white"
                          : "border-[#eb1f22]/15 border-l-4 border-l-[#eb1f22] bg-gradient-to-r from-[#fff5f6] to-white"
                      }`}
                    >
                      {p}
                    </p>
                  </MotionReveal>
                );
              })}
          </div>

          {signoff && (
            <MotionReveal>
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#08387f]/20 bg-gradient-to-r from-[#08387f] to-[#a31d21] px-6 py-4 text-sm font-extrabold text-white shadow-sm">
                <Award className="h-5 w-5 shrink-0 text-red-200" />
                <span>{signoff}</span>
              </div>
            </MotionReveal>
          )}
        </div>
      </div>
    );
  }

  // 4. Board of Management (/board-of-management)
  if (slug === "board-of-management") {
    const members: { name: string; image: string }[] = [];
    let pendingImg = "";

    for (const b of blocks) {
      if (b.type === "images" && b.items[0]?.src) {
        pendingImg = b.items[0].src;
      } else if (b.type === "heading") {
        members.push({ name: cleanText(b.text), image: pendingImg });
        pendingImg = "";
      }
    }

    return (
      <div className="space-y-8">
        {members.map((m, idx) => {
          const meta = BOARD_META[m.name];
          const isReversed = idx % 2 === 1;
          return (
            <div
              key={m.name}
              className="overflow-x-clip rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="h-1.5 w-full rounded-t-2xl bg-gradient-to-r from-[#08387f] to-[#eb1f22]" />
              <div className="grid grid-cols-1 items-start gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-8">
                <div
                  className={`lg:sticky lg:top-28 lg:col-span-4 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="mx-auto max-w-[320px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
                    <div className="aspect-[4/4.1] w-full overflow-hidden">
                      <img
                        src={m.image}
                        alt={m.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="border-t border-slate-100 bg-white p-4">
                      <h3 className="text-lg font-extrabold text-[#08387f]">
                        {m.name}
                      </h3>
                      {meta?.role && (
                        <p className="mt-0.5 text-xs font-bold text-[#eb1f22]">
                          {meta.role}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className={`space-y-3.5 lg:col-span-8 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="h-5 w-1.5 rounded-full bg-[#eb1f22]" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#08387f]">
                      {meta?.role || "Board of Management"}
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-[#08387f]">
                    {m.name}
                  </h3>

                  {meta?.greeting && (
                    <p className="text-sm font-bold text-[#eb1f22]">
                      {meta.greeting}
                    </p>
                  )}

                  {meta?.paragraphs.map((p, pi) => (
                    <p
                      key={pi}
                      className="text-[15px] leading-[1.75] text-slate-700"
                    >
                      {p}
                    </p>
                  ))}

                  {meta?.href && (
                    <div className="pt-2">
                      <Link
                        href={meta.href}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#08387f] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-colors hover:bg-[#eb1f22]"
                      >
                        <span>Read Full Message</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // 5. Governing Council (/governing-council)
  if (slug === "governing-council") {
    const members: { name: string; image: string }[] = [];
    let pendingImg = "";

    for (const b of blocks) {
      if (b.type === "images" && b.items[0]?.src) {
        pendingImg = b.items[0].src;
      } else if (b.type === "heading") {
        members.push({ name: cleanText(b.text), image: pendingImg });
        pendingImg = "";
      }
    }

    return (
      <div className="space-y-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m, idx) => (
            <div
              key={m.name}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#08387f]/35 hover:shadow-lg"
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-[#08387f] to-[#eb1f22]" />
              <div className="aspect-[4/4] w-full overflow-hidden bg-slate-100">
                <img
                  src={m.image}
                  alt={m.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="inline-block rounded-full bg-[#fdf2f2] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#eb1f22]">
                    Member 0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold text-[#08387f]">
                    {m.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-slate-500">
                    Governing Council &bull; S.E.A.E.T.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Complete Governing Council Members Table */}
        <MotionReveal>
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] px-5 py-4 text-white shadow-md sm:px-6">
              <div
                className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
                style={{
                  backgroundImage:
                    "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
                }}
              />
              <div className="relative z-10 flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
                  <Users className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  Governing Council Members
                </h2>
              </div>
            </div>

          <div className="overflow-x-auto rounded-2xl border border-[#08387f]/25 bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-gradient-to-r from-[#08387f] via-[#133b82] to-[#c8181b] text-white">
                <tr className="divide-x divide-white/20">
                  <th className="border-b-2 border-[#eb1f22] px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider">
                    Sl No.
                  </th>
                  <th className="border-b-2 border-[#eb1f22] px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider">
                    Name of Member
                  </th>
                  <th className="border-b-2 border-[#eb1f22] px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider">
                    Address
                  </th>
                  <th className="border-b-2 border-[#eb1f22] px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider">
                    Back Ground
                  </th>
                  <th className="border-b-2 border-[#eb1f22] px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider">
                    Office Held / Designation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {GOVERNING_COUNCIL_TABLE.map((row) => (
                  <tr
                    key={row.sl}
                    className="divide-x divide-slate-200 transition-colors even:bg-blue-50/35 hover:bg-[#fdf2f2]/60"
                  >
                    <td className="px-4 py-3 font-bold text-[#08387f]">
                      {row.sl}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {row.name}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{row.address}</td>
                    <td className="px-4 py-3 text-slate-700">
                      {row.background}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#eb1f22]">
                      {row.designation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </div>
        </MotionReveal>
      </div>
    );
  }

  // 6. Group of Institutions (/group-of-institutions)
  if (slug === "group-of-institutions") {
    const institutions = blocks
      .filter((b): b is Extract<PageBlock, { type: "image_link" }> => b.type === "image_link")
      .map((b) => {
        const meta = INSTITUTION_BY_SRC[b.src];
        const hdSrc = b.src.endsWith(".jpg")
          ? b.src.replace(".jpg", "-hd.jpg")
          : b.src;
        return {
          src: hdSrc,
          href: b.href,
          name:
            meta?.name ||
            cleanText(b.label || b.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")),
          tag: meta?.tag || "S.E.A. Group of Institutions",
        };
      });

    return (
      <div className="space-y-8">
        <MotionReveal>
          <div className="relative flex flex-col gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] p-6 text-white shadow-md sm:flex-row sm:items-center sm:justify-between">
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
              style={{
                backgroundImage:
                  "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
              }}
            />
            <div className="relative z-10 flex items-start gap-3.5 sm:items-center">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
                <Building2 className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  S.E.A. Group of Institutions
                </h2>
                <p className="mt-0.5 text-sm text-blue-100">
                  Explore our sister institutions across school, pre-university,
                  engineering, nursing, law, education, and degree programmes.
                </p>
              </div>
            </div>
            <span className="relative z-10 inline-flex w-fit shrink-0 items-center rounded-full bg-[#eb1f22] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm">
              {institutions.length} Institutions
            </span>
          </div>
        </MotionReveal>

        <div className="mx-auto grid max-w-[1140px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {institutions.map((inst) => (
            <a
              key={inst.src + inst.href}
              href={inst.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#08387f]/40 hover:shadow-xl"
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-[#08387f] to-[#eb1f22]" />
              <div className="aspect-[270/320] w-full overflow-hidden bg-slate-50">
                <img
                  src={inst.src}
                  alt={inst.name}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between border-t border-slate-100 p-4">
                <div>
                  <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#08387f]">
                    {inst.tag}
                  </span>
                  <h3 className="mt-2 text-[15px] font-extrabold leading-snug text-[#08387f] transition-colors group-hover:text-[#eb1f22]">
                    {inst.name}
                  </h3>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs font-bold text-[#eb1f22]">
                  <span>Visit Website</span>
                  <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

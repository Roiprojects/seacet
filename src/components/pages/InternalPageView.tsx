import React from "react";
import fs from "fs";
import path from "path";
import Link from "next/link";
import { ArrowRight, ChevronRight, Home } from "lucide-react";
import type { PageContent, NavigationData, NavLinkItem } from "@/types";
import navigationData from "@/data/navigation.json";
import BlockRenderer from "@/components/pages/BlockRenderer";
import AboutUsPageView from "@/components/pages/AboutUsPageView";
import PlacementOverviewView from "@/components/pages/PlacementOverviewView";
import PlacementTrainingView from "@/components/pages/PlacementTrainingView";
import PlacementStatisticsView from "@/components/pages/PlacementStatisticsView";
import NssPageView from "@/components/pages/NssPageView";
import AcademicsExtraView, {
  type AcademicsExtraEntry,
} from "@/components/pages/AcademicsExtraView";
import { HeroAnimateWrapper } from "@/components/pages/InnerPagePrimitives";
import academicsExtraRaw from "@/data/academics-extra.json";

const academicsExtraMap = academicsExtraRaw as Record<string, AcademicsExtraEntry>;

const ABOUT_US_SPECIAL_SLUGS = new Set([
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
]);

const nav = navigationData as NavigationData;

function flattenLeaves(items: NavLinkItem[]): NavLinkItem[] {
  const out: NavLinkItem[] = [];
  for (const it of items) {
    if (it.href && it.href !== "#") out.push(it);
    if (it.children) out.push(...flattenLeaves(it.children));
  }
  return out;
}

function findSectionGroup(slug: string): { title: string; links: NavLinkItem[] } | null {
  const target = "/" + slug;
  for (const top of nav.mainNav) {
    if (!top.children?.length) continue;
    const leaves = flattenLeaves(top.children);
    if (leaves.some((l) => l.href === target)) {
      return { title: top.label, links: leaves.slice(0, 18) };
    }
  }
  return null;
}

const SLUG_HEADING_FALLBACK: Record<string, string> = {
  "chairman-message": "Chairperson's Message",
  "secretary-message": "Secretary's Message",
  "ceo-message": "CEO's Message",
  "joint-secretary-message": "Joint Secretary's Message",
  "principals-message": "Principal's Message",
  "placement-director-message": "Placement Director's Message",
  "about-us": "About SEACET",
};

function resolvePageHeading(page: PageContent): string {
  const generic = "S.E.A - College of Engineering & Technology";
  if (page.heading && page.heading !== generic) {
    return page.heading;
  }
  if (SLUG_HEADING_FALLBACK[page.slug]) {
    return SLUG_HEADING_FALLBACK[page.slug];
  }
  const target = "/" + page.slug;
  for (const top of nav.mainNav) {
    if (!top.children?.length) continue;
    const match = flattenLeaves(top.children).find((l) => l.href === target);
    if (match?.label) return match.label;
  }
  return page.heading;
}

export default function InternalPageView({ page }: { page: PageContent }) {
  const section =
    findSectionGroup(page.slug) ||
    ([
      "chairman-message",
      "secretary-message",
      "ceo-message",
      "joint-secretary-message",
    ].includes(page.slug)
      ? findSectionGroup("board-of-management")
      : null);
  const displayHeading = resolvePageHeading(page);
  const useAboutUsLayout = ABOUT_US_SPECIAL_SLUGS.has(page.slug);

  // Check local PDF/DOC references so missing files stay on-page cleanly instead of 404ing.
  // Note: On Vercel, public/assets/mandatory-documents is excluded via .vercelignore and served
  // via next.config.ts rewrite, so skip local fs.existsSync for mandatory-documents when omitted.
  const hasMandatoryDocsDir = fs.existsSync(
    path.join(process.cwd(), "public", "assets", "mandatory-documents")
  );
  const KNOWN_MISSING_MANDATORY_DOCS = new Set([
    "/assets/mandatory-documents/mech/Mech- syllabus-2022-scheme.pdf",
    "/assets/mandatory-documents/S.E.A-CROWN-FLYER.pdf",
    "/assets/mandatory-documents/Seminar-Report-BIM-The-Revolutionizing-MEP-Engineering-12-01-2024.pdf",
    "/assets/mandatory-documents/Nuances-of-writing-research-article .pdf",
    "/assets/mandatory-documents/Report on swachh S.E.A. .........pdf",
  ]);
  const missingDocsSet = new Set<string>();
  const checkDocHref = (href?: string) => {
    if (!href || !href.startsWith("/assets/")) return;
    if (!/\.(pdf|doc|docx)$/i.test(href)) return;
    const cleanHref = href.split("?")[0].split("#")[0];
    if (
      !hasMandatoryDocsDir &&
      cleanHref.startsWith("/assets/mandatory-documents/")
    ) {
      if (KNOWN_MISSING_MANDATORY_DOCS.has(cleanHref)) {
        missingDocsSet.add(href);
      }
      return;
    }
    const cleanRel = decodeURIComponent(cleanHref).replace(/^\/+/, "");
    const absPath = path.join(process.cwd(), "public", cleanRel);
    if (!fs.existsSync(absPath)) {
      missingDocsSet.add(href);
    }
  };
  for (const b of page.blocks) {
    if (b.type === "link") checkDocHref(b.href);
    else if (b.type === "paragraph") b.links?.forEach((l) => checkDocHref(l.href));
    else if (b.type === "list") b.items.forEach((it) => it.links?.forEach((l) => checkDocHref(l.href)));
    else if (b.type === "table") {
      b.rows.forEach((r) => r.forEach((c) => c.links?.forEach((l) => checkDocHref(l.href))));
    } else if (b.type === "course_academic_tabs") {
      b.tabs.forEach((t) => t.syllabusRows?.forEach((r) => checkDocHref(r.href)));
    }
  }
  const missingDocs = Array.from(missingDocsSet);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#e8effa] via-[#f4f7fc] to-[#fdf2f3]">
      {/* Subtle Background Ambient Decorative Canvas (Breaks any empty white look) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(#08387f 0.7px, transparent 0.7px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Page Hero Banner (Clears Fixed Header, Nano Banana Mesh Backdrop + Animated Content) */}
      <section className="relative z-10 overflow-hidden bg-gradient-to-r from-[#061326] via-[#082556] to-[#08387f] pt-28 pb-12 text-white sm:pt-32 sm:pb-14">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-35 mix-blend-screen"
          style={{
            backgroundImage:
              "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.12]"
          style={{
            backgroundImage:
              "url('/assets/images/campus/seacet-campus-building.jpg')",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061326]/92 via-[#082556]/80 to-[#08387f]/70" />
        <img
          src="/assets/images/illustrations/academic-crest-motif.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-8 bottom-2 hidden h-44 w-44 object-contain opacity-[0.10] lg:block"
        />
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#eb1f22]/25 blur-3xl" />

        {/* Large Editorial Page-Name Background Overlay Watermark (Centered in Banner) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] mx-auto flex max-w-[1380px] select-none items-center justify-center overflow-hidden px-4 pt-12 sm:px-6"
        >
          <span
            className={`max-w-full whitespace-nowrap font-black uppercase leading-none tracking-tight ${
              displayHeading.length > 26
                ? "text-[26px] sm:text-[42px] lg:text-[54px]"
                : displayHeading.length > 16
                ? "text-[34px] sm:text-[54px] lg:text-[68px]"
                : "text-[44px] sm:text-[72px] lg:text-[92px]"
            }`}
            style={{
              color: "rgba(255, 255, 255, 0.045)",
              WebkitTextStroke: "1px rgba(255, 255, 255, 0.10)",
            }}
          >
            {displayHeading}
          </span>
        </div>

        <HeroAnimateWrapper className="relative z-10 mx-auto flex max-w-[1380px] flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            {/* Breadcrumbs */}
            <nav
              aria-label="Breadcrumb"
              className="mb-4 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs text-slate-200 backdrop-blur-sm"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1 font-medium transition-colors hover:text-white"
              >
                <Home className="h-3.5 w-3.5 text-[#ff6b6d]" />
                <span>Home</span>
              </Link>
              {section && (
                <>
                  <ChevronRight className="h-3.5 w-3.5 text-white/40" />
                  <span className="text-slate-200">{section.title}</span>
                </>
              )}
              <ChevronRight className="h-3.5 w-3.5 text-white/40" />
              <span className="font-semibold text-white">{displayHeading}</span>
            </nav>

            <h1 className="max-w-3xl text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[40px] lg:leading-tight">
              {displayHeading}
            </h1>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-1 w-16 rounded-full bg-[#eb1f22]" />
              <span className="h-1 w-5 rounded-full bg-white/45" />
            </div>
          </div>

          {/* Right-Side Institutional Accreditation & Codes Pill */}
          <div className="hidden shrink-0 items-center gap-4 rounded-2xl border border-white/20 bg-white/12 px-5 py-3.5 shadow-lg backdrop-blur-md lg:flex">
            <div className="text-right">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#ff6b6d]">
                NAAC B++ &bull; VTU Affiliated
              </p>
              <p className="mt-0.5 text-xs font-semibold text-blue-100">
                CET Code: E153 &bull; COMED-K: E109
              </p>
            </div>
            <Link
              href="/admission-enquiry"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#eb1f22] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-white hover:text-[#08387f]"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </HeroAnimateWrapper>

        {/* Bottom Red Accent Line */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#08387f] via-[#eb1f22] to-[#08387f]" />
      </section>

      {/* Full-Width Centered Main Content (Frosted Depth over Brand-Tinted Backdrop) */}
      <section className="relative z-10 py-10 lg:py-14">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6">
          <div className="overflow-x-clip rounded-3xl border border-[#08387f]/15 bg-white/85 shadow-[0_20px_50px_-12px_rgba(8,56,127,0.14)] backdrop-blur-md">
            <div className="h-2 w-full bg-gradient-to-r from-[#061326] via-[#08387f] to-[#eb1f22]" />
            <div className="p-5 sm:p-8 lg:p-10">
              {page.slug === "placement-overview" ? (
                <PlacementOverviewView />
              ) : page.slug === "placement-statistics" ? (
                <PlacementStatisticsView
                  pdfMissing={missingDocsSet.has(
                    "/assets/mandatory-documents/PLACEMENT-STATISTICS-2023.pdf"
                  )}
                />
              ) : page.slug === "nss" ? (
                <NssPageView />
              ) : page.slug === "placement-training" ? (
                <PlacementTrainingView
                  blocks={page.blocks}
                  missingDocs={missingDocs}
                />
              ) : useAboutUsLayout ? (
                <AboutUsPageView page={page} />
              ) : academicsExtraMap[page.slug] ? (
                <AcademicsExtraView
                  blocks={page.blocks}
                  missingDocs={missingDocs}
                  extra={academicsExtraMap[page.slug]}
                />
              ) : page.blocks.length > 0 ? (
                <BlockRenderer
                  blocks={page.blocks}
                  missingDocs={missingDocs}
                  disableAutoAccordion={page.slug === "library"}
                />
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm leading-relaxed text-slate-600 sm:p-8">
                  <p>
                    This page ({page.originalUrl}) had no additional body text
                    on the original source website. Use the navigation menu
                    or contact{" "}
                    <a
                      href="mailto:seaeduinfo@seaedu.ac.in"
                      className="font-semibold text-[#08387f] underline hover:text-[#eb1f22]"
                    >
                      seaeduinfo@seaedu.ac.in
                    </a>{" "}
                    for assistance.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Download,
  Eye,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  Send,
  CheckCircle2,
  ZoomIn,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Compass,
} from "lucide-react";
import type { PageBlock, ImageItem, InlineLink, FormField } from "@/types";
import PdfViewerModal from "@/components/documents/PdfViewerModal";
import CourseAcademicTabsSection from "@/components/pages/CourseAcademicTabsSection";
import {
  EditorialAccordion,
  HighlightNotice,
  MotionReveal,
  OutcomeCardGrid,
  StyledList,
  getTopicIcon,
  type ListVariant,
} from "@/components/pages/InnerPagePrimitives";

function InlineLinkBadge({
  link,
  isMissing,
}: {
  link: InlineLink;
  isMissing?: boolean;
  onPreviewPdf?: (url: string, title: string) => void;
}) {
  const isPlaceholderHref =
    !link.href || link.href.trim() === "#" || link.href.trim() === "";
  const isActionButtonLabel =
    /^(download|view|view pdf|click here|read more)$/i.test(
      (link.label || "").trim()
    );

  if (
    isPlaceholderHref &&
    (link.isPdf || isActionButtonLabel)
  ) {
    return (
      <a
        href="#"
        className="my-0.5 inline-flex items-center gap-1.5 rounded-lg bg-[#eb1f22] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#08387f]"
      >
        <Eye className="h-3.5 w-3.5" />
        <span>{link.label || "Download"}</span>
      </a>
    );
  }

  if (
    !isPlaceholderHref &&
    (link.isPdf || link.href.toLowerCase().endsWith(".pdf")) &&
    isMissing
  ) {
    return (
      <a
        href="#"
        className="my-0.5 inline-flex items-center gap-1.5 rounded-lg bg-[#eb1f22] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#08387f]"
      >
        <Eye className="h-3.5 w-3.5" />
        <span>{link.label || "Download"}</span>
      </a>
    );
  }

  if (isPlaceholderHref) {
    return (
      <a
        href="#"
        className="inline-flex items-center gap-1.5 font-bold text-[#08387f] transition-colors hover:text-[#eb1f22]"
      >
        <span>{link.label}</span>
        <ChevronRight className="h-3.5 w-3.5 text-[#eb1f22]" />
      </a>
    );
  }

  if (
    link.isPdf ||
    link.href.toLowerCase().endsWith(".pdf") ||
    isActionButtonLabel
  ) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="my-0.5 inline-flex items-center gap-1.5 rounded-lg bg-[#eb1f22] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#08387f]"
      >
        <Eye className="h-3.5 w-3.5" />
        <span>{link.label || "View PDF"}</span>
      </a>
    );
  }
  if (
    link.external ||
    link.href.startsWith("http") ||
    link.href.startsWith("mailto:") ||
    link.href.startsWith("tel:")
  ) {
    return (
      <a
        href={link.href}
        target={link.href.startsWith("http") ? "_blank" : undefined}
        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="inline-flex items-center gap-1 font-semibold text-[#08387f] underline underline-offset-2 transition-colors hover:text-[#eb1f22]"
      >
        <span>{link.label}</span>
        {link.href.startsWith("http") && <ExternalLink className="h-3 w-3" />}
      </a>
    );
  }
  return (
    <Link
      href={link.href}
      className="inline-flex items-center gap-1.5 font-bold text-[#08387f] transition-colors hover:text-[#eb1f22]"
    >
      <span>{link.label}</span>
      <ChevronRight className="h-3.5 w-3.5 text-[#eb1f22]" />
    </Link>
  );
}

function formatFieldLabel(f: FormField, idx: number): string {
  const raw =
    f.placeholder ||
    (f.tag === "select" && f.options[0]) ||
    f.name ||
    `Field ${idx + 1}`;
  return raw.replace(/^enter\s+your\s+/i, "").replace(/\s+here$/i, "").trim();
}

function DynamicFormBlock({ id, fields }: { id: string; fields: FormField[] }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{
    loading: boolean;
    msg: string | null;
    ok: boolean;
  }>({
    loading: false,
    msg: null,
    ok: false,
  });

  const isGrievance =
    !id.includes("pagecontact") && !id.includes("quote") && id.toLowerCase().includes("grievance");
  const formHeading = isGrievance
    ? "Official Grievance Submission"
    : id.includes("pagecontact")
    ? "Send Us a Message"
    : "Admissions & Programme Enquiry";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus({ loading: true, msg: null, ok: false });
    try {
      const action = id.includes("pagecontact")
        ? "pagecontact"
        : id.includes("quote")
        ? "quote"
        : "grievance";
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, ...values }),
      });
      const data = await res.json();
      setStatus({ loading: false, msg: data.msg, ok: data.status === 1 });
      if (data.status === 1) setValues({});
    } catch {
      setStatus({
        loading: false,
        msg: "Unable to submit form. Please call +91 7353945999.",
        ok: false,
      });
    }
  }

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Official Admissions & Campus Desk Panel */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#061326] via-[#082556] to-[#08387f] p-7 text-white sm:p-8 lg:col-span-4">
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#eb1f22]/20 blur-2xl" />

          <div className="relative z-10 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#ff6b6d]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Official SEACET Desk</span>
            </span>

            <h3 className="text-xl font-extrabold leading-snug text-white sm:text-2xl">
              S.E.A. College of Engineering &amp; Technology
            </h3>
            <p className="text-xs leading-relaxed text-blue-100/85 sm:text-sm">
              Approved by AICTE &bull; Affiliated to VTU, Belagavi &bull; NAAC B++ Accredited
            </p>

            <div className="space-y-3.5 border-t border-white/15 pt-4 text-xs text-blue-100">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6b6d]" />
                <span>
                  Ekta Nagar, Basavanapura, Virgo Nagar Post, K.R. Puram,
                  Bengaluru &ndash; 560049
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#ff6b6d]" />
                <span>+91 7353945999 / 080 25613418</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#ff6b6d]" />
                <span>admissions@seaedu.ac.in</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-6 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-xs backdrop-blur-sm">
            <p className="font-extrabold uppercase tracking-wider text-[#ff6b6d]">
              Admissions 2026&ndash;27
            </p>
            <p className="mt-0.5 font-semibold text-white">
              CET Code: E153 &bull; COMED-K: E109
            </p>
          </div>
        </div>

        {/* Right Clean Official Form */}
        <div className="bg-white p-6 sm:p-8 lg:col-span-8 lg:p-10">
          <div className="mb-6 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="h-5 w-1.5 rounded-full bg-[#eb1f22]" />
              <h3 className="text-xl font-extrabold text-[#08387f] sm:text-2xl">
                {formHeading}
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Please complete the official form below. Fields marked with{" "}
              <span className="font-bold text-[#eb1f22]">*</span> are required.
            </p>
          </div>

          {status.ok && status.msg ? (
            <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm font-medium text-emerald-800">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <span>{status.msg}</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              {fields
                .filter(
                  (f) =>
                    f.type !== "submit" &&
                    f.type !== "button" &&
                    f.type !== "hidden"
                )
                .map((f, idx) => {
                  const key = f.name || `field_${idx}`;
                  const label = formatFieldLabel(f, idx);
                  const isFull = f.tag === "textarea" || fields.length <= 4;

                  if (f.tag === "textarea") {
                    return (
                      <div key={key} className="sm:col-span-2">
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#08387f]">
                          {label}
                          {f.required && (
                            <span className="ml-1 text-[#eb1f22]">*</span>
                          )}
                        </label>
                        <textarea
                          rows={4}
                          required={f.required}
                          placeholder={f.placeholder || "Enter your message..."}
                          value={values[key] || ""}
                          onChange={(e) =>
                            setValues({ ...values, [key]: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 transition-all focus:border-[#08387f] focus:bg-white focus:ring-2 focus:ring-[#08387f]/10 focus:outline-none"
                        />
                      </div>
                    );
                  }

                  if (f.tag === "select") {
                    return (
                      <div key={key} className={isFull ? "sm:col-span-2" : ""}>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#08387f]">
                          {label}
                          {f.required && (
                            <span className="ml-1 text-[#eb1f22]">*</span>
                          )}
                        </label>
                        <select
                          required={f.required}
                          value={values[key] || ""}
                          onChange={(e) =>
                            setValues({ ...values, [key]: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 transition-all focus:border-[#08387f] focus:bg-white focus:ring-2 focus:ring-[#08387f]/10 focus:outline-none"
                        >
                          {f.options.map((opt, oi) => (
                            <option key={oi} value={oi === 0 ? "" : opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  }

                  return (
                    <div key={key} className={isFull ? "sm:col-span-2" : ""}>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#08387f]">
                        {label}
                        {f.required && (
                          <span className="ml-1 text-[#eb1f22]">*</span>
                        )}
                      </label>
                      <input
                        type={f.type || "text"}
                        required={f.required}
                        placeholder={f.placeholder || f.name}
                        value={values[key] || ""}
                        onChange={(e) =>
                          setValues({ ...values, [key]: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 transition-all focus:border-[#08387f] focus:bg-white focus:ring-2 focus:ring-[#08387f]/10 focus:outline-none"
                      />
                    </div>
                  );
                })}

              <div className="border-t border-slate-100 pt-3 sm:col-span-2">
                {status.msg && !status.ok && (
                  <p className="mb-3 text-xs font-semibold text-[#eb1f22]">
                    {status.msg}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status.loading}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#08387f] px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[#eb1f22] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{status.loading ? "Submitting..." : "Submit Application"}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

type PairedFeatureGroup = {
  type: "paired_feature";
  image: ImageItem;
  heading: string;
  body: PageBlock[];
};

type OverviewSplitGroup = {
  type: "overview_split";
  heading: string;
  body: PageBlock[];
  images: ImageItem[];
};

type PairedFeatureRowGroup = {
  type: "paired_feature_row";
  items: PairedFeatureGroup[];
};

type PairedFeatureGridGroup = {
  type: "paired_feature_grid_3";
  items: PairedFeatureGroup[];
};

type GalleryGridGroup = {
  type: "gallery_grid_4";
  items: ImageItem[];
};

type TitledImageRowGroup = {
  type: "titled_image_row";
  items: Array<{ title: string; image: ImageItem }>;
};

type AccordionSectionBlock = {
  title: string;
  body: PageBlock[];
};

type AccordionGroup = {
  type: "accordion_group";
  sections: AccordionSectionBlock[];
};

type OutcomeCardGridGroup = {
  type: "outcome_card_grid";
  items: Array<{
    title: string;
    body: PageBlock[];
  }>;
};

type EditorialBandGroup = {
  type: "editorial_band";
  paragraphs: Array<Extract<PageBlock, { type: "paragraph" }>>;
  tone: "navy" | "red";
  headingCtx: string;
};

type RenderItem =
  | PageBlock
  | PairedFeatureGroup
  | PairedFeatureRowGroup
  | PairedFeatureGridGroup
  | GalleryGridGroup
  | TitledImageRowGroup
  | AccordionGroup
  | OverviewSplitGroup
  | OutcomeCardGridGroup
  | EditorialBandGroup;

function inferListVariant(
  headingContext: string,
  items: { text: string; links?: InlineLink[] }[],
  ordered?: boolean
): ListVariant {
  if (ordered) return "steps";
  const h = headingContext.toLowerCase();
  const hasPdfOrLink = items.some((it) => it.links && it.links.length > 0);
  if (hasPdfOrLink && items.every((it) => it.links && it.links.length > 0)) {
    return "resources";
  }
  if (/restrict|prohibit|rule|regulat|anti-ragging|grievance|warning|do not/i.test(h)) {
    return "notice";
  }
  if (
    /step|procedure|process|how to|issue|guideline|mission|admission/i.test(h) ||
    items.every((it) => /^(m\d+|step\s*\d+|\d+[.)])/i.test(it.text.trim()))
  ) {
    return "steps";
  }
  if (
    items.length >= 4 ||
    /skill|highlight|facilit|benefit|feature|objective|outcome|eligibility|collection|program/i.test(
      h
    )
  ) {
    return "checklist";
  }
  return "editorial";
}

function isSpecialHighlightParagraph(text: string): "info" | "highlight" | null {
  const t = text.trim();
  if (/^(note|important|for admissions|contact|helpline|attention)\b/i.test(t)) {
    return "highlight";
  }
  if (t.length >= 25 && t.length <= 240 && /^[“"].+[”"]$/.test(t)) {
    return "info";
  }
  return null;
}

function isViewOnlyListBlock(b: PageBlock | undefined): boolean {
  if (!b || b.type !== "list") return false;
  return (
    b.items.length === 1 &&
    !b.items[0].text.trim() &&
    b.items[0].links?.length === 1 &&
    b.items[0].links[0].label.trim().toLowerCase() === "view"
  );
}

function isVisionMissionFeature(item: PairedFeatureGroup): boolean {
  return (
    item.image.src.includes("/icons/") ||
    /vision|mission|core values/i.test(item.heading)
  );
}

function groupBlocksForAlignment(
  blocks: PageBlock[],
  disableAutoAccordion = false
): RenderItem[] {
  const out: RenderItem[] = [];
  let i = 0;

  // Pattern A: Opening heading + intro content (paragraphs, subheadings, lists) + nearby photo -> 2-column split (text left, sticky image right)
  if (blocks[0]?.type === "heading") {
    let imgIdx = -1;
    for (let k = 1; k < Math.min(blocks.length, 14); k++) {
      const blk = blocks[k];
      if (
        blk.type === "images" &&
        blk.items.length >= 1 &&
        blk.items.length <= 2 &&
        !blk.items[0].src.includes("/icons/")
      ) {
        imgIdx = k;
        break;
      }
      if (blk.type === "table" || blk.type === "form" || blk.type === "iframe") {
        break;
      }
    }

    if (imgIdx > 0) {
      const slice = blocks.slice(1, imgIdx);
      const allIntroCompatible = slice.every(
        (b) =>
          b.type === "paragraph" ||
          b.type === "list" ||
          (b.type === "heading" && b.level >= 3)
      );
      if (slice.length > 0 && allIntroCompatible) {
        out.push({
          type: "overview_split",
          heading: blocks[0].text,
          body: slice,
          images: (blocks[imgIdx] as Extract<PageBlock, { type: "images" }>).items,
        });
        i = imgIdx + 1;
      }
    }
  }

  while (i < blocks.length) {
    const curr = blocks[i];
    const next = blocks[i + 1];

    // Pattern B: Single image + heading/paragraphs/lists/links -> clean 2-column feature card (image left, text right)
    if (
      curr.type === "images" &&
      curr.items.length === 1 &&
      next &&
      !isViewOnlyListBlock(next) &&
      (next.type === "heading" ||
        next.type === "paragraph" ||
        next.type === "list")
    ) {
      const headingText = next.type === "heading" ? next.text : "";
      const isVisionMissionPair =
        curr.items[0].src.includes("/icons/") ||
        /vision|mission|core values|objectives/i.test(headingText);
      const body: PageBlock[] = [];
      let j = next.type === "heading" ? i + 2 : i + 1;
      while (
        j < blocks.length &&
        !isViewOnlyListBlock(blocks[j]) &&
        (blocks[j].type === "paragraph" ||
          blocks[j].type === "list" ||
          blocks[j].type === "link" ||
          (!isVisionMissionPair &&
            blocks[j].type === "heading" &&
            (blocks[j] as Extract<PageBlock, { type: "heading" }>).level >= 3 &&
            !/program.*outcome|program.*educational|program.*specific|\b(po|peo|pso)s?\b|quick\s*links|related|downloads|resources/i.test(
              (blocks[j] as Extract<PageBlock, { type: "heading" }>).text
            )))
      ) {
        body.push(blocks[j]);
        j++;
      }

      if (body.length > 0) {
        out.push({
          type: "paired_feature",
          image: curr.items[0],
          heading: headingText,
          body,
        });
        i = j;
        continue;
      }
    }

    // Pattern C: Tab-label list + matching images block -> single-row cards with title above & image below
    if (
      curr.type === "list" &&
      next?.type === "images" &&
      curr.items.length >= 2 &&
      curr.items.length <= 4 &&
      curr.items.length === next.items.length &&
      curr.items.every((it) => Boolean(it.text && it.text.trim()))
    ) {
      out.push({
        type: "titled_image_row",
        items: curr.items.map((it, idx) => ({
          title: it.text.trim(),
          image: next.items[idx],
        })),
      });
      i += 2;
      continue;
    }

    out.push(curr);
    i++;
  }

  // Group consecutive Vision/Mission paired_feature items side by side (2 columns)
  // AND group 3+ consecutive non-icon paired_feature items (e.g. News & Events) into a 3x3 card grid
  const midOut: RenderItem[] = [];
  let idx = 0;
  while (idx < out.length) {
    const item = out[idx];
    const nextItem = out[idx + 1];
    if (
      item.type === "paired_feature" &&
      nextItem?.type === "paired_feature" &&
      isVisionMissionFeature(item) &&
      isVisionMissionFeature(nextItem)
    ) {
      midOut.push({
        type: "paired_feature_row",
        items: [item, nextItem],
      });
      idx += 2;
      continue;
    }

    const isNewsCardFeature = (f: PairedFeatureGroup) =>
      !isVisionMissionFeature(f) &&
      f.body.some(
        (b) =>
          (b.type === "paragraph" &&
            (/by\s+admin|read\s+more/i.test(b.text || "") ||
              (b.links || []).some((l) => /read\s+more/i.test(l.label)))) ||
          (b.type === "link" && /read\s+more/i.test(b.label))
      );

    if (item.type === "paired_feature" && isNewsCardFeature(item)) {
      const run: PairedFeatureGroup[] = [item];
      let scan = idx + 1;
      while (scan < out.length) {
        const cand = out[scan];
        if (cand.type === "paired_feature" && isNewsCardFeature(cand)) {
          run.push(cand);
          scan++;
          continue;
        }
        break;
      }
      if (run.length >= 3) {
        midOut.push({
          type: "paired_feature_grid_3",
          items: run,
        });
        idx = scan;
        continue;
      }
    }

    midOut.push(item);
    idx++;
  }

  // Clean duplicate consecutive identical headings (e.g., H3 followed immediately by H5 with same text)
  const dedupedBlocks: PageBlock[] = [];
  for (let idx = 0; idx < blocks.length; idx++) {
    const cur = blocks[idx];
    const prev = dedupedBlocks[dedupedBlocks.length - 1];
    if (
      cur.type === "heading" &&
      prev?.type === "heading" &&
      cur.text.trim().toLowerCase() === prev.text.trim().toLowerCase()
    ) {
      continue;
    }
    dedupedBlocks.push(cur);
  }
  blocks = dedupedBlocks;

  // Group runs of 3+ consecutive gallery images (skipping "View" list links) into a 4x4 card grid
  const galleryOut: RenderItem[] = [];
  let gIdx = 0;
  while (gIdx < midOut.length) {
    const cur = midOut[gIdx];
    if (cur.type === "images" && cur.items.length === 1) {
      const collected: ImageItem[] = [...cur.items];
      let scan = gIdx + 1;
      while (scan < midOut.length) {
        const maybe = midOut[scan];
        if (isViewOnlyListBlock(maybe as PageBlock)) {
          scan++;
          continue;
        }
        if (maybe.type === "images") {
          collected.push(...maybe.items);
          scan++;
          continue;
        }
        break;
      }
      if (collected.length >= 3) {
        galleryOut.push({
          type: "gallery_grid_4",
          items: collected,
        });
        gIdx = scan;
        continue;
      }
    }
    galleryOut.push(cur);
    gIdx++;
  }

  // Group 2+ consecutive H5/H6 + body runs OR structured/point-based paragraph runs (POs, PEOs, PSOs, COs, Duties)
  // into animated Icon Card Grids, and upgrade narrative paragraphs into visual illustrated bands.
  void disableAutoAccordion;
  const enriched: RenderItem[] = [];
  let eIdx = 0;
  let bandToggle = 0;
  let activeHeadingCtx = "";

  const splitPrefixedPoint = (
    rawText: string
  ): { title: string; desc: string } | null => {
    const t = rawText.trim();
    // Match explicit academic codes like "PEO1:", "PSO : 1 ...", "CO1:", "Mission 1:", "PO-1:"
    const codeMatch = t.match(
      /^((?:Mission|Vision|PEO|PSO|PO|CO|Step|Point|Module|Unit|Rule|Feature)\s*[-:]?\s*\d+)\s*[:.\-–]?\s+([\s\S]+)$/i
    );
    if (codeMatch) {
      return {
        title: codeMatch[1].replace(/\s*[-:]\s*/g, " ").replace(/\s+/g, " ").trim(),
        desc: codeMatch[2].trim(),
      };
    }
    // Match numbered point like "1. Apply..."
    const numMatch = t.match(/^(\d{1,2})\s*[.)]\s+([\s\S]+)$/);
    if (numMatch) {
      return {
        title: `Point ${numMatch[1].padStart(2, "0")}`,
        desc: numMatch[2].trim(),
      };
    }
    // Match short colon-prefixed label like "Engineering Knowledge: Apply..."
    const colonMatch = t.match(/^([A-Za-z][A-Za-z0-9\s/&()'-]{2,42}):\s+([\s\S]{15,})$/);
    if (colonMatch) {
      return {
        title: colonMatch[1].trim(),
        desc: colonMatch[2].trim(),
      };
    }
    return null;
  };

  const derivePointTitle = (ctx: string, idx: number, text: string): string => {
    const num = String(idx + 1).padStart(2, "0");
    if (/\bpeo\b|program.*education/i.test(ctx)) return `PEO ${num}`;
    if (/\bpso\b|program.*specific/i.test(ctx)) return `PSO ${num}`;
    if (/\bco\b|\bcos\b|course\s+outcome/i.test(ctx)) return `CO ${num}`;
    if (/\bpo\b|\bpos\b|program.*outcome/i.test(ctx)) return `PO ${num}`;
    if (/mission/i.test(ctx)) return `Mission ${num}`;
    if (/duty|duties|responsibilit|function/i.test(ctx)) return `Responsibility ${num}`;
    if (/eligib/i.test(ctx)) return `Criteria ${num}`;
    if (/rule|regulat|anti-ragging/i.test(ctx)) return `Guideline ${num}`;
    const firstWords = text
      .replace(/^[^a-zA-Z0-9]+/, "")
      .split(/\s+/)
      .slice(0, 3)
      .join(" ")
      .replace(/[,:;.]$/, "");
    return firstWords.length >= 4 ? `${firstWords}…` : `Highlight ${num}`;
  };

  while (eIdx < galleryOut.length) {
    const cur = galleryOut[eIdx];
    if (cur.type === "heading") {
      activeHeadingCtx = cur.text;
    }

    // Group H5/H6 + paragraph/list pairs
    if (cur.type === "heading" && cur.level >= 5) {
      const cardRun: Array<{ title: string; body: PageBlock[] }> = [];
      let scan = eIdx;
      while (scan < galleryOut.length) {
        const hItem = galleryOut[scan];
        if (hItem.type !== "heading" || hItem.level < 5) break;
        const body: PageBlock[] = [];
        let bScan = scan + 1;
        while (
          bScan < galleryOut.length &&
          (galleryOut[bScan].type === "paragraph" ||
            galleryOut[bScan].type === "list")
        ) {
          body.push(galleryOut[bScan] as PageBlock);
          bScan++;
        }
        if (body.length === 0) break;
        cardRun.push({ title: hItem.text, body });
        scan = bScan;
      }

      if (cardRun.length >= 2) {
        enriched.push({ type: "outcome_card_grid", items: cardRun });
        eIdx = scan;
        continue;
      }
    }

    // Group standalone regular paragraphs
    if (
      cur.type === "paragraph" &&
      !cur.links?.length &&
      !(cur.text && isSpecialHighlightParagraph(cur.text))
    ) {
      const pRun: Array<Extract<PageBlock, { type: "paragraph" }>> = [cur];
      let pScan = eIdx + 1;
      while (pScan < galleryOut.length) {
        const cand = galleryOut[pScan];
        if (
          cand.type === "paragraph" &&
          !cand.links?.length &&
          !(cand.text && isSpecialHighlightParagraph(cand.text))
        ) {
          pRun.push(cand);
          pScan++;
          continue;
        }
        break;
      }

      // Detect whether pRun is structured/point items (PEOs, PSOs, POs, COs, Duties, Short Points)
      const parsed = pRun.map((p) => splitPrefixedPoint(p.text || ""));
      const prefixedCount = parsed.filter(Boolean).length;
      const avgLen =
        pRun.reduce((sum, p) => sum + (p.text?.length || 0), 0) / pRun.length;
      const isPointContext =
        /outcome|objective|\bpo\b|\bpeo\b|\bpso\b|\bco\b|\bcos\b|duty|duties|function|committee|responsibilit|eligib|highlight|feature|facility|rule|guideline|mission|vision|benefit|scope|skill/i.test(
          activeHeadingCtx
        );

      const convertToCards =
        (pRun.length >= 2 && prefixedCount >= Math.ceil(pRun.length * 0.6)) ||
        (pRun.length >= 3 && isPointContext && avgLen <= 280) ||
        (pRun.length >= 4 && avgLen <= 200 && pRun.every((p) => (p.text?.length || 0) <= 300));

      if (convertToCards) {
        enriched.push({
          type: "outcome_card_grid",
          items: pRun.map((p, pi) => {
            const match = parsed[pi];
            return {
              title: match
                ? match.title
                : derivePointTitle(activeHeadingCtx, pi, p.text || ""),
              body: [
                {
                  type: "paragraph",
                  text: match ? match.desc : p.text,
                  links: p.links || [],
                },
              ],
            };
          }),
        });
        eIdx = pScan;
        continue;
      }

      enriched.push({
        type: "editorial_band",
        paragraphs: pRun,
        tone: bandToggle % 2 === 0 ? "navy" : "red",
        headingCtx: activeHeadingCtx,
      });
      bandToggle++;
      eIdx = pScan;
      continue;
    }

    enriched.push(cur);
    eIdx++;
  }

  return enriched;
}

export default function BlockRenderer({
  blocks,
  missingDocs = [],
  disableAutoAccordion = false,
}: {
  blocks: PageBlock[];
  missingDocs?: string[];
  disableAutoAccordion?: boolean;
}) {
  const missingSet = new Set(missingDocs);
  const [pdfModal, setPdfModal] = useState<{
    url: string;
    title: string;
  } | null>(null);
  const [lightbox, setLightbox] = useState<{
    items: ImageItem[];
    index: number;
  } | null>(null);

  const renderItems = groupBlocksForAlignment(blocks, disableAutoAccordion);
  let lastHeading = "";

  const renderStyledList = (
    b: Extract<PageBlock, { type: "list" }>,
    headingCtx: string
  ) => {
    const variant = inferListVariant(headingCtx, b.items, b.ordered);
    return (
      <StyledList
        ordered={b.ordered}
        variant={variant}
        items={b.items.map((it) => {
          const hasOnlyMatchingLink =
            it.links?.length === 1 &&
            it.links[0].label?.trim().toLowerCase() ===
              it.text.trim().toLowerCase();
          return {
            text: hasOnlyMatchingLink ? "" : it.text,
            badge:
              it.links && it.links.length > 0 ? (
                <>
                  {it.links.map((lnk, lli) => (
                    <InlineLinkBadge
                      key={lli}
                      link={lnk}
                      isMissing={missingSet.has(lnk.href)}
                      onPreviewPdf={(url, title) =>
                        setPdfModal({ url, title })
                      }
                    />
                  ))}
                </>
              ) : undefined,
          };
        })}
      />
    );
  };

  const quickSections = renderItems
    .map((item, idx) => {
      if (item.type === "heading" && item.level <= 3) {
        return { id: `sec-${idx}`, label: item.text };
      }
      if (item.type === "overview_split" && item.heading) {
        return { id: `sec-${idx}`, label: item.heading };
      }
      return null;
    })
    .filter((s): s is { id: string; label: string } => Boolean(s));

  return (
    <div className="space-y-6">
      {/* Interactive Section Quick-Jump Bar */}
      {quickSections.length >= 3 && (
        <MotionReveal>
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#08387f]/15 bg-gradient-to-r from-[#eef4fc] via-white to-[#fdf2f3] p-3.5 shadow-2xs">
            <span className="inline-flex items-center gap-1.5 px-2 text-[11px] font-extrabold uppercase tracking-wider text-[#08387f]">
              <Compass className="h-3.5 w-3.5 text-[#eb1f22]" />
              Sections:
            </span>
            {quickSections.slice(0, 8).map((sec, si) => {
              const Icon = getTopicIcon(sec.label);
              const isNavy = si % 2 === 0;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all hover:-translate-y-0.5 hover:shadow-xs ${
                    isNavy
                      ? "border-[#08387f]/20 bg-white text-[#08387f] hover:bg-[#08387f] hover:text-white"
                      : "border-[#eb1f22]/20 bg-white text-[#a31d21] hover:bg-[#eb1f22] hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="max-w-[200px] truncate">{sec.label}</span>
                </a>
              );
            })}
          </div>
        </MotionReveal>
      )}
      {renderItems.map((block, idx) => {
        if (block.type === "heading") {
          lastHeading = block.text;
        }

        if (block.type === "accordion_group") {
          return (
            <EditorialAccordion
              key={idx}
              defaultOpenIndex={0}
              items={block.sections.map((sec, sIdx) => ({
                id: `${idx}-${sIdx}`,
                title: sec.title,
                content: (
                  <div className="space-y-3">
                    {sec.body.map((b, bi) => {
                      if (b.type === "paragraph") {
                        const tone = b.text
                          ? isSpecialHighlightParagraph(b.text)
                          : null;
                        if (tone && b.text && !b.links?.length) {
                          return (
                            <HighlightNotice
                              key={bi}
                              text={b.text}
                              tone={tone}
                            />
                          );
                        }
                        return (
                          <div
                            key={bi}
                            className="space-y-2 text-[15px] leading-[1.8] text-slate-700"
                          >
                            {b.text && <p>{b.text}</p>}
                            {b.links && b.links.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                {b.links.map((lnk, li) => (
                                  <InlineLinkBadge
                                    key={li}
                                    link={lnk}
                                    onPreviewPdf={(url, title) =>
                                      setPdfModal({ url, title })
                                    }
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      }
                      if (b.type === "list") {
                        return (
                          <div key={bi}>{renderStyledList(b, sec.title)}</div>
                        );
                      }
                      if (b.type === "link") {
                        return (
                          <div key={bi}>
                            <InlineLinkBadge
                              link={b}
                              onPreviewPdf={(url, title) =>
                                setPdfModal({ url, title })
                              }
                            />
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                ),
              }))}
            />
          );
        }
        if (block.type === "outcome_card_grid") {
          return (
            <OutcomeCardGrid
              key={idx}
              columns={block.items.length % 2 === 0 && block.items.length <= 4 ? 2 : 3}
              items={block.items.map((item) => ({
                title: item.title,
                content: (
                  <div className="space-y-2">
                    {item.body.map((b, bi) => {
                      if (b.type === "paragraph") {
                        return (
                          <div key={bi} className="space-y-1.5">
                            {b.text && <p>{b.text}</p>}
                            {b.links && b.links.length > 0 && (
                              <div className="flex flex-wrap gap-1.5">
                                {b.links.map((lnk, li) => (
                                  <InlineLinkBadge
                                    key={li}
                                    link={lnk}
                                    isMissing={missingSet.has(lnk.href)}
                                    onPreviewPdf={(url, title) =>
                                      setPdfModal({ url, title })
                                    }
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      }
                      if (b.type === "list") {
                        return (
                          <div key={bi}>{renderStyledList(b, item.title)}</div>
                        );
                      }
                      return null;
                    })}
                  </div>
                ),
              }))}
            />
          );
        }

        if (block.type === "editorial_band") {
          const isTechCtx =
            /engineer|tech|computer|science|lab|research|ai|data|vlsi|cyber|mech|civil|elec/i.test(
              block.headingCtx || ""
            );
          const illustrationSrc = isTechCtx
            ? "/assets/images/illustrations/engineering-innovation.png"
            : "/assets/images/illustrations/campus-excellence.png";
          const BandIcon = getTopicIcon(block.headingCtx || "highlight");

          if (block.paragraphs.length === 1) {
            const p = block.paragraphs[0];
            const isNavy = block.tone === "navy";
            return (
              <MotionReveal key={idx}>
                <div
                  className={`relative my-4 flex items-start gap-4 overflow-hidden rounded-2xl border p-5 shadow-xs sm:p-6 ${
                    isNavy
                      ? "border-[#08387f]/20 border-l-4 border-l-[#08387f] bg-gradient-to-r from-[#eef4fc] via-white to-[#f6f9fe]"
                      : "border-[#eb1f22]/20 border-l-4 border-l-[#eb1f22] bg-gradient-to-r from-[#fff3f4] via-white to-[#fdf2f2]"
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm ${
                      isNavy ? "bg-[#08387f]" : "bg-[#eb1f22]"
                    }`}
                  >
                    <BandIcon className="h-5 w-5" />
                  </span>
                  <p className="relative z-10 text-[15.5px] leading-[1.8] text-slate-700">
                    {p.text}
                  </p>
                </div>
              </MotionReveal>
            );
          }

          return (
            <MotionReveal key={idx}>
              <div className="my-5 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                {/* Left Narrative Visual Stack */}
                <div className="space-y-4 lg:col-span-8">
                  {/* Spotlight Lead Paragraph Card */}
                  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] p-6 text-white shadow-md">
                    <div
                      className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
                      style={{
                        backgroundImage:
                          "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
                      }}
                    />
                    <div className="relative z-10 flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
                        <BandIcon className="h-5 w-5" />
                      </span>
                      <p className="text-[15.5px] font-medium leading-[1.8] text-blue-50">
                        {block.paragraphs[0].text}
                      </p>
                    </div>
                  </div>

                  {/* Alternating Tinted Highlight Cards for Remaining Paragraphs */}
                  {block.paragraphs.slice(1).map((p, pi) => {
                    const isNavySub = pi % 2 === 0;
                    return (
                      <div
                        key={pi}
                        className={`flex items-start gap-3.5 rounded-2xl border p-4 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-sm sm:p-5 ${
                          isNavySub
                            ? "border-[#08387f]/18 border-l-4 border-l-[#08387f] bg-gradient-to-r from-[#f3f7fe] to-white"
                            : "border-[#eb1f22]/18 border-l-4 border-l-[#eb1f22] bg-gradient-to-r from-[#fff5f6] to-white"
                        }`}
                      >
                        <span
                          className={`mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white ${
                            isNavySub ? "bg-[#08387f]" : "bg-[#eb1f22]"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </span>
                        <p className="text-[15px] leading-[1.75] text-slate-700">
                          {p.text}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Right Nano Banana Bespoke Visual Showcase */}
                <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#08387f]/20 bg-gradient-to-br from-[#eef4fc] via-white to-[#fdf2f3] p-6 shadow-sm lg:col-span-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08387f]/10 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#08387f]">
                      <Sparkles className="h-3 w-3 text-[#eb1f22]" />
                      SEACET Focus
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#eb1f22]" />
                  </div>
                  <div className="my-4 flex flex-1 items-center justify-center">
                    <img
                      src={illustrationSrc}
                      alt={block.headingCtx || "SEACET Illustration"}
                      loading="lazy"
                      className="max-h-56 w-auto object-contain drop-shadow-sm transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="border-t border-slate-200/80 pt-3 text-center">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#08387f]">
                      NAAC B++ &bull; VTU Affiliated
                    </p>
                  </div>
                </div>
              </div>
            </MotionReveal>
          );
        }

        if (block.type === "overview_split") {
          const OverviewIcon = getTopicIcon(block.heading);
          return (
            <MotionReveal key={idx}>
              <div
                id={`sec-${idx}`}
                className="relative scroll-mt-24 overflow-x-clip rounded-3xl border border-[#08387f]/20 bg-gradient-to-br from-[#f1f6fe] via-white to-[#fff5f6] p-6 shadow-sm sm:p-8"
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#08387f] via-[#1d5ec4] to-[#eb1f22]" />
                <img
                  src="/assets/images/illustrations/academic-crest-motif.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 right-1/3 h-40 w-40 object-contain opacity-[0.05]"
                />
                <div className="relative grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <div className="flex items-center gap-3.5 border-b border-[#08387f]/15 pb-3.5">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#08387f] to-[#eb1f22] text-white shadow-sm">
                        <OverviewIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#eb1f22]">
                          SEACET Overview
                        </span>
                        <h2 className="text-2xl font-extrabold tracking-tight text-[#08387f] sm:text-[27px]">
                          {block.heading}
                        </h2>
                      </div>
                    </div>
                    <div className="space-y-3.5 text-[15px] leading-[1.8] text-slate-700">
                      {block.body.map((b, bi) => {
                        if (b.type === "heading") {
                          return (
                            <div
                              key={bi}
                              className="flex items-center gap-2.5 border-t border-[#08387f]/15 pt-4"
                            >
                              <span className="h-5 w-1.5 shrink-0 rounded-full bg-[#eb1f22]" />
                              <h3 className="text-base font-extrabold tracking-wide text-[#08387f] sm:text-lg">
                                {b.text}
                              </h3>
                            </div>
                          );
                        }
                        if (b.type === "paragraph") {
                          return (
                            <div key={bi} className="space-y-2">
                              {b.text && <p>{b.text}</p>}
                              {b.links && b.links.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                  {b.links.map((lnk, li) => (
                                    <InlineLinkBadge
                                      key={li}
                                      link={lnk}
                                      isMissing={missingSet.has(lnk.href)}
                                      onPreviewPdf={(url, title) =>
                                        setPdfModal({ url, title })
                                      }
                                    />
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        }
                        if (b.type === "list") {
                          return (
                            <ul
                              key={bi}
                              className={`grid gap-2.5 ${
                                b.items.length >= 6
                                  ? "grid-cols-1 sm:grid-cols-2"
                                  : "grid-cols-1"
                              }`}
                            >
                              {b.items.map((it, li) => {
                                const isNavy = li % 2 === 0;
                                return (
                                  <li
                                    key={li}
                                    className={`flex items-start gap-2.5 rounded-xl border bg-white/95 px-3.5 py-2.5 text-sm leading-snug text-slate-700 shadow-2xs ${
                                      isNavy
                                        ? "border-[#08387f]/15 border-l-2 border-l-[#08387f]"
                                        : "border-[#eb1f22]/15 border-l-2 border-l-[#eb1f22]"
                                    }`}
                                  >
                                    <CheckCircle2
                                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                                        isNavy
                                          ? "text-[#08387f]"
                                          : "text-[#eb1f22]"
                                      }`}
                                    />
                                    <span>{it.text}</span>
                                  </li>
                                );
                              })}
                            </ul>
                          );
                        }
                        return null;
                      })}
                    </div>
                  </div>

                  <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-5">
                    {block.images.map((img, imgIdx) => (
                      <button
                        key={`${img.src}-${imgIdx}`}
                        type="button"
                        onClick={() =>
                          setLightbox({ items: block.images, index: imgIdx })
                        }
                        className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border-2 border-white bg-white p-1.5 shadow-lg transition-all hover:-translate-y-0.5 hover:border-[#08387f]/35 hover:shadow-xl"
                      >
                        <img
                          src={img.src}
                          alt={img.alt || block.heading}
                          className="h-auto w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                        <span className="pointer-events-none absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#08387f]/90 text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                          <ZoomIn className="h-4 w-4" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </MotionReveal>
          );
        }

        if (block.type === "paired_feature_grid_3") {
          return (
            <div
              key={idx}
              className="my-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {block.items.map((item, itemIdx) => {
                const actionLink = item.body
                  .flatMap((b) =>
                    b.type === "paragraph"
                      ? b.links || []
                      : b.type === "list"
                      ? b.items.flatMap((it) => it.links || [])
                      : []
                  )
                  .find((lnk) => lnk.href && lnk.href !== "#");

                const metaLabel = item.body
                  .flatMap((b) =>
                    b.type === "list" ? b.items.map((it) => it.text) : []
                  )
                  .find((t) => t && t.trim().length > 0);

                const rawSummary = item.body
                  .filter(
                    (b): b is Extract<PageBlock, { type: "paragraph" }> =>
                      b.type === "paragraph" && Boolean(b.text)
                  )
                  .map((b) => b.text)
                  .join(" ")
                  .replace(/\s*\.\.\.\s*READ MORE\s*$/i, "...")
                  .replace(/\s*READ MORE\s*$/i, "")
                  .trim();

                return (
                  <article
                    key={itemIdx}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#08387f]/35 hover:shadow-lg"
                  >
                    <div className="h-1.5 w-full bg-gradient-to-r from-[#08387f] to-[#eb1f22]" />

                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({ items: [item.image], index: 0 })
                      }
                      className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-slate-100 text-left"
                    >
                      <img
                        src={item.image.src}
                        alt={item.image.alt || item.heading}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        {metaLabel && (
                          <span className="inline-block rounded-full bg-[#fdf2f2] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#eb1f22]">
                            {metaLabel}
                          </span>
                        )}
                        <h3 className="mt-2 line-clamp-2 text-lg font-extrabold leading-snug text-[#08387f] transition-colors group-hover:text-[#eb1f22]">
                          {item.heading}
                        </h3>
                        {rawSummary && (
                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                            {rawSummary}
                          </p>
                        )}
                      </div>

                      {actionLink && (
                        <div className="mt-5 border-t border-slate-100 pt-4">
                          {actionLink.external ||
                          actionLink.href.startsWith("http") ||
                          actionLink.isPdf ? (
                            <a
                              href={actionLink.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex w-full items-center justify-between rounded-xl bg-[#08387f] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#eb1f22]"
                            >
                              <span>{actionLink.label || "Read More"}</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <Link
                              href={actionLink.href}
                              className="inline-flex w-full items-center justify-between rounded-xl bg-[#08387f] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#eb1f22]"
                            >
                              <span>{actionLink.label || "Read More"}</span>
                              <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          );
        }

        if (block.type === "titled_image_row") {
          const colsClass =
            block.items.length === 2
              ? "grid-cols-1 md:grid-cols-2"
              : block.items.length === 3
                ? "grid-cols-1 md:grid-cols-3"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
          const allImgs = block.items.map((x) => x.image);
          return (
            <div key={idx} className={`my-6 grid gap-5 ${colsClass}`}>
              {block.items.map((item, ii) => (
                <div
                  key={ii}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#08387f]/35 hover:shadow-md"
                >
                  <div className="h-1 w-full bg-gradient-to-r from-[#08387f] to-[#eb1f22]" />
                  <div className="flex items-center gap-2.5 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
                    <span className="h-4 w-1 shrink-0 rounded-full bg-[#eb1f22]" />
                    <h4 className="text-sm font-extrabold tracking-wide text-[#08387f]">
                      {item.title}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightbox({ items: allImgs, index: ii })}
                    className="relative flex flex-1 cursor-pointer items-center justify-center overflow-hidden bg-white p-2.5"
                  >
                    <img
                      src={item.image.src}
                      alt={item.image.alt || item.title}
                      loading="lazy"
                      className="max-h-[420px] w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#08387f]/85 text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              ))}
            </div>
          );
        }

        if (block.type === "gallery_grid_4") {
          const useThreeCols =
            block.items.length % 3 === 0 && block.items.length % 4 !== 0;
          return (
            <div
              key={idx}
              className={`my-6 grid grid-cols-1 gap-5 ${
                useThreeCols
                  ? "sm:grid-cols-2 lg:grid-cols-3"
                  : "sm:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {block.items.map((img, ii) => (
                <button
                  key={ii}
                  type="button"
                  onClick={() =>
                    setLightbox({ items: block.items, index: ii })
                  }
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#08387f]/40 hover:shadow-lg cursor-pointer"
                >
                  <div className="h-1 w-full bg-gradient-to-r from-[#08387f] to-[#eb1f22]" />
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-white p-2.5">
                    <img
                      src={img.src}
                      alt={img.alt || `SEACET Photo ${ii + 1}`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#08387f]/85 text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          );
        }

        if (block.type === "paired_feature_row") {
          return (
            <MotionReveal key={idx}>
              <div className="my-5 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
                {block.items.map((item, itemIdx) => {
                  const isNavy = itemIdx % 2 === 0;
                  return (
                    <div
                      key={itemIdx}
                      className={`flex h-full flex-col overflow-hidden rounded-2xl border shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
                        isNavy
                          ? "border-[#08387f]/20 bg-gradient-to-br from-[#f3f7fe] via-white to-[#eef4fc]"
                          : "border-[#eb1f22]/20 bg-gradient-to-br from-[#fff5f6] via-white to-[#fdf2f2]"
                      }`}
                    >
                      <div
                        className={`h-1.5 w-full ${
                          isNavy
                            ? "bg-gradient-to-r from-[#08387f] to-[#1d5ec4]"
                            : "bg-gradient-to-r from-[#a31d21] to-[#eb1f22]"
                        }`}
                      />
                      <div className="flex flex-1 flex-col items-center p-6 sm:p-8">
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({ items: [item.image], index: 0 })
                          }
                          className="group mb-5 flex w-40 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-xs transition-all hover:border-[#08387f]/35 hover:shadow-md"
                        >
                      <img
                        src={item.image.src}
                        alt={item.image.alt || item.heading}
                        loading="lazy"
                        className="h-32 w-32 rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="w-full space-y-3">
                      <div className="flex items-center justify-center gap-2.5">
                        <span className="h-5 w-1.5 shrink-0 rounded-full bg-[#eb1f22]" />
                        <h3 className="text-xl font-extrabold tracking-tight text-[#08387f] sm:text-2xl">
                          {item.heading}
                        </h3>
                      </div>

                      <div className="space-y-2.5 text-[15px] leading-[1.75] text-slate-700">
                        {item.body.map((b, bi) => {
                          if (b.type === "paragraph") {
                            return (
                              <div
                                key={bi}
                                className="space-y-2 text-left"
                              >
                                {b.text && <p>{b.text}</p>}
                                {b.links && b.links.length > 0 && (
                                  <div className="flex flex-wrap gap-2">
                                    {b.links.map((lnk, li) => (
                                      <InlineLinkBadge
                                        key={li}
                                        link={lnk}
                                        onPreviewPdf={(url, title) =>
                                          setPdfModal({ url, title })
                                        }
                                      />
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          }
                          if (b.type === "list") {
                            return (
                              <ul key={bi} className="space-y-2 text-left">
                                {b.items.map((it, li) => (
                                  <li
                                    key={li}
                                    className="flex items-start gap-2.5"
                                  >
                                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#eb1f22]" />
                                    <span>{it.text}</span>
                                  </li>
                                ))}
                              </ul>
                            );
                          }
                          return null;
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                    );
                  })}
              </div>
            </MotionReveal>
          );
        }

        if (block.type === "paired_feature") {
          const isVisionMission =
            block.image.src.includes("/icons/") ||
            /vision|mission|core values/i.test(block.heading);
          const FeatureIcon = getTopicIcon(block.heading || "feature");
          const isNavyCard = idx % 2 === 0;

          return (
            <MotionReveal key={idx}>
              <div
                className={`my-5 overflow-x-clip rounded-2xl border shadow-xs transition-all duration-300 hover:shadow-md ${
                  isNavyCard
                    ? "border-[#08387f]/20 bg-gradient-to-br from-[#f3f7fe] via-white to-[#eef4fc]"
                    : "border-[#eb1f22]/20 bg-gradient-to-br from-[#fff5f6] via-white to-[#fdf2f2]"
                }`}
              >
                <div className="h-1.5 w-full bg-gradient-to-r from-[#08387f] via-[#1d5ec4] to-[#eb1f22]" />
              {isVisionMission ? (
                <div className="flex flex-col items-center p-6 sm:p-8">
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({ items: [block.image], index: 0 })
                    }
                    className="group mb-5 flex w-44 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-xs transition-all hover:border-[#08387f]/35 hover:shadow-md"
                  >
                    <img
                      src={block.image.src}
                      alt={block.image.alt || block.heading}
                      loading="lazy"
                      className="h-36 w-36 rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="w-full space-y-3">
                    <div className="flex items-center justify-center gap-2.5">
                      <span className="h-5 w-1.5 shrink-0 rounded-full bg-[#eb1f22]" />
                      <h3 className="text-xl font-extrabold tracking-tight text-[#08387f] sm:text-2xl">
                        {block.heading}
                      </h3>
                    </div>

                    <div className="mx-auto max-w-3xl space-y-2.5 text-center text-[15px] leading-[1.75] text-slate-700">
                      {block.body.map((b, bi) => {
                        if (b.type === "paragraph") {
                          return (
                            <div key={bi} className="space-y-2">
                              {b.text && <p>{b.text}</p>}
                              {b.links && b.links.length > 0 && (
                                <div className="flex flex-wrap justify-center gap-2">
                                  {b.links.map((lnk, li) => (
                                    <InlineLinkBadge
                                      key={li}
                                      link={lnk}
                                      onPreviewPdf={(url, title) =>
                                        setPdfModal({ url, title })
                                      }
                                    />
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        }
                        if (b.type === "list") {
                          return (
                            <div key={bi} className="text-left">
                              {renderStyledList(b, block.heading)}
                            </div>
                          );
                        }
                        return null;
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 items-start gap-7 p-6 sm:p-8 md:grid-cols-12">
                  <div className="flex justify-center md:sticky md:top-28 md:col-span-5">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({ items: [block.image], index: 0 })
                      }
                      className="group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm transition-all hover:border-[#08387f]/35 hover:shadow-md"
                    >
                      <img
                        src={block.image.src}
                        alt={block.image.alt || block.heading}
                        loading="lazy"
                        className="h-auto w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>
                  </div>

                  <div className="space-y-3 md:col-span-7">
                    {block.heading && (
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-xs ${
                            isNavyCard ? "bg-[#08387f]" : "bg-[#eb1f22]"
                          }`}
                        >
                          <FeatureIcon className="h-4.5 w-4.5" />
                        </span>
                        <h3 className="text-xl font-extrabold tracking-tight text-[#08387f] sm:text-2xl">
                          {block.heading}
                        </h3>
                      </div>
                    )}

                    <div className="space-y-2.5 text-[15px] leading-[1.75] text-slate-700">
                      {block.body.map((b, bi) => {
                        if (b.type === "heading") {
                          return (
                            <h4
                              key={bi}
                              className="pt-1 text-sm font-extrabold uppercase tracking-wide text-[#eb1f22]"
                            >
                              {b.text}
                            </h4>
                          );
                        }
                        if (b.type === "link") {
                          return (
                            <div key={bi} className="pt-1">
                              <InlineLinkBadge
                                link={{
                                  label: b.label,
                                  href: b.href,
                                  isPdf: b.isPdf,
                                  external: b.external,
                                }}
                                isMissing={missingSet.has(b.href)}
                                onPreviewPdf={(url, title) =>
                                  setPdfModal({ url, title })
                                }
                              />
                            </div>
                          );
                        }
                        if (b.type === "paragraph") {
                          return (
                            <div key={bi} className="space-y-2">
                              {b.text && <p>{b.text}</p>}
                            {b.links && b.links.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                {b.links.map((lnk, li) => (
                                  <InlineLinkBadge
                                    key={li}
                                    link={lnk}
                                    onPreviewPdf={(url, title) =>
                                      setPdfModal({ url, title })
                                    }
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      }
                      if (b.type === "list") {
                        return (
                          <div key={bi}>
                            {renderStyledList(b, block.heading)}
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                </div>
              </div>
              )}
              </div>
            </MotionReveal>
          );
        }

        switch (block.type) {
          case "heading": {
            lastHeading = block.text;
            const HeadingIcon = getTopicIcon(block.text);
            if (block.level <= 2) {
              return (
                <MotionReveal key={idx}>
                  <div
                    id={`sec-${idx}`}
                    className="relative mt-6 scroll-mt-24 overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#08387f] to-[#a31d21] px-5 py-4 text-white shadow-md sm:px-6"
                  >
                    <div
                      className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
                      style={{
                        backgroundImage:
                          "url('/assets/images/illustrations/inner-banner-mesh.jpg')",
                      }}
                    />
                    <div className="relative z-10 flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs">
                        <HeadingIcon className="h-5 w-5" />
                      </span>
                      <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                        {block.text}
                      </h2>
                    </div>
                  </div>
                </MotionReveal>
              );
            }
            if (block.level === 3) {
              return (
                <MotionReveal key={idx}>
                  <div
                    id={`sec-${idx}`}
                    className="mt-5 flex scroll-mt-24 items-center gap-3 rounded-2xl border border-[#08387f]/20 border-l-4 border-l-[#eb1f22] bg-gradient-to-r from-[#edf3fc] via-[#f7fafe] to-white px-5 py-3 shadow-2xs"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#08387f] text-white shadow-xs">
                      <HeadingIcon className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="text-lg font-extrabold tracking-tight text-[#08387f] sm:text-xl">
                      {block.text}
                    </h3>
                  </div>
                </MotionReveal>
              );
            }
            if (block.level >= 5) {
              return (
                <MotionReveal key={idx}>
                  <h5 className="flex items-center gap-2.5 pt-2 text-[15.5px] font-extrabold text-[#a31d21]">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#eb1f22]/12 text-[#eb1f22]">
                      <HeadingIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>{block.text}</span>
                  </h5>
                </MotionReveal>
              );
            }
            return (
              <MotionReveal key={idx}>
                <h4 className="flex items-center gap-2.5 pt-2 text-base font-extrabold text-[#eb1f22] sm:text-lg">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#eb1f22] text-white shadow-2xs">
                    <HeadingIcon className="h-4 w-4" />
                  </span>
                  <span>{block.text}</span>
                </h4>
              </MotionReveal>
            );
          }

          case "paragraph": {
            const tone = block.text
              ? isSpecialHighlightParagraph(block.text)
              : null;
            if (tone && block.text && !block.links?.length) {
              return <HighlightNotice key={idx} text={block.text} tone={tone} />;
            }
            return (
              <div
                key={idx}
                className="space-y-2.5 text-[15.5px] leading-[1.8] text-slate-700"
              >
                {block.text && <p>{block.text}</p>}
                {block.links && block.links.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    {block.links.map((lnk, li) => (
                      <InlineLinkBadge
                        key={li}
                        link={lnk}
                        onPreviewPdf={(url, title) =>
                          setPdfModal({ url, title })
                        }
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          }

          case "list":
            return <div key={idx}>{renderStyledList(block, lastHeading)}</div>;

          case "table":
            return (
              <div
                key={idx}
                className="my-6 overflow-x-auto rounded-2xl border border-[#08387f]/25 bg-white shadow-sm"
              >
                <table className="w-full border-collapse text-left text-sm">
                  {block.headers.length > 0 && (
                    <thead className="bg-gradient-to-r from-[#08387f] via-[#133b82] to-[#c8181b] text-white">
                      {block.headers.map((hrow, hi) => (
                        <tr key={hi} className="divide-x divide-white/20">
                          {hrow.map((cell, ci) => (
                            <th
                              key={ci}
                              className="border-b-2 border-[#eb1f22] px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider"
                            >
                              {cell}
                            </th>
                          ))}
                        </tr>
                      ))}
                    </thead>
                  )}
                  <tbody className="divide-y divide-slate-200">
                    {block.rows.map((row, ri) => (
                      <tr
                        key={ri}
                        className="divide-x divide-slate-200 transition-colors even:bg-blue-50/35 hover:bg-[#fdf2f2]/60"
                      >
                        {row.map((cell, ci) => {
                          const hasMatchingLinkText =
                            cell.links?.length === 1 &&
                            cell.links[0].label?.trim().toLowerCase() ===
                              (cell.text || "").trim().toLowerCase();
                          return (
                            <td
                              key={ci}
                              className="px-4 py-3.5 align-top text-slate-700"
                            >
                              {cell.images && cell.images.length > 0 && (
                                <div className="mb-2 flex flex-wrap gap-2">
                                  {cell.images.map((im, ii) => (
                                    <img
                                      key={ii}
                                      src={im.src}
                                      alt={im.alt || "Table image"}
                                      className="h-16 w-16 rounded-xl border border-slate-200 object-cover object-top shadow-xs"
                                    />
                                  ))}
                                </div>
                              )}
                              {cell.text && !hasMatchingLinkText && (
                                <span className="leading-relaxed">
                                  {cell.text}
                                </span>
                              )}
                              {cell.links && cell.links.length > 0 && (
                                <div
                                  className={`${
                                    cell.text && !hasMatchingLinkText
                                      ? "mt-1.5"
                                      : ""
                                  } flex flex-wrap gap-1.5`}
                                >
                                  {cell.links.map((lnk, li) => (
                                    <InlineLinkBadge
                                      key={li}
                                      link={lnk}
                                      isMissing={missingSet.has(lnk.href)}
                                      onPreviewPdf={(url, title) =>
                                        setPdfModal({ url, title })
                                      }
                                    />
                                  ))}
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case "images":
            if (block.items.length === 1) {
              const singleImg = block.items[0];
              return (
                <div key={idx} className="my-5">
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({ items: block.items, index: 0 })
                    }
                    className="group relative inline-block max-w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm transition-all hover:border-[#08387f]/35 hover:shadow-md"
                  >
                    <img
                      src={singleImg.src}
                      alt={singleImg.alt || "SEACET Image"}
                      loading="lazy"
                      className="h-auto w-full max-w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                    <span className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#08387f]/80 text-white opacity-0 shadow-sm backdrop-blur-xs transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              );
            }
            if (block.items.length === 2) {
              return (
                <div key={idx} className="mx-auto my-6 max-w-4xl space-y-6">
                  {block.items.map((img, ii) => (
                    <button
                      key={ii}
                      type="button"
                      onClick={() =>
                        setLightbox({ items: block.items, index: ii })
                      }
                      className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition-all hover:border-[#08387f]/35 hover:shadow-md"
                    >
                      <img
                        src={img.src}
                        alt={img.alt || `SEACET Image ${ii + 1}`}
                        loading="lazy"
                        className="mx-auto max-h-[520px] w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                      />
                      <span className="pointer-events-none absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#08387f]/85 text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                        <ZoomIn className="h-4 w-4" />
                      </span>
                    </button>
                  ))}
                </div>
              );
            }
            const useThreeCols =
              block.items.length % 3 === 0 && block.items.length % 4 !== 0;
            return (
              <div
                key={idx}
                className={`my-6 grid grid-cols-1 gap-5 ${
                  useThreeCols
                    ? "sm:grid-cols-2 lg:grid-cols-3"
                    : "sm:grid-cols-2 lg:grid-cols-4"
                }`}
              >
                {block.items.map((img, ii) => (
                  <button
                    key={ii}
                    type="button"
                    onClick={() =>
                      setLightbox({ items: block.items, index: ii })
                    }
                    className={`group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white ${
                      useThreeCols ? "p-1.5" : "p-3"
                    } text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#08387f]/35 hover:shadow-md`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt || `SEACET Image ${ii + 1}`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="pointer-events-none absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#08387f]/85 text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </button>
                ))}
              </div>
            );

          case "image_link":
            return (
              <div key={idx} className="my-4 inline-block max-w-full">
                <a
                  href={block.href}
                  target={
                    block.href.startsWith("http") ||
                    block.href.endsWith(".pdf")
                      ? "_blank"
                      : undefined
                  }
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-[#08387f]/35 hover:shadow-md"
                >
                  <img
                    src={block.src}
                    alt={block.alt || block.label}
                    className="max-h-72 w-auto object-contain"
                  />
                  {block.label && (
                    <div className="border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-sm font-bold text-[#08387f]">
                      {block.label}
                    </div>
                  )}
                </a>
              </div>
            );

          case "link":
            if (block.isPdf) {
              return (
                <div
                  key={idx}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 transition-all hover:border-[#08387f]/40 hover:bg-white hover:shadow-xs sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#08387f] text-white shadow-xs">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#08387f]">
                        {block.label}
                      </p>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#eb1f22]">
                        PDF Document
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center">
                    {missingSet.has(block.href) ||
                    !block.href ||
                    block.href === "#" ? (
                      <a
                        href="#"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#eb1f22] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#08387f]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </a>
                    ) : (
                      <a
                        href={block.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#eb1f22] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#08387f]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            }
            return (
              <div key={idx} className="my-2">
                <InlineLinkBadge
                  link={block}
                  onPreviewPdf={(url, title) => setPdfModal({ url, title })}
                />
              </div>
            );

          case "iframe":
            return (
              <div
                key={idx}
                className="my-6 aspect-video overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xs"
              >
                <iframe
                  src={block.src}
                  title={block.title || "Embedded Content"}
                  allowFullScreen
                  loading="lazy"
                  className="h-full w-full border-0"
                />
              </div>
            );

          case "form":
            return (
              <DynamicFormBlock key={idx} id={block.id} fields={block.fields} />
            );

          case "course_academic_tabs":
            return (
              <CourseAcademicTabsSection
                key={idx}
                tabs={block.tabs}
                missingDocs={missingDocs}
                onOpenLightbox={(items, index) => setLightbox({ items, index })}
              />
            );

          default:
            return null;
        }
      })}

      {/* PDF Preview Modal */}
      <PdfViewerModal
        url={pdfModal?.url || null}
        title={pdfModal?.title}
        onClose={() => setPdfModal(null)}
      />

      {/* Image Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 cursor-pointer rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>

          {lightbox.items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox({
                    ...lightbox,
                    index:
                      lightbox.index === 0
                        ? lightbox.items.length - 1
                        : lightbox.index - 1,
                  });
                }}
                className="absolute left-4 cursor-pointer rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox({
                    ...lightbox,
                    index: (lightbox.index + 1) % lightbox.items.length,
                  });
                }}
                className="absolute right-4 cursor-pointer rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="flex max-h-[85vh] max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.items[lightbox.index].src}
              alt={lightbox.items[lightbox.index].alt || "Gallery image"}
              className="max-h-[80vh] max-w-full rounded-xl object-contain"
            />
            {lightbox.items[lightbox.index].alt && (
              <p className="mt-3 text-sm text-white">
                {lightbox.items[lightbox.index].alt}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  X,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  FileText,
  Phone,
  ArrowRight,
  GraduationCap,
  Award,
  FileCheck,
  CheckCircle2,
  BarChart3,
  Compass,
  Briefcase,
  BookOpen,
  Image as ImageIcon,
  Users,
  Map as MapIcon,
} from "lucide-react";
import navigationData from "@/data/navigation.json";
import type { NavLinkItem, NavigationData } from "@/types";

const nav = navigationData as NavigationData;

function WhatsAppIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.031 2C6.504 2 2.008 6.496 2.008 12.023c0 1.766.461 3.49 1.337 5.011L2 22l5.106-1.339a9.978 9.978 0 004.925 1.298h.004c5.526 0 10.023-4.497 10.023-10.024C22.058 6.496 17.558 2 12.031 2zm5.839 14.234c-.247.694-1.434 1.328-1.995 1.409-.513.076-1.179.108-1.903-.122-.44-.14-1.005-.328-1.729-.641-3.044-1.314-5.032-4.383-5.184-4.585-.152-.202-1.236-1.645-1.236-3.138 0-1.493.782-2.227 1.06-2.531.278-.304.606-.38.808-.38.202 0 .404.002.581.011.186.009.436-.071.682.521.253.608.859 2.099.935 2.251.076.152.126.329.025.531-.101.202-.152.329-.303.506-.152.177-.319.396-.455.531-.152.152-.31.316-.133.62.177.304.787 1.298 1.69 2.102 1.161 1.036 2.14 1.357 2.443 1.509.304.152.481.126.658-.076.177-.202.758-.885.96-1.189.202-.304.404-.253.682-.152.278.101 1.769.835 2.072.987.304.152.506.228.581.354.076.126.076.733-.171 1.427z" />
    </svg>
  );
}

function SocialSvg({ platform }: { platform: string }) {
  switch (platform) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
      );
    default:
      return <WhatsAppIcon className="w-4 h-4" />;
  }
}

const SOCIAL_HOVER: Record<string, string> = {
  facebook: "hover:bg-[#3B5998] hover:border-transparent",
  linkedin: "hover:bg-[#007bb7] hover:border-transparent",
  youtube: "hover:bg-[#cc0000] hover:border-transparent",
  instagram: "hover:bg-[#c8008b] hover:border-transparent",
  email: "hover:bg-[#eb1f22] hover:border-transparent",
  whatsapp: "hover:bg-[#27c34c] hover:border-transparent",
};

interface FlatLink {
  label: string;
  href: string;
  group: string;
  external?: boolean;
  isPdf?: boolean;
}

function flattenNavLinks(items: NavLinkItem[], parentGroup = "Navigation"): FlatLink[] {
  const result: FlatLink[] = [];
  for (const item of items) {
    if (item.href && item.href !== "#") {
      result.push({
        label: item.label,
        href: item.href,
        group: parentGroup,
        external: item.external || item.href.startsWith("http"),
        isPdf: item.isPdf,
      });
    }
    if (item.children && item.children.length > 0) {
      result.push(...flattenNavLinks(item.children, item.label));
    }
  }
  return result;
}

const UTILITY_BADGE_MAP: Record<
  string,
  { logo?: string; icon?: React.ComponentType<{ className?: string }> }
> = {
  NAAC: { logo: "/assets/images/accreditations/naac.png" },
  "AICTE SCHOLARSHIP": { logo: "/assets/images/accreditations/aicte.png" },
  IIC: { logo: "/assets/images/iic.png" },
  AQAR: { icon: FileCheck },
  IQAC: { icon: CheckCircle2 },
  NIRF: { icon: BarChart3 },
  AUTONOMOUS: { icon: Award },
  "CAMPUS TOUR": { icon: Compass },
  "CONTACT US": { icon: Phone },
  CAREERS: { icon: Briefcase },
  "E-RESOURCES": { icon: BookOpen },
  GALLERY: { icon: ImageIcon },
  ALUMNI: { icon: Users },
  "SITE MAP": { icon: MapIcon },
};

function UtilityPill({
  item,
  onClick,
}: {
  item: { label: string; href: string; external?: boolean };
  onClick: () => void;
}) {
  const key = item.label.trim().toUpperCase();
  const meta = UTILITY_BADGE_MAP[key];
  const Icon = meta?.icon;
  const isExternal = item.external || item.href.startsWith("http");

  const content = (
    <>
      {meta?.logo ? (
        <img
          src={meta.logo}
          alt=""
          className="w-6 h-6 object-contain shrink-0 rounded-full bg-white p-[1.5px] shadow-xs"
        />
      ) : Icon ? (
        <span className="w-6 h-6 rounded-full bg-[#eb1f22]/10 group-hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors">
          <Icon className="w-3.5 h-3.5 text-[#eb1f22] group-hover:text-white transition-colors" />
        </span>
      ) : null}
      <span>{item.label}</span>
      {isExternal && <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />}
    </>
  );

  const cls =
    "group inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100/90 hover:bg-[#08387f] text-slate-800 hover:text-white border border-slate-200/80 hover:border-[#08387f] text-[11px] font-bold uppercase tracking-wider transition-all";

  return isExternal ? (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={cls}
    >
      {content}
    </a>
  ) : (
    <Link href={item.href} onClick={onClick} className={cls}>
      {content}
    </Link>
  );
}

function OverlayLink({
  item,
  className,
  onClick,
}: {
  item: { label: string; href: string; external?: boolean; isPdf?: boolean };
  className?: string;
  onClick?: () => void;
}) {
  const isExternal = item.external || item.href.startsWith("http") || item.isPdf;
  if (isExternal) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
      >
        <span className="flex-1">{item.label}</span>
        {item.isPdf ? (
          <FileText className="w-3.5 h-3.5 shrink-0 opacity-65" />
        ) : (
          <ExternalLink className="w-3 h-3 shrink-0 opacity-60" />
        )}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className} onClick={onClick}>
      <span className="flex-1">{item.label}</span>
    </Link>
  );
}

function MobileAccordionItem({
  item,
  depth = 0,
  onNavigate,
}: {
  item: NavLinkItem;
  depth?: number;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  return (
    <div className="border-b border-slate-200/70 last:border-b-0">
      <div
        className={`flex items-center justify-between py-3 ${
          depth === 0
            ? "font-bold uppercase text-base text-slate-900"
            : depth === 1
            ? "pl-3 font-semibold text-sm text-[#08387f]"
            : "pl-6 text-sm text-slate-700"
        }`}
      >
        {hasChildren && item.href === "#" ? (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex-1 text-left flex items-center justify-between"
          >
            <span>{item.label}</span>
          </button>
        ) : (
          <OverlayLink
            item={item}
            onClick={onNavigate}
            className="flex-1 flex items-center gap-1.5 hover:text-[#eb1f22] transition-colors"
          />
        )}
        {hasChildren && (
          <button
            type="button"
            aria-label={`Toggle ${item.label}`}
            onClick={() => setOpen(!open)}
            className="p-1.5 text-slate-500 hover:text-[#08387f]"
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>
      {hasChildren && open && (
        <div className="pl-2 pb-2 bg-slate-100/70 rounded-xl mb-2">
          {item.children!.map((child, idx) => (
            <MobileAccordionItem
              key={`${child.label}-${idx}`}
              item={child}
              depth={depth + 1}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Cascading 3-column mega-menu state (NITTE-style Level 1 -> Level 2 -> Level 3)
  const defaultL1 = nav.mainNav.find((m) => m.label === "Academics") || nav.mainNav[1] || nav.mainNav[0];
  const [activeL1, setActiveL1] = useState<string>(defaultL1.label);
  const [activeL2, setActiveL2] = useState<string>(defaultL1.children?.[0]?.label || "");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(y > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, { capture: true });
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Lock body scroll when full-screen mega-menu is open
  useEffect(() => {
    if (menuOpen || searchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  // All searchable links
  const allSearchLinks = useMemo(() => {
    const mainFlat = flattenNavLinks(nav.mainNav);
    const topFlat: FlatLink[] = [
      ...nav.topBar.accreditations.map((a) => ({
        label: a.label,
        href: a.href,
        group: "Accreditations",
        external: a.href.startsWith("http"),
      })),
      ...nav.topBar.links.map((l) => ({
        label: l.label,
        href: l.href,
        group: "Quick Links",
        external: l.external || l.href.startsWith("http"),
      })),
    ];
    return [...mainFlat, ...topFlat];
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allSearchLinks.slice(0, 10);
    return allSearchLinks
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [searchQuery, allSearchLinks]);

  const currentL1Item =
    nav.mainNav.find((m) => m.label === activeL1) || nav.mainNav[0];
  const level2Items = currentL1Item?.children || [];
  const currentL2Item =
    level2Items.find((c) => c.label === activeL2) || level2Items[0];
  const level3Items = currentL2Item?.children || [];

  const handleSelectL1 = (item: NavLinkItem) => {
    setActiveL1(item.label);
    const firstSubWithChildren =
      item.children?.find((c) => c.children && c.children.length > 0) ||
      item.children?.[0];
    setActiveL2(firstSubWithChildren?.label || "");
  };

  // Top utility links row inside the frosted mega-menu (NITTE Tier 1)
  const utilityLinks = [
    ...nav.topBar.accreditations,
    ...nav.topBar.links,
    { label: "E-Resources", href: "/e-resourse", external: false },
    { label: "Gallery", href: "/gallery", external: false },
    { label: "Alumni", href: "https://seacet.edu.in/Alumni/", external: true },
    { label: "Site Map", href: "/sitemap.xml", external: false },
  ];

  // Social items for the floating vertical social card on the right (NITTE .menu-social)
  const hasWhatsapp = nav.topBar.social.some((s) => s.platform === "whatsapp");
  const socialCards = hasWhatsapp
    ? nav.topBar.social
    : [
        ...nav.topBar.social,
        {
          platform: "whatsapp",
          href: "https://api.whatsapp.com/send?phone=917353945999&",
        },
      ];

  const isHomeTop = pathname === "/" && !scrolled;

  return (
    <>
      {/* Single-Row Floating/Sticky Header (Transparent over Hero on Home, Frosted White on Scroll) */}
      <header
        className={`z-50 w-full transition-all duration-300 ${
          pathname === "/" ? "fixed top-0 left-0 right-0" : "sticky top-0"
        } ${
          isHomeTop
            ? "bg-transparent py-3 sm:py-4"
            : "bg-white/90 backdrop-blur-md shadow-md border-b border-slate-200/80 py-2"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Left: HD SEACET Emblem Logo + Matching SEACET Wordmark */}
          <Link
            href="/"
            aria-label="S.E.A. College of Engineering & Technology Home"
            className="flex items-center gap-2 sm:gap-2.5 transition-all duration-300 shrink min-w-0 bg-transparent p-0 group"
          >
            <img
              src="/assets/images/logos/seacet-emblem.png?v=2"
              alt="S.E.A. College of Engineering & Technology Logo"
              className={`w-auto object-contain shrink-0 transition-all duration-300 group-hover:scale-105 ${
                isHomeTop
                  ? "h-16 sm:h-20 lg:h-[92px] drop-shadow-[0_0_8px_rgba(255,255,255,0.55)]"
                  : "h-12 sm:h-14 lg:h-[62px]"
              }`}
            />
            <span
              className={`hidden sm:inline-block font-serif text-2xl lg:text-[32px] font-bold uppercase tracking-[0.1em] leading-none transition-colors duration-300 ${
                isHomeTop
                  ? "text-white drop-shadow-[0_2px_10px_rgba(8,56,127,0.7)]"
                  : "text-[#08387f]"
              }`}
            >
              SEACET
            </span>
          </Link>

          {/* Right Action Cluster: Admissions Pill + WhatsApp + Search + 3-Bar Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            {/* Admissions Pill CTA */}
            <Link
              href="/admission-overview"
              className={`hidden md:inline-flex items-center justify-center px-6 lg:px-7 py-2.5 rounded-full text-xs lg:text-[13px] font-semibold uppercase tracking-[0.06em] shadow-md transition-all duration-200 whitespace-nowrap border-2 ${
                isHomeTop
                  ? "bg-[#08387f] hover:bg-[#eb1f22] text-white border-[#08387f] hover:border-[#eb1f22]"
                  : "bg-[#08387f] hover:bg-transparent text-white hover:text-[#08387f] border-[#08387f]"
              }`}
            >
              Admissions 2026-27
            </Link>

            {/* WhatsApp Circular Button */}
            <a
              href="https://api.whatsapp.com/send?phone=917353945999&"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp SEACET Admissions"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#27c34c] hover:bg-white text-white hover:text-[#27c34c] border-2 border-[#27c34c] flex items-center justify-center shadow-md transition-all duration-200 shrink-0"
            >
              <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>

            {/* Search Circular Button */}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Search SEACET website"
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0 shadow-sm ${
                isHomeTop
                  ? "bg-white/80 hover:bg-white text-slate-900"
                  : "bg-slate-200/80 hover:bg-slate-300/90 text-slate-900"
              }`}
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* 3-Bar Animated Hamburger Toggle */}
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setMenuOpen((prev) => !prev);
              }}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className={`relative w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center cursor-pointer z-[1002] shrink-0 rounded-full transition-colors ${
                isHomeTop && !menuOpen ? "bg-white/85 backdrop-blur-sm shadow-sm" : ""
              }`}
            >
              <span
                className={`absolute w-6 sm:w-7 h-[3.5px] rounded-full transition-all duration-500 ${
                  menuOpen
                    ? "bg-slate-900 rotate-45 translate-y-0"
                    : "bg-slate-800 -translate-y-2"
                }`}
              />
              <span
                className={`absolute w-6 sm:w-7 h-[3.5px] rounded-full transition-all duration-500 ${
                  menuOpen
                    ? "opacity-0 -translate-x-4 bg-slate-900"
                    : "opacity-100 bg-slate-800"
                }`}
              />
              <span
                className={`absolute w-6 sm:w-7 h-[3.5px] rounded-full transition-all duration-500 ${
                  menuOpen
                    ? "bg-slate-900 -rotate-45 translate-y-0"
                    : "bg-slate-800 translate-y-2"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen 100vh Frosted-Glass Mega-Menu Overlay (NITTE-Style) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ y: "-100%", opacity: 0.4 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0.4 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[999] bg-white/90 backdrop-blur-xl overflow-y-auto"
          >
            {/* Top Bar inside Overlay */}
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-4 pb-3 flex items-center justify-between gap-4 border-b border-slate-200/70">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 min-w-0 shrink group"
              >
                <img
                  src="/assets/images/logos/seacet-emblem.png?v=2"
                  alt="S.E.A. College of Engineering & Technology"
                  className="h-12 sm:h-14 w-auto object-contain shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="leading-tight min-w-0">
                  <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#eb1f22] truncate">
                    South East Asian Education Trust
                  </span>
                  <span className="block text-sm sm:text-base font-extrabold text-[#08387f] truncate">
                    S.E.A. College of Engineering &amp; Technology
                  </span>
                  <span className="hidden sm:block text-[10.5px] font-medium text-slate-500 truncate">
                    Approved by AICTE &bull; Affiliated to VTU, Belagavi &bull; NAAC B++
                  </span>
                </div>
              </Link>

              <div className="hidden lg:flex items-center gap-4 text-xs font-bold text-[#08387f]">
                <span className="px-3 py-1.5 rounded-full bg-[#08387f]/10">
                  CET Code E153 &nbsp;|&nbsp; COMED-K E109
                </span>
                <a
                  href="tel:+917353945999"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#eb1f22] text-white hover:bg-[#c41215] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>+91 7353945999 / 6366453030</span>
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setSearchOpen(true);
                  }}
                  aria-label="Search website"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-900 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-900 hover:bg-[#eb1f22] text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Overlay Body */}
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-6 lg:py-8">
              {/* Tier 1: Top Utility Quick-Access Pill Bar with Logos & Related Icons */}
              <div className="flex flex-wrap items-center gap-1.5 pb-4 mb-5 border-b border-slate-200/80">
                {utilityLinks.map((lnk) => (
                  <UtilityPill
                    key={lnk.label}
                    item={lnk}
                    onClick={() => setMenuOpen(false)}
                  />
                ))}
              </div>

              {/* Desktop Tier 2: 3-Column Formal Frosted Mega-Menu + Right Floating Social Card */}
              <div className="hidden lg:flex items-stretch gap-5 relative">
                {/* Column 1: Level-1 Main Categories */}
                <div className="w-[24%] h-[490px] overflow-y-auto bg-slate-50/80 rounded-2xl p-3 border border-slate-200/75 space-y-1.5">
                  {nav.mainNav.map((item) => {
                    const hasChildren = item.children && item.children.length > 0;
                    const isSelected = activeL1 === item.label;
                    if (!hasChildren) {
                      return (
                        <OverlayLink
                          key={item.label}
                          item={item}
                          onClick={() => setMenuOpen(false)}
                          className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-[17px] font-bold uppercase tracking-wide text-slate-800 hover:bg-white hover:shadow-xs hover:text-[#08387f] transition-all"
                        />
                      );
                    }
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onMouseEnter={() => handleSelectL1(item)}
                        onClick={() => handleSelectL1(item)}
                        className={`w-full text-left flex items-center justify-between px-4 py-3 rounded-xl text-[17px] font-bold uppercase tracking-wide transition-all cursor-pointer ${
                          isSelected
                            ? "bg-white text-[#08387f] border-l-4 border-[#eb1f22] shadow-md"
                            : "text-slate-800 hover:bg-white/80 hover:text-[#08387f]"
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isSelected ? "text-[#eb1f22] translate-x-0.5" : "text-slate-400"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Column 2: Level-2 Sub-Categories or Direct Links */}
                <div className="w-[31%] h-[490px] overflow-y-auto pr-3 border-r border-slate-200/80">
                  <p className="px-3 pb-2.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#eb1f22]">
                    {currentL1Item?.label}
                  </p>
                  <div
                    key={currentL1Item?.label}
                    className="space-y-1"
                  >
                    {level2Items.map((sub) => {
                      const hasL3 = sub.children && sub.children.length > 0;
                      const isSelectedL2 = activeL2 === sub.label;
                      if (hasL3) {
                        return (
                          <button
                            key={sub.label}
                            type="button"
                            onMouseEnter={() => setActiveL2(sub.label)}
                            onClick={() => setActiveL2(sub.label)}
                            className={`w-full text-left flex items-center justify-between px-4 py-3 rounded-xl text-[14px] font-bold uppercase tracking-wide transition-all cursor-pointer ${
                              isSelectedL2
                                ? "bg-white text-[#08387f] border-l-4 border-[#08387f] shadow-sm"
                                : "text-slate-800 hover:bg-white/80 hover:text-[#08387f]"
                            }`}
                          >
                            <span>{sub.label}</span>
                            <ChevronRight className="w-4 h-4 shrink-0 text-slate-400" />
                          </button>
                        );
                      }
                      return (
                        <OverlayLink
                          key={sub.label}
                          item={sub}
                          onClick={() => setMenuOpen(false)}
                          className="group flex items-center justify-between px-4 py-2.5 rounded-xl text-[14.5px] font-semibold text-slate-800 hover:bg-white hover:shadow-xs hover:translate-x-1 hover:text-[#08387f] transition-all"
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Column 3: Level-3 Direct Links OR SEACET Campus Highlight Card */}
                <div className="flex-1 h-[490px] overflow-y-auto pr-2">
                  {level3Items.length > 0 ? (
                    <div>
                      <div className="flex items-center justify-between px-1 pb-3">
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#08387f]">
                          {currentL2Item?.label} Programmes
                        </p>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#eb1f22]/10 text-[#eb1f22] text-[10px] font-extrabold">
                          {level3Items.length} Available
                        </span>
                      </div>
                      <div
                        key={currentL2Item?.label}
                        className="grid grid-cols-1 gap-2"
                      >
                          {level3Items.map((leaf, i) => {
                            const hasNested =
                              leaf.children && leaf.children.length > 0;
                            const num = String(i + 1).padStart(2, "0");

                            if (hasNested) {
                              return (
                                <div
                                  key={leaf.label}
                                  className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs space-y-2.5"
                                >
                                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                                    <div className="flex items-center gap-2.5">
                                      <span className="w-7 h-7 rounded-lg bg-[#08387f] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                                        {num}
                                      </span>
                                      <span className="text-[13.5px] font-extrabold text-[#08387f]">
                                        {leaf.label}
                                      </span>
                                    </div>
                                    <span className="rounded-full bg-[#eb1f22]/10 px-2 py-0.5 text-[10px] font-extrabold text-[#eb1f22]">
                                      {leaf.children!.length} Specializations
                                    </span>
                                  </div>
                                  <div className="grid grid-cols-1 gap-1.5 pl-1">
                                    {leaf.children!.map((nested) => (
                                      <Link
                                        key={nested.label}
                                        href={nested.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="group flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-[13px] font-semibold text-slate-700 transition-all hover:border-[#08387f] hover:bg-[#08387f] hover:text-white"
                                      >
                                        <span className="truncate">
                                          {nested.label}
                                        </span>
                                        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#eb1f22] group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              );
                            }

                            const isExternal =
                              leaf.external ||
                              leaf.href.startsWith("http") ||
                              leaf.isPdf;
                            const inner = (
                              <>
                                <div className="flex items-center gap-3 min-w-0">
                                  <span className="w-7 h-7 rounded-lg bg-[#eb1f22]/10 group-hover:bg-[#eb1f22] text-[#eb1f22] group-hover:text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 transition-colors">
                                    {num}
                                  </span>
                                  <span className="text-[13.5px] font-semibold text-[#08387f] group-hover:text-white leading-snug truncate transition-colors">
                                    {leaf.label}
                                  </span>
                                </div>
                                <span className="w-7 h-7 rounded-full bg-slate-100 group-hover:bg-white/20 text-[#08387f] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                                  {isExternal ? (
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  ) : (
                                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                  )}
                                </span>
                              </>
                            );

                            return isExternal ? (
                              <a
                                key={leaf.label}
                                href={leaf.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMenuOpen(false)}
                                className="group flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-white hover:bg-[#08387f] border border-slate-200/80 hover:border-[#08387f] shadow-xs hover:shadow-lg transition-all duration-300"
                              >
                                {inner}
                              </a>
                            ) : (
                              <Link
                                key={leaf.label}
                                href={leaf.href}
                                onClick={() => setMenuOpen(false)}
                                className="group flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-white hover:bg-[#08387f] border border-slate-200/80 hover:border-[#08387f] shadow-xs hover:shadow-lg transition-all duration-300"
                              >
                                {inner}
                              </Link>
                            );
                          })}
                      </div>

                      {level3Items.length <= 4 && (
                        <div className="mt-5 rounded-2xl bg-gradient-to-r from-[#08387f] to-[#0d274a] text-white p-5 shadow-lg flex flex-col sm:flex-row items-center gap-5">
                          <img
                            src="/assets/images/campus/seacet-campus-building.jpg"
                            alt="SEACET Campus"
                            className="w-full sm:w-44 h-28 rounded-xl object-cover shrink-0 border border-white/20"
                          />
                          <div className="min-w-0 flex-1 space-y-2">
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#eb1f22] text-[9.5px] font-extrabold uppercase tracking-wider">
                              Admissions 2026–27 Open
                            </span>
                            <h4 className="text-base font-bold leading-snug">
                              {currentL2Item?.label} at S.E.A. College of Engineering &amp; Technology
                            </h4>
                            <p className="text-xs text-slate-200 leading-relaxed">
                              NAAC B++ Accredited &bull; AICTE Approved &bull; VTU Affiliated &bull; CET E153
                            </p>
                            <div className="pt-1 flex flex-wrap gap-2">
                              <Link
                                href="/admission-enquiry"
                                onClick={() => setMenuOpen(false)}
                                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white hover:bg-[#eb1f22] text-[#08387f] hover:text-white text-[11px] font-extrabold uppercase tracking-wider transition-colors"
                              >
                                <span>Apply Now</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                              <Link
                                href="/campur-tour"
                                onClick={() => setMenuOpen(false)}
                                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
                              >
                                <span>Campus Tour</span>
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col justify-between bg-white rounded-2xl border border-slate-200/80 shadow-lg p-5">
                      <div>
                        <div className="group rounded-xl overflow-hidden h-48 mb-4 border border-slate-200/80 relative">
                          <img
                            src="/assets/images/campus/seacet-campus-building.jpg"
                            alt="S.E.A. College of Engineering & Technology Campus"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#08387f]/65 via-transparent to-transparent" />
                          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[10px] font-extrabold uppercase tracking-wider text-[#08387f] shadow-sm">
                            NAAC B++ &bull; VTU Affiliated
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-[#08387f] leading-snug">
                          S.E.A. College of Engineering &amp; Technology
                        </h3>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                          Ekta Nagar, Basavanapura, Virgo Nagar Post, K.R. Puram, Bengaluru – 560049.
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2.5 pt-4">
                        <Link
                          href="/admission-enquiry"
                          onClick={() => setMenuOpen(false)}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#eb1f22] hover:bg-[#c41215] text-white text-xs font-bold shadow-md transition-all"
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>Apply / Enquire</span>
                        </Link>
                        <Link
                          href="/founder"
                          onClick={() => setMenuOpen(false)}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#08387f] hover:bg-[#0b1f3a] text-white text-xs font-bold shadow-md transition-all"
                        >
                          <span>Our Founder</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Floating Vertical Social Card (NITTE .menu-social) */}
                <div className="w-[78px] xl:w-[86px] shrink-0 rounded-2xl overflow-hidden relative flex flex-col items-center justify-center gap-4 py-6 shadow-lg">
                  <img
                    src="/assets/images/campus/seacet-campus-building.jpg"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#08387f]/85 via-[#0b1f3a]/80 to-[#eb1f22]/85" />
                  <div className="relative z-10 flex flex-col items-center gap-4">
                    {socialCards.map((s) => (
                      <a
                        key={s.platform}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.platform}
                        className={`w-10 h-10 rounded-full border-2 border-white text-white flex items-center justify-center transition-all duration-500 hover:rotate-[360deg] ${
                          SOCIAL_HOVER[s.platform] || "hover:bg-[#08387f]"
                        }`}
                      >
                        <SocialSvg platform={s.platform} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile / Tablet Accordion View inside Full-Screen Overlay */}
              <div className="lg:hidden space-y-2 pb-10">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Link
                    href="/admission-overview"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 text-center px-4 py-2.5 rounded-full bg-[#08387f] text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Admissions 2026-27
                  </Link>
                  <a
                    href="tel:+917353945999"
                    className="px-4 py-2.5 rounded-full bg-[#eb1f22] text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Now</span>
                  </a>
                </div>

                {nav.mainNav.map((item) => (
                  <MobileAccordionItem
                    key={item.label}
                    item={item}
                    onNavigate={() => setMenuOpen(false)}
                  />
                ))}

                <div className="pt-4 flex items-center justify-center gap-3">
                  {socialCards.map((s) => (
                    <a
                      key={s.platform}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.platform}
                      className="w-9 h-9 rounded-full bg-[#08387f] text-white flex items-center justify-center"
                    >
                      <SocialSvg platform={s.platform} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal (Triggered by Circular Search Button) */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1005] bg-navy-950/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200">
                <Search className="w-5 h-5 text-[#08387f] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses, departments, admissions, NAAC, placements..."
                  className="flex-1 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="w-8 h-8 rounded-full hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1">
                {searchResults.length === 0 ? (
                  <p className="text-center text-sm text-slate-500 py-8">
                    No matching pages found for &ldquo;{searchQuery}&rdquo;.
                  </p>
                ) : (
                  searchResults.map((res, idx) => (
                    <OverlayLink
                      key={`${res.href}-${idx}`}
                      item={res}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl hover:bg-slate-100 transition-colors"
                    />
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

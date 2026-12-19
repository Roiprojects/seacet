export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
  isPdf?: boolean;
  children?: NavLinkItem[];
}

export interface NavigationData {
  topBar: {
    accreditations: { label: string; href: string }[];
    codes: string[];
    links: { label: string; href: string; external?: boolean }[];
    social: { platform: string; href: string }[];
  };
  mainNav: NavLinkItem[];
  footer: {
    logo: string;
    address: string;
    phones: string[];
    emails: string[];
    social: { platform: string; href: string }[];
    columns: { title: string; links: { label: string; href: string }[] }[];
    barLinks: { label: string; href: string }[];
    copyright: string;
  };
}

export interface HomepageData {
  heroSlides: { desktopImage: string; mobileImage: string; alt: string }[];
  announcements: string[];
  vision: string;
  missions: string[];
  upcomingEvents: {
    title: string;
    details: string[];
    image: string;
    links: { label: string; href: string }[];
  }[];
  reasons: { title: string; description: string }[];
  stats: { value: string; label: string; image: string }[];
  about: {
    title: string;
    paragraphs: string[];
    ctaHref: string;
  };
  principalMessage?: {
    name: string;
    designation: string;
    image: string;
    phone: string;
    officePhone: string;
    email: string;
    paragraphs: string[];
  };
  coursesOffered: {
    category: string;
    courses: { name: string; href: string }[];
  }[];
  popularCourses: { title: string; href: string; image: string }[];
  recruiters: { image: string; alt: string }[];
  hods: { name: string; role: string; image: string; bio: string[] }[];
  testimonials: { name: string; course: string; quote: string; image: string }[];
  recentEvents: {
    title: string;
    href: string;
    image: string;
    date: string;
    meta: string[];
    description: string;
  }[];
}

export interface InlineLink {
  label: string;
  href: string;
  isPdf?: boolean;
  external?: boolean;
}

export interface ImageItem {
  src: string;
  alt: string;
}

export interface TableCell {
  text: string;
  links: InlineLink[];
  images: ImageItem[];
}

export interface FormField {
  tag: string;
  type: string;
  name: string;
  placeholder: string;
  required: boolean;
  options: string[];
}

export interface CourseAcademicTabPane {
  id: string;
  label: string;
  images: ImageItem[];
  note?: string;
}

export interface CourseAcademicTabItem {
  id: string;
  label: string;
  syllabusRows?: { title: string; href: string }[];
  panes?: CourseAcademicTabPane[];
}

export type PageBlock =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string; links: InlineLink[] }
  | { type: "list"; ordered: boolean; items: { text: string; links: InlineLink[] }[] }
  | { type: "table"; headers: string[][]; rows: TableCell[][] }
  | { type: "images"; items: ImageItem[] }
  | { type: "image_link"; src: string; alt: string; href: string; label: string }
  | { type: "link"; label: string; href: string; isPdf?: boolean; external?: boolean }
  | { type: "iframe"; src: string; title: string }
  | { type: "form"; id: string; fields: FormField[] }
  | { type: "course_academic_tabs"; tabs: CourseAcademicTabItem[] };

export interface PageContent {
  slug: string;
  originalUrl: string;
  title: string;
  metaDescription: string;
  heading: string;
  bannerImage: string;
  blocks: PageBlock[];
}

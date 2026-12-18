import { notFound } from "next/navigation";
import type { Metadata } from "next";
import pagesData from "@/data/pages.json";
import type { PageContent } from "@/types";
import InternalPageView from "@/components/pages/InternalPageView";

const pages = pagesData as Record<string, PageContent>;

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({
    slug: slug.split("/"),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const joined = slug.map((s) => decodeURIComponent(s)).join("/");
  const page = pages[joined];
  if (!page) {
    return { title: "Page Not Found" };
  }
  return {
    title: page.title || page.heading,
    description:
      page.metaDescription ||
      `${page.heading} — S.E.A. College of Engineering & Technology (SEACET), Bangalore.`,
    alternates: {
      canonical: `https://seacet.edu.in/${page.slug}`,
    },
    openGraph: {
      title: page.title || page.heading,
      description:
        page.metaDescription ||
        `${page.heading} — S.E.A. College of Engineering & Technology (SEACET).`,
      url: `https://seacet.edu.in/${page.slug}`,
    },
  };
}

export default async function DynamicInternalPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const joined = slug.map((s) => decodeURIComponent(s)).join("/");
  const page = pages[joined];

  if (!page) {
    notFound();
  }

  return <InternalPageView page={page} />;
}

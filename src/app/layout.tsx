import type { Metadata } from "next";
import { Inter, Manrope, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/navigation/Header";
import Footer from "@/components/footer/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://seacet.edu.in"),
  title: {
    default: "S.E.A - College of Engineering & Technology",
    template: "%s | S.E.A College of Engineering & Technology",
  },
  description:
    "SEA College of Engineering & Technology (SEACET) in Bangalore offers accredited B.E, M.Tech, and MBA programs with a focus on academic excellence, research, and innovation. Discover a vibrant campus life and industry-aligned curriculum.",
  keywords: [
    "engineering college in Bangalore",
    "SEA College of Engineering and Technology",
    "SEACET",
    "top engineering colleges in Karnataka",
    "B.E programs Bangalore",
    "M.Tech programs Bangalore",
    "MBA programs Bangalore",
    "engineering admissions Bangalore",
    "SEA Group of Institutions",
    "private engineering college Bangalore",
    "campus placements Bangalore",
    "VTU affiliated colleges",
  ],
  authors: [{ name: "SEA College of Engineering & Technology" }],
  openGraph: {
    title: "SEA College of Engineering & Technology | SEACET Bangalore",
    description:
      "Join one of Bangalore's leading engineering institutions offering B.Tech, M.Tech, and MBA programs with modern infrastructure and strong placement support.",
    url: "https://seacet.edu.in/",
    siteName: "S.E.A College of Engineering & Technology",
    images: [{ url: "/assets/images/logo.png" }],
    type: "website",
  },
  alternates: {
    canonical: "https://seacet.edu.in/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "S.E.A. College of Engineering & Technology",
    alternateName: "SEACET",
    url: "https://seacet.edu.in",
    logo: "https://seacet.edu.in/assets/images/logos/logo-03.png",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ayyappa Nagar, Devasandra Main Road, K.R. Puram",
      addressLocality: "Bangalore",
      postalCode: "560049",
      addressCountry: "IN",
    },
    telephone: ["+917353945999", "+9108025613418"],
    email: "seaeduinfo@seaedu.ac.in",
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${dmSerif.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased bg-white text-slate-800">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

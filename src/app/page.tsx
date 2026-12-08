import type { Metadata } from "next";
import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar";
import { Categories } from "@/components/landing/categories";
import { Community } from "@/components/landing/community";
import { FreshFinds } from "@/components/landing/fresh-finds";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Stores } from "@/components/landing/stores";
import { Trending } from "@/components/landing/trending";
import { TrustStrip } from "@/components/landing/trust-strip";
import { FinalCallToAction } from "@/components/landing/final-call-to-action";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const absoluteSiteUrl = siteUrl ? new URL("/", siteUrl).toString() : undefined;
const organizationId = absoluteSiteUrl
  ? `${absoluteSiteUrl}#organization`
  : undefined;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "UniBuy",
      url: absoluteSiteUrl,
      logo: siteUrl ? new URL("/assets/logo.jpeg", siteUrl).toString() : undefined,
    },
    {
      "@type": "WebSite",
      "@id": absoluteSiteUrl ? `${absoluteSiteUrl}#website` : undefined,
      name: "UniBuy",
      url: absoluteSiteUrl,
      publisher: organizationId ? { "@id": organizationId } : undefined,
    },
  ],
};

const structuredDataJson = JSON.stringify(structuredData).replace(/</g, "\\u003c");

export const metadata: Metadata = {
  title: { absolute: "UniBuy | Buy and sell with students" },
  description:
    "Discover student-owned stores, campus essentials, and great finds on UniBuy.",
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  alternates: {
    canonical: absoluteSiteUrl,
  },
  openGraph: {
    title: "UniBuy | Buy and sell with students",
    description:
      "Discover student-owned stores, campus essentials, and great finds on UniBuy.",
    type: "website",
    url: siteUrl ? new URL(siteUrl) : undefined,
    images: ["/assets/logo.jpeg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniBuy | Buy and sell with students",
    description:
      "Discover student-owned stores, campus essentials, and great finds on UniBuy.",
    images: ["/assets/logo.jpeg"],
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Categories />
        <Trending />
        <HowItWorks />
        <Stores />
        <FreshFinds />
        <Community />
        <FinalCallToAction />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredDataJson }}
      />
    </>
  );
}

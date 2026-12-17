import type { Metadata } from "next";
import { Container } from "@/components/shared/container";
import { TERMS_VERSION } from "@/lib/legal";

function getCanonical(path: string): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  return siteUrl ? new URL(path, siteUrl).toString() : path;
}

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Read the Terms of Service for using UniBuy.",
  alternates: { canonical: getCanonical("/terms") },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background py-12 sm:py-16">
      <Container>
        <article className="mx-auto grid w-full max-w-3xl gap-6 rounded-xl border border-border bg-surface p-6 shadow-card sm:p-10">
          <header className="grid gap-2">
            <h1 className="text-2xl font-bold leading-8 text-foreground sm:text-4xl">
              Terms of Service
            </h1>
            <p className="text-sm leading-5 text-muted">
              Last updated: {TERMS_VERSION}
            </p>
          </header>
          <p className="text-base leading-6 text-foreground">
            This document is being finalized.
          </p>
        </article>
      </Container>
    </main>
  );
}

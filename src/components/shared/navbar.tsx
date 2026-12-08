"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./logo";

const links = [
  { label: "Marketplace", href: "/marketplace" },
  { label: "Explore Stores", href: "/stores" },
  { label: "Categories", href: "/categories" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface shadow-card">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-full max-w-content items-center justify-between gap-3 px-4 py-2 sm:px-8 sm:py-3 lg:py-4"
      >
        <Logo className="shrink-0" imageClassName="w-32 sm:w-40 lg:w-48" />

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-sm text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="ml-64 rounded-sm text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-primary bg-primary px-6 py-2.5 text-base font-semibold text-surface shadow-button transition-colors hover:border-primary-dark hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Get Started <span aria-hidden="true">→</span>
          </Link>
        </div>

        <Link
          href="/signup"
          className="ml-auto inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-primary bg-primary px-4 text-sm font-semibold text-surface shadow-button transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
        >
          Get Started <span aria-hidden="true">→</span>
        </Link>

        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-transparent bg-surface text-foreground hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span className="h-0.5 w-5 rounded-full bg-current" />
            <span className="h-0.5 w-5 rounded-full bg-current" />
            <span className="h-0.5 w-5 rounded-full bg-current" />
          </span>
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full border-b border-border bg-surface px-6 py-4 shadow-card sm:px-8 lg:hidden"
        >
          <div className="mx-auto flex w-full max-w-content flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-4 py-3 text-base font-medium text-foreground hover:bg-primary-soft hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/signup"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-primary bg-primary px-6 py-2.5 text-base font-semibold text-surface shadow-button hover:border-primary-dark hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

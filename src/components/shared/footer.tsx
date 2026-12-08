import Link from "next/link";
import { Container } from "./container";
import { Logo } from "./logo";

const footerGroups = [
  {
    heading: "Explore",
    links: [
      { label: "Marketplace", href: "/marketplace" },
      { label: "Student Stores", href: "/stores" },
      { label: "Categories", href: "/categories" },
    ],
  },
  {
    heading: "Sell on UniBuy",
    links: [
      { label: "Become a Vendor", href: "/signup" },
      { label: "Plans & Pricing", href: "/pricing" },
      { label: "Seller Dashboard", href: "/dashboard" },
    ],
  },
  {
    heading: "UniBuy",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Log in", href: "/login" },
      { label: "Join the Community", href: "/signup" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
          <div className="max-w-sm">
            <Logo imageClassName="h-12 w-40 sm:h-14 sm:w-48" />
            <p className="mt-4 text-sm leading-6 text-muted">
              Made for students. Built for possibilities.
              <br />
              Your campus community, connected.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-3 gap-x-3 gap-y-8 sm:gap-x-10"
          >
            {footerGroups.map((group) => (
              <div key={group.heading} className="min-w-0">
                <h2 className="text-xs font-semibold leading-4 text-foreground sm:text-sm sm:leading-5">
                  {group.heading}
                </h2>
                <ul className="mt-3 grid gap-2 sm:mt-4 sm:gap-3">
                  {group.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="break-words text-xs leading-4 text-muted transition-colors hover:text-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-sm sm:leading-5"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex items-center justify-between gap-3 border-t border-border pt-6 text-xs leading-4 text-muted sm:mt-12 sm:text-sm sm:leading-5">
          <span>© 2026 UniBuy. All rights reserved.</span>
          <span>Made with love for campus life.</span>
        </div>
      </Container>
    </footer>
  );
}

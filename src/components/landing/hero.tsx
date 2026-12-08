import Image from "next/image";
import Link from "next/link";
import { LandingIcon } from "./icon";

const studentColors = ["bg-accent", "bg-primary", "bg-success", "bg-primary-dark"];

export function Hero() {
  return (
    <section className="relative isolate min-h-hero-mobile overflow-hidden bg-primary-wash xl:min-h-hero-desktop">
      <Image
        src="/assets/student-shopping-cozy-desk-hero.png"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-surface/95 via-surface/75 to-surface/25" />
      <div className="mx-auto flex min-h-hero-mobile max-w-content items-start px-6 py-10 sm:px-8 xl:min-h-hero-desktop xl:items-center xl:py-16">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-surface/90 px-4 py-2 text-xs font-semibold leading-4 tracking-widest text-accent shadow-card">
            <span aria-hidden="true">✦</span> MADE FOR STUDENTS, BY STUDENTS
          </p>
          <h1 className="mt-5 max-w-3xl text-hero-mobile font-bold leading-none tracking-tight text-foreground sm:text-6xl xl:mt-8 xl:text-hero">
            <span className="block">Your Campus.</span>
            <span className="xl:block">
              <em className="font-bold italic text-accent xl:block">Your Marketplace.</em>
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-5 text-muted sm:text-base sm:leading-6 xl:mt-7">
            Discover amazing deals, explore student-owned stores and turn what you own into something valuable. Everything your campus community needs, in one marketplace.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 sm:gap-3 xl:mt-8">
            <Link
              href="/signup"
              className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-primary bg-primary px-3 text-xs font-semibold text-surface shadow-button transition-colors hover:border-primary-dark hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-2 sm:px-6 sm:text-base"
            >
              Become a Vendor <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href="/marketplace"
              className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-surface bg-surface px-3 text-xs font-semibold text-primary shadow-card transition-colors hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-2 sm:px-6 sm:text-base"
            >
              Continue as a Buyer <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="mt-5 flex items-center gap-3 xl:mt-8">
            <div className="flex -space-x-2" aria-label="Student community avatars">
              {studentColors.map((color, index) => (
                <span
                  key={color}
                  className={`flex size-8 items-center justify-center rounded-full border-2 border-surface text-xs font-semibold text-surface ${color}`}
                >
                  {["DA", "AM", "TO", "KA"][index]}
                </span>
              ))}
            </div>
            <p className="max-w-xs text-xs leading-4 text-muted">
              <strong className="font-semibold text-foreground">2,000+ students</strong> are already part of the community
              <br />
              <span className="text-accent">★★★★★</span> A little campus love. A lot of possibilities.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 rounded-xl border border-border bg-surface/90 px-4 py-3 shadow-floating sm:bottom-8 sm:left-auto sm:right-8 sm:min-w-72 xl:bottom-12 xl:right-16">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full text-success">
          <LandingIcon name="check" className="size-7" />
        </span>
        <p className="text-xs leading-4 text-muted">
          <strong className="block text-sm font-semibold text-foreground">Great finds. Real students.</strong>
          Your next favourite thing is on campus.
        </p>
      </div>
    </section>
  );
}

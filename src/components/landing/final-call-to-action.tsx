import Link from "next/link";
import { Container } from "@/components/shared/container";

export function FinalCallToAction() {
  return (
    <section className="bg-primary-dark py-12 text-center text-surface sm:py-20 xl:py-24">
      <Container>
        <h2 className="mx-auto max-w-4xl text-2xl font-bold leading-8 tracking-tight sm:text-4xl sm:leading-[2.75rem]">
          Your next chapter starts on UniBuy.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-5 text-surface/80 sm:text-base sm:leading-6">
          Launch your store. Find your next favourite thing. Be part of it.
        </p>
        <Link
          href="/signup"
          className="mx-auto mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-surface bg-surface px-6 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface sm:min-w-72 sm:text-base"
        >
          Join the Campus Community <span aria-hidden="true">→</span>
        </Link>
      </Container>
    </section>
  );
}

import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { ForgotPasswordForm } from "./forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot Password",
  robots: { index: false, follow: false },
};

type ForgotPasswordPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function ForgotPasswordPage({
  searchParams,
}: ForgotPasswordPageProps) {
  const { error } = await searchParams;

  return (
    <main className="min-h-screen bg-background px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto grid min-h-[calc(100svh-3rem)] w-full max-w-content overflow-hidden rounded-xl border border-border bg-surface shadow-floating sm:min-h-[calc(100svh-5rem)] lg:grid-cols-2">
        <section className="flex min-w-0 flex-col p-6 sm:p-10 lg:p-12">
          <Logo
            size="small"
            imageClassName="!h-10 !w-32 !object-contain sm:!h-12 sm:!w-40"
          />
          <div className="mx-auto my-10 grid w-full max-w-md gap-8 sm:my-12 lg:my-auto">
            <header className="grid gap-3 text-center lg:text-left">
              <p className="text-xs font-semibold uppercase text-accent">
                Account help
              </p>
              <h1 className="text-2xl font-bold leading-8 text-foreground sm:text-4xl">
                Reset your password.
              </h1>
              <p className="text-sm leading-5 text-muted sm:text-base sm:leading-6">
                Enter the email address linked to your account and we’ll send a reset link.
              </p>
            </header>
            <ForgotPasswordForm linkInvalid={error === "link_invalid"} />
            <p className="text-center text-sm leading-5 text-muted">
              Remembered your password?{" "}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                Log in
              </Link>
            </p>
          </div>
          <p className="mt-auto hidden text-xs leading-4 text-muted sm:block">
            Your campus community, connected.
          </p>
        </section>

        <aside className="relative order-first h-48 overflow-hidden bg-primary-wash lg:order-last lg:h-auto lg:min-h-hero-desktop">
          <Image
            src="/assets/student-shopping-cozy-desk-hero.png"
            alt="A student shopping online at a desk"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 grid gap-2 p-5 text-surface sm:gap-3 sm:p-12">
            <h2 className="max-w-lg text-xl font-semibold leading-7 sm:text-4xl">
              Your campus. Your marketplace.
            </h2>
            <p className="max-w-md text-sm leading-5 text-surface/90 sm:text-base sm:leading-6">
              Find what you need and support the students building something of their own.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { Container } from "@/components/shared/container";
import { LogoutButton } from "@/components/shared/logout-button";
import { requireOnboardedSeller } from "@/lib/auth/session";

// Private page: needs the signed-in user before rendering; not indexed.
export const instant = false;

export const metadata: Metadata = {
  title: "Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DashboardPage() {
  const { profile } = await requireOnboardedSeller("/dashboard");

  return (
    <main className="min-h-screen bg-background py-12 sm:py-16">
      <Container>
        <section className="mx-auto grid w-full max-w-2xl gap-6 rounded-xl border border-border bg-surface p-6 shadow-card sm:p-8">
          <h1 className="text-2xl font-semibold leading-8 text-foreground sm:text-4xl">
            Welcome, {profile.display_name ?? "there"}
          </h1>
          <div>
            <LogoutButton />
          </div>
        </section>
      </Container>
    </main>
  );
}
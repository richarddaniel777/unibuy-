import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Container } from "@/components/shared/container";
import { LogoutButton } from "@/components/shared/logout-button";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Onboarding",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function OnboardingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("onboarding_completed")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.onboarding_completed === true) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-background py-12 sm:py-16">
      <Container>
        <section className="mx-auto grid w-full max-w-2xl gap-6 rounded-xl border border-border bg-surface p-6 shadow-card sm:p-8">
          <h1 className="text-2xl font-semibold leading-8 text-foreground sm:text-4xl">
            Onboarding coming next
          </h1>
          <div>
            <LogoutButton />
          </div>
        </section>
      </Container>
    </main>
  );
}

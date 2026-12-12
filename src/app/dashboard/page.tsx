import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Container } from "@/components/shared/container";
import { LogoutButton } from "@/components/shared/logout-button";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name, onboarding_completed")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.onboarding_completed !== true) {
    redirect("/onboarding");
  }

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

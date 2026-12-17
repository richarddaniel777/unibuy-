import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { getSafeRedirect } from "@/lib/utils/safe-redirect";
import { createClient } from "@/lib/supabase/server";

// Every page and server action under /dashboard must call requireOnboardedSeller itself; the proxy is only a convenience.

export type SellerProfile = {
  id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  status: string;
  onboarding_completed: boolean;
  listings_visible: boolean;
};

const getCurrentUser = cache(async (): Promise<User | null> => {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  return error ? null : data.user;
});

export const getProfile = cache(
  async (userId: string): Promise<SellerProfile | null> => {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("profiles")
      .select(
        "id, username, display_name, avatar_url, status, onboarding_completed, listings_visible",
      )
      .eq("id", userId)
      .maybeSingle();

    return error ? null : data;
  },
);

export async function requireUser(returnTo?: string): Promise<User> {
  const user = await getCurrentUser();
  if (user) return user;

  const safeReturnTo = returnTo ? getSafeRedirect(returnTo) : null;
  const next =
    safeReturnTo && safeReturnTo === returnTo
      ? `?next=${encodeURIComponent(safeReturnTo)}`
      : "";

  redirect(`/login${next}`);
}

export async function requireOnboardedSeller(returnTo?: string): Promise<{
  user: User;
  profile: SellerProfile;
}> {
  const user = await requireUser(returnTo);
  const profile = await getProfile(user.id);

  if (profile?.status === "suspended") {
    redirect("/login?error=suspended");
  }

  if (!profile || !profile.onboarding_completed) {
    redirect("/onboarding");
  }

  return { user, profile };
}

export async function requireNotOnboarded(): Promise<{
  user: User;
  profile: SellerProfile | null;
}> {
  const user = await requireUser("/onboarding");
  const profile = await getProfile(user.id);

  if (profile?.onboarding_completed) {
    redirect("/dashboard");
  }

  return { user, profile };
}

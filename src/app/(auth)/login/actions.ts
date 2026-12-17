"use server";

import { createClient } from "@/lib/supabase/server";
import { getSafeRedirect } from "@/lib/utils/safe-redirect";
import { loginSchema, type LoginInput } from "@/lib/validation/auth";
import { headers } from "next/headers";

export type LoginActionResult =
  | { status: "success"; redirectTo: string }
  | { status: "unconfirmed" }
  | { status: "error" };

export type ResendConfirmationResult =
  | { status: "success" }
  | { status: "error" };

const isValidRequestOrigin = async () => {
  const requestOrigin = (await headers()).get("origin");
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!requestOrigin || !configuredSiteUrl) return false;

  try {
    return new URL(requestOrigin).origin === new URL(configuredSiteUrl).origin;
  } catch {
    return false;
  }
};

const isValidCaptchaToken = (token: string) =>
  typeof token === "string" && token.length > 0 && token.length <= 2048;

export async function loginAction(
  input: LoginInput,
  captchaToken: string,
  next: string | null,
): Promise<LoginActionResult> {
  const parsedInput = loginSchema.safeParse(input);

  if (
    !parsedInput.success ||
    !isValidCaptchaToken(captchaToken) ||
    !(await isValidRequestOrigin())
  ) {
    return { status: "error" };
  }

  try {
    const supabase = await createClient();
    const { data: signInData, error } = await supabase.auth.signInWithPassword({
      email: parsedInput.data.email,
      password: parsedInput.data.password,
      options: { captchaToken },
    });

    if (error) {
      if (
        error.code === "email_not_confirmed" ||
        /email not confirmed/i.test(error.message)
      ) {
        return { status: "unconfirmed" };
      }

      return { status: "error" };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("onboarding_completed")
      .eq("id", signInData.user.id)
      .maybeSingle();

    return {
      status: "success",
      redirectTo:
        profile?.onboarding_completed === true
          ? getSafeRedirect(next)
          : "/onboarding",
    };
  } catch {
    return { status: "error" };
  }
}

export async function resendConfirmationAction(
  email: string,
  captchaToken: string,
): Promise<ResendConfirmationResult> {
  const parsedEmail = loginSchema.shape.email.safeParse(email);

  if (
    !parsedEmail.success ||
    !isValidCaptchaToken(captchaToken) ||
    !(await isValidRequestOrigin())
  ) {
    return { status: "error" };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: parsedEmail.data,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/onboarding`,
        captchaToken,
      },
    });

    return error ? { status: "error" } : { status: "success" };
  } catch {
    return { status: "error" };
  }
}

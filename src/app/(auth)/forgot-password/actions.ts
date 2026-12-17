"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { forgotPasswordSchema } from "@/lib/validation/auth";

const RESET_SENT_MESSAGE =
  "If an account exists for that email, we've sent a password reset link.";
const RATE_LIMIT_MESSAGE = "Too many requests. Please try again later.";
const CAPTCHA_ERROR_MESSAGE = "Please complete the security check and try again.";
const GENERIC_ERROR_MESSAGE = "Please try again in a moment.";

export type ForgotPasswordActionResult =
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldError?: string };

export async function forgotPasswordAction(
  email: string,
  captchaToken: string,
): Promise<ForgotPasswordActionResult> {
  const parsedEmail = forgotPasswordSchema.safeParse({ email });
  if (!parsedEmail.success) {
    return {
      status: "error",
      message: "Please review the highlighted field.",
      fieldError: parsedEmail.error.issues[0]?.message ?? "Enter a valid email address",
    };
  }

  if (
    typeof captchaToken !== "string" ||
    captchaToken.length === 0 ||
    captchaToken.length > 2048
  ) {
    return { status: "error", message: CAPTCHA_ERROR_MESSAGE };
  }

  try {
    const requestOrigin = (await headers()).get("origin");
    const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

    if (
      !requestOrigin ||
      !configuredSiteUrl ||
      new URL(requestOrigin).origin !== new URL(configuredSiteUrl).origin
    ) {
      return { status: "error", message: GENERIC_ERROR_MESSAGE };
    }

    const supabase = await createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(
      parsedEmail.data.email,
      {
        redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/reset-password`,
        captchaToken,
      },
    );

    if (error?.status === 429 || error?.code === "over_email_send_rate_limit") {
      return { status: "error", message: RATE_LIMIT_MESSAGE };
    }

    if (error?.code === "captcha_failed" || error?.code === "captcha_required") {
      return { status: "error", message: CAPTCHA_ERROR_MESSAGE };
    }

    return { status: "success", message: RESET_SENT_MESSAGE };
  } catch {
    return { status: "success", message: RESET_SENT_MESSAGE };
  }
}

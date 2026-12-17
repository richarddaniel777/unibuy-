"use server";

import { z } from "zod";
import { TERMS_VERSION } from "@/lib/legal";
import { createClient } from "@/lib/supabase/server";
import { signUpSchema, type SignUpInput } from "@/lib/validation/auth";
import { headers } from "next/headers";

const signUpWithConsentSchema = signUpSchema.extend({
  acceptTerms: z.boolean().refine((accepted) => accepted, {
    message: "You must accept the Terms and Privacy Policy",
  }),
});

type SignUpInputWithConsent = SignUpInput & { acceptTerms: boolean };
type SignUpField = keyof SignUpInputWithConsent;

export type SignUpActionResult =
  | { status: "success"; message: string }
  | {
      status: "error";
      message: string;
      fieldErrors?: Partial<Record<SignUpField, string>>;
    };

const GENERIC_SUCCESS = "Check your email to confirm your account.";
const GENERIC_FAILURE =
  "We couldn't create your account right now. Please try again.";

export async function signUpAction(
  input: SignUpInputWithConsent,
  captchaToken: string,
): Promise<SignUpActionResult> {
  const parsedInput = signUpWithConsentSchema.safeParse(input);

  if (!parsedInput.success) {
    const flattenedErrors = parsedInput.error.flatten().fieldErrors;
    const fieldErrors: Partial<Record<SignUpField, string>> = {};

    for (const field of ["email", "password", "confirmPassword", "acceptTerms"] as const) {
      const message = flattenedErrors[field]?.[0];
      if (message) fieldErrors[field] = message;
    }

    return {
      status: "error",
      message: "Please review the highlighted fields.",
      fieldErrors,
    };
  }

  if (
    typeof captchaToken !== "string" ||
    captchaToken.length === 0 ||
    captchaToken.length > 2048
  ) {
    return {
      status: "error",
      message: "Please complete the security check and try again.",
    };
  }

  try {
    const requestOrigin = (await headers()).get("origin");
    const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

    if (
      !requestOrigin ||
      !configuredSiteUrl ||
      new URL(requestOrigin).origin !== new URL(configuredSiteUrl).origin
    ) {
      return { status: "error", message: GENERIC_FAILURE };
    }

    const supabase = await createClient();
    const { error } = await supabase.auth.signUp({
      email: parsedInput.data.email,
      password: parsedInput.data.password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/onboarding`,
        captchaToken,
        data: { terms_version: TERMS_VERSION },
      },
    });

    if (error) {
      if (error.code === "user_already_exists") {
        return { status: "success", message: GENERIC_SUCCESS };
      }

      return { status: "error", message: GENERIC_FAILURE };
    }

    return { status: "success", message: GENERIC_SUCCESS };
  } catch {
    return { status: "error", message: GENERIC_FAILURE };
  }
}

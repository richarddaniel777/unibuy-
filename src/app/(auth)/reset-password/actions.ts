"use server";

import { z } from "zod";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(72, "Password must be 72 characters or fewer")
  .regex(/[A-Za-z]/, "Password must contain at least one letter")
  .regex(/[0-9]/, "Password must contain at least one number");

const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type ResetPasswordActionState = {
  status: "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"password" | "confirmPassword", string>>;
};

const GENERIC_FAILURE =
  "We could not update your password. Please request a new link.";

export async function resetPasswordAction(
  password: string,
  confirmPassword: string,
): Promise<ResetPasswordActionState> {
  const parsed = resetPasswordSchema.safeParse({ password, confirmPassword });

  if (!parsed.success) {
    const fieldErrors: ResetPasswordActionState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (
        (field === "password" || field === "confirmPassword") &&
        !fieldErrors[field]
      ) {
        fieldErrors[field] = issue.message;
      }
    }
    return {
      status: "error",
      message: "Please review the highlighted fields.",
      fieldErrors,
    };
  }

  let redirectAfterSuccess = false;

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
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();
    if (authError || !user) {
      return { status: "error", message: GENERIC_FAILURE };
    }

    const { error: updateError } = await supabase.auth.updateUser({
      password: parsed.data.password,
    });
    if (updateError) {
      return { status: "error", message: GENERIC_FAILURE };
    }

    const { error: signOutError } = await supabase.auth.signOut({
      scope: "others",
    });
    if (signOutError) {
      return { status: "error", message: GENERIC_FAILURE };
    }

    redirectAfterSuccess = true;
  } catch {
    return { status: "error", message: GENERIC_FAILURE };
  }

  if (redirectAfterSuccess) redirect("/login?reset=success");
  return { status: "error", message: GENERIC_FAILURE };
}

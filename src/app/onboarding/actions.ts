"use server";

import sharp from "sharp";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getProfile, requireUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import {
  formatCityAndArea,
  onboardingSchema,
  usernameSchema,
  type OnboardingInput,
} from "@/lib/validation/onboarding";

type OnboardingField = keyof OnboardingInput;

export type OnboardingActionState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Partial<Record<OnboardingField | "avatar", string>>;
};

type UsernameAvailabilityResult =
  | { available: boolean }
  | { message: string };

const GENERIC_FAILURE =
  "We could not save your details. Please try again.";

function logStepError(label: string, error: { code?: string; message: string }): void {
  if (process.env.NODE_ENV === "development") {
    console.error(label, error.code, error.message);
  }
}

function logValidationFailure(fieldNames: string[]): void {
  if (process.env.NODE_ENV === "development") {
    console.error("validation failed", fieldNames);
  }
}

async function hasValidRequestOrigin(): Promise<boolean> {
  const requestOrigin = (await headers()).get("origin");
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!requestOrigin || !configuredSiteUrl) return false;

  try {
    return new URL(requestOrigin).origin === new URL(configuredSiteUrl).origin;
  } catch {
    return false;
  }
}

function getStringField(formData: FormData, name: OnboardingField): string | null {
  const value = formData.get(name);
  return typeof value === "string" ? value : null;
}

function getValidationFieldErrors(
  issues: Array<{ path: PropertyKey[]; message: string }>,
): Partial<Record<OnboardingField, string>> {
  const fieldErrors: Partial<Record<OnboardingField, string>> = {};

  for (const issue of issues) {
    const field = issue.path[0];
    if (
      typeof field === "string" &&
      ["displayName", "username", "city", "area", "campus", "whatsapp"].includes(field) &&
      !fieldErrors[field as OnboardingField]
    ) {
      fieldErrors[field as OnboardingField] = issue.message;
    }
  }

  return fieldErrors;
}

function escapeLikePattern(value: string): string {
  return value.replace(/[\\%_]/g, "\\$&");
}

export async function checkUsernameAvailable(
  username: string,
): Promise<UsernameAvailabilityResult> {
  const user = await requireUser("/onboarding");

  if (!(await hasValidRequestOrigin())) {
    return { message: "We couldn't check that username. Please try again." };
  }

  const parsedUsername = usernameSchema.safeParse(username);
  if (!parsedUsername.success) {
    return { message: parsedUsername.error.issues[0]?.message ?? "Enter a valid username" };
  }

  try {
    const supabase = await createClient();

    const { data: profile, error } = await supabase
      .from("profiles")
      .select("id")
      .ilike("username", escapeLikePattern(parsedUsername.data))
      .neq("id", user.id)
      .limit(1)
      .maybeSingle();

    if (error) {
      return { message: "We couldn't check that username. Please try again." };
    }

    return { available: profile === null };
  } catch {
    return { message: "We couldn't check that username. Please try again." };
  }
}

export async function completeOnboarding(
  _previousState: OnboardingActionState,
  formData: FormData,
): Promise<OnboardingActionState> {
  const user = await requireUser("/onboarding");
  const profile = await getProfile(user.id);

  if (!profile) {
    return { status: "error", message: GENERIC_FAILURE };
  }

  if (profile.onboarding_completed) redirect("/dashboard");

  if (!(await hasValidRequestOrigin())) {
    return { status: "error", message: GENERIC_FAILURE };
  }

  let supabase: Awaited<ReturnType<typeof createClient>>;

  try {
    supabase = await createClient();
  } catch {
    return { status: "error", message: GENERIC_FAILURE };
  }

  const fieldNames = ["displayName", "username", "city", "area", "campus", "whatsapp"] as const;
  const submittedFields: Partial<Record<OnboardingField, string>> = {};

  for (const field of fieldNames) {
    const value = getStringField(formData, field);
    if (value === null) {
      if (field === "campus") {
        submittedFields.campus = "";
        continue;
      }

      logValidationFailure([field]);
      return {
        status: "error",
        message: "Please review the highlighted fields.",
        fieldErrors: { [field]: "Enter a valid value" },
      };
    }
    submittedFields[field] = value;
  }

  const campusValue = submittedFields.campus?.trim();
  const parsedInput = onboardingSchema.safeParse({
    ...submittedFields,
    campus: campusValue ? campusValue : undefined,
  });

  if (!parsedInput.success) {
    logValidationFailure(
      [...new Set(parsedInput.error.issues.map((issue) => issue.path[0]).filter((field): field is string => typeof field === "string"))],
    );
    return {
      status: "error",
      message: "Please review the highlighted fields.",
      fieldErrors: getValidationFieldErrors(parsedInput.error.issues),
    };
  }

  const avatarEntry = formData.get("avatar");
  let avatarFile: File | null = null;

  if (avatarEntry instanceof File) {
    if (avatarEntry.size > 0) avatarFile = avatarEntry;
  } else if (typeof avatarEntry === "string") {
    if (avatarEntry.length > 0) {
      return {
        status: "error",
        message: "Please choose a valid profile image.",
        fieldErrors: { avatar: "Choose an image file." },
      };
    }
  } else if (avatarEntry !== null) {
    return {
      status: "error",
      message: "Please choose a valid profile image.",
      fieldErrors: { avatar: "Choose an image file." },
    };
  }

  if (avatarFile && avatarFile.size > 2 * 1024 * 1024) {
    return {
      status: "error",
      message: "Please choose a smaller profile image.",
      fieldErrors: { avatar: "The image must be 2 MB or smaller." },
    };
  }

  let avatarUrl = profile.avatar_url;

  if (avatarFile) {
    try {
      const imageBytes = Buffer.from(await avatarFile.arrayBuffer());
      const image = sharp(imageBytes);
      const metadata = await image.metadata();

      if (!metadata.format || !["jpeg", "png", "webp"].includes(metadata.format)) {
        return {
          status: "error",
          message: "Please choose a JPEG, PNG, or WebP image.",
          fieldErrors: { avatar: "Use a JPEG, PNG, or WebP image." },
        };
      }

      const webpImage = await image
        .rotate()
        .resize(512, 512, { fit: "cover" })
        .webp({ quality: 80 })
        .toBuffer();
      const storagePath = `${user.id}/avatar.webp`;
      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(storagePath, webpImage, {
          contentType: "image/webp",
          upsert: true,
        });

      if (uploadError) {
        logStepError("avatar upload failed", uploadError);
        return { status: "error", message: GENERIC_FAILURE };
      }

      const { data: publicUrlData } = supabase.storage
        .from("avatars")
        .getPublicUrl(storagePath);
      const publicUrl = new URL(publicUrlData.publicUrl);
      publicUrl.searchParams.set("v", Date.now().toString());
      avatarUrl = publicUrl.toString();
    } catch {
      return {
        status: "error",
        message: "Please choose a valid JPEG, PNG, or WebP profile image.",
        fieldErrors: { avatar: "The selected file could not be processed as an image." },
      };
    }
  }

  try {
    const { error: contactError } = await supabase.from("seller_contacts").upsert(
      {
        seller_id: user.id,
        whatsapp_number: parsedInput.data.whatsapp,
      },
      { onConflict: "seller_id" },
    );

    if (contactError) {
      logStepError("seller_contacts upsert failed", contactError);
      return { status: "error", message: GENERIC_FAILURE };
    }

    const location = formatCityAndArea(parsedInput.data.city, parsedInput.data.area);
    const { error: profileError } = await supabase
      .from("profiles")
      .update({
        display_name: parsedInput.data.displayName,
        username: parsedInput.data.username,
        city: location.city,
        area: location.area,
        campus: parsedInput.data.campus || null,
        avatar_url: avatarUrl,
        onboarding_completed: true,
      })
      .eq("id", user.id);

    if (profileError?.code === "23505") {
      logStepError("profiles update failed", profileError);
      return {
        status: "error",
        message: GENERIC_FAILURE,
        fieldErrors: { username: "That username is taken" },
      };
    }

    if (profileError) {
      logStepError("profiles update failed", profileError);
      return { status: "error", message: GENERIC_FAILURE };
    }
  } catch {
    return { status: "error", message: GENERIC_FAILURE };
  }

  redirect("/dashboard");
}

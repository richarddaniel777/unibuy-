"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  checkUsernameAvailable,
  completeOnboarding,
  type OnboardingActionState,
} from "@/app/onboarding/actions";
import { NIGERIAN_CITIES } from "@/lib/data/cities";
import { RESERVED_USERNAMES } from "@/lib/validation/onboarding";

const INITIAL_STATE: OnboardingActionState = { status: "idle" };
const USERNAME_NOTE_ID = "username-note";
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const RESERVED_USERNAME_SET = new Set<string>(RESERVED_USERNAMES);
const ERROR_FOCUS_ORDER = [
  "displayName",
  "username",
  "city",
  "area",
  "campus",
  "whatsapp",
  "avatar",
] as const;

type AvailabilityState = "idle" | "checking" | "available" | "taken" | "error";

export function OnboardingForm() {
  const [state, formAction, pending] = useActionState(completeOnboarding, INITIAL_STATE);
  const [username, setUsername] = useState("");
  const [availability, setAvailability] = useState<AvailabilityState>("idle");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const submissionStarted = useRef(false);

  const lengthIsValid = username.length >= 3 && username.length <= 30;
  const charactersAreValid = /^[a-z0-9_]+$/.test(username);
  const isReserved = RESERVED_USERNAME_SET.has(username);
  const usernameIsNotReserved = username.length > 0 && !isReserved;
  const usernameIsValid = lengthIsValid && charactersAreValid && !isReserved;
  const usernameError = state.fieldErrors?.username;
  const avatarMessage = avatarError ?? state.fieldErrors?.avatar;

  useEffect(() => {
    if (!usernameIsValid) {
      setAvailability("idle");
      return;
    }

    let isCurrent = true;
    const timeout = window.setTimeout(() => {
      setAvailability("checking");
      void checkUsernameAvailable(username)
        .then((result) => {
          if (!isCurrent) return;
          setAvailability("available" in result ? (result.available ? "available" : "taken") : "error");
        })
        .catch(() => {
          if (isCurrent) setAvailability("error");
        });
    }, 500);

    return () => {
      isCurrent = false;
      window.clearTimeout(timeout);
    };
  }, [username, usernameIsValid]);

  useEffect(() => {
    const firstError = ERROR_FOCUS_ORDER.find((field) => state.fieldErrors?.[field]);
    if (firstError) document.getElementById(firstError)?.focus();
  }, [state.fieldErrors]);

  useEffect(() => {
    if (!pending) submissionStarted.current = false;
  }, [pending]);

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    setAvatarError(null);

    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setAvatarError("The image must be 2 MB or smaller.");
      setAvatarPreview(null);
      event.currentTarget.value = "";
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setAvatarError("Use a JPEG, PNG, or WebP image.");
      setAvatarPreview(null);
      event.currentTarget.value = "";
      return;
    }

    setAvatarPreview(URL.createObjectURL(file));
  }

  function removeAvatar() {
    if (fileInputRef.current) fileInputRef.current.value = "";
    setAvatarPreview(null);
    setAvatarError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (avatarError) {
      event.preventDefault();
      document.getElementById("avatar")?.focus();
      return;
    }

    if (pending || submissionStarted.current) {
      event.preventDefault();
      return;
    }

    submissionStarted.current = true;
  }

  function handleUsernameChange(event: ChangeEvent<HTMLInputElement>) {
    setUsername(event.currentTarget.value.toLowerCase());
    setAvailability("idle");
  }

  return (
    <form action={formAction} onSubmit={handleSubmit} className="grid gap-6">
      {state.message && (
        <p
          className="rounded-md border border-border bg-primary-soft px-4 py-3 text-sm leading-5 text-foreground"
          role="alert"
        >
          {state.message}
        </p>
      )}

        <div className="grid gap-2">
          <Input
            id="displayName"
            name="displayName"
            label="Store name"
            placeholder="e.g. Ada's Closet"
            autoComplete="name"
            required
            error={state.fieldErrors?.displayName}
          />
          <p className="text-xs leading-4 text-muted">
            This is the name buyers will see on your profile and listings.
          </p>
        </div>

      <datalist id="nigerian-cities">
        {NIGERIAN_CITIES.map((city) => (
          <option value={city} key={city} />
        ))}
      </datalist>

      <div className="grid gap-6">
        <div className="grid content-start gap-2">
          <Input
            id="username"
            name="username"
            label="Username"
            placeholder="yourusername"
            autoComplete="username"
            value={username}
            onChange={handleUsernameChange}
            required
            error={usernameError}
            aria-describedby={`${USERNAME_NOTE_ID}${usernameError ? " username-error" : ""}`}
          />
          <p id={USERNAME_NOTE_ID} className="text-xs leading-4 text-muted">
            Your username becomes your profile link (unibuy.example/s/username) and cannot be changed later.
          </p>
          <ul aria-label="Username rules" className="grid gap-1 text-xs leading-4">
            <li className={lengthIsValid ? "text-success" : "text-muted"}>
              {lengthIsValid ? "✓" : "•"} 3–30 characters
            </li>
            <li className={charactersAreValid ? "text-success" : "text-muted"}>
              {charactersAreValid ? "✓" : "•"} Lowercase letters, numbers, and underscores
            </li>
            <li className={usernameIsNotReserved ? "text-success" : "text-muted"}>
              {usernameIsNotReserved ? "✓" : "•"} Not a reserved username
            </li>
          </ul>
          <p aria-live="polite" aria-atomic="true" className="min-h-4 text-xs leading-4">
            {availability === "checking" && <span className="text-muted">Checking availability…</span>}
            {availability === "available" && <span className="text-success">Available</span>}
            {availability === "taken" && <span className="text-accent">Taken</span>}
            {availability === "error" && <span className="text-muted">Could not check availability.</span>}
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <Input
            id="city"
            name="city"
            label="City"
            placeholder="Lagos"
            list="nigerian-cities"
            autoComplete="address-level2"
            required
            error={state.fieldErrors?.city}
          />
          <Input
            id="area"
            name="area"
            label="Area"
            placeholder="Ikeja"
            autoComplete="address-line1"
            required
            error={state.fieldErrors?.area}
          />
        </div>
        <Input
          id="campus"
          name="campus"
          label="Campus or school (optional)"
          placeholder="University of Lagos"
          autoComplete="organization"
          error={state.fieldErrors?.campus}
        />
      </div>

      <Input
        id="whatsapp"
        name="whatsapp"
        label="WhatsApp number"
        placeholder="08012345678"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        required
        error={state.fieldErrors?.whatsapp}
      />

      <div className="grid gap-2">
        <p className="text-sm font-medium leading-5 text-foreground">
          Store profile image <span className="font-normal text-muted">(optional)</span>
        </p>
        <input
          ref={fileInputRef}
          id="avatar"
          name="avatar"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleAvatarChange}
          aria-invalid={Boolean(avatarMessage)}
          aria-describedby={avatarMessage ? "avatar-error" : undefined}
          className="peer sr-only"
        />
        <label
          htmlFor="avatar"
          className="grid min-h-40 cursor-pointer place-items-center gap-3 rounded-md border border-dashed border-primary bg-primary-soft px-4 py-6 text-center text-primary transition-colors hover:bg-primary-wash peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary"
        >
          {avatarPreview ? (
            <Image
              src={avatarPreview}
              alt="Selected profile image preview"
              width={80}
              height={80}
              unoptimized
              className="size-20 rounded-full object-cover"
            />
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-8">
              <path
                d="M5 7.5h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1ZM8 7.5l1.4-3h5.2l1.4 3M12 11v5m-2.5-2.5h5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          <span className="font-medium">
            {avatarPreview ? "Change profile image" : "Upload profile image"}
          </span>
          <span className="text-xs leading-4 text-muted">
            JPEG, PNG, or WebP · up to 2 MB
          </span>
        </label>
        {avatarPreview && (
          <div className="flex justify-end">
            <Button type="button" variant="ghost" size="sm" onClick={removeAvatar}>
              Remove
            </Button>
          </div>
        )}
        {avatarMessage && (
          <p id="avatar-error" className="text-sm leading-5 text-primary" role="alert">
            {avatarMessage}
          </p>
        )}
      </div>

      <div className="grid gap-4">
        <Button type="submit" size="lg" loading={pending} disabled={pending} className="w-full">
          {pending ? "Saving your store…" : "Continue"}
          {!pending && <span aria-hidden="true">→</span>}
        </Button>
        <p className="text-xs leading-4 text-muted">
          By continuing, you’re joining our student-first community.
        </p>
      </div>

      <p className="text-center text-sm leading-5 text-muted">
        Already part of the community?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
}

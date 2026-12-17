"use client";

import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { publicEnv } from "@/lib/utils/env.public";
import type { SignUpInput } from "@/lib/validation/auth";
import { signUpAction, type SignUpActionResult } from "./actions";

type SignUpFormFields = SignUpInput & { acceptTerms: boolean };

const EMPTY_FIELDS: SignUpFormFields = {
  email: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
};

export function SignUpForm() {
  const [fields, setFields] = useState(EMPTY_FIELDS);
  const [showPasswords, setShowPasswords] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [turnstileSize, setTurnstileSize] = useState<"compact" | "normal">(
    "compact",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SignUpActionResult | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof SignUpFormFields, string>>
  >({});
  const turnstileRef = useRef<TurnstileInstance | undefined>(undefined);
  const submittingRef = useRef(false);
  const siteKey = publicEnv.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 480px)");
    let previousSize: "compact" | "normal" = "compact";
    const updateWidgetSize = () => {
      const nextSize = mediaQuery.matches ? "compact" : "normal";
      if (previousSize !== nextSize) setCaptchaToken("");
      previousSize = nextSize;
      setTurnstileSize(nextSize);
    };

    updateWidgetSize();
    mediaQuery.addEventListener("change", updateWidgetSize);
    return () => mediaQuery.removeEventListener("change", updateWidgetSize);
  }, []);

  function updateField(field: "email" | "password" | "confirmPassword", value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setResult(null);
  }

  function updateAcceptTerms(checked: boolean) {
    setFields((current) => ({ ...current, acceptTerms: checked }));
    setFieldErrors((current) => ({ ...current, acceptTerms: undefined }));
    setResult(null);
  }

  function resetCaptcha() {
    setCaptchaToken("");
    turnstileRef.current?.reset();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    setResult(null);
    setFieldErrors({});

    if (!captchaToken) {
      setResult({
        status: "error",
        message: "Please complete the security check and try again.",
      });
      resetCaptcha();
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await signUpAction(fields, captchaToken);
      setResult(response);
      setFieldErrors(response.status === "error" ? response.fieldErrors ?? {} : {});

      if (response.status === "error") {
        resetCaptcha();
      }
    } catch {
      setResult({ status: "error", message: "Please try again in a moment." });
      resetCaptcha();
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
      <Input
        id="signup-email"
        name="email"
        type="email"
        label="Email address"
        autoComplete="email"
        inputMode="email"
        required
        placeholder="you@example.com"
        value={fields.email}
        onChange={(event) => updateField("email", event.currentTarget.value)}
        error={fieldErrors.email}
      />

      <Input
        id="signup-password"
        name="password"
        type={showPasswords ? "text" : "password"}
        label="Password"
        autoComplete="new-password"
        required
        placeholder="At least 8 characters"
        value={fields.password}
        onChange={(event) => updateField("password", event.currentTarget.value)}
        error={fieldErrors.password}
      />

      <Input
        id="signup-confirm-password"
        name="confirmPassword"
        type={showPasswords ? "text" : "password"}
        label="Confirm password"
        autoComplete="new-password"
        required
        placeholder="Enter your password again"
        value={fields.confirmPassword}
        onChange={(event) =>
          updateField("confirmPassword", event.currentTarget.value)
        }
        error={fieldErrors.confirmPassword}
      />

      <button
        type="button"
        aria-pressed={showPasswords}
        onClick={() => setShowPasswords((visible) => !visible)}
        className="justify-self-start rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {showPasswords ? "Hide passwords" : "Show passwords"}
      </button>

      <div className="grid gap-2">
        <div className="flex items-start gap-3">
          <input
            id="signup-accept-terms"
            name="acceptTerms"
            type="checkbox"
            checked={fields.acceptTerms}
            onChange={(event) => updateAcceptTerms(event.currentTarget.checked)}
            aria-invalid={Boolean(fieldErrors.acceptTerms)}
            aria-describedby={fieldErrors.acceptTerms ? "signup-terms-error" : undefined}
            className="mt-1 size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
          <label htmlFor="signup-accept-terms" className="text-sm leading-5 text-foreground">
            I agree to the{" "}
            <Link href="/terms" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline-offset-4 hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
          </label>
        </div>
        {fieldErrors.acceptTerms && (
          <p id="signup-terms-error" className="text-sm leading-5 text-primary" role="alert">
            {fieldErrors.acceptTerms}
          </p>
        )}
      </div>

      <div className="grid min-w-0 gap-3">
        <span className="text-sm font-medium text-foreground">
          Security check
        </span>
        {siteKey ? (
          <div className="flex min-h-36 w-full min-w-0 flex-none items-start overflow-visible min-[481px]:min-h-16">
            <Turnstile
              key={turnstileSize}
              ref={turnstileRef}
              siteKey={siteKey}
              onSuccess={setCaptchaToken}
              onExpire={() => setCaptchaToken("")}
              onError={() => setCaptchaToken("")}
              options={{
                theme: "light",
                refreshExpired: "auto",
                size: turnstileSize,
              }}
            />
          </div>
        ) : (
          <p className="text-sm leading-5 text-muted" role="status">
            Security verification is unavailable right now.
          </p>
        )}
      </div>

      {result && (
        <p
          role={result.status === "success" ? "status" : "alert"}
          className={
            result.status === "success"
              ? "rounded-md border border-border bg-primary-wash px-4 py-3 text-sm leading-5 text-foreground"
              : "rounded-md border border-border bg-subtle px-4 py-3 text-sm leading-5 text-primary"
          }
        >
          {result.message}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        loading={isSubmitting}
        disabled={isSubmitting || !siteKey || !fields.acceptTerms}
        className="w-full"
      >
        {isSubmitting ? "Creating account…" : "Create account"}
      </Button>
      {(isSubmitting || !siteKey || !fields.acceptTerms) && (
        <p className="-mt-3 text-center text-xs leading-4 text-muted">
          Tick the box to continue
        </p>
      )}

      <p className="text-center text-sm leading-5 text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}

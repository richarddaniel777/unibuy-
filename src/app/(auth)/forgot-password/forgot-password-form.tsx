"use client";

import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { publicEnv } from "@/lib/utils/env.public";
import { forgotPasswordAction } from "./actions";

const RESET_SENT_MESSAGE =
  "If an account exists for that email, we've sent a password reset link.";
const INVALID_LINK_MESSAGE =
  "That reset link is invalid or has expired. Please request a new one.";

export function ForgotPasswordForm({ linkInvalid }: { linkInvalid: boolean }) {
  const [email, setEmail] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState(
    linkInvalid ? INVALID_LINK_MESSAGE : "",
  );
  const [fieldError, setFieldError] = useState("");
  const [isError, setIsError] = useState(linkInvalid);
  const turnstileRef = useRef<TurnstileInstance | undefined>(undefined);
  const submittingRef = useRef(false);
  const siteKey = publicEnv.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  function resetCaptcha() {
    setCaptchaToken("");
    turnstileRef.current?.reset();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    setMessage("");
    setIsError(false);
    setFieldError("");

    if (!captchaToken) {
      setMessage("Please complete the security check and try again.");
      setIsError(true);
      resetCaptcha();
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await forgotPasswordAction(email, captchaToken);
      setMessage(result.message);
      setIsError(result.status === "error");
      setFieldError(result.fieldError ?? "");
      if (result.status === "error") resetCaptcha();
    } catch {
      setMessage("Please try again in a moment.");
      setIsError(true);
      resetCaptcha();
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
      <Input
        id="forgot-password-email"
        name="email"
        type="email"
        label="Email address"
        autoComplete="email"
        inputMode="email"
        required
        placeholder="you@example.com"
        value={email}
        onChange={(event) => {
          setEmail(event.currentTarget.value);
          setFieldError("");
          setMessage("");
          setIsError(false);
        }}
        error={fieldError}
      />

      <div className="grid min-w-0 gap-3">
        <span className="text-sm font-medium text-foreground">Security check</span>
        {siteKey ? (
          <div className="flex min-h-36 w-full min-w-0 flex-none items-start overflow-visible min-[481px]:min-h-16">
            <Turnstile
              ref={turnstileRef}
              siteKey={siteKey}
              onSuccess={setCaptchaToken}
              onExpire={() => setCaptchaToken("")}
              onError={() => setCaptchaToken("")}
              options={{ theme: "light", refreshExpired: "auto", size: "compact" }}
            />
          </div>
        ) : (
          <p className="text-sm leading-5 text-muted" role="status">
            Security verification is unavailable right now.
          </p>
        )}
      </div>

      {message && (
        <p
          role={isError ? "alert" : "status"}
          className={
            isError
              ? "rounded-md border border-border bg-subtle px-4 py-3 text-sm leading-5 text-primary"
              : "rounded-md border border-border bg-primary-wash px-4 py-3 text-sm leading-5 text-foreground"
          }
        >
          {message}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        loading={isSubmitting}
        disabled={isSubmitting || !siteKey}
        className="w-full"
      >
        {isSubmitting ? "Sending reset link…" : "Send reset link"}
      </Button>
    </form>
  );
}

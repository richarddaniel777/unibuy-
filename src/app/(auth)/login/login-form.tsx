"use client";

import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { publicEnv } from "@/lib/utils/env.public";
import type { LoginInput } from "@/lib/validation/auth";
import {
  loginAction,
  resendConfirmationAction,
  type LoginActionResult,
  type ResendConfirmationResult,
} from "./actions";

type LoginFormProps = {
  next: string | null;
  notice: string | null;
};

const EMPTY_FIELDS: LoginInput = { email: "", password: "" };
const INVALID_MESSAGE = "Invalid email or password.";

export function LoginForm({ next, notice }: LoginFormProps) {
  const router = useRouter();
  const [fields, setFields] = useState(EMPTY_FIELDS);
  const [showPassword, setShowPassword] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [loginResult, setLoginResult] =
    useState<LoginActionResult["status"] | null>(null);
  const [resendResult, setResendResult] =
    useState<ResendConfirmationResult["status"] | null>(null);
  const turnstileRef = useRef<TurnstileInstance | undefined>(undefined);
  const busyRef = useRef(false);
  const siteKey = publicEnv.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  function resetCaptcha() {
    setCaptchaToken("");
    turnstileRef.current?.reset();
  }

  function updateField(field: keyof LoginInput, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    setLoginResult(null);
    setResendResult(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busyRef.current) return;

    setLoginResult(null);
    setResendResult(null);

    if (!captchaToken || !siteKey) {
      setLoginResult("error");
      return;
    }

    busyRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await loginAction(fields, captchaToken, next);
      setLoginResult(result.status);
      resetCaptcha();

      if (result.status === "success") {
        router.replace(result.redirectTo);
        router.refresh();
      }
    } catch {
      setLoginResult("error");
      resetCaptcha();
    } finally {
      busyRef.current = false;
      setIsSubmitting(false);
    }
  }

  async function handleResend() {
    if (busyRef.current) return;
    if (!captchaToken || !siteKey) {
      setResendResult("error");
      return;
    }

    busyRef.current = true;
    setIsResending(true);
    setResendResult(null);

    try {
      const result = await resendConfirmationAction(fields.email, captchaToken);
      setResendResult(result.status);
      resetCaptcha();
    } catch {
      setResendResult("error");
      resetCaptcha();
    } finally {
      busyRef.current = false;
      setIsResending(false);
    }
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
      <Input
        id="login-email"
        name="email"
        type="email"
        label="Email address"
        autoComplete="email"
        inputMode="email"
        required
        placeholder="you@example.com"
        value={fields.email}
        onChange={(event) => updateField("email", event.currentTarget.value)}
      />

      <Input
        id="login-password"
        name="password"
        type={showPassword ? "text" : "password"}
        label="Password"
        autoComplete="current-password"
        required
        placeholder="Enter your password"
        value={fields.password}
        onChange={(event) => updateField("password", event.currentTarget.value)}
      />

      <Link
        href="/forgot-password"
        className="justify-self-end text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Forgot password?
      </Link>

      <button
        type="button"
        aria-pressed={showPassword}
        onClick={() => setShowPassword((visible) => !visible)}
        className="justify-self-start rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {showPassword ? "Hide password" : "Show password"}
      </button>

      <div className="grid gap-2">
        <span className="text-sm font-medium text-foreground">
          Security check
        </span>
        {siteKey ? (
          <Turnstile
            ref={turnstileRef}
            siteKey={siteKey}
            onSuccess={setCaptchaToken}
            onExpire={() => setCaptchaToken("")}
            onError={() => setCaptchaToken("")}
            options={{ theme: "light", refreshExpired: "auto" }}
          />
        ) : (
          <p className="text-sm leading-5 text-muted" role="status">
            Security verification is unavailable right now.
          </p>
        )}
      </div>

      {loginResult === "error" && (
        <p
          className="rounded-md border border-border bg-subtle px-4 py-3 text-sm leading-5 text-primary"
          role="alert"
        >
          {INVALID_MESSAGE}
        </p>
      )}

      {loginResult === "unconfirmed" && (
        <div className="grid gap-2 rounded-md border border-border bg-primary-wash px-4 py-3 text-sm leading-5 text-foreground">
          <p role="alert">Please confirm your email first</p>
          <button
            type="button"
            onClick={handleResend}
            disabled={isSubmitting || isResending || !siteKey || !captchaToken}
            className="justify-self-start font-semibold text-primary underline-offset-4 hover:underline disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {isResending ? "Sending…" : "Resend confirmation email"}
          </button>
        </div>
      )}

      {resendResult && (
        <p
          className="rounded-md border border-border bg-primary-wash px-4 py-3 text-sm leading-5 text-foreground"
          role={resendResult === "error" ? "alert" : "status"}
        >
          {resendResult === "success"
            ? "If the account needs confirmation, we'll send an email."
            : INVALID_MESSAGE}
        </p>
      )}

      {notice && (
        <p
          className="rounded-md border border-border bg-primary-wash px-4 py-3 text-sm leading-5 text-foreground"
          role="status"
        >
          {notice}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        loading={isSubmitting}
        disabled={isSubmitting || isResending || !siteKey}
        className="w-full"
      >
        {isSubmitting ? "Logging in…" : "Log in"}
      </Button>

      <p className="text-center text-sm leading-5 text-muted">
        New to UniBuy?{" "}
        <Link
          href="/signup"
          className="font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}

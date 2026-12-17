"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { resetPasswordAction } from "./actions";

export function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<"password" | "confirmPassword", string>>
  >({});
  const submittingRef = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    setMessage("");
    setFieldErrors({});
    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await resetPasswordAction(password, confirmPassword);
      if (result.status === "error") {
        setMessage(result.message ?? "Please try again.");
        setFieldErrors(result.fieldErrors ?? {});
      }
    } catch {
      setMessage("We could not update your password. Please request a new link.");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
      <Input
        id="reset-password-new"
        name="password"
        type={showPasswords ? "text" : "password"}
        label="New password"
        autoComplete="new-password"
        required
        placeholder="At least 8 characters"
        value={password}
        onChange={(event) => {
          setPassword(event.currentTarget.value);
          setFieldErrors((current) => ({ ...current, password: undefined }));
          setMessage("");
        }}
        error={fieldErrors.password}
      />
      <Input
        id="reset-password-confirm"
        name="confirmPassword"
        type={showPasswords ? "text" : "password"}
        label="Confirm new password"
        autoComplete="new-password"
        required
        placeholder="Enter your password again"
        value={confirmPassword}
        onChange={(event) => {
          setConfirmPassword(event.currentTarget.value);
          setFieldErrors((current) => ({ ...current, confirmPassword: undefined }));
          setMessage("");
        }}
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

      {message && (
        <p role="alert" className="rounded-md border border-border bg-subtle px-4 py-3 text-sm leading-5 text-primary">
          {message}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        loading={isSubmitting}
        disabled={isSubmitting}
        className="w-full"
      >
        {isSubmitting ? "Updating password…" : "Update password"}
      </Button>

      <p className="text-center text-sm leading-5 text-muted">
        Need a new reset link?{" "}
        <Link href="/forgot-password" className="font-semibold text-primary hover:underline">
          Request one
        </Link>
      </p>
    </form>
  );
}

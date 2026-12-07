import type { InputHTMLAttributes, ReactNode } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  helperText?: string;
  error?: string;
  leadingIcon?: ReactNode;
};

export function Input({
  id,
  label,
  helperText,
  error,
  leadingIcon,
  className,
  required,
  ...props
}: InputProps) {
  const inputId = id ?? props.name;
  const helperId = inputId ? `${inputId}-helper` : undefined;
  const errorId = inputId ? `${inputId}-error` : undefined;

  return (
    <div className="grid gap-2">
      <label
        htmlFor={inputId}
        className="text-sm font-medium leading-5 text-foreground"
      >
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <div className="relative">
        {leadingIcon && (
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted">
            {leadingIcon}
          </span>
        )}
        <input
          id={inputId}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={[
            "min-h-11 w-full min-w-0 rounded-md border border-border bg-surface px-4 py-2.5 text-base leading-6 text-foreground",
            "placeholder:text-muted focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
            "disabled:cursor-not-allowed disabled:bg-subtle disabled:opacity-60",
            leadingIcon ? "pl-11" : "",
            error ? "border-primary" : "",
            className ?? "",
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
      </div>
      {error ? (
        <p id={errorId} className="break-words text-sm leading-5 text-primary" role="alert">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="break-words text-sm leading-5 text-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

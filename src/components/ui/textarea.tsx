import type { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  helperText?: string;
  error?: string;
};

export function Textarea({
  id,
  label,
  helperText,
  error,
  className,
  required,
  rows = 4,
  ...props
}: TextareaProps) {
  const textareaId = id ?? props.name;
  const helperId = textareaId ? `${textareaId}-helper` : undefined;
  const errorId = textareaId ? `${textareaId}-error` : undefined;

  return (
    <div className="grid gap-2">
      <label
        htmlFor={textareaId}
        className="text-sm font-medium leading-5 text-foreground"
      >
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <textarea
        id={textareaId}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : helperText ? helperId : undefined}
        className={[
          "min-h-28 w-full min-w-0 resize-y rounded-md border border-border bg-surface px-4 py-3 text-base leading-6 text-foreground",
          "placeholder:text-muted focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          "disabled:cursor-not-allowed disabled:bg-subtle disabled:opacity-60",
          error ? "border-primary" : "",
          className ?? "",
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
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

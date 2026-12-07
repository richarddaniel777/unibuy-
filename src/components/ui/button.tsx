import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "white";
export type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: ReactNode;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-primary bg-primary text-surface shadow-button hover:bg-primary-dark hover:border-primary-dark",
  secondary:
    "border border-border bg-subtle text-foreground shadow-card hover:bg-primary-soft",
  outline:
    "border border-border bg-surface text-foreground shadow-card hover:border-primary hover:text-primary",
  ghost:
    "border border-transparent bg-transparent text-primary hover:bg-primary-soft",
  white:
    "border border-surface bg-surface text-primary shadow-button hover:bg-primary-soft",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-9 gap-2 rounded-sm px-3 py-2 text-sm",
  md: "min-h-11 gap-2 rounded-md px-4 py-2.5 text-base",
  lg: "min-h-12 gap-2 rounded-md px-3 py-3 text-base sm:px-6",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  children,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={[
        "inline-flex max-w-full min-w-0 items-center justify-center whitespace-normal break-words text-center font-semibold transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        "disabled:pointer-events-none disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      )}
      {children}
    </button>
  );
}

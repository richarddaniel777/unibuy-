import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={[
        "min-w-0 overflow-hidden rounded-xl border border-border bg-surface shadow-card",
        "transition duration-200 ease-out hover:-translate-y-1 hover:shadow-floating",
        "focus-within:-translate-y-1 focus-within:shadow-floating",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

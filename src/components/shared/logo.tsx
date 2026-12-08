import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type LogoProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & {
  size?: "small" | "default";
  imageClassName?: string;
};

export function Logo({
  size = "default",
  className,
  imageClassName,
  ...props
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="UniBuy home"
      className={[
        "inline-flex min-w-0 items-center",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <span
        className={[
          "inline-flex max-w-full items-center gap-2 text-2xl font-bold leading-8 tracking-tight text-primary lg:text-4xl",
          imageClassName ?? (size === "small" ? "w-32 sm:w-40" : "w-48"),
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-8 shrink-0 -rotate-6">
          <path d="M5 8h14l-1 13H6L5 8Z" />
          <path d="M9 9V6a3 3 0 0 1 6 0v3M9 13c.5 1.1 1.4 1.7 3 1.7s2.5-.6 3-1.7" />
        </svg>
        <span className="whitespace-nowrap">UniBuy<span className="text-accent"> .</span></span>
      </span>
    </Link>
  );
}

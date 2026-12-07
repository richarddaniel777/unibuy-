import Link from "next/link";
import Image from "next/image";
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
      <Image
        src="/assets/logo.jpeg"
        alt="UniBuy"
        width={1280}
        height={853}
        priority
        sizes="(max-width: 640px) 8rem, 12rem"
        className={[
          "h-auto max-w-full object-contain",
          size === "small" ? "w-32 sm:w-40" : "w-48",
          imageClassName ?? "",
        ]
          .filter(Boolean)
          .join(" ")}
      />
    </Link>
  );
}

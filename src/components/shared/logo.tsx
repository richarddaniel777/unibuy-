import Image from "next/image";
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
      <Image
        src="/assets/logo.jpeg"
        alt="UniBuy"
        width={1280}
        height={853}
        loading="lazy"
        sizes="(max-width: 640px) 8rem, (max-width: 1024px) 10rem, 12rem"
        className={[
          "h-10 w-32 object-cover object-[center_44%] sm:h-12 sm:w-40 sm:object-[center_43%] lg:h-14 lg:w-48 lg:object-[center_42%]",
          imageClassName ?? (size === "small" ? "w-32 sm:w-40" : "w-48"),
        ]
          .filter(Boolean)
          .join(" ")}
      />
    </Link>
  );
}

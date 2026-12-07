import type { HTMLAttributes } from "react";

type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  /** Announces the loading placeholder to assistive technology. */
  label?: string;
};

export function Skeleton({
  className,
  label = "Loading",
  ...props
}: SkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={[
        "w-full min-w-0 animate-pulse rounded-md bg-subtle",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

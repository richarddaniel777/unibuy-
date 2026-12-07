import type { HTMLAttributes } from "react";

export type ProductCondition = "New" | "Like New" | "Used";

type BadgeProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  condition: ProductCondition;
};

const conditionStyles: Record<ProductCondition, string> = {
  New: "bg-success-surface text-success",
  "Like New": "bg-blue-100 text-blue-700",
  Used: "bg-primary-soft text-primary-dark",
};

export function Badge({ condition, className, ...props }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex max-w-full items-center rounded-sm px-2 py-1 text-xs font-medium leading-4",
        "break-words",
        conditionStyles[condition],
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {condition}
    </span>
  );
}

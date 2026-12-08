type MissingImagePlaceholderProps = {
  name: string;
  className?: string;
  hero?: boolean;
};

export function MissingImagePlaceholder({
  name,
  className,
  hero = false,
}: MissingImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${name}`}
      className={[
        "relative flex min-h-0 items-center justify-center overflow-hidden bg-gradient-to-br from-primary-wash via-primary-soft to-subtle",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        aria-hidden={hero ? undefined : true}
        className={[
          "sr-only",
          hero ? "absolute bottom-4 left-4 rounded-md bg-surface/80 px-3 py-2 text-xs text-muted" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        Missing image: {name}
      </span>
    </div>
  );
}

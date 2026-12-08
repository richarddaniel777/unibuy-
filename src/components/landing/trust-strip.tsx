import { Container } from "@/components/shared/container";
import { LandingIcon, type LandingIconName } from "./icon";

const points: { label: string; icon: LandingIconName; desktopOnly?: boolean }[] = [
  { label: "A community you can trust", icon: "shield" },
  { label: "Student-owned businesses", icon: "users" },
  { label: "Connect directly on WhatsApp", icon: "message" },
  { label: "Find it right on campus", icon: "location", desktopOnly: true },
];

export function TrustStrip() {
  return (
    <section aria-label="UniBuy benefits" className="border-b border-border bg-surface py-5 sm:py-7">
      <Container className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3">
        {points.map((point) => (
          <span
            key={point.label}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm leading-5 text-muted ${point.desktopOnly ? "hidden lg:inline-flex" : ""}`}
          >
            <LandingIcon name={point.icon} className="size-5 shrink-0 text-primary" />
            {point.label}
          </span>
        ))}
      </Container>
    </section>
  );
}

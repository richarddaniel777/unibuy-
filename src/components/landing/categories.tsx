import Link from "next/link";
import { Container } from "@/components/shared/container";
import { LandingIcon, type LandingIconName } from "./icon";

const categories: { label: string; icon: LandingIconName }[] = [
  { label: "Electronics", icon: "laptop" },
  { label: "Fashion", icon: "shirt" },
  { label: "Books", icon: "book" },
  { label: "Shoes", icon: "shoe" },
  { label: "Accessories", icon: "watch" },
  { label: "Beauty", icon: "sparkles" },
  { label: "Home", icon: "home" },
];

export function Categories() {
  return (
    <section className="bg-background py-10 pb-8 sm:py-16 sm:pb-12 xl:py-20 xl:pb-16">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold leading-8 tracking-tight text-foreground sm:text-4xl sm:leading-[2.75rem]">
              Find your kind of thing
            </h2>
            <p className="mt-2 text-sm leading-5 text-muted sm:text-base sm:leading-6">
              From lecture halls to late-night hangouts. We’ve got you.
            </p>
          </div>
          <Link
            href="/categories"
            className="inline-flex min-h-9 w-fit items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-medium text-primary transition-colors hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Explore categories <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="mt-6 grid grid-cols-3 gap-2 xs:mt-8 xs:grid-cols-4 lg:grid-cols-7 lg:gap-4">
          {categories.map((category) => (
            <li key={category.label}>
              <Link
                href={`/categories/${category.label.toLowerCase()}`}
                className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface px-2 py-3 text-center text-xs font-semibold leading-4 text-foreground shadow-card transition-colors hover:border-primary hover:text-primary active:border-primary active:bg-primary-soft active:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-32 sm:gap-3 sm:text-sm"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary-wash text-primary sm:size-14">
                  <LandingIcon name={category.icon} className="size-5 sm:size-7" />
                </span>
                {category.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

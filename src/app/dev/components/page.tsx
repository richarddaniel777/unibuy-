import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Container } from "@/components/shared/container";
import { Footer } from "@/components/shared/footer";
import { Logo } from "@/components/shared/logo";
import { Navbar } from "@/components/shared/navbar";
import { ProductCard } from "@/components/shared/product-card";

if (process.env.NODE_ENV === "production") {
  notFound();
}

const buttonVariants = ["primary", "secondary", "outline", "ghost", "white"] as const;

export default function ComponentsPage() {
  return (
    <>
      <Navbar />
      <main>
        <Container className="grid gap-10 py-10 sm:gap-12 sm:py-16">
          <header className="grid gap-2">
            <p className="text-sm font-medium text-primary">UniBuy design system</p>
            <h1 className="text-4xl font-bold leading-tight text-foreground">
              Component review
            </h1>
            <p className="max-w-content text-base leading-6 text-muted">
              A responsive overview of shared components and their available states.
            </p>
          </header>

          <section aria-labelledby="buttons-heading" className="grid gap-4">
            <h2 id="buttons-heading" className="text-2xl font-semibold text-foreground">
              Buttons
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              {buttonVariants.map((variant) => (
                <Button key={variant} variant={variant}>
                  {variant[0].toUpperCase() + variant.slice(1)}
                </Button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button loading>Loading</Button>
              <Button disabled>Disabled</Button>
            </div>
          </section>

          <section aria-labelledby="fields-heading" className="grid gap-4">
            <h2 id="fields-heading" className="text-2xl font-semibold text-foreground">
              Form fields
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Input
                id="review-input"
                label="Product name"
                placeholder="e.g. MacBook Air 13-inch"
                helperText="Enter a clear, descriptive name."
              />
              <Input
                id="review-error-input"
                label="Email address"
                type="email"
                placeholder="you@example.com"
                error="Enter a valid email address."
              />
              <Textarea
                id="review-textarea"
                label="Description"
                placeholder="What makes this product a great find?"
                helperText="Add a few details buyers should know."
              />
              <Textarea
                id="review-error-textarea"
                label="Store description"
                error="Please add a store description."
                placeholder="Tell your campus community about your store."
              />
              <Input id="disabled-input" label="Unavailable field" disabled />
              <Textarea id="disabled-textarea" label="Unavailable notes" disabled />
            </div>
          </section>

          <section aria-labelledby="badges-heading" className="grid gap-4">
            <h2 id="badges-heading" className="text-2xl font-semibold text-foreground">
              Product condition badges
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <Badge condition="New" />
              <Badge condition="Like New" />
              <Badge condition="Used" />
            </div>
          </section>

          <section aria-labelledby="cards-heading" className="grid gap-4">
            <h2 id="cards-heading" className="text-2xl font-semibold text-foreground">
              Cards
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="p-6">
                <h3 className="text-base font-semibold text-foreground">Standard card</h3>
                <p className="mt-2 text-sm leading-5 text-muted">
                  Hover or focus inside to preview the lift effect.
                </p>
              </Card>
              <div className="max-w-sm">
                <ProductCard
                  imageSrc="/assets/logo.svg"
                  imageAlt="UniBuy logo product image placeholder"
                  title="MacBook Air 13” · 2020"
                  price={450000}
                  condition="Used"
                  location="On campus"
                  href="/product/macbook-air"
                />
              </div>
            </div>
          </section>

          <section aria-labelledby="skeleton-heading" className="grid gap-4">
            <h2 id="skeleton-heading" className="text-2xl font-semibold text-foreground">
              Loading placeholders
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Skeleton className="aspect-square" label="Loading product image" />
              <div className="grid content-start gap-3">
                <Skeleton className="h-5 w-3/4" label="Loading title" />
                <Skeleton className="h-5 w-1/2" label="Loading price" />
                <Skeleton className="h-5 w-2/3" label="Loading store details" />
              </div>
            </div>
          </section>

          <section aria-labelledby="shared-heading" className="grid gap-4">
            <h2 id="shared-heading" className="text-2xl font-semibold text-foreground">
              Shared elements
            </h2>
            <div className="flex flex-wrap items-center gap-6 rounded-xl border border-border bg-surface p-6">
              <Logo />
            </div>
            <p className="text-sm leading-5 text-muted">
              The responsive Navbar appears at the top of this page; the Footer appears below.
            </p>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}

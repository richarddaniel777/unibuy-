import Link from "next/link";
import { Container } from "@/components/shared/container";
import { ProductCard } from "@/components/shared/product-card";

const products = [
  { title: "Year One Textbook Bundle", price: 12000, condition: "Used", imageAlt: "PLACEHOLDER: year-one-textbook-bundle", storeName: "Campus Finds" },
  { title: "Everyday Gold Jewellery Set", price: 8500, condition: "New", imageAlt: "PLACEHOLDER: everyday-gold-jewellery", storeName: "The Campus Closet" },
  { title: "Everyday Canvas Tote", price: 7500, condition: "New", imageAlt: "PLACEHOLDER: everyday-canvas-tote", storeName: "The Campus Closet" },
  { title: "The Daily Glow Skincare Duo", price: 15000, condition: "New", imageAlt: "PLACEHOLDER: daily-glow-skincare", storeName: "Campus Finds" },
] as const;

export function FreshFinds() {
  return (
    <section className="bg-background py-10 sm:py-16 xl:py-20">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="text-2xl font-bold leading-8 tracking-tight text-foreground sm:text-4xl sm:leading-[2.75rem]">Fresh finds, just added</h2><p className="mt-2 text-sm leading-5 text-muted sm:text-base sm:leading-6">A new day. A new favourite.</p></div><Link href="/marketplace" className="inline-flex min-h-9 w-fit items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-medium text-primary hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">View all <span aria-hidden="true">→</span></Link></div>
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-4 sm:mt-8 sm:gap-x-5 sm:gap-y-6 lg:grid-cols-4">
          {products.map((product) => <li key={product.title} className="min-w-0"><ProductCard title={product.title} price={product.price} condition={product.condition} imageAlt={product.imageAlt} location="On campus" storeName={product.storeName} href="/marketplace" /></li>)}
        </ul>
      </Container>
    </section>
  );
}

import Link from "next/link";
import { Container } from "@/components/shared/container";
import { ProductCard } from "@/components/shared/product-card";

const products = [
  { title: "Retro Court Sneakers", price: 28500, condition: "New", imageAlt: "PLACEHOLDER: retro-court-sneakers", storeName: "The Campus Closet" },
  { title: "MacBook Air 13” · 2020", price: 450000, condition: "Used", imageAlt: "PLACEHOLDER: macbook-air-13-2020", storeName: "Tech by Dan" },
  { title: "Wireless Noise-Cancelling Headphones", price: 35000, condition: "New", imageAlt: "PLACEHOLDER: wireless-headphones", storeName: "Tech by Dan" },
  { title: "Oversized Burgundy Hoodie", price: 18500, condition: "New", imageAlt: "PLACEHOLDER: burgundy-hoodie", storeName: "The Campus Closet" },
] as const;

export function Trending() {
  return (
    <section className="bg-background pb-12 pt-2 sm:pb-20 sm:pt-4 xl:pb-24">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold leading-8 tracking-tight text-foreground sm:text-4xl sm:leading-[2.75rem]">Trending on campus</h2>
            <p className="mt-2 text-sm leading-5 text-muted sm:text-base sm:leading-6">Good finds don’t stay around for long. Make them yours.</p>
          </div>
          <Link href="/marketplace" className="inline-flex min-h-9 w-fit items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-medium text-primary hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Explore marketplace <span aria-hidden="true">→</span></Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-4 sm:mt-8 sm:gap-x-5 sm:gap-y-6 lg:grid-cols-4">
          {products.map((product) => <li key={product.title} className="min-w-0"><ProductCard title={product.title} price={product.price} condition={product.condition} imageAlt={product.imageAlt} location="On campus" storeName={product.storeName} href="/marketplace" /></li>)}
        </ul>
      </Container>
    </section>
  );
}

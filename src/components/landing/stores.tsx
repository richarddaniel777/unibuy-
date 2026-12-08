import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Card } from "@/components/ui/card";

const stores = [
  { initials: "TD", name: "Tech by Dan", category: "Electronics & gadgets", university: "University of Lagos", color: "bg-primary-soft text-primary" },
  { initials: "CC", name: "The Campus Closet", category: "Fashion & everyday style", university: "University of Ibadan", color: "bg-primary-wash text-accent" },
  { initials: "CF", name: "Campus Finds", category: "Books, beauty & essentials", university: "Obafemi Awolowo University", color: "bg-primary-soft text-primary" },
];

export function Stores() {
  return (
    <section className="bg-background py-10 sm:py-16 xl:py-20">
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"><div><h2 className="text-2xl font-bold leading-8 tracking-tight text-foreground sm:text-4xl sm:leading-[2.75rem]">Small stores. Big campus energy.</h2><p className="mt-2 text-sm leading-5 text-muted sm:text-base sm:leading-6">Meet the student entrepreneurs making things happen.</p></div><Link href="/stores" className="inline-flex min-h-9 w-fit max-w-full shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface px-4 text-sm font-medium text-primary hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Explore stores <span aria-hidden="true">→</span></Link></div>
        <ul className="mt-6 grid gap-4 sm:mt-8 lg:grid-cols-3 lg:gap-5">
          {stores.map((store) => <li key={store.name}><Card className="flex min-h-32 items-center gap-4 p-5 sm:p-6"><span className={`flex size-16 shrink-0 items-center justify-center rounded-full text-2xl font-semibold ${store.color}`}>{store.initials}</span><span className="min-w-0 flex-1"><span className="flex items-center gap-2 text-base font-semibold leading-6 text-foreground">{store.name}<span className="text-primary" aria-label="Verified store">✓</span></span><span className="mt-1 block text-sm leading-5 text-muted">{store.category}</span><span className="mt-3 block text-xs leading-4 text-muted">{store.university}</span></span><Link href="/stores" aria-label={`Visit ${store.name}`} className="rounded-sm p-2 text-primary hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"><span aria-hidden="true">→</span></Link></Card></li>)}
        </ul>
      </Container>
    </section>
  );
}

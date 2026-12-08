import { Container } from "@/components/shared/container";
import { Card } from "@/components/ui/card";
import { LandingIcon, type LandingIconName } from "./icon";

const reasons: { title: string; description: string; icon: LandingIconName }[] = [
  { title: "Built around you", description: "Shop from people who get campus life. Support a classmate, a friend, a future founder.", icon: "users" },
  { title: "Student-friendly prices", description: "The essentials you want, at prices that make sense for your student budget.", icon: "shield" },
  { title: "Give great things a second life", description: "Buy pre-loved. Sell what you no longer need. Make space for what’s next.", icon: "heart" },
];

export function Community() {
  return (
    <section className="border-y border-border bg-primary-wash py-10 sm:py-16 xl:py-20">
      <Container>
        <h2 className="text-2xl font-bold leading-8 tracking-tight text-foreground sm:text-4xl sm:leading-[2.75rem]">More than a marketplace. A community.</h2>
        <ul className="mt-6 grid gap-4 sm:mt-8 lg:grid-cols-3 lg:gap-5">
          {reasons.map((reason) => <li key={reason.title}><Card className="h-full p-6 sm:p-8"><span className="flex size-12 items-center justify-center rounded-xl bg-primary-wash text-primary"><LandingIcon name={reason.icon} className="size-7" /></span><h3 className="mt-5 text-lg font-semibold leading-7 text-foreground">{reason.title}</h3><p className="mt-2 text-sm leading-6 text-muted sm:text-base">{reason.description}</p></Card></li>)}
        </ul>
      </Container>
    </section>
  );
}

import { Container } from "@/components/shared/container";
import { Card } from "@/components/ui/card";
import { LandingIcon, type LandingIconName } from "./icon";

const steps: { title: string; description: string; icon: LandingIconName }[] = [
  { title: "01. Discover your next find", description: "Browse campus essentials and unique finds from student-owned stores.", icon: "search" },
  { title: "02. Connect with the seller", description: "Have a question? Chat directly with the seller on WhatsApp. No middlemen.", icon: "message" },
  { title: "03. Make it yours", description: "Agree on the details, meet up on campus and give something a new story.", icon: "bag" },
];

export function HowItWorks() {
  return (
    <section className="border-y border-border bg-primary-wash py-10 sm:py-16 xl:py-20">
      <Container>
        <h2 className="text-2xl font-bold leading-8 tracking-tight text-foreground sm:text-4xl sm:leading-[2.75rem]">Campus commerce, made simple</h2>
        <p className="mt-2 text-sm leading-5 text-muted sm:text-base sm:leading-6">Three little steps. Endless possibilities.</p>
        <ol className="mt-6 grid gap-4 sm:mt-8 lg:grid-cols-3 lg:gap-5">
          {steps.map((step) => <li key={step.title}><Card className="h-full p-6 sm:p-8"><span className="flex size-12 items-center justify-center rounded-xl bg-primary-wash text-primary"><LandingIcon name={step.icon} className="size-7" /></span><h3 className="mt-5 text-lg font-semibold leading-7 text-foreground">{step.title}</h3><p className="mt-2 text-sm leading-6 text-muted sm:text-base">{step.description}</p></Card></li>)}
        </ol>
      </Container>
    </section>
  );
}

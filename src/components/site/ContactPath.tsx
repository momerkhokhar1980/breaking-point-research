import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Phone } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FAQS, NEXT_STEPS } from "@/lib/faq";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

import { Container, SectionHeading } from "./Section";

/** "Common questions" band; the first answer starts open. */
export function Faq() {
  return (
    <section id="questions" className="scroll-mt-24 bg-mint py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <SectionHeading
          eyebrow="Common questions"
          title="Clear answers before you get in touch"
          lead="The things most organisations ask us first. If yours is not here, ask us directly."
        />
        <Accordion
          type="single"
          collapsible
          defaultValue={FAQS[0]?.id ?? ""}
          className="min-w-0 rounded-2xl border border-border bg-card px-5 shadow-soft sm:px-7"
        >
          {FAQS.map((f) => (
            <AccordionItem key={f.id} value={f.id} className="border-border last:border-b-0">
              <AccordionTrigger className="py-5 font-display text-lg font-semibold text-primary">
                {f.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-foreground/85">
                <p>{f.answer}</p>
                {f.link ? (
                  <Link
                    to={f.link.to}
                    {...(f.link.hash ? { hash: f.link.hash } : {})}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-leaf-deep underline decoration-leaf/60 underline-offset-4 hover:decoration-leaf"
                  >
                    {f.link.label} <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                ) : null}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}

/** Three numbered steps from inquiry to plan. */
export function NextSteps({ className }: { className?: string }) {
  return (
    <ol className={cn("grid gap-4 md:grid-cols-3", className)}>
      {NEXT_STEPS.map((s, i) => (
        <li
          key={s.title}
          className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sun font-display text-lg font-semibold text-foreground">
            {i + 1}
          </span>
          <div className="min-w-0">
            <h3 className="font-sans text-base font-bold text-primary">{s.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Closing invitation to get in touch, shown at the end of a page. */
export function ContactPrompt({
  title = "Tell us what your people need next",
  text = "Share your teams, your site and your timeline. We reply with a tailored plan and a price that fits your budget.",
}: {
  title?: string;
  text?: string;
}) {
  const phone = SITE.phones[0];
  return (
    <section className="pt-16 sm:pt-20">
      <Container>
        <div className="grid items-center gap-8 rounded-3xl bg-cta p-8 text-primary-foreground shadow-lift sm:p-12 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-bold tracking-wide uppercase">
              <Clock aria-hidden="true" className="size-3.5" /> We reply {SITE.replyTime}
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
            <p className="mt-3 max-w-xl text-base text-primary-foreground/90">{text}</p>
          </div>
          <div className="flex min-w-0 flex-col items-start gap-3">
            <Button asChild variant="sun" size="lg" className="rounded-full">
              <Link to="/contact" hash="inquiry">
                Send an inquiry <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            {phone ? (
              <a
                href={`tel:${phone.tel}`}
                className="inline-flex items-center gap-2 text-sm font-semibold underline decoration-primary-foreground/50 underline-offset-4 hover:decoration-primary-foreground"
              >
                <Phone aria-hidden="true" className="size-4" /> Call {phone.label}
              </a>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

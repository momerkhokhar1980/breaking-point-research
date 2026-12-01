import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { LeafDot, LeafSprig } from "./Leaf";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-leaf-deep uppercase">
      <LeafDot />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl font-semibold text-balance text-primary sm:text-4xl">{title}</h2>
      {lead ? <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</p> : null}
    </div>
  );
}

/** Bright page-top band shared by the inner pages. */
export function PageHero({
  eyebrow,
  title,
  lead,
  actions,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-sunlit">
      <LeafSprig className="absolute -top-4 right-4 -z-10 h-56 rotate-12 opacity-40 sm:right-16" />
      <LeafSprig className="absolute -bottom-10 -left-6 -z-10 h-44 -rotate-[24deg] opacity-30" />
      <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-4xl font-semibold text-balance text-primary sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</p>
          {actions ? <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div> : null}
        </div>
        {aside ? <div className="min-w-0">{aside}</div> : null}
      </Container>
    </section>
  );
}

export function Card({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <div
      {...(id ? { id } : {})}
      className={cn("scroll-mt-28 rounded-3xl border border-border bg-card p-6 shadow-soft", className)}
    >
      {children}
    </div>
  );
}

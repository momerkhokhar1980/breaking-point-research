import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { getProgram, type TrainingSearch } from "@/lib/catalog";

export type PagePath = "/" | "/workforce" | "/training" | "/advisory" | "/insights-awards" | "/contact";

/** Where a topic, skill or framework mention should take the visitor. */
export type Target =
  | { kind: "program"; id: string }
  | { kind: "cat"; id: string }
  | { kind: "tier"; id: string }
  | { kind: "advisory"; hash?: string }
  | { kind: "page"; to: PagePath; hash?: string };

type Props = { target: Target; className?: string; children: ReactNode; "aria-label"?: string };

export function TargetLink({ target, className, children, ...rest }: Props) {
  const common = { ...(className ? { className } : {}), ...rest };
  switch (target.kind) {
    case "program": {
      const search: TrainingSearch = { program: target.id };
      const cat = getProgram(target.id)?.category;
      if (cat) search.cat = cat;
      return (
        <Link to="/training" search={search} hash={`program-${target.id}`} {...common}>
          {children}
        </Link>
      );
    }
    case "cat":
      return (
        <Link to="/training" search={{ cat: target.id }} hash="catalog" {...common}>
          {children}
        </Link>
      );
    case "tier":
      return (
        <Link to="/training" search={{ tier: target.id }} hash="catalog" {...common}>
          {children}
        </Link>
      );
    case "advisory":
      return (
        <Link to="/advisory" {...(target.hash ? { hash: target.hash } : {})} {...common}>
          {children}
        </Link>
      );
    case "page":
      return (
        <Link to={target.to} {...(target.hash ? { hash: target.hash } : {})} {...common}>
          {children}
        </Link>
      );
  }
}

/** Pill-shaped topic badge that jumps to the matching catalog or advisory item. */
export function TopicBadge({ target, children }: { target: Target; children: ReactNode }) {
  return (
    <TargetLink
      target={target}
      className="inline-flex items-center gap-1 rounded-full border border-leaf/40 bg-mint px-3 py-1 text-xs font-semibold text-leaf-deep transition-colors hover:border-leaf hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
    >
      {children}
      <span aria-hidden="true">→</span>
    </TargetLink>
  );
}

import { cn } from "@/lib/utils";

/** Decorative leaf sprig, the botanical motif used across the site. */
export function LeafSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 160" aria-hidden="true" className={cn("pointer-events-none", className)}>
      <path d="M60 158 C58 110 62 60 60 6" fill="none" stroke="var(--leaf-deep)" strokeWidth="2.5" strokeLinecap="round" />
      {[
        [60, 128, 1],
        [60, 100, -1],
        [60, 72, 1],
        [60, 46, -1],
        [60, 22, 1],
      ].map(([x = 60, y = 0, dir = 1], i) => (
        <path
          key={i}
          d={`M${x} ${y} q${dir * 22} -26 ${dir * 46} -18 q${dir * -8} 26 ${dir * -46} 18z`}
          fill={i % 2 === 0 ? "var(--leaf)" : "var(--lagoon)"}
          opacity={0.85 - i * 0.08}
        />
      ))}
      <path d="M60 6 q-9 -3 -6 -6 q9 0 6 6z" fill="var(--sun)" />
    </svg>
  );
}

export function LeafDot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-4 shrink-0", className)}>
      <path d="M3 21 C3 9 9 3 21 3 C21 15 15 21 3 21z" fill="var(--leaf)" />
      <path d="M3 21 L15 9" stroke="var(--card)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

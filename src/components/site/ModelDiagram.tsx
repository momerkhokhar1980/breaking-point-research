import { useState } from "react";

import { TargetLink, type Target } from "./TargetLink";

type Node = { id: string; step: string; title: string; lines: [string, string]; detail: string; target: Target };

const STAGES: Node[] = [
  { id: "diagnose", step: "01", title: "Diagnose", lines: ["Structure, workload", "& people gaps"], detail: "Diagnose: we start with the organisation itself — structure, workload, roles and where execution is slipping. Opens the advisory scope.", target: { kind: "advisory", hash: "scope" } },
  { id: "design", step: "02", title: "Design", lines: ["100% custom-tailored", "topics & HR projects"], detail: "Design: programs and HR projects are designed around your challenge, audience, language and budget. Opens the custom topic in the catalog.", target: { kind: "program", id: "custom" } },
  { id: "train", step: "03", title: "Train", lines: ["Every tier, from", "floor to boardroom"], detail: "Train: soft skills for blue-collar crews in Urdu & English, through supervisors and managers, up to the C-suite. Opens the workforce page.", target: { kind: "page", to: "/workforce" } },
  { id: "execute", step: "04", title: "Execute", lines: ["Rollout, HRIS", "& BI analytics"], detail: "Execute: practical rollout with HRIS platforms and Power BI / Tableau / Excel dashboards. Opens HRIS implementation in the advisory scope.", target: { kind: "advisory", hash: "hris" } },
  { id: "sustain", step: "05", title: "Sustain", lines: ["KPIs, culture", "& Green HR"], detail: "Sustain: KPIs, culture and Green HR keep the change alive after the project ends. Opens the Green HR program.", target: { kind: "program", id: "green-hr" } },
];

const PILLARS: Node[] = [
  { id: "bpt", step: "R1", title: "Breaking Point Theory", lines: ["Research on diagnosing the point", "where an organizational change fails"], detail: "Breaking Point Theory: research on diagnosing the point where an organizational change fails. Opens its section on the advisory page.", target: { kind: "advisory", hash: "breaking-point" } },
  { id: "kocbpt", step: "R2", title: "K-OCBPT", lines: ["Diagnosing where change fails;", "cited in the 2026 South Asia awards"], detail: "K-OCBPT: research on diagnosing the point where an organizational change fails, highlighted in HRO Centra's 2026 South Asia recognition. Opens the insights & awards page.", target: { kind: "page", to: "/insights-awards", hash: "k-ocbpt" } },
];

const W = 168;
const GAP = 40;

/** Interactive End-to-End Workforce & Change Model; every node jumps to its catalog or advisory section. */
export function ModelDiagram() {
  const [active, setActive] = useState<Node | null>(null);
  const hover = (n: Node) => ({
    onMouseEnter: () => setActive(n),
    onFocus: () => setActive(n),
  });

  return (
    <div>
      {/* Wide screens: the drawn model */}
      <svg
        viewBox="0 0 1000 392"
        role="group"
        aria-label="End-to-End Workforce & Change Model"
        className="hidden w-full md:block"
      >
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10z" fill="var(--leaf-deep)" />
          </marker>
          <linearGradient id="stage" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--card)" />
            <stop offset="1" stopColor="var(--mint)" />
          </linearGradient>
        </defs>

        {/* research foundation */}
        <rect x="60" y="232" width="880" height="150" rx="28" fill="var(--glow)" stroke="var(--sun)" strokeDasharray="6 6" />
        <text x="500" y="258" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="2.5" fill="var(--sun-deep)">
          RESEARCH PILLARS
        </text>
        {[250, 750].map((x) => (
          <path key={x} d={`M${x} 276 V190`} stroke="var(--sun)" strokeWidth="2" strokeDasharray="4 5" fill="none" />
        ))}
        <path d="M84 190 H916" stroke="var(--sun)" strokeWidth="2" strokeDasharray="4 5" fill="none" />

        {/* flow arrows */}
        {STAGES.slice(0, -1).map((s, i) => {
          const x = i * (W + GAP) + W;
          return <path key={s.id} d={`M${x + 4} 95 H${x + GAP - 6}`} stroke="var(--leaf-deep)" strokeWidth="2.5" markerEnd="url(#arrow)" />;
        })}

        {STAGES.map((s, i) => {
          const x = i * (W + GAP);
          const on = active?.id === s.id;
          return (
            <TargetLink key={s.id} target={s.target} aria-label={s.detail} className="group outline-hidden">
              <g {...hover(s)} className="cursor-pointer">
                <rect
                  x={x + 2}
                  y={30}
                  width={W - 4}
                  height={130}
                  rx={22}
                  fill={on ? "var(--secondary)" : "url(#stage)"}
                  stroke={on ? "var(--primary)" : "var(--leaf)"}
                  strokeWidth={on ? 3 : 1.5}
                  className="transition-all group-focus-visible:stroke-[3px]"
                />
                <circle cx={x + 30} cy={58} r={15} fill="var(--primary)" />
                <text x={x + 30} y={62.5} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--primary-foreground)">
                  {s.step}
                </text>
                <text x={x + 18} y={100} fontSize="21" fontWeight="600" fill="var(--primary)" fontFamily="var(--font-display)">
                  {s.title}
                </text>
                <text x={x + 18} y={122} fontSize="12" fill="var(--muted-foreground)">
                  {s.lines[0]}
                </text>
                <text x={x + 18} y={139} fontSize="12" fill="var(--muted-foreground)">
                  {s.lines[1]}
                </text>
              </g>
            </TargetLink>
          );
        })}

        {PILLARS.map((p, i) => {
          const x = 90 + i * 500;
          const on = active?.id === p.id;
          return (
            <TargetLink key={p.id} target={p.target} aria-label={p.detail} className="group outline-hidden">
              <g {...hover(p)} className="cursor-pointer">
                <rect
                  x={x}
                  y={276}
                  width={320}
                  height={88}
                  rx={20}
                  fill={on ? "var(--sun)" : "var(--card)"}
                  stroke={on ? "var(--primary)" : "var(--sun)"}
                  strokeWidth={on ? 3 : 1.5}
                  className="transition-all group-focus-visible:stroke-[3px]"
                />
                <text x={x + 22} y={308} fontSize="19" fontWeight="600" fill="var(--primary)" fontFamily="var(--font-display)">
                  {p.title}
                </text>
                <text x={x + 22} y={329} fontSize="12" fill="var(--foreground)">
                  {p.lines[0]}
                </text>
                <text x={x + 22} y={346} fontSize="12" fill="var(--foreground)">
                  {p.lines[1]}
                </text>
              </g>
            </TargetLink>
          );
        })}
      </svg>
      <p aria-live="polite" className="mt-4 hidden min-h-12 rounded-2xl bg-mint px-5 py-3 text-sm text-foreground/85 md:block">
        {active ? active.detail : "Point at a step to see what it covers, then click it to open the matching catalog or advisory section."}
      </p>

      {/* Phones: the same model as a tappable list */}
      <ol className="grid gap-3 md:hidden">
        {[...STAGES, ...PILLARS].map((n) => (
          <li key={n.id}>
            <TargetLink
              target={n.target}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft"
            >
              <span className={`grid size-10 place-items-center rounded-full text-xs font-bold ${n.step.startsWith("R") ? "bg-sun text-foreground" : "bg-primary text-primary-foreground"}`}>
                {n.step}
              </span>
              <span className="min-w-0">
                <span className="block font-display text-lg font-semibold text-primary">{n.title}</span>
                <span className="block text-sm text-muted-foreground">{n.lines.join(" ")}</span>
              </span>
            </TargetLink>
          </li>
        ))}
      </ol>
    </div>
  );
}

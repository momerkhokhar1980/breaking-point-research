import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { estimateGreenRoi } from "@/lib/green-roi";

const PHASES = [
  {
    id: "baseline",
    days: "Days 1–30",
    title: "Baseline",
    points: [
      "Measure the paper, energy, travel and waste tied to HR processes",
      "Agree targets with leadership and name green champions",
      "Launch the first quick wins from the workshop action plan",
    ],
  },
  {
    id: "embed",
    days: "Days 31–60",
    title: "Embed",
    points: [
      "Build green practices into hiring, onboarding and policies",
      "Move forms, files and approvals to digital HR",
      "Brief managers and teams so the new habits stick",
    ],
  },
  {
    id: "sustain",
    days: "Days 61–90",
    title: "Sustain",
    points: [
      "Track green KPIs on a simple dashboard",
      "Report results to leadership and recognise the teams behind them",
      "Set the plan for the next 90 days",
    ],
  },
] as const;

/** Interactive 90-day Green HR roadmap: pick a phase on the drawing to see its steps. */
export function GreenRoadmap() {
  const [index, setIndex] = useState(0);
  const phase = PHASES[index] ?? PHASES[0];

  return (
    <div>
      <svg viewBox="0 0 660 190" className="w-full" role="group" aria-label="Green HR 90-day roadmap">
        <path d="M48 116 C150 70 240 150 336 100 S520 50 640 80" fill="none" stroke="var(--leaf)" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />
        <g transform="translate(26 116)">
          <circle r="22" fill="var(--primary)" />
          <text y="-1" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--primary-foreground)">2-DAY</text>
          <text y="10" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--sun)">WORKSHOP</text>
        </g>
        {PHASES.map((p, i) => {
          const x = 140 + i * 196;
          const y = [112, 98, 80][i] ?? 100;
          const on = i === index;
          return (
            <g
              key={p.id}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={`${p.days}: ${p.title}`}
              onClick={() => setIndex(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIndex(i);
                }
              }}
              className="cursor-pointer outline-hidden [&:focus-visible>rect]:stroke-[4px]"
            >
              <rect
                x={x - 78}
                y={y - 44}
                width={156}
                height={88}
                rx={22}
                fill={on ? "var(--primary)" : "var(--card)"}
                stroke={on ? "var(--sun)" : "var(--leaf)"}
                strokeWidth={on ? 3.5 : 2}
              />
              <text x={x} y={y - 10} textAnchor="middle" fontSize="15" fontWeight="700" fill={on ? "var(--sun)" : "var(--leaf-deep)"}>
                {p.days}
              </text>
              <text x={x} y={y + 20} textAnchor="middle" fontSize="24" fontWeight="600" fontFamily="var(--font-display)" fill={on ? "var(--primary-foreground)" : "var(--primary)"}>
                {p.title}
              </text>
            </g>
          );
        })}
      </svg>
      <div aria-live="polite" className="mt-3 rounded-2xl bg-mint p-5">
        <p className="text-xs font-bold tracking-[0.16em] text-leaf-deep uppercase">{phase.days}</p>
        <h4 className="mt-1 font-display text-xl font-semibold text-primary">{phase.title}</h4>
        <ul className="mt-3 grid gap-2 text-sm text-foreground/85">
          {phase.points.map((pt) => (
            <li key={pt} className="flex gap-2">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-leaf" />
              {pt}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const money = (n: number) => `PKR ${Math.round(n).toLocaleString("en-US")}`;

function NumberField({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="text-xs font-semibold text-foreground/80">
        {label}
      </Label>
      <Input
        id={id}
        inputMode="numeric"
        value={value}
        placeholder={placeholder ?? "0"}
        onChange={(e) => onChange(e.target.value.replace(/[^\d]/g, ""))}
        className="rounded-xl bg-card"
      />
    </div>
  );
}

/** Green HR savings estimator. Uses only the visitor's own figures. */
export function GreenRoiEstimator() {
  const [employees, setEmployees] = useState("");
  const [paper, setPaper] = useState("");
  const [energy, setEnergy] = useState("");
  const [investment, setInvestment] = useState("");
  const [reduction, setReduction] = useState(10);

  const result = estimateGreenRoi({
    employees: Number(employees),
    paperPerEmployee: Number(paper),
    energyPerEmployee: Number(energy),
    reductionPercent: reduction,
    investment: Number(investment),
  });

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
      <h3 className="text-xl font-semibold text-primary">Green HR ROI estimator</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Enter your own figures. The result is an estimate to start the conversation, not a quotation.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <NumberField id="roi-employees" label="Number of employees" value={employees} onChange={setEmployees} />
        <NumberField id="roi-paper" label="Paper & printing per employee, per year (PKR)" value={paper} onChange={setPaper} />
        <NumberField id="roi-energy" label="Energy & utilities per employee, per year (PKR)" value={energy} onChange={setEnergy} />
        <NumberField id="roi-investment" label="Program investment, once quoted (PKR)" value={investment} onChange={setInvestment} placeholder="Optional" />
      </div>
      <div className="mt-5 grid gap-2">
        <Label htmlFor="roi-reduction" className="text-xs font-semibold text-foreground/80">
          Expected reduction: <span className="text-primary">{reduction}%</span>
        </Label>
        <Slider
          id="roi-reduction"
          aria-label="Expected reduction in percent"
          min={1}
          max={40}
          step={1}
          value={[reduction]}
          onValueChange={(v) => setReduction(v[0] ?? 10)}
        />
      </div>
      <dl className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-mint p-4">
          <dt className="text-xs font-semibold text-muted-foreground">Estimated yearly saving</dt>
          <dd data-testid="roi-saving" className="mt-1 font-display text-xl font-semibold text-primary">
            {money(result.annualSaving)}
          </dd>
        </div>
        <div className="rounded-2xl bg-mint p-4">
          <dt className="text-xs font-semibold text-muted-foreground">Payback period</dt>
          <dd className="mt-1 font-display text-xl font-semibold text-primary">
            {result.paybackMonths === null ? "—" : `${result.paybackMonths.toFixed(1)} months`}
          </dd>
        </div>
        <div className="rounded-2xl bg-glow p-4">
          <dt className="text-xs font-semibold text-muted-foreground">First-year return</dt>
          <dd className="mt-1 font-display text-xl font-semibold text-primary">
            {result.firstYearRoiPercent === null ? "—" : `${Math.round(result.firstYearRoiPercent)}%`}
          </dd>
        </div>
      </dl>
    </div>
  );
}

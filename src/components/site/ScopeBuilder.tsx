import { useState } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PRICING_MODELS, SCOPE } from "@/lib/advisory";
import { inquiryBrief } from "@/lib/site";
import { cn } from "@/lib/utils";

import { EmailActions } from "./EmailActions";

const TIMELINES = ["Within 1 month", "1–3 months", "3–6 months", "Flexible"];

/** Lets a visitor tick consulting scope and a commercial model, then emails the resulting brief. */
export function ScopeBuilder() {
  const [picked, setPicked] = useState<string[]>([]);
  const [model, setModel] = useState("");
  const [timeline, setTimeline] = useState("");
  const [org, setOrg] = useState("");
  const [headcount, setHeadcount] = useState("");

  const toggle = (id: string) =>
    setPicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const titles = SCOPE.filter((s) => picked.includes(s.id)).map((s) => s.title);
  const modelTitle = PRICING_MODELS.find((m) => m.id === model)?.title;
  const brief = inquiryBrief({
    page: "Advisory",
    request: "Request Custom Proposal",
    topic: titles.length ? titles.join(", ") : "HR advisory scope (to be discussed)",
    details: [
      "Selected consulting scope:",
      ...(titles.length ? titles.map((t) => `- ${t}`) : ["- Not selected yet"]),
      `Preferred engagement model: ${modelTitle ?? "Open to your recommendation"}`,
      `Timeline: ${timeline || "Flexible"}`,
      ...(org ? [`Organisation: ${org}`] : []),
      ...(headcount ? [`Approximate headcount: ${headcount}`] : []),
    ],
  });

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <div className="min-w-0 rounded-3xl border border-border bg-card p-6 shadow-soft">
        <fieldset>
          <legend className="font-display text-lg font-semibold text-primary">1. What do you need?</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {SCOPE.map((s) => (
              <label
                key={s.id}
                htmlFor={`scope-${s.id}`}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm font-semibold transition-colors",
                  picked.includes(s.id) ? "border-leaf bg-mint text-primary" : "border-border text-foreground/80 hover:bg-mint",
                )}
              >
                <Checkbox id={`scope-${s.id}`} checked={picked.includes(s.id)} onCheckedChange={() => toggle(s.id)} />
                {s.title}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="font-display text-lg font-semibold text-primary">2. Preferred engagement model</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {PRICING_MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={model === m.id}
                onClick={() => setModel(model === m.id ? "" : m.id)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                  model === m.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-mint",
                )}
              >
                {m.title}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="font-display text-lg font-semibold text-primary">3. Timeline</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {TIMELINES.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={timeline === t}
                onClick={() => setTimeline(timeline === t ? "" : t)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                  timeline === t ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-mint",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="scope-org">Organisation (optional)</Label>
            <Input id="scope-org" value={org} onChange={(e) => setOrg(e.target.value.slice(0, 120))} className="rounded-xl" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="scope-headcount">Approximate headcount (optional)</Label>
            <Input
              id="scope-headcount"
              inputMode="numeric"
              value={headcount}
              onChange={(e) => setHeadcount(e.target.value.replace(/[^\d]/g, "").slice(0, 7))}
              className="rounded-xl"
            />
          </div>
        </div>
      </div>

      <div className="min-w-0 rounded-3xl border border-sun/60 bg-glow p-6">
        <h3 className="text-lg font-semibold text-primary">Your brief</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Goes to info@hrocentra.com with oyk@hrocentra.com on CC.
        </p>
        <pre
          data-testid="scope-brief"
          className="mt-4 max-h-80 overflow-auto rounded-2xl border border-border bg-card p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-foreground/85"
        >
          {`Subject: ${brief.subject}\n\n${brief.body}`}
        </pre>
        <EmailActions className="mt-5" variant="leaf" label="Email this brief" brief={brief} />
      </div>
    </div>
  );
}

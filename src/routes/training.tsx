import { createFileRoute } from "@tanstack/react-router";
import { Languages, Search, X } from "lucide-react";

import { EmailActions } from "@/components/site/EmailActions";
import { GreenRoadmap, GreenRoiEstimator } from "@/components/site/GreenHr";
import { LeafDot } from "@/components/site/Leaf";
import { Card, Container, Eyebrow, PageHero, SectionHeading } from "@/components/site/Section";
import { TopicBadge } from "@/components/site/TargetLink";
import { ContactPrompt } from "@/components/site/ContactPath";
import { DashboardBand } from "@/components/site/DashboardBand";
import { ZoomImage } from "@/components/site/ZoomImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CATEGORIES,
  categoryLabel,
  filterPrograms,
  PROGRAMS,
  tierLabel,
  TIERS,
  type TrainingSearch,
} from "@/lib/catalog";
import { IMAGES } from "@/lib/images";
import { inquiryBrief } from "@/lib/site";
import { cn } from "@/lib/utils";

const KEYS = ["q", "cat", "tier", "program"] as const;

function cleanSearch(raw: Record<string, unknown>): TrainingSearch {
  const out: TrainingSearch = {};
  for (const key of KEYS) {
    const value = raw[key];
    const text = typeof value === "string" ? value : typeof value === "number" ? String(value) : "";
    if (text) out[key] = text;
  }
  return out;
}

export const Route = createFileRoute("/training")({
  validateSearch: (search: Record<string, unknown>): TrainingSearch => cleanSearch(search),
  head: () => ({
    meta: [
      { title: "Training Catalog & Green HR — HRO Centra" },
      {
        name: "description",
        content:
          "Searchable HRO Centra training catalog: HR & compliance, recruitment, performance, leadership, soft skills for blue and white collar, culture, HRIS & analytics, Green HR and POSH.",
      },
      { property: "og:title", content: "Training Catalog & Green HR — HRO Centra" },
      {
        property: "og:description",
        content: "Find a program, then request a custom scope and pricing in one click.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TrainingPage,
});

const PAGE = "Training Catalog";

const DELIVERY = [
  "Interactive sessions",
  "Real company examples",
  "Case studies & exercises",
  "Practical HR templates",
  "Assessments & certificates",
];
const WHY = [
  "2-day training workshops",
  "15+ companies transformed",
  "Measurable business outcomes",
  "Compliance-focused",
  "Practical, not theoretical",
  "Industry-wide expertise",
];

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-ring",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground/80 hover:border-leaf hover:bg-mint",
      )}
    >
      {children}
    </button>
  );
}

function TrainingPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = filterPrograms(search);
  const hasFilters = Boolean(search.q || search.cat || search.tier || search.program);

  const update = (patch: Record<string, string | undefined>) =>
    navigate({
      to: ".",
      search: (prev) => cleanSearch({ ...prev, program: undefined, ...patch }),
      replace: true,
      resetScroll: false,
    });

  return (
    <>
      <PageHero
        eyebrow="Training catalog & Green HR"
        title="Practical training that changes how people work"
        lead="Browse the full HRO Centra catalog, filter by category or employee tier, and request a custom scope and pricing for any program in one click."
        actions={
          <EmailActions
            variant="leaf"
            size="lg"
            label="Request Custom Proposal"
            brief={inquiryBrief({
              page: PAGE,
              request: "Request Custom Proposal",
              topic: "A tailored training plan",
            })}
          />
        }
        aside={
          <div className="mx-auto max-w-[17rem]">
            <ZoomImage
              image={IMAGES.teamPresentation}
              priority
              caption="Omer Younus Khokhar, CHRMP — principal trainer"
              className="aspect-[313/447] w-full"
            />
          </div>
        }
      />

      {/* Catalog */}
      <section id="catalog" className="scroll-mt-24 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Catalog"
            title={`${PROGRAMS.length} programs, every one adaptable`}
            lead="Search by topic, or narrow down by category and employee tier."
          />

          <div className="mt-8 rounded-3xl border border-border bg-mint p-5">
            <div className="relative">
              <Search
                aria-hidden="true"
                className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="search"
                aria-label="Search programs"
                placeholder="Search programs, e.g. conflict, KPIs, harassment"
                value={search.q ?? ""}
                onChange={(e) => update({ q: e.target.value })}
                className="h-12 rounded-full bg-card pl-11 text-base"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              <Chip active={!search.cat} onClick={() => update({ cat: undefined })}>
                All categories
              </Chip>
              {CATEGORIES.map((c) => (
                <Chip
                  key={c.id}
                  active={search.cat === c.id}
                  onClick={() => update({ cat: search.cat === c.id ? undefined : c.id })}
                >
                  {c.label}
                </Chip>
              ))}
            </div>
            <div
              className="mt-3 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter by employee tier"
            >
              <Chip active={!search.tier} onClick={() => update({ tier: undefined })}>
                All tiers
              </Chip>
              {TIERS.map((t) => (
                <Chip
                  key={t.id}
                  active={search.tier === t.id}
                  onClick={() => update({ tier: search.tier === t.id ? undefined : t.id })}
                >
                  {t.short}
                </Chip>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="text-sm font-semibold text-foreground/80">
              Showing {results.length} of {PROGRAMS.length} programs
              {search.cat ? ` in ${categoryLabel(search.cat)}` : ""}
              {search.tier ? ` for ${tierLabel(search.tier)}` : ""}
            </p>
            {hasFilters ? (
              <Button
                variant="outline"
                size="sm"
                className="rounded-full bg-card"
                onClick={() => update({ q: undefined, cat: undefined, tier: undefined })}
              >
                <X aria-hidden="true" /> Clear filters
              </Button>
            ) : null}
          </div>

          {results.length === 0 ? (
            <Card className="mt-6 text-center">
              <h3 className="text-xl font-semibold text-primary">
                No listed program matches that yet
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Every HRO Centra topic can be custom-built. Tell us what you need and we will scope
                it.
              </p>
              <EmailActions
                className="mt-5 justify-center"
                label="Request Custom Scope & Pricing"
                brief={inquiryBrief({
                  page: PAGE,
                  request: "Request Custom Scope & Pricing",
                  topic: search.q ? `Custom topic: ${search.q}` : "A custom-tailored topic",
                })}
              />
            </Card>
          ) : (
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((p) => {
                const selected = search.program === p.id;
                return (
                  <li
                    key={p.id}
                    id={`program-${p.id}`}
                    data-selected={selected}
                    className={cn(
                      "flex scroll-mt-28 flex-col rounded-3xl border bg-card p-5 shadow-soft transition-shadow",
                      selected ? "border-primary ring-4 ring-sun/60" : "border-border",
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-bold text-primary">
                        {categoryLabel(p.category)}
                      </span>
                      {p.bilingual ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-glow px-2.5 py-1 text-[11px] font-bold text-foreground">
                          <Languages aria-hidden="true" className="size-3" /> Urdu & English
                        </span>
                      ) : null}
                      {selected ? (
                        <span className="rounded-full bg-sun px-2.5 py-1 text-[11px] font-bold text-foreground">
                          Selected
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-3 text-lg leading-snug font-semibold text-primary">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
                    <p className="mt-3 text-xs font-semibold text-leaf-deep">
                      For:{" "}
                      {p.tiers.length === TIERS.length
                        ? "All tiers"
                        : p.tiers.map((t) => TIERS.find((x) => x.id === t)?.short).join(", ")}
                    </p>
                    <EmailActions
                      className="mt-auto pt-5"
                      size="sm"
                      label="Request Custom Scope & Pricing"
                      brief={inquiryBrief({
                        page: PAGE,
                        request: "Request Custom Scope & Pricing",
                        topic: p.title,
                      })}
                    />
                  </li>
                );
              })}
            </ul>
          )}
        </Container>
      </section>

      {/* Green HR */}
      <section id="green-hr" className="scroll-mt-24 bg-mint py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Special program"
            title="Green HR: a 2-day workshop, then a 90-day implementation plan"
            lead="Principles that guide environmentally responsible HR practices — and a plan that puts them to work in your organisation within one quarter."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="min-w-0">
              <div className="grid gap-4 sm:grid-cols-2">
                <Card className="p-5">
                  <p className="text-xs font-bold tracking-[0.16em] text-leaf-deep uppercase">
                    Workshop day 1
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-primary">Principles & baseline</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    What Green HR means for your sector, and where your HR processes use paper,
                    energy and travel today.
                  </p>
                </Card>
                <Card className="p-5">
                  <p className="text-xs font-bold tracking-[0.16em] text-leaf-deep uppercase">
                    Workshop day 2
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-primary">
                    Practices & action plan
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Green hiring, onboarding, policies and engagement — ending with your own 90-day
                    plan.
                  </p>
                </Card>
              </div>
              <div className="mt-6 rounded-3xl border border-border bg-card p-5 shadow-soft">
                <h3 className="text-xl font-semibold text-primary">90-day roadmap</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Select a phase to see what happens in it.
                </p>
                <div className="mt-3">
                  <GreenRoadmap />
                </div>
              </div>
            </div>
            <div className="min-w-0">
              <GreenRoiEstimator />
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <EmailActions
                  variant="leaf"
                  label="Request Green HR Scope & Pricing"
                  brief={inquiryBrief({
                    page: PAGE,
                    request: "Request Custom Scope & Pricing",
                    topic: "Green HR: 2-Day Workshop + 90-Day Implementation Plan",
                  })}
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <TopicBadge target={{ kind: "program", id: "culture-building" }}>
                  Workplace Culture Building
                </TopicBadge>
                <TopicBadge target={{ kind: "program", id: "digital-hr" }}>
                  Digital HR Transformation
                </TopicBadge>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* POSH + Custom */}
      <section className="py-16 sm:py-20">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Card id="posh" className="border-primary/20">
            <Eyebrow>Special program</Eyebrow>
            <h2 className="mt-3 text-2xl font-semibold text-primary">POSH Compliance</h2>
            <p className="mt-1 text-sm font-semibold text-foreground/80">
              Prevention of Sexual Harassment at Workplace
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-muted-foreground">
              {[
                "Awareness sessions for employees at every tier",
                "Responsibilities of managers and supervisors",
                "Committee roles and fair complaint handling",
                "Documentation that keeps the organisation compliant",
              ].map((x) => (
                <li key={x} className="flex gap-2">
                  <LeafDot className="mt-0.5" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <TopicBadge target={{ kind: "program", id: "workplace-harassment" }}>
                Workplace Harassment
              </TopicBadge>
              <TopicBadge target={{ kind: "advisory", hash: "labor-compliance" }}>
                Labor compliance advisory
              </TopicBadge>
            </div>
            <EmailActions
              className="mt-6 border-t border-border pt-5"
              label="Request POSH Scope & Pricing"
              brief={inquiryBrief({
                page: PAGE,
                request: "Request Custom Scope & Pricing",
                topic: "POSH: Prevention of Sexual Harassment at Workplace",
              })}
            />
          </Card>

          <div
            id="custom"
            className="scroll-mt-28 rounded-3xl bg-brand p-8 text-primary-foreground shadow-lift"
          >
            <p className="text-xs font-bold tracking-[0.18em] text-sun uppercase">
              Custom topic & flexible pricing
            </p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
              Can't see your exact challenge? We'll build the program around it.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/90">
              Topics are 100% custom-tailored, and pricing flexes with your budget, cohort size,
              duration and phased rollout.
            </p>
            <EmailActions
              className="mt-6"
              variant="sun"
              label="Request Custom Topic & Pricing"
              brief={inquiryBrief({
                page: PAGE,
                request: "Request Custom Scope & Pricing",
                topic: "Custom-Tailored Topic",
              })}
            />
          </div>
        </Container>
      </section>

      <DashboardBand
        image={IMAGES.dashTraining}
        eyebrow="HR dashboards"
        title="See what the training changed"
        lead="Every program can report back on a dashboard: hours delivered, people trained, completion and satisfaction, split by program and language."
      >
        <TopicBadge target={{ kind: "program", id: "hr-analytics" }}>
          HR Analytics Training
        </TopicBadge>
        <TopicBadge target={{ kind: "cat", id: "hr-systems" }}>HR systems catalog</TopicBadge>
      </DashboardBand>

      {/* Delivery */}
      <section className="pb-4">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <ZoomImage
            image={IMAGES.classroom}
            caption="Classroom session for site workers, with Urdu slides"
            className="aspect-[4/3] w-full"
          />
          <div className="min-w-0">
            <SectionHeading
              eyebrow="How we deliver"
              title="Built for the room, not for the slide deck"
            />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {DELIVERY.map((d) => (
                <li
                  key={d}
                  className="flex items-center gap-2 text-sm font-semibold text-foreground/85"
                >
                  <LeafDot /> {d}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {WHY.map((w) => (
                <li
                  key={w}
                  className="rounded-full border border-sun/60 bg-glow px-3 py-1.5 text-xs font-bold text-foreground"
                >
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ContactPrompt />
    </>
  );
}

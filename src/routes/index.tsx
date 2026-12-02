import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, BarChart3, HardHat, PencilRuler, Wallet } from "lucide-react";
import type { ReactNode } from "react";

import { EmailActions, LinkedInLink } from "@/components/site/EmailActions";
import { DashboardBand } from "@/components/site/DashboardBand";
import { LeafDot, LeafSprig } from "@/components/site/Leaf";
import { ModelDiagram } from "@/components/site/ModelDiagram";
import { Card, Container, Eyebrow, SectionHeading } from "@/components/site/Section";
import { TargetLink, TopicBadge, type Target } from "@/components/site/TargetLink";
import { ZoomImage } from "@/components/site/ZoomImage";
import { Button } from "@/components/ui/button";
import { TIERS } from "@/lib/catalog";
import { IMAGES } from "@/lib/images";
import { inquiryBrief, SITE } from "@/lib/site";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HRO Centra — Equipping People. Empowering Leaders. Enhancing Performance." },
      {
        name: "description",
        content:
          "HRO Centra, led by Omer Younus Khokhar, CHRMP, trains every employee tier from floor to boardroom and delivers execution-based HR transformation from Islamabad.",
      },
      { property: "og:title", content: "HRO Centra — Center Of Workforce Excellence" },
      {
        property: "og:description",
        content:
          "Workforce soft skills from blue-collar crews to the C-suite, custom-tailored programs, flexible pricing, and HRIS & BI execution.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PAGE = "Home";

const COMPANIES = [
  "HRO Centra",
  "ADCR",
  "RingTech BPO",
  "Organic Apparels",
  "Retail Oxygen",
  "National Cycle Industries",
];

type Pillar = {
  icon: ReactNode;
  title: string;
  text: string;
  links: { label: string; target: Target }[];
  request: string;
};

const PILLARS: Pillar[] = [
  {
    icon: <HardHat aria-hidden="true" />,
    title: "Bottom-to-Top Workforce Soft Skills",
    text: "Blue-collar operators, drivers, crane and dump-truck crews, plant and site staff in Urdu & English — plus white-collar supervisors, managers and executives.",
    links: [
      { label: "Blue-collar programs", target: { kind: "tier", id: "blue" } },
      { label: "Supervisor programs", target: { kind: "tier", id: "supervisors" } },
      { label: "Soft skills catalog", target: { kind: "cat", id: "soft-skills" } },
    ],
    request: "Book Workforce Training",
  },
  {
    icon: <PencilRuler aria-hidden="true" />,
    title: "100% Custom-Tailored Topics",
    text: "Programs and HR projects are custom-designed to match the challenges your organisation is actually facing.",
    links: [
      { label: "Custom-tailored topic", target: { kind: "program", id: "custom" } },
      { label: "Advisory scope", target: { kind: "advisory", hash: "scope" } },
    ],
    request: "Request Custom Proposal",
  },
  {
    icon: <Wallet aria-hidden="true" />,
    title: "Flexible Pricing & Engagement Models",
    text: "Tailored to your budget, cohort size, duration and phased rollouts — so you can start where it makes sense.",
    links: [
      { label: "Pricing models", target: { kind: "advisory", hash: "pricing" } },
      { label: "Scope builder", target: { kind: "advisory", hash: "scope-builder" } },
    ],
    request: "Request Flexible Pricing",
  },
  {
    icon: <BarChart3 aria-hidden="true" />,
    title: "Execution, HRIS & BI Analytics",
    text: "Practical rollout with BambooHR, Zoho People, Workable and ADP, and analytics in Power BI, Tableau and Excel.",
    links: [
      { label: "HRIS implementation", target: { kind: "advisory", hash: "hris" } },
      { label: "HR Analytics Training", target: { kind: "program", id: "hr-analytics" } },
      { label: "HR systems catalog", target: { kind: "cat", id: "hr-systems" } },
    ],
    request: "Discuss HRIS & Analytics",
  },
];

function Index() {
  const consult = inquiryBrief({
    page: PAGE,
    request: "Book Consultation",
    topic: "A consultation with Omer Younus Khokhar, CHRMP",
  });

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-sunlit">
        <LeafSprig className="absolute top-6 left-[46%] -z-10 hidden h-64 rotate-[20deg] opacity-40 lg:block" />
        <LeafSprig className="absolute -bottom-12 -left-8 -z-10 h-52 -rotate-[28deg] opacity-30" />
        <Container className="grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-20">
          <div className="min-w-0">
            <div className="flex items-center gap-4">
              <img
                src={IMAGES.logo.url}
                alt={IMAGES.logo.alt}
                width={IMAGES.logo.width}
                height={IMAGES.logo.height}
                className="size-20 shrink-0 rounded-2xl object-contain shadow-soft sm:size-24"
              />
              <p className="min-w-0 leading-tight">
                <span className="block font-display text-2xl font-semibold tracking-wide text-primary sm:text-3xl">
                  {SITE.wordmark}
                </span>
                <span className="block text-sm font-semibold text-leaf-deep">{SITE.tagline}</span>
              </p>
            </div>
            <h1 className="mt-8 text-4xl leading-[1.08] font-semibold text-primary sm:text-6xl">
              Equipping People.
              <span className="block text-leaf-deep">Empowering Leaders.</span>
              <span className="block">
                Enhancing{" "}
                <span className="relative whitespace-nowrap">
                  Performance.
                  <svg
                    viewBox="0 0 200 12"
                    aria-hidden="true"
                    className="absolute -bottom-2 left-0 h-3 w-full"
                  >
                    <path
                      d="M2 9 C50 2 150 2 198 8"
                      fill="none"
                      stroke="var(--sun)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Execution-based HR transformation and workforce training for every employee tier —
              from the plant floor to the boardroom — led by{" "}
              <LinkedInLink>Omer Younus Khokhar, CHRMP</LinkedInLink>.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <EmailActions brief={consult} label="Book Consultation" variant="leaf" size="lg" />
              <Button asChild variant="default" size="lg" className="rounded-full">
                <Link to="/training" hash="catalog">
                  Explore the catalog
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <TargetLink
              target={{ kind: "page", to: "/insights-awards", hash: "awards" }}
              className="mt-8 inline-flex max-w-full items-center gap-3 rounded-full border border-sun/60 bg-glow py-2 pr-5 pl-2 text-sm font-semibold text-foreground hover:border-sun"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sun">
                <Award aria-hidden="true" className="size-4" />
              </span>
              <span className="min-w-0">
                2026 South Asia winner — Wealth & Finance International (UK)
              </span>
            </TargetLink>
          </div>

          <div className="relative mx-auto w-full max-w-xs min-w-0 lg:max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rotate-2 rounded-[2.5rem] bg-brand opacity-90"
            />
            <ZoomImage
              image={IMAGES.conference}
              priority
              caption="Omer Younus Khokhar, CHRMP — Principal Lead, HRO Centra"
              className="aspect-[3/4] w-full rounded-[2rem]"
              imgClassName="object-top"
            />
            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-lift sm:-left-6">
              <p className="font-display text-2xl font-semibold text-primary">Nearly 24 years</p>
              <p className="text-xs font-semibold text-muted-foreground">
                of HR & operations leadership
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Why: 70% */}
      <section className="py-16 sm:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="relative overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground shadow-lift">
            <p className="font-display text-8xl leading-none font-semibold text-sun sm:text-9xl">
              70%
            </p>
            <p className="mt-4 text-lg leading-snug font-semibold">
              of transformations fail due to people and execution gaps — not process.
            </p>
            <TargetLink
              target={{ kind: "advisory", hash: "breaking-point" }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground px-4 py-2 text-sm font-semibold text-primary hover:bg-glow"
            >
              See Breaking Point Theory <ArrowRight aria-hidden="true" className="size-4" />
            </TargetLink>
            <LeafSprig className="absolute -right-4 -bottom-10 h-44 rotate-12 opacity-50" />
          </div>
          <div className="min-w-0">
            <SectionHeading
              eyebrow="Why HRO Centra"
              title="One of the rare consultants covering all employee categories, from bottom to top"
              lead={
                <>
                  <LinkedInLink>Omer Younus Khokhar, CHRMP</LinkedInLink> brings nearly 24 years of
                  HR and operations leadership. He works in the same week with a crane crew in Urdu
                  and a boardroom in English — which is where most change efforts either hold
                  together or fall apart.
                </>
              }
            />
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Leadership experience across">
              {COMPANIES.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-semibold text-primary"
                >
                  {c}
                </li>
              ))}
            </ul>
            <ol className="mt-8 grid gap-2">
              {[...TIERS].reverse().map((tier, i) => (
                <li key={tier.id} className="min-w-0" style={{ paddingLeft: `${i * 6}%` }}>
                  <TargetLink
                    target={{ kind: "tier", id: tier.id }}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-leaf/30 bg-mint px-4 py-3 text-sm font-semibold text-primary transition-colors hover:border-leaf hover:bg-accent"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <LeafDot />
                      <span className="truncate">{tier.label}</span>
                    </span>
                    <span className="shrink-0 text-xs text-leaf-deep">See programs →</span>
                  </TargetLink>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Four pillars */}
      <section className="bg-mint py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Four pillars"
            title="What makes an HRO Centra engagement different"
            lead="Each card jumps straight to the matching programs or consulting scope, and starts a pre-filled email to our team."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PILLARS.map((p, i) => (
              <Card key={p.title} className="flex flex-col">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground [&_svg]:size-6">
                    {p.icon}
                  </span>
                  <span className="font-display text-3xl font-semibold text-sun">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-primary">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.links.map((l) => (
                    <TopicBadge key={l.label} target={l.target}>
                      {l.label}
                    </TopicBadge>
                  ))}
                </div>
                <EmailActions
                  className="mt-6 border-t border-border pt-5"
                  size="sm"
                  label={p.request}
                  brief={inquiryBrief({ page: PAGE, request: p.request, topic: p.title })}
                />
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <DashboardBand
        image={IMAGES.dashWorkforce}
        eyebrow="HR dashboards"
        title="Your whole workforce on one screen"
        lead="We build HR dashboards that leaders actually open: headcount by tier, attrition, engagement and open roles, in Power BI, Tableau or Excel."
      >
        <TopicBadge target={{ kind: "advisory", hash: "hris" }}>HRIS implementation</TopicBadge>
        <TopicBadge target={{ kind: "program", id: "hr-analytics" }}>
          HR Analytics Training
        </TopicBadge>
      </DashboardBand>

      {/* Model */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="The End-to-End Workforce & Change Model"
            lead="Five connected steps, grounded in two research pillars: Breaking Point Theory and K-OCBPT."
          />
          <div className="mt-10">
            <ModelDiagram />
          </div>
        </Container>
      </section>

      {/* Award + CTA */}
      <section className="pb-4">
        <Container className="grid items-center gap-10 rounded-[2rem] border border-sun/50 bg-glow p-6 sm:p-10 lg:grid-cols-2">
          <ZoomImage
            image={IMAGES.award}
            caption="2026 South Asia winner — Wealth & Finance International (UK)"
            className="aspect-[1024/572] w-full"
          />
          <div className="min-w-0">
            <Eyebrow>Internationally recognised</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold text-primary">
              A first for Pakistan — South Asia winner, 2026
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              Recognised by Wealth & Finance International (UK) as Best Execution-Based HR
              Transformation Consultancy and for Excellence in Organisational Change Management
              across South Asia.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild className="rounded-full">
                <Link to="/insights-awards" hash="awards">
                  See all four awards <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <LinkedInLink articles>Read the LinkedIn articles</LinkedInLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

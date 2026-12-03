import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, BarChart3, HardHat, PencilRuler, Wallet } from "lucide-react";
import type { ReactNode } from "react";

import { EmailActions, LinkedInLink } from "@/components/site/EmailActions";
import { DashboardBand } from "@/components/site/DashboardBand";
import { ModelDiagram } from "@/components/site/ModelDiagram";
import { Container, Eyebrow, SectionHeading } from "@/components/site/Section";
import { TargetLink, TopicBadge, type Target } from "@/components/site/TargetLink";
import { ZoomImage } from "@/components/site/ZoomImage";
import { Button } from "@/components/ui/button";
import { PROGRAMS, TIERS, type TierId } from "@/lib/catalog";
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

const TIER_LEVEL: Record<TierId, string> = {
  blue: "Floor",
  supervisors: "Front line",
  managers: "Office",
  leaders: "Boardroom",
};

const STATS = [
  { value: "Nearly 24 years", label: "of HR & operations leadership" },
  { value: `${TIERS.length} workforce tiers`, label: "trained, from floor to boardroom" },
  { value: `${PROGRAMS.length} programs`, label: "in the training catalog" },
  { value: "Urdu & English", label: "delivery for crews and executives" },
];

const AWARDS_2026 = [
  "Best Execution-Based HR Transformation Consultancy 2026 – South Asia",
  "Excellence Award in Organisational Change Management 2026 – South Asia",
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
      <section className="bg-sunlit">
        <Container className="grid items-center gap-10 pt-12 pb-24 sm:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:pt-20 lg:pb-28">
          <div className="min-w-0">
            <Eyebrow>{SITE.tagline}</Eyebrow>
            <h1 className="mt-5 text-4xl leading-[1.08] font-semibold text-primary sm:text-[2.75rem]">
              <span className="block">Equipping People.</span>
              <span className="block">Empowering Leaders.</span>
              <span className="block text-leaf-deep">Enhancing Performance.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Execution-based HR transformation and workforce training for every employee tier,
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
          </div>

          <div className="relative min-w-0">
            <ZoomImage
              image={IMAGES.safetyHall}
              priority
              caption="Omer Younus Khokhar addressing a full hall of site workers on safety"
              className="aspect-[4/3] w-full rounded-2xl shadow-lift"
            />
            <TargetLink
              target={{ kind: "page", to: "/insights-awards", hash: "awards" }}
              className="mt-3 flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-soft hover:border-sun sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-[85%] sm:shadow-lift"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sun">
                <Award aria-hidden="true" className="size-5" />
              </span>
              <span className="min-w-0 text-sm leading-snug">
                <span className="block font-bold text-primary">2026 South Asia winner</span>
                <span className="block text-muted-foreground">
                  Wealth & Finance International (UK)
                </span>
              </span>
            </TargetLink>
          </div>
        </Container>
      </section>

      {/* Key facts */}
      <section className="-mt-12">
        <Container>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border shadow-soft lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.value} className="min-w-0 bg-card px-5 py-5 sm:px-6 sm:py-6">
                <dt className="font-display text-xl font-semibold text-primary sm:text-2xl">{s.value}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Tiers */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Who we train"
            title="Every employee tier, from floor to boardroom"
            lead="Most consultancies stop at the management floor. We work with the driver and the director alike, in the language and pace each group needs."
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TIERS.map((tier, i) => (
              <li key={tier.id} className="min-w-0">
                <TargetLink
                  target={{ kind: "tier", id: tier.id }}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-colors hover:border-leaf"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-display text-3xl font-semibold text-sun-deep">
                      0{i + 1}
                    </span>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold tracking-wide text-primary uppercase">
                      {TIER_LEVEL[tier.id]}
                    </span>
                  </span>
                  <span className="mt-5 font-display text-xl leading-snug font-semibold text-primary">
                    {tier.label}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-leaf-deep">
                    See programs
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </TargetLink>
              </li>
            ))}
          </ol>
          <div className="mt-6">
            <TargetLink
              target={{ kind: "page", to: "/workforce" }}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline decoration-leaf/60 underline-offset-4 hover:decoration-leaf"
            >
              How we train each tier <ArrowRight aria-hidden="true" className="size-4" />
            </TargetLink>
          </div>
        </Container>
      </section>

      {/* Four pillars */}
      <section className="bg-mint py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title="Four things that make an HRO Centra engagement different"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {PILLARS.map((p) => (
              <article
                key={p.title}
                className="flex min-w-0 flex-col rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-7"
              >
                <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground [&_svg]:size-6">
                    {p.icon}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl leading-snug font-semibold text-primary">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.links.map((l) => (
                    <TopicBadge key={l.label} target={l.target}>
                      {l.label}
                    </TopicBadge>
                  ))}
                </div>
                <EmailActions
                  className="mt-auto pt-6"
                  size="sm"
                  label={p.request}
                  brief={inquiryBrief({ page: PAGE, request: p.request, topic: p.title })}
                />
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Meet Omer */}
      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-10 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-16">
          <ZoomImage
            image={IMAGES.conference}
            caption="Omer Younus Khokhar, CHRMP — Principal Lead, HRO Centra"
            className="mx-auto aspect-[3/4] w-full max-w-[17rem] rounded-2xl"
            imgClassName="object-top"
          />
          <div className="min-w-0">
            <SectionHeading
              eyebrow="Led by"
              title="Omer Younus Khokhar, CHRMP"
              lead={
                <>
                  Nearly 24 years of HR and operations leadership. He works in the same week with a
                  crane crew in Urdu and a boardroom in English — which is where most change
                  efforts either hold together or fall apart.
                </>
              }
            />
            <div className="mt-7 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 border-l-4 border-sun pl-5">
              <p className="font-display text-5xl leading-none font-semibold text-primary sm:text-6xl">
                70%
              </p>
              <p className="text-sm leading-relaxed text-foreground/85 sm:text-base">
                of transformations fail due to people and execution gaps — not process.{" "}
                <TargetLink
                  target={{ kind: "advisory", hash: "breaking-point" }}
                  className="font-semibold text-primary underline decoration-leaf/60 underline-offset-4 hover:decoration-leaf"
                >
                  See Breaking Point Theory
                </TargetLink>
              </p>
            </div>
            <p className="mt-7 text-xs font-bold tracking-[0.18em] text-leaf-deep uppercase">
              Leadership experience across
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-primary">
              {COMPANIES.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button asChild variant="outline" className="rounded-full bg-card">
                <Link to="/contact">
                  About Omer <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <LinkedInLink icon>LinkedIn profile</LinkedInLink>
            </div>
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
      <section className="py-16 sm:py-24">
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

      {/* Awards */}
      <section className="bg-glow py-16 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="min-w-0">
            <SectionHeading
              eyebrow="Internationally recognised"
              title="A first for Pakistan — South Asia winner, 2026"
              lead="Recognised by Wealth & Finance International (UK) for execution-based HR transformation and organisational change management across South Asia."
            />
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button asChild className="rounded-full">
                <Link to="/insights-awards" hash="awards">
                  See the awards <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <LinkedInLink articles>Read the LinkedIn articles</LinkedInLink>
            </div>
          </div>
          <ul className="grid min-w-0 gap-4">
            {AWARDS_2026.map((a) => (
              <li key={a}>
                <TargetLink
                  target={{ kind: "page", to: "/insights-awards", hash: "awards" }}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-sun/60 bg-card p-5 shadow-soft transition-colors hover:border-primary"
                >
                  <span className="grid size-12 place-items-center rounded-full bg-sun">
                    <Award aria-hidden="true" className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold tracking-wide text-leaf-deep uppercase">
                      Wealth & Finance International
                    </span>
                    <span className="mt-1 block font-display text-lg leading-snug font-semibold text-primary">
                      {a}
                    </span>
                  </span>
                </TargetLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Closing call */}
      <section className="pt-16 sm:pt-20">
        <Container>
          <div className="grid items-center gap-6 rounded-3xl bg-primary p-8 text-primary-foreground sm:p-12 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <h2 className="text-3xl font-semibold text-balance sm:text-4xl">
                Tell us what your people need next
              </h2>
              <p className="mt-3 max-w-xl text-base text-primary-foreground/85">
                Share your teams, your site and your timeline. We reply with a tailored plan and a
                price that fits your budget.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="sun" size="lg" className="rounded-full">
                <Link to="/contact" hash="inquiry">
                  Send an inquiry <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

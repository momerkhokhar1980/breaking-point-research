import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { EmailActions, LinkedInLink } from "@/components/site/EmailActions";
import { LeafDot } from "@/components/site/Leaf";
import { ScopeBuilder } from "@/components/site/ScopeBuilder";
import { Card, Container, PageHero, SectionHeading } from "@/components/site/Section";
import { TopicBadge } from "@/components/site/TargetLink";
import { ContactPrompt } from "@/components/site/ContactPath";
import { DashboardBand } from "@/components/site/DashboardBand";
import { ZoomImage } from "@/components/site/ZoomImage";
import { Button } from "@/components/ui/button";
import { PRICING_MODELS, SCOPE } from "@/lib/advisory";
import { programTitle } from "@/lib/catalog";
import { IMAGES } from "@/lib/images";
import { inquiryBrief } from "@/lib/site";

export const Route = createFileRoute("/advisory")({
  head: () => ({
    meta: [
      { title: "HR Advisory, Restructuring & Flexible Pricing — HRO Centra" },
      {
        name: "description",
        content:
          "HRO Centra consulting scope: restructuring, rightsizing, FTE optimization, JDs, authority matrices, KPIs/OKRs, C&B benchmarking, succession, policies, compliance, HRIS and BI analytics.",
      },
      {
        property: "og:title",
        content: "HR Advisory, Restructuring & Flexible Pricing — HRO Centra",
      },
      {
        property: "og:description",
        content:
          "Execution-based HR consulting with flexible commercial models and an instant scope builder.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdvisoryPage,
});

const PAGE = "Advisory";

const BPT_PROGRAMS = [
  "change-management",
  "execution-discipline",
  "leadership-essentials",
  "stress-management",
  "conflict-resolution",
];

function BreakingPointDiagram() {
  return (
    <svg
      viewBox="0 0 560 320"
      className="w-full"
      role="img"
      aria-label="Diagram: the load of a change rising until it crosses what people and structures can absorb — the breaking point"
    >
      <rect x="0" y="0" width="560" height="320" rx="24" fill="var(--card)" />
      <path d="M60 30 V270 H530" fill="none" stroke="var(--muted-foreground)" strokeWidth="1.5" />
      <text x="64" y="24" fontSize="11" fontWeight="700" fill="var(--muted-foreground)">
        PRESSURE
      </text>
      <text
        x="530"
        y="290"
        textAnchor="end"
        fontSize="11"
        fontWeight="700"
        fill="var(--muted-foreground)"
      >
        TIME INTO THE CHANGE
      </text>
      {/* capacity band */}
      <rect x="60" y="118" width="470" height="34" fill="var(--mint)" />
      <path d="M60 135 H530" stroke="var(--leaf)" strokeWidth="2.5" strokeDasharray="7 6" />
      <text x="72" y="112" fontSize="12" fontWeight="700" fill="var(--leaf-deep)">
        What people & structures can absorb
      </text>
      {/* change load */}
      <path
        d="M60 256 C190 250 270 220 340 135 S450 60 520 44"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <text x="412" y="56" textAnchor="end" fontSize="12" fontWeight="700" fill="var(--primary)">
        Demands of the change
      </text>
      {/* intervene zone */}
      <rect
        x="176"
        y="160"
        width="130"
        height="96"
        rx="14"
        fill="var(--glow)"
        stroke="var(--sun)"
        strokeDasharray="5 5"
      />
      <text
        x="241"
        y="198"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="var(--sun-deep)"
      >
        Act here:
      </text>
      <text x="241" y="216" textAnchor="middle" fontSize="11.5" fill="var(--foreground)">
        train, coach,
      </text>
      <text x="241" y="232" textAnchor="middle" fontSize="11.5" fill="var(--foreground)">
        re-scope
      </text>
      {/* breaking point */}
      <circle cx="340" cy="135" r="11" fill="var(--sun)" stroke="var(--primary)" strokeWidth="3" />
      <text
        x="356"
        y="176"
        fontSize="15"
        fontWeight="600"
        fontFamily="var(--font-display)"
        fill="var(--primary)"
      >
        Breaking point
      </text>
    </svg>
  );
}

function AdvisoryPage() {
  return (
    <>
      <PageHero
        eyebrow="HR advisory & restructuring"
        title="Consulting that is judged on execution"
        lead="From restructuring and rightsizing to HRIS and analytics, HRO Centra designs the change and stays to see it implemented — on commercial terms that fit your budget."
        actions={
          <>
            <EmailActions
              variant="leaf"
              size="lg"
              label="Request Custom Proposal"
              brief={inquiryBrief({
                page: PAGE,
                request: "Request Custom Proposal",
                topic: "HR advisory and restructuring",
              })}
            />
            <Button asChild size="lg" className="rounded-full">
              <Link to="/advisory" hash="scope-builder">
                Build your scope <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </>
        }
        aside={
          <ZoomImage
            image={IMAGES.cityOffice}
            priority
            caption="Omer Younus Khokhar, CHRMP — HRO Centra"
            className="mx-auto aspect-[4/5] w-full max-w-sm"
            imgClassName="object-top"
          />
        }
      />

      {/* Scope */}
      <section id="scope" className="scroll-mt-24 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Consulting scope"
            title="Twelve areas, one accountable partner"
            lead="Each area links to the training programs that help your people carry it out."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SCOPE.map((s, i) => (
              <Card key={s.id} id={s.id} className="flex flex-col p-5">
                <span className="font-display text-2xl font-semibold text-sun">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 text-lg leading-snug font-semibold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.blurb}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {s.programs.map((id) => (
                    <TopicBadge key={id} target={{ kind: "program", id }}>
                      {programTitle(id)}
                    </TopicBadge>
                  ))}
                </div>
                <EmailActions
                  className="mt-auto pt-5"
                  size="sm"
                  label="Request Custom Proposal"
                  brief={inquiryBrief({
                    page: PAGE,
                    request: "Request Custom Proposal",
                    topic: s.title,
                  })}
                />
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <DashboardBand
        image={IMAGES.dashChange}
        eyebrow="HR dashboards"
        title="Track the transformation, not just the plan"
        lead="Advisory work comes with a live view of progress: rollout by phase, system adoption, change readiness and performance ratings."
      >
        <TopicBadge target={{ kind: "advisory", hash: "hris" }}>HRIS implementation</TopicBadge>
        <TopicBadge target={{ kind: "program", id: "hr-analytics" }}>
          HR Analytics Training
        </TopicBadge>
      </DashboardBand>

      {/* Breaking Point Theory */}
      <section id="breaking-point" className="scroll-mt-24 bg-mint py-16 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0">
            <SectionHeading
              eyebrow="Change management"
              title="Breaking Point Theory"
              lead={
                <>
                  Breaking Point Theory is <LinkedInLink>Omer Younus Khokhar</LinkedInLink>'s
                  research on diagnosing the point where an organizational change fails. HRO Centra
                  applies it in every restructuring, together with K-OCBPT, so that point is found
                  and dealt with before the change reaches it.
                </>
              }
            />
            <ul className="mt-6 grid gap-3 text-sm text-foreground/85">
              {[
                "Diagnose where the change is most likely to fail — by tier, team and site — before it shows up as resistance or attrition.",
                "Act ahead of the breaking point with training, coaching and a re-scoped rollout.",
                "Keep leaders, supervisors and crews aligned so the change is executed, not just announced.",
              ].map((x) => (
                <li key={x} className="flex gap-2">
                  <LeafDot className="mt-0.5" />
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs font-bold tracking-[0.16em] text-leaf-deep uppercase">
              Related training programs
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {BPT_PROGRAMS.map((id) => (
                <TopicBadge key={id} target={{ kind: "program", id }}>
                  {programTitle(id)}
                </TopicBadge>
              ))}
            </div>
            <p className="mt-6 text-sm">
              <LinkedInLink articles icon>
                Read the Breaking Point Theory articles on LinkedIn
              </LinkedInLink>
            </p>
          </div>
          <div className="min-w-0 rounded-3xl border border-border bg-card p-3 shadow-soft">
            <BreakingPointDiagram />
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-24 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Flexible pricing models"
            title="Commercial terms that adapt to you"
            lead="There is no fixed rate card. Pricing is tailored to your budget, cohort size, duration and how you want to phase the work."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PRICING_MODELS.map((m) => (
              <Card key={m.id} className="p-5">
                <LeafDot className="size-6" />
                <h3 className="mt-3 text-base leading-snug font-semibold text-primary">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.blurb}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Scope builder */}
      <section id="scope-builder" className="scroll-mt-24 pb-4">
        <Container>
          <SectionHeading
            eyebrow="Scope builder"
            title="Tick what you need — we'll email back a tailored proposal"
            lead="Your selections are written into an email brief automatically."
          />
          <div className="mt-10">
            <ScopeBuilder />
          </div>
        </Container>
      </section>

      <ContactPrompt />
    </>
  );
}

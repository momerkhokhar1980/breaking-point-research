import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Award, Linkedin } from "lucide-react";

import { EmailActions, LinkedInLink } from "@/components/site/EmailActions";
import { Card, Container, PageHero, SectionHeading } from "@/components/site/Section";
import { TopicBadge, type Target } from "@/components/site/TargetLink";
import { ZoomImage } from "@/components/site/ZoomImage";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/images";
import { inquiryBrief, SITE } from "@/lib/site";

export const Route = createFileRoute("/insights-awards")({
  head: () => ({
    meta: [
      { title: "LinkedIn Articles & UK Awards — HRO Centra" },
      {
        name: "description",
        content:
          "Thought leadership by Omer Younus Khokhar, CHRMP — Breaking Point Theory, K-OCBPT, Green HR — and HRO Centra's four UK international awards.",
      },
      { property: "og:title", content: "LinkedIn Articles & UK Awards — HRO Centra" },
      {
        property: "og:description",
        content:
          "Articles on change, people gaps and Green HR, plus awards from Corporate LiveWire and Wealth & Finance International.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InsightsPage,
});

const PAGE = "Insights & Awards";

const ARTICLES: {
  id: string;
  title: string;
  teaser: string;
  links: { label: string; target: Target }[];
}[] = [
  {
    id: "breaking-point-theory",
    title: "Breaking Point Theory",
    teaser: "Research on diagnosing the point where an organizational change fails.",
    links: [
      {
        label: "Breaking Point Theory in advisory",
        target: { kind: "advisory", hash: "breaking-point" },
      },
      { label: "Change Management", target: { kind: "program", id: "change-management" } },
    ],
  },
  {
    id: "seventy-percent",
    title: "Why 70% of Transformations Fail Due to People Gaps",
    teaser: "The gap is rarely the plan. It is the people and the execution around it.",
    links: [
      { label: "Execution Discipline", target: { kind: "program", id: "execution-discipline" } },
      { label: "Restructuring advisory", target: { kind: "advisory", hash: "restructuring" } },
    ],
  },
  {
    id: "green-hr-90",
    title: "Green HR 90-Day Execution",
    teaser: "Turning environmentally responsible HR principles into a one-quarter plan.",
    links: [
      { label: "Green HR program", target: { kind: "program", id: "green-hr" } },
      { label: "90-day roadmap", target: { kind: "page", to: "/training", hash: "green-hr" } },
    ],
  },
  {
    id: "floor-to-boardroom",
    title: "Training From Floor to Boardroom",
    teaser: "Why capability has to be built at every tier, in the language of each one.",
    links: [
      { label: "Workforce tiers", target: { kind: "page", to: "/workforce" } },
      { label: "Blue-collar programs", target: { kind: "tier", id: "blue" } },
    ],
  },
  {
    id: "k-ocbpt",
    title: "K-OCBPT Research",
    teaser:
      "Research on diagnosing the point where an organizational change fails, cited in HRO Centra's 2026 South Asia recognition.",
    links: [
      { label: "Change advisory", target: { kind: "advisory", hash: "breaking-point" } },
      { label: "Leadership Essentials", target: { kind: "program", id: "leadership-essentials" } },
    ],
  },
];

/** Official Wealth & Finance International winner page for HRO Centra. */
const WF_WINNER_URL = "https://wealthandfinance.digital/winners/hro-centra/";

const AWARDS = [
  {
    year: "2026–27",
    body: "Corporate LiveWire Global Awards (UK)",
    title: "Best HR Consultant Category (HRO Centra – Pakistan)",
    url: "https://www.corporatelivewire.com/",
  },
  {
    year: "2026",
    body: "Wealth & Finance International (UK)",
    title: "Best Execution-Based HR Transformation Consultancy 2026 – South Asia",
    url: WF_WINNER_URL,
  },
  {
    year: "2026",
    body: "Wealth & Finance International (UK)",
    title: "Excellence Award in Organisational Change Management 2026 – South Asia",
    url: WF_WINNER_URL,
  },
  {
    year: "2024",
    body: "Wealth & Finance International (UK)",
    title: "Most Client-Focused HR Consultant – Pakistan",
    url: WF_WINNER_URL,
  },
];

function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="LinkedIn articles & UK awards"
        title="Ideas that are published, and work that is recognised"
        lead={
          <>
            Read <LinkedInLink articles>the LinkedIn articles</LinkedInLink> by{" "}
            <LinkedInLink>Omer Younus Khokhar, CHRMP</LinkedInLink>, and see the four international
            awards HRO Centra has received from UK publications.
          </>
        }
        actions={
          <>
            <Button asChild size="lg" className="rounded-full">
              <a href={SITE.linkedinArticles} target="_blank" rel="noopener noreferrer">
                <Linkedin aria-hidden="true" /> Read articles on LinkedIn
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full bg-card">
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                View LinkedIn profile <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </>
        }
        aside={
          <ZoomImage
            image={IMAGES.award}
            priority
            caption="2026 South Asia winner — Wealth & Finance International (UK)"
            className="aspect-[1024/572] w-full"
          />
        }
      />

      {/* Articles */}
      <section id="articles" className="scroll-mt-24 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Thought leadership"
            title="LinkedIn articles"
            lead="Each theme opens on LinkedIn, with shortcuts to the programs and consulting scope it connects to."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((a) => (
              <Card key={a.id} id={a.id} className="flex flex-col">
                <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Linkedin aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-4 text-xl leading-snug font-semibold text-primary">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.teaser}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {a.links.map((l) => (
                    <TopicBadge key={l.label} target={l.target}>
                      {l.label}
                    </TopicBadge>
                  ))}
                </div>
                <a
                  href={SITE.linkedinArticles}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read "${a.title}" on LinkedIn`}
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-primary underline decoration-leaf/60 underline-offset-4 hover:decoration-leaf"
                >
                  Read on LinkedIn <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </Card>
            ))}
            <div className="flex flex-col justify-between rounded-3xl bg-brand p-6 text-primary-foreground shadow-lift">
              <div>
                <h3 className="text-xl font-semibold">
                  Want this thinking applied to your organisation?
                </h3>
                <p className="mt-2 text-sm text-primary-foreground/90">
                  Start with a conversation about your change agenda.
                </p>
              </div>
              <EmailActions
                className="mt-6"
                variant="sun"
                label="Book Consultation"
                brief={inquiryBrief({
                  page: PAGE,
                  request: "Book Consultation",
                  topic: "Applying HRO Centra's change research",
                })}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Awards */}
      <section id="awards" className="scroll-mt-24 bg-glow py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="UK international awards"
            title="Four international awards"
            lead="The 2026 South Asia recognition highlights K-OCBPT Theory — the foundation of how HRO Centra turns bold strategies into lasting organizational capability."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="min-w-0">
              <ZoomImage
                image={IMAGES.award}
                caption="Proudly a first for Pakistan — a South Asia winner, 2026 (Wealth & Finance International)"
                className="aspect-[1024/572] w-full"
              />
              <ol className="mt-6 grid gap-4">
                {AWARDS.map((a) => (
                  <li key={a.title}>
                    <a
                      href={a.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-sun/60 bg-card p-4 shadow-soft transition-colors hover:border-primary"
                    >
                      <span className="grid size-12 place-items-center rounded-full bg-sun">
                        <Award aria-hidden="true" className="size-6 text-foreground" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold tracking-wide text-leaf-deep uppercase">
                          {a.year} · {a.body}
                        </span>
                        <span className="mt-0.5 block font-display text-lg leading-snug font-semibold text-primary">
                          {a.title}
                        </span>
                      </span>
                      <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-primary" />
                    </a>
                  </li>
                ))}
              </ol>
              <a
                href={WF_WINNER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-primary/30 bg-card p-4 shadow-soft transition-colors hover:border-primary"
              >
                <img
                  src={IMAGES.wfMark.url}
                  alt={IMAGES.wfMark.alt}
                  width={IMAGES.wfMark.width}
                  height={IMAGES.wfMark.height}
                  loading="lazy"
                  className="h-12 w-auto rounded-lg"
                />
                <span className="min-w-0 text-sm font-semibold text-primary">
                  Verify the awards on the official Wealth & Finance International winners page
                </span>
                <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-primary" />
              </a>
            </div>
            <div className="grid min-w-0 content-start gap-6">
              <div className="min-w-0">
                <ZoomImage
                  image={IMAGES.globalAward}
                  caption="Corporate LiveWire Global Awards 2026/27 — Winner"
                  className="mx-auto aspect-square w-full max-w-xs border-0 bg-transparent shadow-none"
                  imgClassName="object-contain"
                />
                <p className="mt-3 text-center text-sm font-semibold text-primary">
                  Corporate LiveWire Global Awards 2026/27 — Winner
                </p>
              </div>
              <div className="min-w-0">
                <ZoomImage
                  image={IMAGES.plaques}
                  caption="Omer Younus Khokhar in his office, beside plaques and awards"
                  className="aspect-[3/4] w-full"
                />
                <p className="mt-4 text-sm text-foreground/80">
                  <LinkedInLink>Omer Younus Khokhar, CHRMP</LinkedInLink> — Senior Consultant and
                  Principal Trainer, HRO Centra.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

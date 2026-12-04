import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Languages } from "lucide-react";

import { EmailActions } from "@/components/site/EmailActions";
import { Card, Container, PageHero, SectionHeading } from "@/components/site/Section";
import { TargetLink, TopicBadge, type Target } from "@/components/site/TargetLink";
import { ZoomImage } from "@/components/site/ZoomImage";
import { Button } from "@/components/ui/button";
import { programTitle, type TierId } from "@/lib/catalog";
import { IMAGES, type SiteImage } from "@/lib/images";
import { inquiryBrief, SITE } from "@/lib/site";

export const Route = createFileRoute("/workforce")({
  head: () => ({
    meta: [
      { title: "Down-to-Up Workforce Capability — HRO Centra" },
      {
        name: "description",
        content:
          "How HRO Centra trains every employee tier: blue-collar crews and operators in Urdu & English, supervisors, white-collar managers, and senior leaders.",
      },
      { property: "og:title", content: "Down-to-Up Workforce Capability — HRO Centra" },
      {
        property: "og:description",
        content: "Soft skills and leadership training from the plant floor to the boardroom.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkforcePage,
});

const PAGE = "Workforce";

type Tier = {
  id: TierId;
  level: string;
  title: string;
  who: string;
  focus: string;
  bilingual: boolean;
  programs: string[];
  extra?: { label: string; target: Target }[];
};

const TIER_DETAILS: Tier[] = [
  {
    id: "blue",
    level: "Floor",
    title: "Blue-Collar Crews & Operators",
    who: "Drivers, crane and heavy-equipment operators, mining, plant and site staff, and helpers.",
    focus:
      "Soft skills in clear Urdu & English: teamwork, stress and anger control, safety communication, pre-trip and site discipline, and conflict resolution.",
    bilingual: true,
    programs: [
      "crew-teamwork",
      "stress-anger-control",
      "safety-communication",
      "pre-trip-site-discipline",
      "crew-conflict-resolution",
    ],
  },
  {
    id: "supervisors",
    level: "Front line",
    title: "Supervisors & Team Leads",
    who: "The people who turn plans into shifts: foremen, shift in-charges and team leads.",
    focus: "Giving clear instructions, coaching crews, shift handovers and accountability.",
    bilingual: true,
    programs: ["clear-instructions", "coaching-crews", "shift-handovers"],
  },
  {
    id: "managers",
    level: "Office",
    title: "White-Collar Managers & Specialists",
    who: "Department managers, HR teams and professional specialists.",
    focus:
      "Communication, emotional intelligence, business and email writing, presentations, KPIs/OKRs, appraisals, hiring and change execution.",
    bilingual: false,
    programs: [
      "communication-skills",
      "emotional-intelligence",
      "business-writing",
      "presentation-skills",
      "okrs-kpis",
      "performance-appraisal",
      "competency-interviewing",
      "change-management",
    ],
  },
  {
    id: "leaders",
    level: "Boardroom",
    title: "Senior & C-Suite Leaders",
    who: "Directors, heads of function and the executive team.",
    focus:
      "Strategic alignment, leadership coaching, talent and succession, and culture & ESG / Green HR sponsorship.",
    bilingual: false,
    programs: ["leadership-essentials", "coaching-mentoring", "culture-building", "green-hr"],
    extra: [{ label: "Succession planning", target: { kind: "advisory", hash: "succession" } }],
  },
];

const PHOTOS: {
  image: SiteImage;
  title: string;
  text: string;
  links: { label: string; target: Target }[];
  topic: string;
}[] = [
  {
    image: IMAGES.driver,
    title: "Driver safety at the Sherry Associates kick-off",
    text: "Pre-trip checks and on-road discipline for the Magnum ice cream distribution team at Sherry Associates, taught with visual Urdu checklists drivers keep using after the session.",
    links: [
      {
        label: "Pre-trip & site discipline",
        target: { kind: "program", id: "pre-trip-site-discipline" },
      },
      { label: "Stress & anger control", target: { kind: "program", id: "stress-anger-control" } },
    ],
    topic: "Driver safety and pre-trip discipline session (like the Sherry Associates kick-off)",
  },
  {
    image: IMAGES.crew,
    title: "Unilever Magnum crew briefing",
    text: "Close-up coaching for a Unilever Magnum distribution crew and its supervisors — questions welcome, examples from their own routes.",
    links: [
      { label: "Coaching crews", target: { kind: "program", id: "coaching-crews" } },
      { label: "Supervisor programs", target: { kind: "tier", id: "supervisors" } },
    ],
    topic: "Small-crew briefing with supervisors (like the Unilever Magnum session)",
  },
  {
    image: IMAGES.siteSession,
    title: "Working session with a mixed project team",
    text: "A working session with a Chinese and Pakistani project team, keeping instructions clear across languages and roles.",
    links: [
      { label: "Clear instructions", target: { kind: "program", id: "clear-instructions" } },
      { label: "Communication skills", target: { kind: "program", id: "communication-skills" } },
    ],
    topic: "Working session for a mixed-language project team",
  },
];

const MORE_PHOTOS: { image: SiteImage; caption: string }[] = [
  { image: IMAGES.safetyHall, caption: "Addressing a full hall of site workers on safety" },
  { image: IMAGES.siteGroup, caption: "With the project team outside their site office" },
  {
    image: IMAGES.busDepot,
    caption: "On site with a transport operations team at their bus depot",
  },
];

function WorkforcePage() {
  return (
    <>
      <PageHero
        eyebrow="Down-to-up workforce capability"
        title="We train every employee tier, from floor to boardroom"
        lead="Most consultancies stop at the management floor. HRO Centra works with the driver and the director alike — in the language, examples and pace each group needs."
        actions={
          <>
            <EmailActions
              variant="leaf"
              size="lg"
              label="Book Workforce Training"
              brief={inquiryBrief({
                page: PAGE,
                request: "Book Workforce Training",
                topic: "Training across all workforce tiers",
              })}
            />
          </>
        }
        aside={
          <ZoomImage
            image={IMAGES.hall}
            priority
            caption="A full training hall of site workers listening to Omer Younus Khokhar"
            className="aspect-video w-full"
          />
        }
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Four tiers"
            title="One ladder, four audiences"
            lead="Start at the floor and climb. Every skill below opens its matching program in the training catalog."
          />
          <ol className="relative mt-12 grid gap-6">
            <span
              aria-hidden="true"
              className="absolute top-4 bottom-4 left-6 hidden w-0.5 bg-leaf/40 sm:block"
            />
            {TIER_DETAILS.map((tier, i) => (
              <li key={tier.id} className="relative sm:pl-20">
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-0 hidden size-12 place-items-center rounded-full bg-primary font-display text-lg font-semibold text-primary-foreground shadow-soft sm:grid"
                >
                  {i + 1}
                </span>
                <Card id={`tier-${tier.id}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold tracking-wide text-foreground uppercase">
                      {tier.level}
                    </span>
                    {tier.bilingual ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">
                        <Languages aria-hidden="true" className="size-3.5" /> Urdu & English
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold text-primary">{tier.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-foreground/80">{tier.who}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tier.focus}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tier.programs.map((id) => (
                      <TopicBadge key={id} target={{ kind: "program", id }}>
                        {programTitle(id)}
                      </TopicBadge>
                    ))}
                    {tier.extra?.map((e) => (
                      <TopicBadge key={e.label} target={e.target}>
                        {e.label}
                      </TopicBadge>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                    <EmailActions
                      size="sm"
                      label="Book this tier"
                      brief={inquiryBrief({
                        page: PAGE,
                        request: "Book Workforce Training",
                        topic: tier.title,
                      })}
                    />
                    <TargetLink
                      target={{ kind: "tier", id: tier.id }}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline decoration-leaf/60 underline-offset-4 hover:decoration-leaf"
                    >
                      All programs for this tier{" "}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </TargetLink>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-mint py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="From the field"
            title="Real sessions, real crews"
            lead="Photos from HRO Centra field and workforce training sessions. Click any photo to enlarge it."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {PHOTOS.map((p) => (
              <Card key={p.title} className="flex flex-col p-4">
                <ZoomImage
                  image={p.image}
                  caption={p.text}
                  className="aspect-[4/3] w-full rounded-2xl"
                />
                <h3 className="mt-4 text-lg font-semibold text-primary">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.links.map((l) => (
                    <TopicBadge key={l.label} target={l.target}>
                      {l.label}
                    </TopicBadge>
                  ))}
                </div>
                <EmailActions
                  className="mt-auto pt-5"
                  size="sm"
                  label="Book a session like this"
                  brief={inquiryBrief({
                    page: PAGE,
                    request: "Book Workforce Training",
                    topic: p.topic,
                  })}
                />
              </Card>
            ))}
          </div>
          <h3 className="mt-14 text-2xl font-semibold text-primary">More from recent sessions</h3>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MORE_PHOTOS.map((p) => (
              <li key={p.caption} className="min-w-0">
                <ZoomImage
                  image={p.image}
                  caption={p.caption}
                  className="aspect-[4/3] w-full"
                />
                <p className="mt-2 text-sm font-semibold text-foreground/85">{p.caption}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pt-16">
        <Container className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-primary p-8 text-primary-foreground sm:p-10 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <h2 className="text-2xl font-semibold sm:text-3xl">Need a topic that isn't listed?</h2>
            <p className="mt-2 max-w-xl text-sm text-primary-foreground/85">
              Every program can be rebuilt around your crews, your site and your language mix. We
              reply {SITE.replyTime}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="sun" size="lg" className="rounded-full">
              <Link
                to="/training"
                search={{ program: "custom", cat: "special" }}
                hash="program-custom"
              >
                Custom-tailored topic <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full bg-card text-primary hover:bg-card/90 hover:text-primary"
            >
              <Link to="/contact" hash="inquiry">
                Send an inquiry
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

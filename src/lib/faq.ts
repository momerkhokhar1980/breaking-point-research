// Reader questions and the "what happens next" steps, shared by Home and Contact.
import { TIERS } from "./catalog";
import { SITE } from "./site";

export type FaqLink = { label: string; to: "/workforce" | "/training" | "/advisory" | "/contact"; hash?: string };

export const FAQS: { id: string; question: string; answer: string; link?: FaqLink }[] = [
  {
    id: "who",
    question: "Who do you train?",
    answer: `Every employee tier: ${TIERS.map((t) => t.label).join(", ")}. The same engagement can cover a crew on the floor and the leadership team above it.`,
    link: { label: "See how we train each tier", to: "/workforce" },
  },
  {
    id: "where",
    question: "Where do you deliver, and do you work outside Pakistan?",
    answer:
      "We deliver at your site or office in Pakistan. Outside Pakistan, sessions are available online, and on-site for larger projects, depending on visa jurisdictions and support.",
  },
  {
    id: "language",
    question: "Which languages do you train in?",
    answer:
      "Urdu and English. Crews, operators and drivers are usually trained in Urdu with visual material; managers and executives in English, or a mix of both.",
  },
  {
    id: "pricing",
    question: "How does pricing work?",
    answer:
      "There is no fixed rate card. Pricing is tailored to your budget, cohort size, duration and how you want to phase the work: per session, per cohort, a fixed-scope project, a phased rollout or ongoing advisory.",
    link: { label: "See the pricing models", to: "/advisory", hash: "pricing" },
  },
  {
    id: "length",
    question: "How long does a programme run?",
    answer:
      "It depends on the scope: from a single focused session or a 2-day workshop for one group, to a phased rollout tier by tier or site by site. Green HR, for example, is a 2-day workshop followed by a 90-day plan.",
    link: { label: "Browse the training catalog", to: "/training", hash: "catalog" },
  },
  {
    id: "custom",
    question: "Can a programme be built around our own challenges?",
    answer:
      "Yes. Every programme and HR project is custom-designed around the challenges your organisation is actually facing, with examples from your own crews, sites and teams.",
  },
  {
    id: "next",
    question: "What happens after I get in touch?",
    answer: `We reply ${SITE.replyTime}. We then confirm your teams, site and timeline with you, and send a tailored plan with a price that fits your budget.`,
    link: { label: "Send an inquiry", to: "/contact", hash: "inquiry" },
  },
];

export const NEXT_STEPS: { title: string; text: string }[] = [
  {
    title: "Tell us what you need",
    text: "Send a short inquiry with your teams, your site and your timeline. It takes about two minutes.",
  },
  {
    title: `We reply ${SITE.replyTime}`,
    text: "You hear back from the HRO Centra team to confirm the details and answer your questions.",
  },
  {
    title: "You receive a tailored plan",
    text: "A programme built around your people, with a price that fits your budget and a start date.",
  },
];

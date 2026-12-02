import { createFileRoute } from "@tanstack/react-router";
import { Copy, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import { copyBrief, EmailLink, LinkedInLink } from "@/components/site/EmailActions";
import { Card, Container, PageHero, SectionHeading } from "@/components/site/Section";
import { TopicBadge } from "@/components/site/TargetLink";
import { ZoomImage } from "@/components/site/ZoomImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { IMAGES } from "@/lib/images";
import { buildMailto, SITE, type Brief } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Principal Lead & Direct Contact — HRO Centra" },
      {
        name: "description",
        content:
          "Meet Omer Younus Khokhar, CHRMP, and contact HRO Centra's Islamabad HQ at Safwa Arcade, Gulberg Greens: +92 51 5913113, info@hrocentra.com.",
      },
      { property: "og:title", content: "Principal Lead & Direct Contact — HRO Centra" },
      {
        property: "og:description",
        content: "Bio, credentials and a direct line to HRO Centra in Islamabad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const PAGE = "Contact";

const CREDENTIALS = ["CHRMP", "MBA (HRM)", "BBA (Hons.)", "Data Analyst with AI"];
const COMPANIES = [
  "HRO Centra",
  "ADCR",
  "RingTech BPO",
  "Organic Apparels",
  "Retail Oxygen",
  "National Cycle Industries",
];

const INTERESTS = [
  "Workforce training: blue-collar crews & operators",
  "Workforce training: supervisors & team leads",
  "Workforce training: managers & specialists",
  "Leadership coaching: senior & C-suite",
  "Training catalog program",
  "Green HR (2-day workshop + 90-day plan)",
  "POSH compliance",
  "HR advisory & restructuring",
  "HRIS implementation & BI analytics",
  "Something else",
];

const formSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  organisation: z.string().trim().max(120),
  email: z.union([z.literal(""), z.email("Please enter a valid email address").max(255)]),
  phone: z.string().trim().max(30),
  interest: z.string().min(1, "Please choose what you are interested in"),
  teamSize: z.string().trim().max(40),
  message: z.string().trim().min(1, "Please tell us a little about what you need").max(1500),
});

type FormValues = z.infer<typeof formSchema>;

const EMPTY: FormValues = {
  name: "",
  organisation: "",
  email: "",
  phone: "",
  interest: "",
  teamSize: "",
  message: "",
};

function toBrief(v: FormValues): Brief {
  const lines = [
    "Hello HRO Centra team,",
    "",
    `I am interested in: ${v.interest || "(not chosen yet)"}`,
    "",
    v.message || "(your message)",
    "",
    `Name: ${v.name}`,
    ...(v.organisation ? [`Organisation: ${v.organisation}`] : []),
    ...(v.teamSize ? [`Team size / cohort: ${v.teamSize}`] : []),
    ...(v.email ? [`Email: ${v.email}`] : []),
    ...(v.phone ? [`Phone: ${v.phone}`] : []),
    "",
    "Sent from: Contact page (hrocentra.com)",
  ];
  return {
    subject: `Inquiry: ${v.interest || "HRO Centra services"} | HRO Centra`,
    body: lines.join("\n"),
  };
}

function InquiryForm() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const set = (key: keyof FormValues) => (value: string) =>
    setValues((prev) => ({ ...prev, [key]: value }));
  const brief = toBrief(values);

  const validate = (): boolean => {
    const parsed = formSchema.safeParse(values);
    if (parsed.success) {
      setErrors({});
      return true;
    }
    const next: Partial<Record<keyof FormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in next)) next[key as keyof FormValues] = issue.message;
    }
    setErrors(next);
    return false;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) window.location.href = buildMailto(brief);
  };

  const field = (
    key: keyof FormValues,
    label: string,
    props: { type?: string; autoComplete?: string } = {},
  ) => (
    <div className="grid gap-1.5">
      <Label htmlFor={`f-${key}`}>{label}</Label>
      <Input
        id={`f-${key}`}
        value={values[key]}
        onChange={(e) => set(key)(e.target.value)}
        aria-invalid={Boolean(errors[key])}
        className="rounded-xl bg-card"
        {...props}
      />
      {errors[key] ? <p className="text-xs font-semibold text-destructive">{errors[key]}</p> : null}
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <form
        onSubmit={onSubmit}
        noValidate
        className="min-w-0 rounded-3xl border border-border bg-card p-6 shadow-soft"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {field("name", "Your name", { autoComplete: "name" })}
          {field("organisation", "Organisation (optional)", { autoComplete: "organization" })}
          {field("email", "Your email (optional)", { type: "email", autoComplete: "email" })}
          {field("phone", "Phone (optional)", { type: "tel", autoComplete: "tel" })}
          <div className="grid gap-1.5">
            <Label htmlFor="f-interest">I am interested in</Label>
            <Select value={values.interest} onValueChange={set("interest")}>
              <SelectTrigger
                id="f-interest"
                aria-invalid={Boolean(errors.interest)}
                className="rounded-xl bg-card"
              >
                <SelectValue placeholder="Choose a topic" />
              </SelectTrigger>
              <SelectContent>
                {INTERESTS.map((i) => (
                  <SelectItem key={i} value={i}>
                    {i}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.interest ? (
              <p className="text-xs font-semibold text-destructive">{errors.interest}</p>
            ) : null}
          </div>
          {field("teamSize", "Team size / cohort (optional)")}
        </div>
        <div className="mt-4 grid gap-1.5">
          <Label htmlFor="f-message">What do you need?</Label>
          <Textarea
            id="f-message"
            rows={5}
            maxLength={1500}
            value={values.message}
            onChange={(e) => set("message")(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            className="rounded-xl bg-card"
          />
          {errors.message ? (
            <p className="text-xs font-semibold text-destructive">{errors.message}</p>
          ) : null}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button type="submit" variant="leaf" size="lg" className="rounded-full">
            <Send aria-hidden="true" /> Open in my email app
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="rounded-full bg-card"
            onClick={() => {
              if (validate()) void copyBrief(brief);
            }}
          >
            <Copy aria-hidden="true" /> Copy brief
          </Button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Nothing is sent from this page. Your email app opens with the message ready to send to{" "}
          {SITE.emailPrimary}, with {SITE.emailLead} on CC.
        </p>
      </form>

      <div className="min-w-0 rounded-3xl border border-sun/60 bg-glow p-6">
        <h3 className="text-lg font-semibold text-primary">Your tailored brief</h3>
        <pre
          data-testid="contact-brief"
          className="mt-4 max-h-96 overflow-auto rounded-2xl border border-border bg-card p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-foreground/85"
        >
          {`To: ${SITE.emailPrimary}\nCC: ${SITE.emailLead}\nSubject: ${brief.subject}\n\n${brief.body}`}
        </pre>
      </div>
    </div>
  );
}

function ContactPage() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Safwa Arcade, Block-C, Gulberg Greens, Islamabad")}`;
  return (
    <>
      <PageHero
        eyebrow="Principal lead & direct contact"
        title="Omer Younus Khokhar, CHRMP"
        lead={
          <>
            Senior Consultant and Principal Trainer at HRO Centra, with nearly 24 years of HR and
            operations leadership. Connect on <LinkedInLink icon>LinkedIn</LinkedInLink> or reach
            the Islamabad office directly below.
          </>
        }
        actions={
          <>
            <Button asChild variant="leaf" size="lg" className="rounded-full">
              <a href="#inquiry">
                <Mail aria-hidden="true" /> Send an inquiry
              </a>
            </Button>
            <Button asChild size="lg" className="rounded-full">
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin aria-hidden="true" /> LinkedIn profile
              </a>
            </Button>
          </>
        }
        aside={
          <ZoomImage
            image={IMAGES.conference}
            priority
            caption="Omer Younus Khokhar, CHRMP — Principal Lead, HRO Centra"
            className="mx-auto aspect-[3/4] w-full max-w-xs"
            imgClassName="object-top"
          />
        }
      />

      {/* Bio */}
      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="min-w-0">
            <SectionHeading eyebrow="Leadership" title="From the plant floor to the boardroom" />
            <div className="mt-5 grid gap-4 text-base leading-relaxed text-foreground/85">
              <p>
                Omer leads HRO Centra, the Center Of Workforce Excellence, and personally delivers
                its training and consulting work. His career spans HR and operations leadership
                across {COMPANIES.slice(0, -1).join(", ")} and {COMPANIES.at(-1)}.
              </p>
              <p>
                He is one of the rare consultants who covers all employee categories: soft skills
                for blue-collar operators and drivers in Urdu & English, development for supervisors
                and managers, and coaching for senior leaders — backed by execution, HRIS and BI
                analytics.
              </p>
              <p>
                His research on diagnosing the point where an organizational change fails — Breaking
                Point Theory and K-OCBPT — underpins the firm's internationally recognised
                transformation work.
              </p>
            </div>
            <h3 className="mt-8 font-sans text-xs font-bold tracking-[0.18em] text-leaf-deep uppercase">
              Credentials
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CREDENTIALS.map((c) => (
                <li key={c}>
                  <a
                    href={SITE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card px-3.5 py-1.5 text-sm font-semibold text-primary hover:border-primary"
                  >
                    <Linkedin aria-hidden="true" className="size-3.5" /> {c}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <TopicBadge target={{ kind: "page", to: "/workforce" }}>Workforce tiers</TopicBadge>
              <TopicBadge target={{ kind: "page", to: "/training", hash: "catalog" }}>
                Training catalog
              </TopicBadge>
              <TopicBadge target={{ kind: "advisory", hash: "breaking-point" }}>
                Breaking Point Theory
              </TopicBadge>
              <TopicBadge target={{ kind: "page", to: "/insights-awards", hash: "awards" }}>
                UK awards
              </TopicBadge>
            </div>
          </div>
          <div className="grid min-w-0 grid-cols-2 content-start gap-4 sm:grid-cols-3">
            <ZoomImage
              image={IMAGES.office}
              caption="At his desk in the HRO Centra office"
              className="aspect-[313/594] w-full"
              imgClassName="object-top"
            />
            <ZoomImage
              image={IMAGES.plaques}
              caption="In the office, beside plaques and awards"
              className="aspect-[313/594] w-full"
            />
            <ZoomImage
              image={IMAGES.podium}
              caption="Omer Younus Khokhar speaking from the podium"
              className="aspect-[313/594] w-full"
            />
          </div>
        </Container>
      </section>

      {/* Contact hub */}
      <section id="hq" className="scroll-mt-24 bg-mint py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Islamabad HQ" title="Reach us directly" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-5">
              <MapPin aria-hidden="true" className="size-6 text-leaf-deep" />
              <h3 className="mt-3 text-base font-semibold text-primary">Visit</h3>
              <p className="mt-1 text-sm text-foreground/85">{SITE.address}</p>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-primary underline decoration-leaf/60 underline-offset-4"
              >
                Open in Google Maps
              </a>
            </Card>
            <Card className="p-5">
              <Phone aria-hidden="true" className="size-6 text-leaf-deep" />
              <h3 className="mt-3 text-base font-semibold text-primary">Call</h3>
              <ul className="mt-1 grid gap-1 text-sm">
                {SITE.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} className="font-semibold text-primary hover:underline">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-5">
              <Mail aria-hidden="true" className="size-6 text-leaf-deep" />
              <h3 className="mt-3 text-base font-semibold text-primary">Email</h3>
              <ul className="mt-1 grid gap-1 text-sm">
                <li>
                  <EmailLink address={SITE.emailPrimary} page={PAGE} />
                </li>
                <li>
                  <EmailLink address={SITE.emailLead} page={PAGE} />
                </li>
              </ul>
            </Card>
            <Card className="p-5">
              <Linkedin aria-hidden="true" className="size-6 text-leaf-deep" />
              <h3 className="mt-3 text-base font-semibold text-primary">LinkedIn</h3>
              <ul className="mt-1 grid gap-1 text-sm">
                <li>
                  <LinkedInLink>Omer Younus Khokhar</LinkedInLink>
                </li>
                <li>
                  <LinkedInLink articles>Published articles</LinkedInLink>
                </li>
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      {/* Inquiry */}
      <section id="inquiry" className="scroll-mt-24 pt-16 pb-4 sm:pt-20">
        <Container>
          <SectionHeading
            eyebrow="Inquiry"
            title="Tell us what you need"
            lead="Fill this in and we'll build the email for you. It opens in your own email app, ready to send."
          />
          <div className="mt-10">
            <InquiryForm />
          </div>
        </Container>
      </section>
    </>
  );
}

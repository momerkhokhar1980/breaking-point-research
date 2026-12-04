// Brand constants and the email-brief helpers shared by every page.

export const SITE = {
  name: "HRO Centra",
  wordmark: "HRO CENTRA",
  tagline: "Center Of Workforce Excellence",
  motto: "Equipping People. Empowering Leaders. Enhancing Performance.",
  lead: "Omer Younus Khokhar, CHRMP",
  /** How quickly inquiries are answered, as stated by the principal lead. */
  replyTime: "within 48 hours",
  emailPrimary: "info@hrocentra.com",
  emailLead: "oyk@hrocentra.com",
  phones: [
    { label: "+92 51 5913113", tel: "+92515913113" },
    { label: "+92 300 8258586", tel: "+923008258586" },
  ],
  address: "2nd Floor Safwa Arcade, Block-C, Gulberg Greens, Islamabad, Pakistan",
  website: "https://www.hrocentra.com",
  linkedin: "https://www.linkedin.com/in/omer-khokhar-hr-consultant313",
  linkedinArticles:
    "https://www.linkedin.com/in/omer-khokhar-hr-consultant313/recent-activity/articles/",
} as const;

export type Brief = { subject: string; body: string };

/** mailto: link with the general inbox as recipient and the principal lead on CC. */
export function buildMailto(
  brief: Brief,
  to: string = SITE.emailPrimary,
  cc: string = SITE.emailLead,
): string {
  const params = [
    cc && cc !== to ? `cc=${encodeURIComponent(cc)}` : "",
    `subject=${encodeURIComponent(brief.subject)}`,
    `body=${encodeURIComponent(brief.body)}`,
  ].filter(Boolean);
  return `mailto:${to}?${params.join("&")}`;
}

/** Plain-text version of the same email, for the "Copy brief" buttons. */
export function briefText(brief: Brief): string {
  return [
    `To: ${SITE.emailPrimary}`,
    `CC: ${SITE.emailLead}`,
    `Subject: ${brief.subject}`,
    "",
    brief.body,
  ].join("\n");
}

export type InquiryInput = {
  /** Page the visitor was on, e.g. "Training Catalog". */
  page: string;
  /** What they clicked, e.g. "Request Custom Scope & Pricing". */
  request: string;
  /** Program, workforce tier or consulting scope the request is about. */
  topic: string;
  /** Extra lines already known, e.g. the selections of the scope builder. */
  details?: string[];
};

export function inquiryBrief({ page, request, topic, details = [] }: InquiryInput): Brief {
  const lines = [
    "Hello HRO Centra team,",
    "",
    `I would like to discuss: ${topic}`,
    `Request: ${request}`,
    `Sent from: ${page} page (hrocentra.com)`,
    ...(details.length ? ["", ...details] : []),
    "",
    "Organisation:",
    "Team size / cohort:",
    "Preferred dates or timeline:",
    "Budget range (optional):",
    "",
    "Regards,",
    "",
  ];
  return { subject: `${request}: ${topic} | HRO Centra`, body: lines.join("\n") };
}

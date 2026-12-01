// Training catalog data (client-safe). Program titles follow the HRO Centra
// Corporate Training & Development Catalog 2026.

export type TrainingSearch = { q?: string; cat?: string; tier?: string; program?: string };

export type TierId = "blue" | "supervisors" | "managers" | "leaders";

export const TIERS: { id: TierId; label: string; short: string }[] = [
  { id: "blue", label: "Blue-Collar Crews & Operators", short: "Blue-collar crews" },
  { id: "supervisors", label: "Supervisors & Team Leads", short: "Supervisors" },
  { id: "managers", label: "White-Collar Managers & Specialists", short: "Managers" },
  { id: "leaders", label: "Senior & C-Suite Leaders", short: "Senior leaders" },
];

export type CategoryId =
  | "hr-compliance"
  | "recruitment"
  | "performance"
  | "leadership"
  | "soft-skills"
  | "culture"
  | "hr-systems"
  | "special";

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "hr-compliance", label: "HR & Compliance" },
  { id: "recruitment", label: "Recruitment & Talent" },
  { id: "performance", label: "Performance & Productivity" },
  { id: "leadership", label: "Leadership Development" },
  { id: "soft-skills", label: "Soft Skills (Blue & White Collar)" },
  { id: "culture", label: "Culture & Well-being" },
  { id: "hr-systems", label: "HR Systems, HRIS & Analytics" },
  { id: "special", label: "Special Programs" },
];

export type Program = {
  id: string;
  title: string;
  category: CategoryId;
  tiers: TierId[];
  blurb: string;
  /** Delivered in Urdu & English. */
  bilingual?: boolean;
};

const ALL: TierId[] = ["blue", "supervisors", "managers", "leaders"];
const OFFICE: TierId[] = ["supervisors", "managers", "leaders"];
const MGMT: TierId[] = ["managers", "leaders"];

export const PROGRAMS: Program[] = [
  // HR & Compliance
  { id: "hr-policies-sops", title: "HR Policies & SOP Training", category: "hr-compliance", tiers: MGMT, blurb: "Turn written policies and SOPs into everyday practice that managers apply consistently." },
  { id: "labor-law", title: "Labor Law & Compliance Essentials", category: "hr-compliance", tiers: MGMT, blurb: "The labor-law obligations HR and line managers must get right, in plain language." },
  { id: "hr-audit", title: "HR Audit & Risk Management", category: "hr-compliance", tiers: MGMT, blurb: "Find the gaps in HR records and processes before they become compliance risks." },
  { id: "workplace-harassment", title: "Workplace Harassment", category: "hr-compliance", tiers: ALL, blurb: "Recognise, prevent and respond to harassment at every level of the organisation." },
  { id: "dei", title: "DEI", category: "hr-compliance", tiers: OFFICE, blurb: "Diversity, equity and inclusion as practical team behaviours, not slogans." },
  { id: "documentation", title: "Documentation & Record Management", category: "hr-compliance", tiers: MGMT, blurb: "Employee files, letters and records that stand up to an audit." },
  { id: "attendance-overtime", title: "Attendance & Overtime Compliance", category: "hr-compliance", tiers: ["supervisors", "managers"], blurb: "Run attendance, shifts and overtime fairly and in line with the rules." },

  // Recruitment & Talent
  { id: "competency-interviewing", title: "Competency-Based Interviewing", category: "recruitment", tiers: MGMT, blurb: "Hire against clear competencies with structured questions and scoring." },
  { id: "behavioral-interviews", title: "Behavioral Interviews", category: "recruitment", tiers: MGMT, blurb: "Use past behaviour to predict on-the-job performance." },
  { id: "sourcing", title: "Sourcing Techniques", category: "recruitment", tiers: ["managers"], blurb: "Build reliable candidate pipelines for hard-to-fill roles." },
  { id: "ats", title: "ATS Training", category: "recruitment", tiers: ["managers"], blurb: "Get your recruiters productive on an applicant tracking system such as Workable." },
  { id: "employer-branding", title: "Employer Branding", category: "recruitment", tiers: MGMT, blurb: "Present your organisation as a place the right people want to join." },

  // Performance & Productivity
  { id: "okrs-kpis", title: "OKRs & KPIs", category: "performance", tiers: OFFICE, blurb: "Set measurable goals that cascade from strategy to each team." },
  { id: "performance-appraisal", title: "Performance Appraisal Training", category: "performance", tiers: OFFICE, blurb: "Fair, evidence-based appraisals and feedback conversations." },
  { id: "productivity-methods", title: "Workforce Productivity Methods", category: "performance", tiers: OFFICE, blurb: "Practical methods to lift output without burning people out." },
  { id: "execution-discipline", title: "Execution Discipline", category: "performance", tiers: OFFICE, blurb: "The routines that keep plans moving after the kickoff meeting." },

  // Leadership Development
  { id: "leadership-essentials", title: "Leadership Essentials", category: "leadership", tiers: OFFICE, blurb: "Core leadership behaviours for new and experienced people managers." },
  { id: "emotional-intelligence", title: "Emotional Intelligence", category: "leadership", tiers: OFFICE, blurb: "Self-awareness and empathy as working tools for leaders and specialists." },
  { id: "change-management", title: "Change Management", category: "leadership", tiers: MGMT, blurb: "Lead people through change so that it is actually executed." },
  { id: "conflict-resolution", title: "Conflict Resolution", category: "leadership", tiers: OFFICE, blurb: "Resolve disagreements early and keep working relationships intact." },
  { id: "coaching-mentoring", title: "Coaching & Mentoring", category: "leadership", tiers: OFFICE, blurb: "Develop your people through regular coaching conversations." },
  { id: "decision-making", title: "Decision-Making", category: "leadership", tiers: MGMT, blurb: "Structured, timely decisions under pressure and uncertainty." },

  // Soft Skills: white collar
  { id: "communication-skills", title: "Communication Skills", category: "soft-skills", tiers: OFFICE, blurb: "Clear speaking, listening and follow-through at work." },
  { id: "business-writing", title: "Email & Business Writing", category: "soft-skills", tiers: ["managers"], blurb: "Emails and documents that are short, clear and professional." },
  { id: "time-management", title: "Time Management", category: "soft-skills", tiers: OFFICE, blurb: "Prioritise, plan and protect time for the work that matters." },
  { id: "presentation-skills", title: "Presentation Skills", category: "soft-skills", tiers: MGMT, blurb: "Structure and deliver presentations that move people to act." },
  { id: "critical-thinking", title: "Creativity & Critical Thinking", category: "soft-skills", tiers: MGMT, blurb: "Question assumptions and generate better options." },
  { id: "customer-service", title: "Customer Service Excellence", category: "soft-skills", tiers: ["blue", "supervisors", "managers"], blurb: "Service behaviours for everyone who deals with customers." },

  // Soft Skills: blue collar & supervisors (Urdu & English)
  { id: "crew-teamwork", title: "Teamwork for Crews & Site Staff", category: "soft-skills", tiers: ["blue"], bilingual: true, blurb: "Working as one crew across drivers, operators, helpers and plant staff." },
  { id: "stress-anger-control", title: "Stress & Anger Control on the Job", category: "soft-skills", tiers: ["blue", "supervisors"], bilingual: true, blurb: "Staying calm on the road, at the plant and on site." },
  { id: "safety-communication", title: "Safety Communication", category: "soft-skills", tiers: ["blue", "supervisors"], bilingual: true, blurb: "Speaking up, signalling and reporting clearly so everyone goes home safe." },
  { id: "pre-trip-site-discipline", title: "Pre-Trip & Site Discipline", category: "soft-skills", tiers: ["blue"], bilingual: true, blurb: "Checks and habits before the vehicle moves or the shift begins." },
  { id: "crew-conflict-resolution", title: "Conflict Resolution for Crews", category: "soft-skills", tiers: ["blue", "supervisors"], bilingual: true, blurb: "Settling disputes between crew members without escalation." },
  { id: "clear-instructions", title: "Giving Clear Instructions", category: "soft-skills", tiers: ["supervisors"], bilingual: true, blurb: "Instructions crews understand the first time." },
  { id: "coaching-crews", title: "Coaching Crews", category: "soft-skills", tiers: ["supervisors"], bilingual: true, blurb: "Correcting and encouraging crew members on the job." },
  { id: "shift-handovers", title: "Shift Handovers & Accountability", category: "soft-skills", tiers: ["supervisors"], bilingual: true, blurb: "Clean handovers and clear ownership between shifts." },

  // Culture & Well-being
  { id: "team-building", title: "Team Building", category: "culture", tiers: ALL, blurb: "Shared experiences that build trust across a team." },
  { id: "stress-management", title: "Stress Management", category: "culture", tiers: ALL, blurb: "Practical ways to manage pressure and recover." },
  { id: "culture-building", title: "Workplace Culture Building", category: "culture", tiers: MGMT, blurb: "Define and reinforce the behaviours your culture depends on." },

  // HR Systems, HRIS & Analytics
  { id: "hris", title: "HRIS Training", category: "hr-systems", tiers: ["managers"], blurb: "Hands-on training for HR teams on platforms such as BambooHR, Zoho People and ADP." },
  { id: "payroll-system", title: "Payroll System Training", category: "hr-systems", tiers: ["managers"], blurb: "Accurate, on-time payroll runs on your chosen system." },
  { id: "hr-analytics", title: "HR Analytics Training", category: "hr-systems", tiers: MGMT, blurb: "Read and build HR dashboards in Power BI, Tableau and Excel." },
  { id: "digital-hr", title: "Digital HR Transformation", category: "hr-systems", tiers: MGMT, blurb: "Plan the move from paper and spreadsheets to digital HR." },

  // Special Programs
  { id: "green-hr", title: "Green HR: 2-Day Workshop + 90-Day Implementation Plan", category: "special", tiers: MGMT, blurb: "Principles that guide environmentally responsible HR practices, followed by a 90-day rollout." },
  { id: "posh", title: "POSH: Prevention of Sexual Harassment at Workplace", category: "special", tiers: ALL, blurb: "Awareness and compliance training for employees, managers and committees." },
  { id: "custom", title: "Custom-Tailored Topic", category: "special", tiers: ALL, blurb: "A program designed around your challenge, audience, language and budget." },
];

export function getProgram(id: string): Program | undefined {
  return PROGRAMS.find((p) => p.id === id);
}

export function programTitle(id: string): string {
  return getProgram(id)?.title ?? id;
}

export function categoryLabel(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function tierLabel(id: string): string {
  return TIERS.find((t) => t.id === id)?.label ?? id;
}

export function filterPrograms(search: TrainingSearch): Program[] {
  const q = (search.q ?? "").trim().toLowerCase();
  return PROGRAMS.filter((p) => {
    if (search.cat && p.category !== search.cat) return false;
    if (search.tier && !p.tiers.some((t) => t === search.tier)) return false;
    if (!q) return true;
    const hay = `${p.title} ${p.blurb} ${categoryLabel(p.category)}`.toLowerCase();
    return q.split(/\s+/).every((word) => hay.includes(word));
  });
}

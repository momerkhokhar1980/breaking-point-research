// HR advisory scope (client-safe).

export type ScopeItem = {
  id: string;
  title: string;
  blurb: string;
  /** Related catalog program ids. */
  programs: string[];
};

export const SCOPE: ScopeItem[] = [
  { id: "restructuring", title: "Organizational Restructuring", blurb: "Redesign structures, reporting lines and spans of control around how the business actually runs.", programs: ["change-management", "leadership-essentials"] },
  { id: "rightsizing", title: "Rightsizing", blurb: "Match headcount to workload with a fair, documented and defensible approach.", programs: ["change-management", "labor-law"] },
  { id: "workload-fte", title: "Workload & FTE Optimization", blurb: "Measure workload by role and set the number of people each function really needs.", programs: ["productivity-methods"] },
  { id: "role-jds", title: "Role-Family Job Descriptions", blurb: "Clear, consistent JDs grouped into role families and levels.", programs: ["competency-interviewing", "documentation"] },
  { id: "authority-matrix", title: "Authority Matrices", blurb: "Who decides, approves and signs, written down and agreed.", programs: ["decision-making"] },
  { id: "kpi-okr-pms", title: "KPIs / OKRs & Performance Management", blurb: "A performance management system that links goals, reviews and rewards.", programs: ["okrs-kpis", "performance-appraisal"] },
  { id: "cb-benchmarking", title: "Compensation & Benefits Benchmarking", blurb: "Pay structures compared against the market and aligned internally.", programs: ["hr-analytics"] },
  { id: "succession", title: "Succession Planning", blurb: "Identify critical roles and prepare the people who can step into them.", programs: ["coaching-mentoring", "leadership-essentials"] },
  { id: "policies-sops", title: "HR Policies & SOPs", blurb: "A practical HR manual and SOPs your managers will actually use.", programs: ["hr-policies-sops", "posh"] },
  { id: "labor-compliance", title: "Labor Compliance", blurb: "Bring contracts, records, attendance and overtime in line with the law.", programs: ["labor-law", "hr-audit", "attendance-overtime"] },
  { id: "hris", title: "HRIS Implementation", blurb: "Select, configure and roll out BambooHR, Zoho People, Workable or ADP, with your team trained to run it.", programs: ["hris", "payroll-system", "digital-hr"] },
  { id: "analytics", title: "Power BI / Tableau / Excel Analytics", blurb: "HR dashboards that turn workforce data into decisions.", programs: ["hr-analytics"] },
];

export const PRICING_MODELS: { id: string; title: string; blurb: string }[] = [
  { id: "per-session", title: "Per workshop or session", blurb: "A single focused session or a 2-day workshop for one group." },
  { id: "per-cohort", title: "Per cohort", blurb: "Scaled to the size and number of cohorts, from one crew to a whole site." },
  { id: "project", title: "Fixed-scope project", blurb: "An agreed set of deliverables for a defined consulting scope." },
  { id: "phased", title: "Phased rollout", blurb: "Start with a pilot, then extend tier by tier or site by site as results show." },
  { id: "retainer", title: "Ongoing advisory", blurb: "Continuing HR support over a longer period, reviewed as your needs change." },
];

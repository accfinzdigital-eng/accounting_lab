export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface ServiceItem {
  slug: string;
  num: string;
  tag: string;
  name: string;
  shortDesc: string;
  introduction: string;
  benefits: string[];
  scope: string[];
  suitableFor: string[];
  faqs: ServiceFAQ[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: "bookkeeping",
    num: "01",
    tag: "Daily Ledgers",
    name: "Bookkeeping",
    shortDesc:
      "Daily financial transaction recording, income & expense tracking, reconciliation, and organized financial records.",
    introduction:
      "Structured, reliable bookkeeping forms the foundation of healthy business finances. Accounting Lab helps startups and SMEs across Sri Lanka maintain accurate daily records and organized financial information without spending hours managing spreadsheets.",
    benefits: [
      "Consistent, up-to-date financial records throughout the month",
      "Reduced year-end accounting backlog and rework",
      "Clear visibility into incoming revenue and operating expenses",
      "Organized financial trail ready for management review",
    ],
    scope: [
      "Recording daily financial transactions",
      "Maintaining financial records",
      "Income and expense tracking",
      "Bank reconciliation (subject to service scope)",
      "Maintaining organized financial information",
    ],
    suitableFor: [
      "Startups & early-stage founders",
      "Small & Medium Enterprises (SMEs)",
      "Retail & trading businesses",
      "Service & consulting firms",
    ],
    faqs: [
      {
        q: "How often are books updated?",
        a: "Update schedules are aligned with your service package and business volume, typically on a weekly or monthly cycle.",
      },
      {
        q: "Is bank reconciliation included?",
        a: "Bank reconciliation is included subject to the agreed service scope and account structure.",
      },
    ],
  },
  {
    slug: "payroll-management",
    num: "02",
    tag: "Team & Salaries",
    name: "Payroll Management",
    shortDesc:
      "Employee payroll calculations, salary processing support, structured payroll records, and reporting.",
    introduction:
      "Managing employee salaries accurately and on time builds team trust and operational stability. Accounting Lab supports payroll calculations, record keeping, and structured payroll reporting for growing teams.",
    benefits: [
      "Accurate monthly salary and deduction calculations",
      "Confidential, well-structured employee payroll records",
      "Clear monthly summaries for management approval",
      "Less administrative pressure on business owners",
    ],
    scope: [
      "Employee payroll calculations",
      "Salary processing support",
      "Payroll record management",
      "Payroll reporting",
      "Statutory payroll-related support, subject to agreed scope",
    ],
    suitableFor: [
      "Growing SMEs with regular staff",
      "Startups scaling their team",
      "Hospitality & retail employers",
      "Professional service agencies",
    ],
    faqs: [
      {
        q: "Does this include statutory payroll-related support?",
        a: "Yes, statutory payroll-related support can be included subject to the agreed service scope.",
      },
      {
        q: "How is employee data handled?",
        a: "Payroll details are handled strictly for agreed processing and reporting with controlled access.",
      },
    ],
  },
  {
    slug: "financial-reporting",
    num: "03",
    tag: "Core Statements",
    name: "Financial Reporting",
    shortDesc:
      "Profit and Loss reports, Balance Sheet reports, Cash Flow reports, and financial performance summaries.",
    introduction:
      "Clear financial statements turn raw transactions into a complete picture of business health. Accounting Lab prepares structured financial reports to support internal review, planning, and stakeholder communication.",
    benefits: [
      "Clear view of profitability, assets, liabilities, and cash movement",
      "Consistent report formatting across reporting periods",
      "Easier preparation for reviews with advisors or lenders",
      "Plain-English summaries alongside core statements",
    ],
    scope: [
      "Profit and Loss Reports",
      "Balance Sheet Reports",
      "Cash Flow Reports",
      "Financial performance summaries",
    ],
    suitableFor: [
      "SMEs tracking quarterly or annual performance",
      "Startups preparing updates for founders or investors",
      "Multi-branch or trading businesses",
    ],
    faqs: [
      {
        q: "Which core statements are provided?",
        a: "Core reporting covers Profit and Loss, Balance Sheet, Cash Flow reports, and financial performance summaries.",
      },
      {
        q: "Can reporting frequency match our business needs?",
        a: "Yes, reporting schedules are tailored during onboarding based on your requirements.",
      },
    ],
  },
  {
    slug: "management-accounts",
    num: "04",
    tag: "Decision Insights",
    name: "Management Accounts",
    shortDesc:
      "Monthly management accounts, business performance analysis, budget monitoring, and decision insights.",
    introduction:
      "Beyond periodic summaries, founders and managers need timely monthly numbers to steer operations. Management accounts highlight trends, cost pressures, and budget variances early.",
    benefits: [
      "Timely monthly financial insights for operational decisions",
      "Early visibility into expense spikes or margin shifts",
      "Structured comparison against planned budgets",
      "Practical support for growing leadership teams",
    ],
    scope: [
      "Monthly management accounts",
      "Business performance analysis",
      "Budget monitoring",
      "Financial insights for business decisions",
    ],
    suitableFor: [
      "Growth-stage SMEs",
      "Funded or scaling startups",
      "Businesses managing monthly budgets and targets",
    ],
    faqs: [
      {
        q: "How do management accounts differ from standard financial reports?",
        a: "Management accounts focus on monthly operational performance, budget tracking, and actionable insights for internal management.",
      },
    ],
  },
  {
    slug: "cloud-accounting-support",
    num: "05",
    tag: "Digital Workflows",
    name: "Cloud Accounting Support",
    shortDesc:
      "Cloud accounting setup assistance, digital financial record management, and workflow support.",
    introduction:
      "Moving away from scattered files and manual sheets to structured cloud workflows gives your team safer, faster access to financial information from anywhere.",
    benefits: [
      "Centralized digital financial records in the cloud",
      "Cleaner workflows between your team and Accounting Lab",
      "Reduced reliance on physical files or disconnected spreadsheets",
      "Scalable foundation as transaction volume grows",
    ],
    scope: [
      "Cloud accounting setup assistance",
      "Digital financial record management",
      "Accounting workflow support",
      "Financial information accessibility",
    ],
    suitableFor: [
      "Businesses adopting cloud accounting for the first time",
      "Remote or distributed teams",
      "Startups and SMEs modernizing finance workflows",
    ],
    faqs: [
      {
        q: "Do you help set up the cloud accounting workflow initially?",
        a: "Yes, cloud accounting setup assistance and workflow structuring are part of this service.",
      },
    ],
  },
];

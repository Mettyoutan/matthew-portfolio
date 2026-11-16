export type Sheet = {
  id: string;
  number: string;
  label: string;
  live: boolean;
};

export type Fact = {
  label: string;
  value: string;
};

export type TitleRow = {
  label: string;
  value: string;
  shortValue?: string;
};

export const meta = {
  title: "Matthew Tan — Portfolio",
  description:
    "Computer Science student at BINUS building full-stack systems in TypeScript and Java. Projects, experience, and contact.",
  url: "https://matthew.sclassbinus.com",
} as const;

export const identity = {
  name: "Matthew Tan",
  role: "Computer Science student / Full-stack developer",
  location: "Jakarta, ID",
  status: "Open to internships",
  summary:
    "I turn requirements into systems, and error messages into fixes. I study Computer Science at BINUS and build full-stack work in TypeScript and Java.",
  year: "2026",
  revision: "A",
  issued: "2026-11-15",
  eyebrow: "Portfolio / 2026",
} as const;

export const hero = {
  titleLines: ["Matthew", "Tan"],
  titleNote: "Drawn 1:1",
  dimensionLabel: "Sheet width — 12 col",
  portraitLabel: "Detail A — portrait",
  portraitShortLabel: "Det. A",
  portraitCaption: "Taken 2026 / Jakarta",
  scrollLabel: "Scroll to explore",
  sheetCount: "Sheet 01 of 09",
} as const;

export const facts: Fact[] = [
  { label: "Degree", value: "BINUS / Computer Science" },
  { label: "Focus", value: "TypeScript / Java" },
  { label: "Based", value: identity.location },
  { label: "Status", value: identity.status },
];

export const titleBlock: { heading: string; rows: TitleRow[] } = {
  heading: "Title block",
  rows: [
    {
      label: "Role",
      value: identity.role,
      shortValue: "CS student / Full-stack dev",
    },
    { label: "Based", value: identity.location },
    { label: "Status", value: identity.status },
    { label: "Sheet", value: "01 / 09" },
  ],
};

export const aboutTitleBlock: { heading: string; rows: TitleRow[] } = {
  heading: "Title block",
  rows: [
    { label: "Sheet", value: "02 / 09" },
    { label: "Scale", value: "1 : 1" },
    { label: "Issued", value: identity.issued },
  ],
};

export const links = {
  github: "https://github.com/Mettyoutan",
  githubLabel: "GitHub",
  email: "mailto:metiu.tan@gmail.com",
  emailLabel: "metiu.tan@gmail.com",
} as const;

export const about = {
  number: "02",
  headingLead: "Evidence over",
  headingAccent: "adjectives.",
  body: [
    "I study Computer Science at BINUS and build full-stack systems in TypeScript and Java. I care about code that is understandable six months later, not just code that runs today.",
    "I work in small, deliberate passes: define the problem, build the smallest system that solves it, then write down what changed. The next sheets carry the evidence.",
  ],
  footer: "Back to title sheet",
} as const;

/**
 * All nine sheets, in reading order. Sheets 01–02 are built in pass 1;
 * the rest are listed so the index is honest about what exists.
 */
export const sheets: Sheet[] = [
  { id: "top", number: "01", label: "Title sheet", live: true },
  { id: "about", number: "02", label: "About", live: true },
  { id: "skills", number: "03", label: "Skills", live: false },
  { id: "experience", number: "04", label: "Experience", live: false },
  { id: "projects", number: "05", label: "Projects", live: false },
  { id: "education", number: "06", label: "Education", live: false },
  { id: "certifications", number: "07", label: "Certifications", live: false },
  { id: "contributions", number: "08", label: "Contributions", live: false },
  { id: "contact", number: "09", label: "Contact", live: false },
];

export const footer = {
  scroll: "Scroll to explore",
  note: "Issued 2026 / Jakarta",
} as const;

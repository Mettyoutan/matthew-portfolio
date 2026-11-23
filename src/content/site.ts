export type ContentLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const identity = {
  name: "Matthew Tan",
  wordmark: "matthew",
  role: "Full-stack developer in the making",
  location: "Jakarta, Indonesia",
  year: "2026",
} as const;

export const links = {
  github: "https://github.com/Mettyoutan",
  githubLabel: "GitHub",
  email: "metiu.tan@gmail.com",
  emailHref: "mailto:metiu.tan@gmail.com",
} as const;

export const accessibility = {
  skipLink: "Skip to content",
  homeLink: `${identity.name}, home`,
  navigationLabel: "Primary",
} as const;

export const navigation: ReadonlyArray<ContentLink> = [
  { label: "Work", href: links.github, external: true },
  { label: "Contact", href: links.emailHref },
];

const introduction =
  "I’m Matthew, a full-stack developer in the making, currently studying Computer Science at BINUS in Jakarta. I design and build web and mobile apps that work, from first sketch to production in the cloud.";

export const hero = {
  headline: "I like the part after the idea.",
  introduction,
  primaryAction: {
    label: "See my work",
    href: links.github,
    external: true,
  } satisfies ContentLink,
  secondaryAction: {
    label: "Get in touch",
    href: links.emailHref,
  } satisfies ContentLink,
  portrait: {
    src: "/portrait.jpg",
    alt: `Portrait of ${identity.name}`,
    width: 672,
    height: 1536,
  },
  availability: "Open to internships",
} as const;

export const meta = {
  title: `${identity.name} — ${identity.role}`,
  siteName: identity.name,
  description: introduction,
  url: "https://matthew.sclassbinus.com",
} as const;

export const footer = {
  location: identity.location,
  links: [
    { label: links.githubLabel, href: links.github, external: true },
    { label: links.email, href: links.emailHref },
  ] satisfies ContentLink[],
  copyright: `© ${identity.year} ${identity.name}`,
} as const;

/**
 * About is deferred to the next pass. The copy stays in the content module so
 * the section can be rebuilt without recovering it from git history.
 */
export const about = {
  headingLead: "Evidence over",
  headingAccent: "adjectives.",
  body: [
    "I study Computer Science at BINUS and build full-stack systems in TypeScript and Java. I care about code that is understandable six months later, not just code that runs today.",
    "I work in small, deliberate passes: define the problem, build the smallest system that solves it, then write down what changed. The next sheets carry the evidence.",
  ],
} as const;

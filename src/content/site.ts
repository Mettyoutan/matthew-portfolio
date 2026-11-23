export type ContentLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type SocialLink = ContentLink & {
  icon: "github" | "linkedin" | "email";
};

export type SectionLink = {
  label: string;
  href: string;
};

export type RailItem = SectionLink & {
  description: string;
  icon: "work" | "about" | "contact";
};

export type RailQuote = {
  text: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  stack: readonly string[];
  outcome: string;
  repositoryUrl: string;
  demoUrl?: string;
  image: ImageAsset;
};

export type ToolkitGroup = {
  label: string;
  items: readonly string[];
};

export type BackgroundItem = {
  organisation: string;
  role: string;
  period: string;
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
  linkedin: "https://www.linkedin.com/in/matthew-tan-se/",
  linkedinLabel: "LinkedIn",
  email: "metiu.tan@gmail.com",
  emailHref: "mailto:metiu.tan@gmail.com",
  emailLabel: "Email",
} as const;

export const accessibility = {
  skipLink: "Skip to content",
  homeLink: `${identity.name}, home`,
  navigationLabel: "Primary",
  sectionIndexLabel: "Page sections",
  menuLabel: "Menu",
} as const;

export const labels = {
  toolkit: "Toolkit",
  background: "Background",
  problem: "Problem",
  outcome: "Outcome",
  repository: "Repository",
  liveDemo: "Live demo",
  email: "Email",
  explore: "Explore",
} as const;

export const socials: ReadonlyArray<SocialLink> = [
  {
    label: links.githubLabel,
    href: links.github,
    external: true,
    icon: "github",
  },
  {
    label: links.linkedinLabel,
    href: links.linkedin,
    external: true,
    icon: "linkedin",
  },
  {
    label: links.emailLabel,
    href: links.emailHref,
    icon: "email",
  },
];

export const navigation: ReadonlyArray<SectionLink> = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const introduction =
  "I’m a full-stack developer in the making, designing and building web and mobile apps from first sketch to production — currently studying Computer Science at BINUS, Jakarta.";

export const hero = {
  headline: "I like the part after the idea.",
  introduction,
  primaryAction: {
    label: "See the work",
    href: "#work",
  } satisfies ContentLink,
  secondaryAction: {
    label: "Get in touch",
    href: "#contact",
  } satisfies ContentLink,
  illustration: {
    src: "/hero-field.jpg",
    alt: "Illustration of Matthew lying on a grassy hill with a laptop, under a wide blue sky.",
    width: 1376,
    height: 768,
  } satisfies ImageAsset,
} as const;

export const rail: {
  items: ReadonlyArray<RailItem>;
  quote?: RailQuote;
} = {
  items: [
    {
      label: "Work",
      description: "Selected projects, with the problem and the outcome.",
      href: "#work",
      icon: "work",
    },
    {
      label: "About",
      description: "How I work, what I know, and where I study.",
      href: "#about",
      icon: "about",
    },
    {
      label: "Contact",
      description: "Email, GitHub, and LinkedIn.",
      href: "#contact",
      icon: "contact",
    },
  ],
};

export const work: {
  heading: string;
  intro: string;
  projects: ReadonlyArray<Project>;
} = {
  heading: "Selected work.",
  intro:
    "Three projects, each with the problem it solved and what the build changed. The code is on GitHub.",
  projects: [
    {
      slug: "techgadget",
      title: "TechGadget",
      summary:
        "A production-shaped backend for a tech-gadget store: catalog, cart, orders, reviews, and admin.",
      problem:
        "Orders have to stay truthful after a product is repriced or deleted, while the API stays usable under abuse.",
      stack: ["Java 25", "Spring Boot 4", "PostgreSQL", "Redis", "MinIO"],
      outcome:
        "Order line items snapshot the product at purchase; refresh tokens rotate; rate limits use a Redis sliding window; images are stored by key, not URL.",
      repositoryUrl:
        "https://github.com/Mettyoutan/techgadget-ecommerce-backend",
      image: {
        src: "/work/techgadget.svg",
        alt: "Cover illustration for TechGadget: three layered API boxes connecting to a database cylinder.",
        width: 1600,
        height: 1000,
      },
    },
    {
      slug: "wassist",
      title: "Wassist",
      summary:
        "A WhatsApp commerce assistant for small sellers, with an owner dashboard for stock, orders, and revenue.",
      problem:
        "Small sellers take orders in chat, then retype them into a spreadsheet. Stock, payment, and the conversation drift apart.",
      stack: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Midtrans",
        "WhatsApp webhook",
      ],
      outcome:
        "Chat messages become parsed orders; the owner sees stock, orders, and revenue in one dashboard; payment webhooks update status; a human handoff stays available.",
      repositoryUrl: "https://github.com/Mettyoutan/wassist",
      image: {
        src: "/work/wassist.svg",
        alt: "Cover illustration for Wassist: a chat thread turning into an order card.",
        width: 1600,
        height: 1000,
      },
    },
    {
      slug: "rentara",
      title: "Rentara",
      summary:
        "A car-rental API that keeps the car model and the physical vehicle as separate domains.",
      problem:
        "A rental catalog holds two different things: the model a customer browses and the individual car in the lot. One table makes the API ambiguous.",
      stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL"],
      outcome:
        "Separate car-model and vehicle modules, DTO-validated endpoints, seeded data, and Prisma migrations that keep the catalog consistent.",
      repositoryUrl:
        "https://github.com/Mettyoutan/rentara__car-rental-app",
      image: {
        src: "/work/rentara.svg",
        alt: "Cover illustration for Rentara: a route line between two points beside two overlapping plates.",
        width: 1600,
        height: 1000,
      },
    },
  ],
};

export const hasWork = work.projects.length > 0;

export const about = {
  heading: "About.",
  bio: [
    "I study Computer Science at BINUS and build full-stack systems in TypeScript and Java. I care about code that is understandable six months later, not just code that runs today.",
    "I work in small, deliberate passes: define the problem, build the smallest system that solves it, then write down what changed. This site is one of those passes.",
  ],
  toolkits: [
    {
      label: "Languages",
      items: ["TypeScript", "Java", "Go", "SQL"],
    },
    {
      label: "Frameworks",
      items: ["Next.js", "React", "NestJS", "Spring Boot"],
    },
    {
      label: "Tools",
      items: ["PostgreSQL", "Prisma", "Redis", "Docker", "Git"],
    },
  ] satisfies ReadonlyArray<ToolkitGroup>,
  background: [
    {
      organisation: "BINUS University",
      role: "Computer Science",
      period: "Present",
    },
  ] satisfies ReadonlyArray<BackgroundItem>,
} as const;

export const contact = {
  heading: "Let’s make something.",
  body: "I’m glad to talk about a project, a role, or a problem worth solving. Email is the fastest way to reach me.",
  email: links.email,
  emailHref: links.emailHref,
  links: socials.filter((link) => link.icon !== "email"),
} as const;

export const footer = {
  location: identity.location,
  links: socials.map((link) => ({
    label: link.label,
    href: link.href,
    external: link.external,
  })),
  copyright: `© ${identity.year} ${identity.name}`,
} as const;

export const meta = {
  title: `${identity.name} — ${identity.role}`,
  siteName: identity.name,
  description: introduction,
  url: "https://matthew.sclassbinus.com",
} as const;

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

export type VideoSource = {
  src: string;
  type: string;
};

export type VideoAsset = {
  poster: string;
  sources: ReadonlyArray<VideoSource>;
};

export type SocialLink = ContentLink & {
  icon: "github" | "linkedin" | "email";
};

export type SectionLink = {
  label: string;
  href: string;
  sectionId: "work" | "about" | "contact";
};

export type ProjectSlug = "wassist" | "techgadget" | "rentara";

export type Project = {
  slug: ProjectSlug;
  title: string;
  tagline: string;
  summary: string;
  problem: string;
  stack: readonly string[];
  outcome: string;
  architectureNotes: readonly string[];
  demoCaption: string;
  repositoryUrl: string;
  demoUrl?: string;
  image: ImageAsset;
};

export type ToolkitGroup = {
  label: string;
  items: readonly string[];
};

export type NowItem = {
  organisation: string;
  role: string;
  period: string;
};

export type WassistScenario = {
  id: string;
  sender: string;
  message: string;
  timestamp: string;
  kind: "order" | "handoff";
  orderCode?: string;
  items: readonly { name: string; qty: number; subtotal: string }[];
  total?: string;
  stockAfter?: number;
  stockBefore?: number;
  note: string;
};

export type RentaraUnitStatus = "Available" | "Rented" | "Maintenance";

export type RentaraModelDemo = {
  id: string;
  name: string;
  category: string;
  capacityLabel: string;
  dailyRate: string;
  units: readonly {
    plate: string;
    initialStatus: RentaraUnitStatus;
    branch: string;
  }[];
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
  menuLabel: "Menu",
  closeMenuLabel: "Close menu",
  closeDrawerLabel: "Close project details",
  copyEmailLabel: "Copy email address",
  copiedAnnouncement: "Email copied to clipboard",
} as const;

export const labels = {
  toolkitIndex: "Toolkit Index",
  now: "Now",
  problem: "Problem",
  outcome: "Outcome",
  stack: "Stack",
  architectureNotes: "Engineering notes",
  inspectArchitecture: "Inspect architecture",
  close: "Close",
  interactivePreview: "Interactive preview",
  sampleDataNote: "Sample workflow",
  repository: "Repository",
  liveDemo: "Live demo",
  email: "Email",
  copyEmail: "Copy email",
  copied: "Copied",
  jakartaTime: "Jakarta",
  clearFilter: "Clear filter",
  usedIn: "Used in",
  noMatchingProjects: "Part of my core toolkit across coursework and backend experiments.",
  filteredBy: "Highlighting projects using",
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
  { label: "Work", href: "#work", sectionId: "work" },
  { label: "About", href: "#about", sectionId: "about" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
];

const introduction =
  "I’m a full-stack developer in the making, designing and building web and mobile apps from first sketch to production — currently studying Computer Science at BINUS, Jakarta.";

export const hero = {
  headline: ["look up.", "stay curious."],
  whisper: "full-stack developer in the making — sketch to production.",
  primaryAction: {
    label: "See the work",
    href: "#work",
  } satisfies ContentLink,
  secondaryAction: {
    label: "Get in touch",
    href: "#contact",
  } satisfies ContentLink,
  illustration: {
    src: "/hero-field.webp",
    alt: "Illustration of Matthew lying on a grassy hill with a laptop, under a wide blue sky.",
    width: 2752,
    height: 1536,
  } satisfies ImageAsset,
  video: {
    poster: "/hero-field.webp",
    sources: [
      { src: "/hero-field-loop.webm", type: "video/webm" },
      { src: "/hero-field-loop.mp4", type: "video/mp4" },
    ],
  } satisfies VideoAsset,
} as const;

export const work: {
  heading: string;
  intro: string;
  projects: ReadonlyArray<Project>;
} = {
  heading: "Selected work.",
  intro:
    "Three projects, each built around a concrete problem. Try the interactive workflow previews below, or open the architecture notes.",
  projects: [
    {
      slug: "wassist",
      title: "Wassist",
      tagline: "WhatsApp commerce assistant & owner dashboard",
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
      architectureNotes: [
        "Incoming WhatsApp webhook messages are parsed into structured order drafts without blocking seller replies.",
        "Midtrans webhook events reconcile payment status atomically against order records and product inventory in PostgreSQL.",
        "Ambiguous or custom customer requests route cleanly to a human-handoff queue so sellers never lose context.",
      ],
      demoCaption: "Interactive preview · sample chat-to-order flow",
      repositoryUrl: "https://github.com/Mettyoutan/wassist",
      image: {
        src: "/work/wassist.svg",
        alt: "Cover illustration for Wassist: a chat thread turning into an order card.",
        width: 1600,
        height: 1000,
      },
    },
    {
      slug: "techgadget",
      title: "TechGadget",
      tagline: "Resilient e-commerce backend API",
      summary:
        "A production-shaped backend for a tech-gadget store: catalog, cart, orders, reviews, and admin.",
      problem:
        "Orders have to stay truthful after a product is repriced or deleted, while the API stays usable under abuse.",
      stack: ["Java 25", "Spring Boot 4", "PostgreSQL", "Redis", "MinIO"],
      outcome:
        "Order line items snapshot the product at purchase; refresh tokens rotate; rate limits use a Redis sliding window; images are stored by key, not URL.",
      architectureNotes: [
        "Order line items copy product title and unit price at checkout so later catalog repricing or deletion never alters past receipts.",
        "Redis sliding-window rate limiting caps burst traffic on sensitive endpoints before requests hit PostgreSQL.",
        "Refresh token rotation invalidates reused tokens, and product media is referenced by object key in MinIO instead of brittle public URLs.",
      ],
      demoCaption: "Interactive preview · sample rate-limit & snapshot flow",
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
      slug: "rentara",
      title: "Rentara",
      tagline: "Car-rental domain & fleet API",
      summary:
        "A car-rental API that keeps the car model and the physical vehicle as separate domains.",
      problem:
        "A rental catalog holds two different things: the model a customer browses and the individual car in the lot. One table makes the API ambiguous.",
      stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL"],
      outcome:
        "Separate car-model and vehicle modules, DTO-validated endpoints, seeded data, and Prisma migrations that keep the catalog consistent.",
      architectureNotes: [
        "Separates CarModel (marketing specs, category, daily rate) from FleetVehicle (license plate, branch, maintenance state).",
        "NestJS module boundaries and DTO validation prevent booking payloads from mutating shared catalog definitions.",
        "Schema evolution and deterministic seed data are tracked through versioned Prisma migrations.",
      ],
      demoCaption: "Interactive preview · sample domain model explorer",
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

export const workDemos = {
  wassist: {
    inboxTitle: "Incoming WhatsApp",
    parsedTitle: "Parsed Order & Stock",
    triggerWebhookLabel: "Trigger Midtrans webhook",
    resetWebhookLabel: "Reset payment",
    awaitingPaymentLabel: "Awaiting payment",
    paidStatusLabel: "Paid · 200 OK",
    handoffStatusLabel: "Handed off to owner",
    handoffNotice:
      "Flagged for manual reply — customer asked a custom question.",
    stockLabel: "Remaining stock",
    scenarios: [
      {
        id: "coffee-order",
        sender: "Rina · +62 812-xxx",
        message: "Order 2x Kopi Susu Aren, deliver today",
        timestamp: "10:42",
        kind: "order",
        orderCode: "#WA-104",
        items: [{ name: "Kopi Susu Aren", qty: 2, subtotal: "Rp 56.000" }],
        total: "Rp 56.000",
        stockBefore: 14,
        stockAfter: 12,
        note: "Parsed into draft order; ready for Midtrans payment link.",
      },
      {
        id: "bundle-order",
        sender: "Dimas · +62 818-xxx",
        message: "1x Matcha Latte + 2x Almond Croissant",
        timestamp: "10:48",
        kind: "order",
        orderCode: "#WA-105",
        items: [
          { name: "Matcha Latte", qty: 1, subtotal: "Rp 32.000" },
          { name: "Almond Croissant", qty: 2, subtotal: "Rp 64.000" },
        ],
        total: "Rp 96.000",
        stockBefore: 9,
        stockAfter: 6,
        note: "Multi-item message grouped into a single checkout payload.",
      },
      {
        id: "custom-handoff",
        sender: "Sinta · +62 811-xxx",
        message: "Can I book 25 boxes for Friday morning?",
        timestamp: "10:53",
        kind: "handoff",
        items: [],
        note: "Bulk inquiry bypasses auto-checkout and alerts the seller.",
      },
    ] satisfies ReadonlyArray<WassistScenario>,
  },
  techgadget: {
    endpoint: "POST /api/orders",
    windowLabel: "Redis sliding window",
    limit: 5,
    sendButtonLabel: "Send order request",
    resetButtonLabel: "Reset window",
    okStatusLabel: "201 Created",
    limitedStatusLabel: "429 Too Many Requests — rate limit active",
    repriceButtonLabel: "Reprice catalog (+20%)",
    restoreButtonLabel: "Restore catalog price",
    catalogTitle: "Live catalog item",
    snapshotTitle: "Saved order snapshot",
    itemSku: "TG-KEY-04",
    itemName: "Mechanical Keyboard",
    originalPrice: "Rp 1.490.000",
    repricedPrice: "Rp 1.788.000",
    snapshotLockedNote: "Immutable purchase-time snapshot",
    snapshotFieldCatalog: "catalogPrice",
    snapshotFieldLocked: "lockedUnitPrice",
  },
  rentara: {
    catalogLabel: "CarModel (Catalog)",
    fleetLabel: "FleetVehicle (Physical units)",
    cycleHint: "Click any unit badge to cycle physical status",
    models: [
      {
        id: "brio-rs",
        name: "Honda Brio RS",
        category: "City Hatchback",
        capacityLabel: "5 seats",
        dailyRate: "Rp 350.000 / day",
        units: [
          {
            plate: "B 1428 RNT",
            initialStatus: "Available",
            branch: "Kemanggisan",
          },
          {
            plate: "B 2091 RNT",
            initialStatus: "Rented",
            branch: "Senayan",
          },
          {
            plate: "B 3310 RNT",
            initialStatus: "Available",
            branch: "Kemanggisan",
          },
        ],
      },
      {
        id: "innova-zenix",
        name: "Toyota Innova Zenix",
        category: "Family MPV",
        capacityLabel: "7 seats",
        dailyRate: "Rp 750.000 / day",
        units: [
          {
            plate: "B 8821 RNT",
            initialStatus: "Available",
            branch: "BSD",
          },
          {
            plate: "B 8840 RNT",
            initialStatus: "Maintenance",
            branch: "Kemanggisan",
          },
          {
            plate: "B 8904 RNT",
            initialStatus: "Rented",
            branch: "Senayan",
          },
        ],
      },
    ] satisfies ReadonlyArray<RentaraModelDemo>,
  },
} as const;

export const hasWork = work.projects.length > 0;

export const about = {
  heading: "The part before the code.",
  bio: "I study Computer Science at BINUS. Most of my work is figuring out what the problem actually is, then sketching the smallest shape that could solve it. After that, I try to leave the code readable for whoever opens it six months later.",
  action: {
    label: "Get in touch",
    href: "#contact",
  } satisfies ContentLink,
  clock: {
    timeZone: "Asia/Jakarta",
    cityLabel: "Jakarta, ID",
    dayLabel: "Daylight",
    eveningLabel: "Evening",
    fallbackTime: "WIB",
  },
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
  now: {
    organisation: "BINUS University",
    role: "Computer Science",
    period: "Present",
  } satisfies NowItem,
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

export function findProjectsBySkill(skill: string): ReadonlyArray<Project> {
  const normalized = skill.toLowerCase();
  return work.projects.filter((project) =>
    project.stack.some((entry) => entry.toLowerCase().includes(normalized)),
  );
}

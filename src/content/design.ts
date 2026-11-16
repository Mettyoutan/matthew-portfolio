export type ColorToken = {
  name: string;
  token: string;
  value: string;
  role: string;
  className: string;
};

export const design = {
  title: "Issued Drawing",
  subtitle: "Design system — pass 1",
  intro:
    "The page is a technical drawing. Every value below is a token; components consume tokens, not raw hex values. The hero is the first sheet built with it.",
  colors: [
    {
      name: "Vellum",
      token: "--color-vellum",
      value: "#ECEBE6",
      role: "Ground. Paper, sheet fill, quiet surfaces.",
      className: "bg-vellum",
    },
    {
      name: "Vellum deep",
      token: "--color-vellum-deep",
      value: "#E3E2DB",
      role: "Recessed surface. Image mats, scrollbar track.",
      className: "bg-vellum-deep",
    },
    {
      name: "Graphite",
      token: "--color-graphite",
      value: "#191C1B",
      role: "Ink. Type, rules, dimension lines.",
      className: "bg-graphite",
    },
    {
      name: "Graphite soft",
      token: "--color-graphite-soft",
      value: "#5A605B",
      role: "Secondary text and metadata.",
      className: "bg-graphite-soft",
    },
    {
      name: "Revision",
      token: "--color-revision",
      value: "#B33A24",
      role: "Revision marks, focus, selection, one accent.",
      className: "bg-revision",
    },
    {
      name: "Highlight",
      token: "--color-highlight",
      value: "#E7C84B",
      role: "Active state. Used sparingly, never for body text.",
      className: "bg-highlight",
    },
  ] satisfies ColorToken[],
  type: {
    display: {
      family: "Archivo",
      token: "--font-sans",
      role: "Display and body. Weights 400–800.",
      specimen: "Matthew Tan",
    },
    mono: {
      family: "Martian Mono",
      token: "--font-martian",
      role: "Measurements, metadata, sheet numbers. Never body copy.",
      specimen: "SHEET 01 / 09 — REV A — 1 : 1",
    },
    scale: [
      { name: "Display", size: "clamp(4.2rem, 13.4vw, 11.5rem)", use: "Hero title" },
      { name: "Heading", size: "clamp(2rem, 4vw, 3.5rem)", use: "Section titles" },
      { name: "Body", size: "0.875rem – 1rem", use: "Reading copy" },
      { name: "Label", size: "0.625rem", use: "Measurements and metadata" },
    ],
  },
  rules: [
    "1px rules hold every region. No shadows, no rounded cards.",
    "Dimension lines carry real layout measurements, never decoration.",
    "Leader lines connect a label to the thing it names.",
    "Red is a revision mark: one accent, never a background wash except Contact.",
    "Monospace is reserved for measurement, metadata, and sheet numbers.",
  ],
  motion:
    "One authored moment: construction lines draw once on load and the title settles. Snap is proximity on desktop only, disabled under reduced motion and on mobile.",
} as const;

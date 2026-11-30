// All the words on the landing page live here, so anyone on the team can
// change the wording without touching the layout code.
// Source: ApplyFlow Project Plan (Overview, Product principles, User flows).

export const TAGLINE = "Apply faster. Stay organized. Never answer the same question twice.";

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Questions", href: "#questions" },
] as const;

export const HERO = {
  eyebrow: "Your job application platform",
  description:
    "Save your info once, autofill applications with it, reuse answers you've already written, and track every application through the hiring process.",
  sticker: "Start for free",
};

// Honest product promises (from the plan's product principles) instead of
// made-up usage numbers.
export const PROMISES = {
  eyebrow: "What you can count on",
  aside: "You stay in control.",
  items: [
    { value: "Fill once", label: "Your profile powers every form" },
    { value: "You submit", label: "ApplyFlow never submits for you" },
    { value: "Undo", label: "Any autofill, in one click" },
    { value: "No AI needed", label: "The core works without it" },
  ],
};

export const ABOUT = {
  title: "About ApplyFlow",
  description:
    "ApplyFlow is a website and a Chrome extension that work together: a Job Tracker, Application Autofill and Smart Application Memory. It assists you while you apply. It never replaces you.",
  principlesTitle: "How it works for you",
  principles: [
    "High-confidence fields are filled. Uncertain or sensitive ones are flagged or left for you.",
    "Nothing is saved to your account without your action.",
    "Simple and finished comes before flashy.",
  ],
};

export const STEPS = {
  eyebrow: "How it works",
  title: "4 steps",
  description: "From your first profile to every application after it.",
  cta: "Get started",
  items: [
    {
      title: "Build your profile once",
      where: "Website",
      description: "Add your info, education and experience one time. It's what autofill uses.",
    },
    {
      title: "Add the extension",
      where: "Chrome",
      description: "Install the Chrome extension and it connects to your account automatically.",
    },
    {
      title: "Autofill, then review",
      where: "Any form",
      description:
        "Fill application forms in seconds. Anything uncertain is flagged for you to check.",
    },
    {
      title: "Track every application",
      where: "Tracker",
      description: "Each one lands on your board, from Saved to Offer, with its full history.",
    },
  ],
};

export const FEATURES = {
  title: "A closer look",
  pill: "3 features",
  hint: "Hover or tap a folder to open it.",
  items: [
    {
      id: "autofill",
      tag: "Autofill",
      title: "Application Autofill",
      description: "Fill job applications from your saved profile, one page at a time.",
      points: [
        "Fills your name, contact info, links and education automatically",
        "Flags work authorization and sponsorship answers for review",
        "Undo autofill puts the form back the way it was",
        "Never submits an application for you",
      ],
    },
    {
      id: "tracker",
      tag: "Job tracker",
      title: "Job Tracker",
      description: "Every application in one place, without a spreadsheet.",
      points: [
        "Board and table views, from Saved to Offer",
        "Jobs are added when you autofill, or with one click from a posting",
        "Interviews, offer deadlines and a dated status history",
      ],
    },
    {
      id: "memory",
      tag: "Memory",
      title: "Smart Application Memory",
      description: "Write a great answer once. Reuse it everywhere.",
      points: [
        'Save answers like "Why this company?" to your library',
        "Matching answers are suggested next to open-ended questions",
        "Nothing is inserted until you choose it",
      ],
    },
  ],
} as const;

export const MARQUEE_WORDS = ["Autofill", "Track", "Remember", "Apply faster"];

export const CTA = {
  sticker: "It's free to start",
  title: "Ready to land your next role?",
  description: "Set up your profile in about 5 minutes. Skip anything and come back later.",
};

// Copied from CONTRIBUTORS.md. Swap usernames for real names if the team
// prefers, and add a GitHub username to show a profile link.
export const CONTRIBUTORS: { name: string; github?: string }[] = [
  { name: "PaolaArraut", github: "PaolaArraut" },
  { name: "lucianadicampli03", github: "lucianadicampli03" },
  { name: "brandondelgadoo", github: "brandondelgadoo" },
  { name: "Elkin Correa" },
  { name: "veronica-lab", github: "veronica-lab" },
];

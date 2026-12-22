export const profile = {
  name: "Thaweesha Senanayake",
  email: "thaweeshasenanayake@gmail.com",
  linkedin: "https://www.linkedin.com/in/thaweeshasenanayake",
  github: "https://github.com/thaweeshasenanayake",
  upwork: "https://www.upwork.com/freelancers/~012e88dadff8da16ba",
};

export const services = [
  {
    title: "Dashboards and admin panels",
    text: "New screens built from scratch, or a half-finished one taken over and completed.",
  },
  {
    title: "Figma to React",
    text: "Your designs turned into clean, responsive components that your team can reuse.",
  },
  {
    title: "Speed and state repairs",
    text: "Slow pages and tangled state management found, explained and fixed.",
  },
  {
    title: "API connections",
    text: "Your frontend wired to REST APIs, with .NET experience on the other side too.",
  },
];

/** The path of one request, in order. */
export const stack = [
  {
    step: "Someone clicks Save",
    layer: "Interface",
    tools: ["React", "Next.js", "TypeScript"],
    text: "Where most of my work happens: pages, forms, tables and the architecture that holds them together.",
  },
  {
    step: "The button responds",
    layer: "Design system",
    tools: ["Tailwind CSS", "Material UI", "Figma"],
    text: "Shared components that match the design file, so every screen looks like the same product.",
  },
  {
    step: "The change is tracked",
    layer: "State and data",
    tools: ["Redux Toolkit", "RTK Query"],
    text: "One place for app state, with loading, caching and errors handled the same way everywhere.",
  },
  {
    step: "The server checks it",
    layer: "API",
    tools: ["ASP.NET Core", "C#", "REST"],
    text: "I can read and change the backend as well, so frontend work doesn't stall waiting for an endpoint.",
  },
  {
    step: "The record is stored",
    layer: "Database and cloud",
    tools: ["SQL Server", "Azure"],
    text: "Where the data lives and the app runs. This is the area I'm deepening now.",
  },
];

export const alsoUsed = ["Vite", "Auth0", "Formik", "Yup", "Motion", "Git", "Adobe Illustrator"];

/** `start` and `months` count from November 2022. */
export const roles = [
  { title: "Senior Software Engineer", dates: "May 2026 to now", start: 42, months: 8 },
  { title: "Full Stack Software Engineer", dates: "Jan 2024 to Apr 2026", start: 14, months: 28 },
  { title: "Associate Software Engineer", dates: "Mar to Dec 2023", start: 4, months: 10 },
  { title: "Intern Software Engineer", dates: "Nov 2022 to Feb 2023", start: 0, months: 4 },
];

export const timelineMonths = 50;

type Certification = {
  title: string;
  issuer: string;
  /** Marks a card as an example. Remove it once the certificate is earned. */
  sample?: boolean;
  /** Link to the credential page. */
  url?: string;
};

export const certifications: Certification[] = [
  { title: "Responsive Web Design", issuer: "freeCodeCamp" },
  { title: "Design Thinking for Innovation", issuer: "Coursera" },
  { title: "SQL (Basic)", issuer: "HackerRank" },
  { title: "Azure Fundamentals", issuer: "Microsoft, AZ-900", sample: true },
  { title: "Azure AI Cloud Developer Associate", issuer: "Microsoft, AI-200", sample: true },
];

export const profile = {
  name: "Thaweesha Senanayake",
  role: "Senior Software Engineer",
  location: "Sri Lanka",
  email: "thaweeshasenanayake@gmail.com",
  /** International format, digits only. The WhatsApp button appears once this is filled in. */
  whatsapp: "",
  linkedin: "https://www.linkedin.com/in/thaweeshasenanayake",
  github: "https://github.com/thaweeshasenanayake",
  upwork: "https://www.upwork.com/freelancers/~012e88dadff8da16ba",
};

/** Shown beside the introduction on the home screen. */
export const highlights = [
  { label: "Experience", value: "4+ years building web applications" },
  { label: "Current role", value: "Leading frontend development and architecture" },
  { label: "Education", value: "Software Engineering, Open University of Sri Lanka" },
  { label: "Location", value: "Sri Lanka, working with US-based teams" },
];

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

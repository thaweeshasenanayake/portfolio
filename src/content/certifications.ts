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

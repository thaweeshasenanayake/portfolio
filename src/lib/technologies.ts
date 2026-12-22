export const technologies = {
  react: { name: "React", logo: "/logos/react.svg" },
  nextjs: { name: "Next.js", logo: "/logos/nextjs.svg" },
  typescript: { name: "TypeScript", logo: "/logos/typescript.svg" },
  tailwind: { name: "Tailwind CSS", logo: "/logos/tailwindcss.svg" },
  mui: { name: "Material UI", logo: "/logos/materialui.svg" },
  figma: { name: "Figma", logo: "/logos/figma.svg" },
  redux: { name: "Redux Toolkit", logo: "/logos/redux.svg" },
  dotnet: { name: "ASP.NET Core", logo: "/logos/dotnet.svg" },
  csharp: { name: "C#", logo: "/logos/csharp.svg" },
  sqlserver: { name: "SQL Server", logo: "/logos/sqlserver.svg" },
  azure: { name: "Azure", logo: "/logos/azure.svg" },
  vite: { name: "Vite", logo: "/logos/vite.svg" },
  auth0: { name: "Auth0", logo: "/logos/auth0.svg" },
  formik: { name: "Formik", logo: "/logos/formik.svg" },
  git: { name: "Git", logo: "/logos/git.svg" },
  illustrator: { name: "Illustrator", logo: "/logos/illustrator.svg" },
};

export type Technology = keyof typeof technologies;

export const technologyGroups: { title: string; text: string; items: Technology[] }[] = [
  {
    title: "Frontend",
    text: "Where most of my work happens: pages, forms, tables and the architecture that holds them together. Redux Toolkit and RTK Query handle state, caching and loading.",
    items: ["react", "nextjs", "typescript", "redux"],
  },
  {
    title: "Interface and design systems",
    text: "Shared components that match the design file, so every screen looks like the same product.",
    items: ["tailwind", "mui", "figma"],
  },
  {
    title: "Backend, data and cloud",
    text: "REST APIs, the data behind them and where they run. This is the area I'm deepening now.",
    items: ["dotnet", "csharp", "sqlserver", "azure"],
  },
  {
    title: "Tools I also use",
    text: "For builds, sign-in, forms, version control and graphics.",
    items: ["vite", "auth0", "formik", "git", "illustrator"],
  },
];

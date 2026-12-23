# Portfolio

The personal portfolio of Thaweesha Senanayake.

## Built with

- [Next.js](https://nextjs.org) (App Router), React and TypeScript
- [Tailwind CSS](https://tailwindcss.com) with [class-variance-authority](https://cva.style) for component variants
- [Radix UI](https://www.radix-ui.com) for accessible controls and [Lucide](https://lucide.dev) for icons
- [React Hook Form](https://react-hook-form.com) and [Zod](https://zod.dev) for forms and validation
- [TanStack Virtual](https://tanstack.com/virtual) for the large table and [Motion](https://motion.dev) for animation
- [Resend](https://resend.com) for contact messages
- [Vitest](https://vitest.dev) and [Testing Library](https://testing-library.com) for tests

## Getting started

Use Node.js 24 (`.nvmrc`).

```bash
npm install
npm run dev
```

| Command             | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the development server         |
| `npm run build`     | Create a production build            |
| `npm test`          | Run the tests                        |
| `npm run lint`      | Check the code with ESLint           |
| `npm run typecheck` | Check the types                      |
| `npm run format`    | Format the code and sort the classes |

GitHub Actions runs these checks on every pull request.

## Project structure

```
src/
  actions/      Server actions
  app/          Routes, metadata and global styles
  components/
    contact/    Contact form
    demos/      Interactive demos
    layout/     Header, footer and logo
    sections/   Page sections
    ui/         Reusable building blocks
  config/       Site name, links and navigation
  content/      Career, services, technologies and certifications
  lib/          Validation, environment and helpers
```

Brand colours and fonts are Tailwind theme tokens in `src/app/globals.css`.

## Contact form

Copy `.env.example` to `.env.local` and add a Resend API key. Without one, the form offers to open the visitor's email app instead.

## Credits

Technology logos come from [Devicon](https://devicon.dev) (MIT) and [Simple Icons](https://simpleicons.org) (CC0). The logos belong to their owners.

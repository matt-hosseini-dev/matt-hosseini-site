# matt-hosseini-site

Personal site of Matt Hosseini, senior full-stack engineer. English and German, static Next.js, deployed to GitHub Pages.

## Run it

```bash
pnpm install
pnpm dev            # http://localhost:3000/en/
pnpm build          # static export to ./out
pnpm check:copy     # EN/DE key parity and banned-pattern checks
```

## Where things live

| What | Where |
| --- | --- |
| All page copy (EN, DE) | `content/en.json`, `content/de.json` (same keys in both) |
| References and client ratings | `content/testimonials.ts` |
| Resume PDFs | `public/resume/` (copied from the career-toolkit build) |
| Language pick at `/` | `src/app/(root)/page.tsx`: saved choice, then DACH time zone, then browser language |
| The scroll route and build frame | `src/components/Route.tsx`, `src/components/Manifesto.tsx` |

## Rules for content

- Testimonials: quote people only with their exact, approved words. A client rating without approved text shows name, project and stars only.
- Numbers must come from the resume. No invented metrics.
- No em dashes in copy (`pnpm check:copy` fails on them).

## Contact form

Without configuration the form opens the visitor's mail app with the message filled in. To receive messages directly, create a free Formspree or Web3Forms form and set the repository variable `FORM_ENDPOINT` (Settings, Secrets and variables, Actions, Variables). The next deploy picks it up.

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`: copy check, type check, static build with the Pages base path, then deploy.

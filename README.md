## Simply Smiles – Web Experience

People-first Next.js (app router) site for Simply Smiles: HR, business development, sales/marketing, personal care, and digital solutions. Warm, trustworthy tone; booking and intake forms only (no auth/payments yet).

### Stack
- Next.js 16 (app router), TypeScript
- Tailwind CSS + shadcn-style UI components
- React Hook Form + zod, sonner toasts, react-day-picker

### Getting started
```bash
npm install          # install dependencies
npm run dev          # start dev server on http://localhost:3000
npm run lint         # lint
```

### Environment
- Postmark deferred for now; placeholders in `env.sample`:
  - `POSTMARK_TOKEN`
  - `POSTMARK_FROM`

### Key paths
- Pages: `src/app` (`/`, `/about`, `/services`, `/personal`, `/partners`, `/placements`, `/contact`, `/resources`)
- Shared UI: `src/components/ui` and `src/components/site`
- Forms: `src/features/forms`
- Content data: `src/lib/content.ts`

# Copilot Repository Instructions

## Project

This repository is a Turborepo pnpm monorepo for Huang He Construction and Trade.

- `apps/web`: React 19, Vite, TypeScript, Tailwind CSS.
- `apps/api`: Hono on Cloudflare Workers, Zod validation, Drizzle ORM, D1, R2, Send Email, and Turnstile.
- `packages/shared`: Zod schemas and inferred TypeScript types shared across apps.

## Implementation Rules

- Preserve `DESIGN.md` as the source of design tokens and page structure.
- Use Cloudflare D1 and R2 through Wrangler bindings; do not add Neon or another database.
- Keep proforma, letter, and audit-log add-ons outside the initial website scope.
- Use server-side Zod and authentication validation; never rely only on frontend checks.
- Verify Turnstile server-side before sending or archiving contact submissions.
- Reject honeypot submissions without exposing unnecessary validation details.
- Do not invent projects, testimonials, client logos, email, LinkedIn, phone, or legal status.
- Use the existing source content and mark missing launch content as placeholders.

## Commands

- Install: `pnpm install`
- Develop: `pnpm dev`
- Build: `pnpm build`
- Lint: `pnpm lint`
- Typecheck: `pnpm typecheck`
- Test: `pnpm test`

## Verification

- Run the smallest relevant package test/check first.
- Run full monorepo build/typecheck before handover.
- Playwright is used for implementation verification only, not in planning or scaffolding.
- Screenshots and visual evidence belong in `docs/design/inspiration/refit/` or the selected verification output folder.

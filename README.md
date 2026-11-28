# Huang He Construction and Trade

Monorepo for the public construction company website and Phase 2 admin panel.

## Structure

- `apps/web`: React 19 + Vite + TypeScript + Tailwind CSS
- `apps/api`: Hono + Cloudflare Workers + Zod + Drizzle
- `packages/shared`: Shared Zod schemas and TypeScript types
- `docs/design`: Brand assets and Refit inspiration captures

## Phase 0

The Refit reference site was reviewed at desktop, tablet, and mobile viewports. Full-page screenshots are stored in `docs/design/inspiration/refit/`. Design tokens and interaction direction are recorded in `DESIGN.md`.

## Local setup

1. Install Node.js and pnpm.
2. Run `pnpm install`.
3. Run `pnpm dev`.

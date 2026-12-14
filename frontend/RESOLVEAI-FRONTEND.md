# ResolveAI Frontend

Modular Next.js App Router frontend architecture for **ResolveAI**.

## Portals & Routes

- `/` — Landing page & portal directory
- `/login` — Authentication preview
- `/employee` — Employee portal (`/employee/assistant`, `/employee/tickets`, `/employee/knowledge`, `/employee/profile`)
- `/support` — IT Support Engineer portal (`/support/tickets`, `/support/assigned`, `/support/history`, `/support/profile`)
- `/admin` — Administrator portal (`/admin/users`, `/admin/knowledge`, `/admin/analytics`, `/admin/ai-settings`, `/admin/audit-logs`)

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type check
- `npm run format` / `npm run format:check` — Prettier formatting
- `npm test` — Run Vitest unit tests
- `npm run test:e2e` — Run Playwright end-to-end tests

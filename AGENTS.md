# Repository Guidelines

## Project Structure & Module Organization
- `src/` React + TypeScript source. Key folders: `components/` (UI + shadcn), `pages/` (routes), `hooks/` (reusable hooks), `lib/` (utilities), `types/` (shared types). Import alias `@` maps to `src` (see `vite.config.ts`). Example: `import { Memo } from '@/types/memo'`.
- `public/` static assets (e.g., `favicon.ico`).
- Root config: `index.html` (entry), `vite.config.ts` (dev/build), `tailwind.config.ts` (design tokens), `eslint.config.js` (lint rules).
- `prompts/` product notes/PRDs (not loaded by the app).

## Build, Test, and Development Commands
- Package manager: Yarn Berry (v3+/v4) with node-modules linker (PnP disabled via `.yarnrc.yml`). Enable Corepack: `corepack enable`.
- `yarn` install dependencies.
- `yarn dev` start Vite dev server at `http://localhost:8080`.
- `yarn build` create production build in `dist/`.
- `yarn preview` serve the production build locally.
- `yarn lint` run ESLint on the project.

## Coding Style & Naming Conventions
- TypeScript + React 18 + Vite. Follow `eslint.config.js` (React Hooks rules enabled; unused vars relaxed).
- Components/pages: `PascalCase.tsx`. Hooks: `use*.ts[x]` in `src/hooks/`. Utilities/types: descriptive `camelCase.ts` or `PascalCase.ts`.
- Prefer function components and hooks; keep props typed. Use Tailwind classes and existing `@/components/ui/*` primitives.
- Use the `@` alias for absolute imports; avoid long relative paths.
- Yarn config: `.yarnrc.yml` sets `nodeLinker: node-modules` (no PnP). `package.json` declares `"packageManager": "yarn@4.x"` for Corepack.

## Testing Guidelines
- No test runner is configured yet. If adding tests, prefer Vitest + React Testing Library.
- Name tests `*.test.ts[x]` and colocate near the unit under `src/`.
- Keep tests deterministic and fast; mock network and timers.

## Commit & Pull Request Guidelines
- Conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:` (optional scope, e.g., `feat(hooks): add useMemos`).
- PRs must include: summary, linked issue (if any), steps to verify, and UI screenshots/GIFs for visual changes. Ensure `yarn lint` and `yarn build` pass.

## Security & Configuration Tips
- Do not commit secrets. Use local env files (e.g., `.env.local`) and never check them in.
- Keep changes minimal and aligned with existing folder structure; avoid renaming public APIs without discussion.

## Agent-Specific Instructions
- Scope: entire repository. Respect existing patterns and the `@` alias. Avoid adding new libraries unless necessary; update this guide if conventions change.

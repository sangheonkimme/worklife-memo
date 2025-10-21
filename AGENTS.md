# Repository Guidelines

## Project Structure & Module Organization
- `src/` holds React + TypeScript code: `components/` for UI primitives, `pages/` for routes, `hooks/` for reusable logic, `lib/` for utilities, and `types/` for shared models. Use the `@` alias (maps to `src/`) to avoid deep relative imports.
- `public/` contains static assets such as `favicon.ico`; files here are served as-is.
- Root configs include `vite.config.ts`, `tailwind.config.ts`, `eslint.config.js`, and `index.html`. Product notes live in `prompts/` and never load at runtime.
- The Expo companion lives in `worklife-memo-expo/`; changes there should mirror the web app where relevant.

## Build, Test, and Development Commands
- `corepack enable` ensures the Yarn 4 toolchain is available.
- `yarn` installs dependencies using the node-modules linker.
- `yarn dev` starts the Vite dev server at `http://localhost:8080`.
- `yarn build` creates a production bundle in `dist/`; run before release.
- `yarn preview` serves the build locally for smoke testing.
- `yarn lint` executes ESLint with the repo ruleset.

## Coding Style & Naming Conventions
- Write React 18 function components in TypeScript; keep props explicitly typed.
- Match filenames to purpose: components/pages `PascalCase.tsx`, hooks `use*.ts[x]`, utilities/types `camelCase.ts` or `PascalCase.ts`.
- Follow Tailwind for styling and prefer existing `@/components/ui/*` primitives.
- ESLint enforces React Hooks rules and relaxed unused vars; fix or justify warnings.

## Testing Guidelines
- No suite ships today; when adding tests, use Vitest + React Testing Library.
- Name files `*.test.ts[x]`, colocated with the code under `src/`.
- Keep tests deterministic, mock network calls, and fail fast on lint.

## Commit & Pull Request Guidelines
- Use Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`). Include scopes when helpful (e.g., `feat(hooks): add useMemos`).
- PRs must contain a concise summary, linked issue (if any), verification steps, and UI screenshots/GIFs for visual updates. Confirm `yarn lint` and `yarn build` before requesting review.

## Security & Configuration Tips
- Never commit secrets; rely on untracked env files such as `.env.local`.
- Keep changes scoped and aligned with the existing module boundaries. Discuss public API changes beforehand.

## Agent-Specific Instructions
- Assume full repo scope. Respect established patterns, the `@` alias, and the current dependency set. Add libraries only when justified and document any convention updates here.

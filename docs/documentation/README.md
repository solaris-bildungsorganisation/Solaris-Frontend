# Solaris Frontend — Documentation

Reference for the repository layout, shared modules, and asset organization.
The codebase was reorganized into a **feature-based structure** without changing
application logic, UI, routes, auth state, mock data, or responsive behavior.
Only file locations and import/reference paths changed.

## Stack

| Concern | Choice |
| --- | --- |
| UI library | React 19 |
| Routing | React Router DOM 7 (`react-router-dom`) |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite` + per-feature CSS files |
| Build tool | Vite 6 |
| Lint | ESLint 10 (flat config) |

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run lint` | Run ESLint over the repo |
| `npm run preview` | Serve the production build locally |

## Documents

- [Project structure](./project-structure.md) — layers, folders, and dependency rules
- [Shared modules](./shared-modules.md) — `shared/` building blocks, UI split, `useDismiss`
- [Assets](./assets.md) — `icons/`, `images/`, `fonts/` conventions

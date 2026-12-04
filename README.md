# Solaris Education – Frontend

React 19 + Vite 6 + Tailwind CSS 4 + React Router 7.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build
npm run lint      # must stay at 0 errors
```

## Routes

| Path | Screen |
| --- | --- |
| `/login`, `/signup`, `/verify-email`, `/forgot-password`, `/change-password`, `/password-changed` | Authentication flow (Log In goes to `/dashboard`) |
| `/dashboard` | Dashboard home |
| `/dashboard/profile` | Admin profile |
| `/dashboard/users` | All Users |
| `/dashboard/users/verification` | Verification Requests |
| `/404`, `/page1`–`/page4`, anything else | 404 showcase |

### Query parameters (dashboard routes)

* `?theme=dark|navy|light` – sidebar theme from the Figma file "Admin with different colors of sidebar". The choice is remembered in `localStorage`.
* `?modal=welcome|deactivated` (profile page) – opens the "Welcome to SOLARIS" / "Account Deactivated" dialogs from the Figma profile flow. Closing a dialog removes the parameter.

## Source layout

```
src/
  components/        shared auth UI (inputs, OTP, password strength, layout)
  pages/             auth pages + 404 showcase pages
  dashboard/
    DashboardLayout.jsx   sidebar (3 themes), top bar (language / user menus), footer
    pages/                DashboardHome, AdminProfile, AllUsers, VerificationRequests
    ui.jsx                badges, flags, checkbox, toggle, row menu, pagination
    charts.jsx            enrollment line, registration bars, participation donut, bubbles
    art.jsx               avatars, space banner, map and modal illustrations (SVG)
    data.js               static mock data mirroring the Figma frames
    styles.js             shared class constants (buttons, menu box, table cell, themes)
    hooks.js              useDismiss (outside click / Escape for popovers)
  routes/            paths.js, AppRoutes.jsx, DashboardRoutes.jsx
scripts/screenshots/ renders every dashboard scene to PNG (see below)
docs/screenshots/    latest renders of the dashboard scenes
```

## Dashboard screenshots

`scripts/screenshots` bundles the dashboard scenes with esbuild and captures them with Playwright at 1500×1911 (the Figma frame size).
It needs `esbuild` and `playwright` (Python) available in addition to the project dependencies:

```bash
NODE_PATH=$PWD/node_modules node scripts/screenshots/build.mjs
python3 scripts/screenshots/shoot.py            # all scenes, or: shoot.py users profile
```

Output goes to `scripts/screenshots/out/screens` (git-ignored); copy the results into `docs/screenshots` when the design changes.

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
  app/                 application shell (entry, router, route wiring)
    App.jsx
    router/
      AppRoutes.jsx        BrowserRouter wrapper
      RouteTree.jsx        route table + AuthFlowContext provider
      DashboardPage.jsx    dashboard page wiring (theme/navigate/modal)
      NotFoundShowcase.jsx 404 variant rotation
  features/            one folder per product area (page + components + utils)
    auth/              login, signup, verification, password recovery
      components/      inputs, OTP, password strength
      context/         AuthFlowContext (email shared across auth steps)
      hooks/           useOtpInput
      pages/           the six auth screens
      utils/           email, password checks
      constants.js     feature flags, OTP/dev values
    dashboard/         dashboard home screen
      components/      Calendar
      pages/           DashboardHome
      constants.js     WEEKDAYS, CARD, NEUMORPH, LINK
    users/             user management screens
      components/      PageHead, Person, Toolbar, SearchBox, Chip, FiltersBtn
      pages/           AllUsers, VerificationRequests
      constants.js     CARD, USER_STATS, FILTERS
    profile/           admin profile screen
      components/      CardHead, Row, Social, Tag, CloseX, modals
      hooks/           useEscape
      pages/           AdminProfile
      constants.js     CARD, TEAL
    not-found/         404 showcase
      components/      space artwork (one component per file) + CSS
      pages/           Page1–Page4
  layout/              page chrome shared across screens
    AuthLayout.jsx     auth split-screen wrapper (+ AuthLayout.css)
    LanguageSelect.jsx  language pill used by AuthLayout
    DashboardLayout.jsx page shell (Sidebar + Topbar + Footer)
    Sidebar.jsx        sidebar nav
    NavItem.jsx        one sidebar entry
    Topbar.jsx         header: breadcrumb, search, language/user menus
    Footer.jsx         dashboard footer
    LanguageMenu.jsx   language dropdown
    UserMenu.jsx       account dropdown
    dashboardTheme.js  per-theme class strings + logos
    languages.js       language list
    index.js           public entry point
  shared/              feature-agnostic building blocks
    components/        icons/, art/, charts/, ui/ (barrels per folder)
    constants/         route paths, class-name constants
    data/              static mock data split by topic (+ index.js barrel)
    hooks/             useDismiss (outside click / Escape for popovers)
    utils/             rng, smoothPath, iconSources
  assets/              icons/ (static + set/ inline SVGs), images/, fonts/
  styles/              global stylesheet (Tailwind + @font-face)
  main.jsx
scripts/screenshots/   renders every dashboard scene to PNG (see below)
docs/screenshots/      latest renders of the dashboard scenes
docs/documentation/    architecture, shared modules, and asset conventions
```

Every `.jsx` file exports a single component; helpers live in `utils/`, stateful
helpers in `hooks/`, and fixed content in `constants.js` or `data/` modules.

See [`docs/documentation/`](docs/documentation/README.md) for the detailed
architecture notes.

## Dashboard screenshots

`scripts/screenshots` bundles the dashboard scenes with esbuild and captures them with Playwright at 1500×1911 (the Figma frame size).
It needs `esbuild` and `playwright` (Python) available in addition to the project dependencies:

```bash
NODE_PATH=$PWD/node_modules node scripts/screenshots/build.mjs
python3 scripts/screenshots/shoot.py            # all scenes, or: shoot.py users profile
```

Output goes to `scripts/screenshots/out/screens` (git-ignored); copy the results into `docs/screenshots` when the design changes.

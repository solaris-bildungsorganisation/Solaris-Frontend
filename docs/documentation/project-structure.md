# Project structure

The `src/` tree is split into four layers: **app** (shell/wiring), **features**
(product areas), **layout** (shared page chrome), and **shared**
(feature-agnostic building blocks), plus global `assets/` and `styles/`.

Every `.jsx` file exports exactly one React component. Pure helpers live under
`utils/`, stateful helpers under `hooks/`, and fixed content under `constants.js`
or `data/` modules.

```text
src/
├── app/                         application shell
│   ├── App.jsx                  root component
│   └── router/
│       ├── AppRoutes.jsx        BrowserRouter wrapper (or RouteTree if nested)
│       ├── RouteTree.jsx        route table + AuthFlowContext provider
│       ├── DashboardPage.jsx    dashboard page wiring (theme/navigate/modal)
│       ├── NotFoundShowcase.jsx rotates Page1–Page4
│       ├── ScrollToTop.jsx      resets scroll on pathname change
│       ├── useNotFoundShowcase.js  404 variant/language state + shortcuts
│       ├── readStoredTheme.js  remembered sidebar theme
│       └── favicon.js          inline 404 favicon data
├── features/                    product areas, each a self-contained slice
│   ├── auth/
│   │   ├── components/          InputField, PasswordField, PasswordStrength,
│   │   │                        PrimaryButton, VerificationNotice,
│   │   │                        OtpInput, OtpInputGroup
│   │   ├── context/             AuthFlowContext (email shared across auth steps)
│   │   ├── hooks/               useOtpInput (shared OTP behaviour)
│   │   ├── pages/               Login, CreateAccount, VerifyEmail,
│   │   │                        ForgotPassword, ChangePassword, PasswordChanged
│   │   ├── utils/               email.js, passwordChecks.js
│   │   ├── constants.js         ENABLE_VALIDATION, DEV_*, OTP_* values
│   │   └── index.js             public entry point
│   ├── dashboard/
│   │   ├── components/          Calendar
│   │   ├── pages/               DashboardHome
│   │   ├── constants.js         WEEKDAYS, CARD, NEUMORPH, LINK
│   │   └── index.js
│   ├── users/
│   │   ├── components/          PageHead, Person, Toolbar, SearchBox, Chip,
│   │   │                        FiltersBtn
│   │   ├── pages/               AllUsers, VerificationRequests
│   │   ├── constants.js         CARD, USER_STATS, FILTERS
│   │   └── index.js
│   ├── profile/
│   │   ├── components/          CardHead, Row, Social, Tag, CloseX,
│   │   │                        DeactivatedModal, WelcomeModal
│   │   ├── hooks/               useEscape
│   │   ├── pages/               AdminProfile
│   │   ├── constants.js         CARD, TEAL
│   │   └── index.js
│   └── not-found/
│       ├── components/          SolarisLogo, LineArtAstronaut, CrateredPlanet,
│       │                        OpenFourDigit, Ufo404Graphic,
│       │                        AnimatedBackground, SpaceElements.css, index.js
│       ├── pages/               Page1–Page4 (+ per-page CSS)
│       ├── not-found.css
│       └── index.js
├── layout/                      page chrome shared across screens
│   ├── AuthLayout.jsx           auth split-screen wrapper (+ AuthLayout.css)
│   ├── LanguageSelect.jsx       language pill used by AuthLayout
│   ├── authLanguages.js         options for LanguageSelect
│   ├── DashboardLayout.jsx      page shell (Sidebar + Topbar + Footer)
│   ├── Sidebar.jsx              sidebar sections + help card
│   ├── NavItem.jsx              one sidebar entry, including children
│   ├── Topbar.jsx               header: breadcrumb, search, language/user menus
│   ├── Footer.jsx               dashboard footer
│   ├── LanguageMenu.jsx         language dropdown
│   ├── UserMenu.jsx             account dropdown
│   ├── dashboardTheme.js        per-theme class strings + logos
│   ├── languages.js             language list for the dashboard menu
│   ├── dashboard.css            dashboard layout styles
│   └── index.js                 public entry point
├── shared/                      feature-agnostic building blocks
│   ├── components/
│   │   ├── icons/               Icon, BrandGlyph (SVG sources: assets/icons/set/)
│   │   ├── art/                 Avatar, AvatarLetter, SpaceBanner, HqMap,
│   │   │                        DeactivatedIllustration, WelcomeIllustration
│   │   ├── charts/              EnrollmentChart, RegistrationChart,
│   │   │                        ParticipationDonut, PerformanceBubbles
│   │   └── ui/                  table & status UI (see shared-modules.md)
│   ├── constants/               paths.js (routes), styles.js (class constants)
│   ├── data/                    navigation, dashboard, users, profile, avatars,
│   │                            charts (+ index.js barrel)
│   ├── hooks/                   useDismiss.js
│   └── utils/                   rng.js, smoothPath.js, iconSources.js
├── assets/                      see assets.md
├── styles/
│   └── index.css                global stylesheet (Tailwind + @font-face)
└── main.jsx                     React entry point
```

## Dependency rules

Imports flow in one direction:

```text
app  →  features  →  layout  →  shared
```

- `shared/` must not import from `app/`, `features/`, or `layout/`.
- `layout/` must not import from `app/` or `features/`.
- `features/` must not import from `app/`.
- Screens may reuse another feature only through that feature's **public entry**
  (`features/<name>/index.js`), never by reaching into its internal files.

Current cross-feature edges (all via public entries):

| From | To | Why |
| --- | --- | --- |
| `profile` | `users` | `PageHead` |

## Public entries

Each feature exposes a small `index.js` barrel of re-exports only:

- `auth` → `Login`, `CreateAccount`, `VerifyEmail`, `ChangePassword`,
  `PasswordChanged`, `ForgotPassword`
- `dashboard` → `DashboardHome`
- `users` → `AllUsers`, `PageHead`, `VerificationRequests`
- `profile` → `AdminProfile`, `DeactivatedModal`, `WelcomeModal`
- `not-found` → `Page1`–`Page4`
- `layout` → `AuthLayout`, `DashboardLayout`

`AuthFlowContext` is intentionally imported directly from
`features/auth/context/AuthFlowContext` so the `auth` entry stays component-only.

## Routing

`AppRoutes` renders `RouteTree` inside a `BrowserRouter` (or directly when a
router already exists). `RouteTree` owns the `AuthFlowContext` provider and maps
every path to a page. Dashboard paths render `DashboardPage`, which resolves
`?theme=` and `?modal=` and passes `theme`, `onNavigate`, `modal`, and
`onCloseModal` to the selected page. Auth pages assume router context; there is
no per-page `MemoryRouter` fallback.

## Validation performed

After the restructure:

- `npm run lint` — 0 errors
- `npm run build` — succeeds
- All 17 routes return HTTP 200 and render content with 0 console errors
- 0 circular dependencies, 0 feature-boundary violations
- Application logic, UI, routes, auth state, mock data and responsive behavior
  unchanged; only file locations and imports moved

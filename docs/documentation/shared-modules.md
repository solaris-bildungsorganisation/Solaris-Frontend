# Shared modules

`src/shared/` holds code that is not tied to a single product area. It is
imported by `app/`, `features/`, and `layout/` but never imports back from them.

Every folder is one component per file plus an `index.js` barrel. Consumers
import from the barrel, never from the individual files.

## Components

| Module | Contents |
| --- | --- |
| `components/icons/` | `Icon` and `BrandGlyph` — inline SVG set, one `.svg` per icon in `assets/icons/set/`, loaded via `?raw` |
| `components/art/` | `Avatar`, `AvatarLetter`, `SpaceBanner`, `HqMap`, `DeactivatedIllustration`, `WelcomeIllustration` |
| `components/charts/` | `EnrollmentChart`, `RegistrationChart`, `ParticipationDonut`, `PerformanceBubbles` |
| `components/ui/` | Table and status UI (see below) |

```js
import { Icon, BrandGlyph } from '.../shared/components/icons';
import { Avatar, SpaceBanner } from '.../shared/components/art';
import { EnrollmentChart } from '.../shared/components/charts';
```

### Icons (`shared/components/icons/`)

| File | Export | Notes |
| --- | --- | --- |
| `Icon.jsx` | `Icon` | Renders an inline `<svg>` from the raw source in `utils/iconSources.js`; keeps `currentColor`, `size`, `strokeWidth` |
| `BrandGlyph.jsx` | `BrandGlyph` | Brand marks (google, facebook, apple, linkedin, x, instagram, …) |
| `index.js` | — | Re-exports both |

### Art (`shared/components/art/`)

| File | Export |
| --- | --- |
| `Avatar.jsx` | `Avatar` |
| `AvatarLetter.jsx` | `AvatarLetter` |
| `SpaceBanner.jsx` | `SpaceBanner` |
| `HqMap.jsx` | `HqMap` |
| `DeactivatedIllustration.jsx` | `DeactivatedIllustration` |
| `WelcomeIllustration.jsx` | `WelcomeIllustration` |

### Charts (`shared/components/charts/`)

| File | Export |
| --- | --- |
| `EnrollmentChart.jsx` | `EnrollmentChart` |
| `RegistrationChart.jsx` | `RegistrationChart` |
| `ParticipationDonut.jsx` | `ParticipationDonut` |
| `PerformanceBubbles.jsx` | `PerformanceBubbles` |

Charts share the geometry helpers in `shared/utils/rng.js` and
`shared/utils/smoothPath.js`.

## UI components (`shared/components/ui/`)

The former single `ui.jsx` was split into one component per file. Consumers
still import from the barrel `shared/components/ui`:

```js
import { Badge, Checkbox, Pagination, PerPage, RowMenu, SortHead } from '.../shared/components/ui';
```

| File | Export | Notes |
| --- | --- | --- |
| `Badge.jsx` | `Badge` | Owns `TONES`, `STATUS_TONE`, `DOT` |
| `Flag.jsx` | `Flag` | Uses `useId` and `FLAG_COLORS` from `shared/data` |
| `Checkbox.jsx` | `Checkbox` | Uses `Icon` |
| `SortHead.jsx` | `SortHead` | Sortable table header |
| `Toggle.jsx` | `Toggle` | On/off switch |
| `RowMenu.jsx` | `RowMenu` | Uses `Icon`, `MENU_BOX`, `Toggle` |
| `Pagination.jsx` | `Pagination` | Uses `Icon` |
| `PerPage.jsx` | `PerPage` | Uses `Icon` |
| `index.js` | — | Re-exports every component above |

Adding a new UI primitive: create `ui/<Name>.jsx` exporting a named component,
then add a line to `ui/index.js`.

## Constants

| File | Contents |
| --- | --- |
| `constants/paths.js` | Route path constants (`PATHS`) |
| `constants/styles.js` | Shared class-name strings (`MENU_BOX`, buttons, table cell, `SIDEBAR_THEMES`, `DEFAULT_SIDEBAR_THEME`) |

Feature-specific fixed content lives in each feature's `constants.js` (e.g.
`features/auth/constants.js`, `features/users/constants.js`), not here.

## Data

Static mock data mirroring the Figma frames is split by topic. Import from the
barrel `shared/data`, which re-exports every module:

```js
import { USERS, USER_ACTIONS, PARTICIPATION, FLAG_COLORS } from '.../shared/data';
```

| File | Contents |
| --- | --- |
| `navigation.js` | `NAV_SECTIONS` sidebar tree |
| `dashboard.js` | `QUICK_ACTIONS`, `REMINDERS`, `SCHEDULE`, `STATS`, `CALENDAR_ROWS` |
| `users.js` | `USERS`, `USER_ACTIONS`, `VERIFICATION_ROWS`, `VERIFICATION_STATS`, `REQUEST_ACTIONS`, `FLAG_COLORS`, countries |
| `profile.js` | `PARTICIPATION`, `PROGRAM_TAGS` |
| `avatars.js` | Avatar artwork sources |
| `charts.js` | Chart series |
| `index.js` | `export * from` every module above |

## Hooks

`hooks/useDismiss.js` — the hook is named after its function, `useDismiss`.

```js
import { useDismiss } from '.../shared/hooks/useDismiss';

useDismiss(open, close);
```

It closes a popover on **Escape** or on a **click outside**. Each popover
(trigger + panel) must be wrapped in an element with a `data-popover` attribute.

The OTP and modal-escape hooks are feature-scoped:
`features/auth/hooks/useOtpInput.js` and `features/profile/hooks/useEscape.js`.

## Utils

| File | Contents |
| --- | --- |
| `utils/rng.js` | Seeded pseudo-random helper for deterministic chart jitter |
| `utils/smoothPath.js` | Builds a smooth SVG path through points |
| `utils/iconSources.js` | Raw SVG sources for `Icon` / `BrandGlyph` |

# Assets

All static assets live under `src/assets/`, grouped by kind. Fonts keep their
own folder; everything else is either an **icon** or an **image**.

```text
src/assets/
├── icons/
│   ├── *.svg   small UI marks and step icons (static assets)
│   └── set/    one SVG per inline icon/nav glyph (imported with ?raw)
├── images/     illustrations, backgrounds, logos, photos
└── fonts/      web fonts (referenced by @font-face)
```

## icons/

Small, icon-sized SVGs used as static assets:

| File | Used by |
| --- | --- |
| `mail.svg` | CreateAccount (name field icon) |
| `mail (1).svg` | Login, CreateAccount, ForgotPassword (email field icon) |
| `Frame 1059.svg` | AuthLayout (empowerment step) |
| `Frame 1063.svg` | AuthLayout (learning step) |
| `Frame 1064.svg` | AuthLayout (development step) |
| `react.svg`, `vite.svg` | unused (Vite template defaults, kept for reference) |

### icons/set/ — inline icon set

The dashboard icons used to be defined inline in a single module. Those
definitions now live as one `.svg` per icon in `icons/set/`:

| Pattern | Export | Example |
| --- | --- | --- |
| `<name>.svg` | `Icon` | `grid.svg`, `users.svg`, `mail.svg`, `check.svg` |
| `brand-<name>.svg` | `BrandGlyph` | `brand-google.svg`, `brand-instagram.svg` |

`shared/utils/iconSources.js` imports each file with Vite's `?raw` suffix, and
the `Icon` / `BrandGlyph` components inline the markup, so `currentColor`,
`size`, and `strokeWidth` behave exactly as before. The files are also valid
standalone SVGs (24×24 viewBox).

## images/

Larger illustrations, backgrounds, logos, and photos:

| File | Used by |
| --- | --- |
| `Background Image.svg` | AuthLayout background |
| `Frame 33.svg` | AuthLayout Solaris logo |
| `Elements.svg` | PasswordChanged success illustration |
| `image.svg` | VerifyEmail illustration |
| `image (1).svg` | ForgotPassword / ChangePassword shield-key illustration |
| `hero.png` | currently unused (kept as source artwork) |
| `logo-dark.png`, `logo-navy.png`, `logo-light.png` | DashboardLayout / AdminProfile brand marks |

## fonts/

`@font-face` sources (Changa, Inter, Switzer) referenced from
`src/styles/index.css` and `src/layout/dashboard.css`.

## Conventions

- Import assets with ES imports so Vite hashes and bundles them:
  ```js
  import logoLight from '../../../assets/images/logo-light.png';
  import emailIcon from '../../../assets/icons/mail (1).svg';
  ```
- Reference fonts from CSS with a relative `url(...)`.
- Inline icon SVGs (in `icons/set/`) are imported with `?raw`; the Vite build and
  the screenshot esbuild script both understand this suffix.
- Add new files to the folder that matches their role: small UI glyph → `icons/`,
  illustration/background/logo/photo → `images/`, font → `fonts/`.

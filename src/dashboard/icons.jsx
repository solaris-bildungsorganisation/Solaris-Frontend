
/**
 * Lightweight inline icon set (24x24 outline icons, stroke = currentColor).
 * Kept dependency-free so the dashboard does not need an icon package.
 */
const PATHS = {
  grid: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.4" />
      <path d="M2.8 20c0-3.4 2.7-5.8 6.2-5.8s6.2 2.4 6.2 5.8" />
      <path d="M15.6 4.9a3.3 3.3 0 0 1 0 6.2" />
      <path d="M18 14.6c2 .7 3.3 2.6 3.3 5.4" />
    </>
  ),
  shieldUser: (
    <>
      <path d="M12 2.8 4.6 5.4v6.2c0 4.5 3 7.7 7.4 9.6 4.4-1.9 7.4-5.1 7.4-9.6V5.4L12 2.8Z" />
      <circle cx="12" cy="10.2" r="2.6" />
      <path d="M7.9 16.6c.8-1.9 2.3-2.9 4.1-2.9s3.3 1 4.1 2.9" />
    </>
  ),
  idCard: (
    <>
      <rect x="2.8" y="4.8" width="18.4" height="14.4" rx="3" />
      <circle cx="8.6" cy="10.4" r="2" />
      <path d="M5.4 16c.5-1.5 1.7-2.2 3.2-2.2s2.7.7 3.2 2.2" />
      <path d="M14.6 9.8h3.6M14.6 13.4h3.6" />
    </>
  ),
  cap: (
    <>
      <path d="M12 4 2.4 9l9.6 5L21.6 9 12 4Z" />
      <path d="M6.2 11.6v4.2c0 .6 2.6 2.6 5.8 2.6s5.8-2 5.8-2.6v-4.2" />
      <path d="M21.6 9v5.4" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.4C10.4 5 8 4.4 4.4 4.6v13.8c3.6-.2 6 .4 7.6 1.8 1.6-1.4 4-2 7.6-1.8V4.6C16 4.4 13.6 5 12 6.4Z" />
      <path d="M12 6.4v13.8" />
      <path d="M6.6 8.4h2.4M6.6 11.2h2.4" />
    </>
  ),
  listCheck: (
    <>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="4.4" />
      <path d="m7 9 1.2 1.2L10.4 8" />
      <path d="M13 9h4" />
      <path d="m7 15 1.2 1.2 2.2-2.2" />
      <path d="M13 15h4" />
    </>
  ),
  clipCheck: (
    <>
      <rect x="4.6" y="4.8" width="14.8" height="16" rx="3.4" />
      <path d="M9 4.8V3.6h6v1.2" />
      <path d="m9 13.2 2.2 2.2 4-4.2" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9.2" r="5.6" />
      <circle cx="12" cy="9.2" r="2.4" />
      <path d="m8.6 14 -1.8 7 5.2-2.6 5.2 2.6-1.8-7" />
    </>
  ),
  contentReview: (
    <>
      <path d="M6.2 4.2h8.6a3 3 0 0 1 3 3v10.2a3 3 0 0 1-3 3H6.2a2 2 0 0 1-2-2V6.2a2 2 0 0 1 2-2Z" />
      <path d="M8.4 9h5.2M8.4 12.2h5.2M8.4 15.4h3" />
    </>
  ),
  mentor: (
    <>
      <circle cx="12" cy="6.4" r="2.6" />
      <circle cx="5.6" cy="16.6" r="2.6" />
      <circle cx="18.4" cy="16.6" r="2.6" />
      <circle cx="12" cy="12.6" r="1.4" />
      <path d="M8.2 16.6h7.6M7 14.2l3.6-5M17 14.2l-3.6-5" />
    </>
  ),
  rocket: (
    <>
      <path d="M14.2 4.2c2.6-.7 4.8-.8 5.6-.8.1 1-.1 3.1-.8 5.6l-5.6 5.6-4.4-4.4 5.2-6Z" />
      <path d="M9.2 10.4 6 10.8l-2 2.6 3.8.4M13.6 14.8l-.4 3.2-2.6 2-.4-3.8" />
      <circle cx="15.2" cy="8.8" r="1.2" />
      <path d="M5.4 18.6c-.9.9-1.2 2-1.2 2s1.1-.3 2-1.2" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7.4" width="18" height="12.6" rx="3" />
      <path d="M8.6 7.4V6a2 2 0 0 1 2-2h2.8a2 2 0 0 1 2 2v1.4" />
      <path d="M3.4 13h17.2" />
      <path d="M10.6 13v1.6h2.8V13" />
    </>
  ),
  handHeart: (
    <>
      <path d="M2.8 14.6 6 13l3.4 1.6h3.2c1 0 1.7.7 1.7 1.5s-.7 1.4-1.7 1.4H9.8" />
      <path d="m14.4 16.4 5.4-2.6c.9-.4 1.8.5 1.3 1.4l-3 4.2-5.4 1.4-6-1.8" />
      <path d="M13.2 10.6c-2.4-1.6-3.6-3-3.6-4.4a2.1 2.1 0 0 1 3.6-1.4 2.1 2.1 0 0 1 3.6 1.4c0 1.4-1.2 2.8-3.6 4.4Z" />
    </>
  ),
  chartLine: (
    <>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="3.4" />
      <path d="m7 15.4 3.2-3.4 2.4 2.2L17 8.6" />
      <path d="M14.4 8.4H17.2V11.2" />
    </>
  ),
  chat: (
    <>
      <path d="M4.2 5.4h15.6a1.6 1.6 0 0 1 1.6 1.6v8.4a1.6 1.6 0 0 1-1.6 1.6H11l-4.6 3.4v-3.4H4.2a1.6 1.6 0 0 1-1.6-1.6V7a1.6 1.6 0 0 1 1.6-1.6Z" />
      <circle cx="8" cy="11.2" r=".6" fill="currentColor" />
      <circle cx="12" cy="11.2" r=".6" fill="currentColor" />
      <circle cx="16" cy="11.2" r=".6" fill="currentColor" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.4 9.4a2.7 2.7 0 0 1 5.2.9c0 1.8-2.6 2.3-2.6 3.9" />
      <circle cx="12" cy="17.2" r=".7" fill="currentColor" />
    </>
  ),
  mapPin: (
    <>
      <path d="M12 21s6.6-5.4 6.6-11A6.6 6.6 0 0 0 5.4 10c0 5.6 6.6 11 6.6 11Z" />
      <circle cx="12" cy="10" r="2.4" />
      <path d="m2.8 4.4 2 2M5 4.4l-2 2" />
    </>
  ),
  activity: (
    <>
      <rect x="3" y="4.4" width="18" height="15.2" rx="3.6" />
      <path d="M5.6 12.4h3l1.6-3.6 3 7 1.8-3.4h3.4" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.8 13.4 5a7.5 7.5 0 0 1 2 .8l2.4-.8 2 3.4-1.8 1.8c.2.7.2 1.5 0 2.2l1.8 1.8-2 3.4-2.4-.8a7.5 7.5 0 0 1-2 .8L12 21.2 10.6 19a7.5 7.5 0 0 1-2-.8l-2.4.8-2-3.4 1.8-1.8a7 7 0 0 1 0-2.2L4.2 9.8l2-3.4 2.4.8a7.5 7.5 0 0 1 2-.8L12 2.8Z" />
    </>
  ),
  chevronRight: <path d="m9 5.6 6.4 6.4L9 18.4" />,
  chevronLeft: <path d="m15 5.6-6.4 6.4 6.4 6.4" />,
  chevronDown: <path d="m5.6 9 6.4 6.4L18.4 9" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.6" />
      <path d="m16 16 4.6 4.6" />
    </>
  ),
  bell: (
    <>
      <path d="M6 16.6V11a6 6 0 1 1 12 0v5.6l1.6 2H4.4l1.6-2Z" />
      <path d="M10 21a2.2 2.2 0 0 0 4 0" />
    </>
  ),
  userEdit: (
    <>
      <circle cx="9.4" cy="7.6" r="3.6" />
      <path d="M3 20c0-3.6 2.8-6.2 6.4-6.2 1 0 1.8.2 2.6.5" />
      <path d="m14 19.8.4-2.6 5.2-5.2a1.5 1.5 0 0 1 2.1 2.1l-5.2 5.2-2.5.5Z" />
    </>
  ),
  courseDoc: (
    <>
      <rect x="4.2" y="3.6" width="15.6" height="16.8" rx="3.4" />
      <path d="M8.4 9h7.2M8.4 12.2h7.2M8.4 15.4h4" />
    </>
  ),
  folderPlus: (
    <>
      <path d="M3.6 8.2V6a2 2 0 0 1 2-2h3.6l2 2.4h7.2a2 2 0 0 1 2 2v9.4a2.4 2.4 0 0 1-2.4 2.4H6a2.4 2.4 0 0 1-2.4-2.4V8.2Z" />
      <path d="M12 11.2v5.2M9.4 13.8h5.2" />
    </>
  ),
  partnerCard: (
    <>
      <rect x="3" y="4.4" width="18" height="15.2" rx="3.4" />
      <circle cx="8.4" cy="10.4" r="2.1" />
      <path d="M5 16.4c.5-1.6 1.7-2.3 3.4-2.3s2.9.7 3.4 2.3" />
      <path d="M14.6 9.6h3.6M14.6 13.2h3.6" />
    </>
  ),
  opportunity: (
    <>
      <rect x="3" y="7.6" width="18" height="12.4" rx="3.2" />
      <path d="M8.6 7.6V6.4a2 2 0 0 1 2-2h2.8a2 2 0 0 1 2 2v1.2" />
      <path d="M3.4 13.2h17.2" />
      <rect x="10.4" y="11.6" width="3.2" height="3" rx=".8" />
    </>
  ),
  usersGroup: (
    <>
      <circle cx="12" cy="6" r="2.4" />
      <circle cx="5.6" cy="14.4" r="2.4" />
      <circle cx="18.4" cy="14.4" r="2.4" />
      <path d="M9.6 19.6c.4-1.4 1.3-2.2 2.4-2.2s2 .8 2.4 2.2" />
      <path d="M3.2 19.6c.3-1.4 1.2-2.1 2.4-2.1M20.8 19.6c-.3-1.4-1.2-2.1-2.4-2.1M9 10.6c.8.6 1.8.8 3 .8s2.2-.2 3-.8" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.4" width="18" height="13.2" rx="3" />
      <path d="m4.4 8 7.6 5.6L19.6 8" />
    </>
  ),
  kebab: (
    <>
      <circle cx="12" cy="5.4" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="12" cy="18.6" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  editSquare: (
    <>
      <path d="M11 4.6H7a3 3 0 0 0-3 3V17a3 3 0 0 0 3 3h9.4a3 3 0 0 0 3-3v-4" />
      <path d="m9.4 14.6.5-3 7.4-7.4a1.7 1.7 0 0 1 2.4 2.4l-7.4 7.4-2.9.6Z" />
    </>
  ),
  copy: (
    <>
      <rect x="8.4" y="8.4" width="11.6" height="11.6" rx="2.4" />
      <path d="M15.6 8.4V6.6a2.4 2.4 0 0 0-2.4-2.4H6.6a2.4 2.4 0 0 0-2.4 2.4v6.6a2.4 2.4 0 0 0 2.4 2.4h1.8" />
    </>
  ),
  eye: (
    <>
      <path d="M2.4 12S5.8 5.6 12 5.6 21.6 12 21.6 12 18.2 18.4 12 18.4 2.4 12 2.4 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  history: (
    <>
      <path d="M3.6 12a8.4 8.4 0 1 0 2.5-6" />
      <path d="M3.4 4.6v4.2h4.2" />
      <path d="M12 7.6V12l3 1.8" />
    </>
  ),
  shieldCheck: (
    <>
      <path d="M12 2.8 4.6 5.4v6.2c0 4.5 3 7.7 7.4 9.6 4.4-1.9 7.4-5.1 7.4-9.6V5.4L12 2.8Z" />
      <path d="m8.6 12 2.4 2.4 4.4-4.6" />
    </>
  ),
  shield: <path d="M12 2.8 4.6 5.4v6.2c0 4.5 3 7.7 7.4 9.6 4.4-1.9 7.4-5.1 7.4-9.6V5.4L12 2.8Z" />,
  userMinus: (
    <>
      <circle cx="9.4" cy="8" r="3.6" />
      <path d="M2.6 20.4c0-3.8 3-6.4 6.8-6.4 1.2 0 2.3.3 3.3.7" />
      <path d="M16 17.4h6" />
    </>
  ),
  userDeactivate: (
    <>
      <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4" />
      <circle cx="12" cy="10" r="2.6" />
      <path d="M7.4 17c.8-2 2.4-3 4.6-3" />
      <path d="m15 15 3.4 3.4M18.4 15 15 18.4" />
    </>
  ),
  userCheck: (
    <>
      <circle cx="9.4" cy="8" r="3.6" />
      <path d="M2.6 20.4c0-3.8 3-6.4 6.8-6.4 1.1 0 2.1.2 3 .6" />
      <path d="m15.6 17.6 2 2 3.8-4" />
    </>
  ),
  userCog: (
    <>
      <circle cx="9.4" cy="8" r="3.6" />
      <path d="M2.6 20.4c0-3.8 3-6.4 6.8-6.4 1 0 1.8.2 2.6.4" />
      <circle cx="18" cy="17.4" r="2" />
      <path d="M18 13.8v1.2M18 19.8V21M14.6 17.4h1.2M20.2 17.4h1.2" />
    </>
  ),
  userSearch: (
    <>
      <circle cx="9.4" cy="8" r="3.6" />
      <path d="M2.6 20.4c0-3.8 3-6.4 6.8-6.4 1.2 0 2.2.2 3.2.6" />
      <circle cx="17.2" cy="17" r="2.6" />
      <path d="m19.2 19 2 2" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  filter: (
    <>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v10.4M7.8 10.6 12 14.8l4.2-4.2" />
      <path d="M4.4 15.6v1.2a2.6 2.6 0 0 0 2.6 2.6h10a2.6 2.6 0 0 0 2.6-2.6v-1.2" />
    </>
  ),
  exportBox: (
    <>
      <rect x="3.4" y="4" width="17.2" height="12.6" rx="2.6" />
      <path d="M8.6 20.4h6.8M12 16.6v3.8" />
      <path d="M12 7.2v5.6M9.6 9.6 12 7.2l2.4 2.4" />
    </>
  ),
  check: <path d="m5 12.6 4.6 4.6L19 7.4" />,
  arrowLeft: <path d="M20 12H4.4M10 6.4 4.4 12l5.6 5.6" />,
  arrowRight: <path d="M4 12h15.6M14 6.4l5.6 5.6-5.6 5.6" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.4 12h17.2M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z" />
    </>
  ),
  link: (
    <>
      <path d="M10 14a4.2 4.2 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1 1" />
      <path d="M14 10a4.2 4.2 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1-1" />
    </>
  ),
  instagramIcon: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.6" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="16.8" cy="7.2" r=".7" fill="currentColor" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="5.6" width="18" height="12.8" rx="3.6" />
      <path d="m10.4 9.4 4.4 2.6-4.4 2.6V9.4Z" />
    </>
  ),
  phone: (
    <path d="M5.4 3.8h3l1.6 4-2 1.4a11 11 0 0 0 5.8 5.8l1.4-2 4 1.6v3a2.2 2.2 0 0 1-2.4 2.2A15.8 15.8 0 0 1 3.2 6.2 2.2 2.2 0 0 1 5.4 3.8Z" />
  ),
  building: (
    <>
      <rect x="4.4" y="3.6" width="15.2" height="16.8" rx="2.6" />
      <path d="M8.6 8h2M13.4 8h2M8.6 12h2M13.4 12h2M10 20.4v-4h4v4" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  logout: (
    <>
      <path d="M9.4 4.4H6.6a2.4 2.4 0 0 0-2.4 2.4v10.4a2.4 2.4 0 0 0 2.4 2.4h2.8" />
      <path d="M14 7.6 18.4 12 14 16.4M18.4 12H9" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.4" r="3.8" />
      <path d="M4.4 20.2c0-4 3.4-6.4 7.6-6.4s7.6 2.4 7.6 6.4" />
    </>
  ),
  account: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.8 13.4 5a7.5 7.5 0 0 1 2 .8l2.4-.8 2 3.4-1.8 1.8c.2.7.2 1.5 0 2.2l1.8 1.8-2 3.4-2.4-.8a7.5 7.5 0 0 1-2 .8L12 21.2 10.6 19a7.5 7.5 0 0 1-2-.8l-2.4.8-2-3.4 1.8-1.8a7 7 0 0 1 0-2.2L4.2 9.8l2-3.4 2.4.8a7.5 7.5 0 0 1 2-.8L12 2.8Z" />
    </>
  ),
  building2: (
    <>
      <path d="M4 20V6.4L12 3l8 3.4V20" />
      <path d="M3 20h18M8.4 9h2M13.6 9h2M8.4 13h2M13.6 13h2" />
    </>
  ),
};

/**
 * <Icon name="grid" size={20} />
 */
export function Icon({ name, size = 20, strokeWidth = 1.6, className = '', style }) {
  const body = PATHS[name];
  if (!body) return null;
  return (
    <svg
      className={`sd-icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
    >
      {body}
    </svg>
  );
}

/** Brand glyphs used in the profile "Sign-in with" / "Social Profiles" rows. */
export function BrandGlyph({ name, size = 16 }) {
  switch (name) {
    case 'google':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.4-4.7 3.4-8Z" />
          <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.2 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23Z" />
          <path fill="#FBBC05" d="M5.7 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.6-2.8Z" />
          <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.3 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.6 2.8C6.6 7.4 9.1 5.4 12 5.4Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#1877F2" />
          <path fill="#fff" d="M13.4 21v-7h2.4l.4-2.9h-2.8V9.3c0-.8.3-1.4 1.4-1.4h1.5V5.3c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8v2.9h2.4v7h3Z" />
        </svg>
      );
    case 'apple':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#111" d="M16.4 12.7c0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8s-1.7-.8-2.8-.7a4.2 4.2 0 0 0-3.5 2.1c-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.700.7 2.800.7c1.200 0 1.900-1 2.600-2.100.8-1.200 1.200-2.300 1.200-2.400-.1 0-2.300-.9-2.300-3.400ZM14.300 6.300c.6-.7 1-1.700.9-2.700-.9 0-1.900.6-2.500 1.300-.5.600-1 1.600-.9 2.600 1 .1 1.900-.5 2.500-1.200Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#0A66C2" />
          <path fill="#fff" d="M7.2 9.6h2.3V17H7.2V9.6Zm1.1-3.600a1.300 1.300 0 1 1 0 2.600 1.300 1.300 0 0 1 0-2.600ZM11 9.600h2.200v1c.3-.6 1.100-1.200 2.200-1.200 2.300 0 2.700 1.500 2.700 3.500V17h-2.300v-3.600c0-.9 0-2-1.200-2s-1.400.9-1.400 1.900V17H11V9.600Z" />
        </svg>
      );
    case 'x':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#111" d="M17.700 3h3.100l-6.800 7.700L22 21h-6.200l-4.900-6.300L5.300 21H2.200l7.300-8.200L1.900 3h6.400l4.400 5.800L17.700 3Zm-1.100 16.200h1.700L7.300 4.700H5.400l11.200 14.500Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <linearGradient id="igGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#FEDA75" />
              <stop offset=".4" stopColor="#FA7E1E" />
              <stop offset=".7" stopColor="#D62976" />
              <stop offset="1" stopColor="#4F5BD5" />
            </linearGradient>
          </defs>
          <rect x="2.400" y="2.400" width="19.200" height="19.200" rx="5.600" fill="url(#igGrad)" />
          <rect x="6.800" y="6.800" width="10.400" height="10.400" rx="3.200" fill="none" stroke="#fff" strokeWidth="1.600" />
          <circle cx="12" cy="12" r="2.400" fill="none" stroke="#fff" strokeWidth="1.600" />
          <circle cx="16" cy="8" r=".8" fill="#fff" />
        </svg>
      );
    default:
      return null;
  }
}

export default Icon;

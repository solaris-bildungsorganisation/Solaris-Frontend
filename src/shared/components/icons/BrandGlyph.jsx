import { BRAND_SOURCES } from '../../utils/iconSources';

/** Brand glyphs used in the profile "Sign-in with" / "Social Profiles" rows. */
export function BrandGlyph({ name, size = 16 }) {
  const body = BRAND_SOURCES[name];
  if (!body) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}

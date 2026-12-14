import { ICON_SOURCES } from '../../utils/iconSources';

/**
 * Lightweight 24x24 outline icon. Stroke follows `currentColor`.
 *
 * <Icon name="grid" size={20} />
 */
export function Icon({ name, size = 20, strokeWidth = 1.6, className = '', style }) {
  const body = ICON_SOURCES[name];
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
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}

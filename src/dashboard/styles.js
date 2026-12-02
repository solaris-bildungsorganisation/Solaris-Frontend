/**
 * Shared class-name constants for the dashboard screens.
 * Kept out of the component files so those only export components (Fast Refresh).
 */

/** Floating panel used by every dropdown / popover menu. */
export const MENU_BOX =
  'absolute z-30 rounded-[8px] border border-[#eef0f3] bg-white shadow-[0_10px_30px_rgba(20,30,50,.16)]';

/** Shared button styles. */
export const BTN = {
  outline:
    'inline-flex h-[34px] items-center gap-2 rounded-[4px] border border-[#d0d5dd] bg-white px-4 text-[13px] text-[#3b4a63]',
  navy: 'inline-flex h-[34px] items-center gap-2 rounded-[4px] bg-[linear-gradient(100deg,#1b2b46_0%,#3c5a7c_55%,#1b2b46_100%)] px-4 text-[13px] font-medium text-white',
};

/** Table cell. */
export const TD = 'h-[66px] border-t border-[#eef0f3] px-4 text-[13px] text-[#374151]';

/**
 * Sidebar themes (Figma: "Admin with different colors of sidebar")
 *  dark  – near black + gold   |  navy – deep blue + gold  |  light – white + navy
 */
export const SIDEBAR_THEMES = ['dark', 'navy', 'light'];
export const DEFAULT_SIDEBAR_THEME = 'dark';

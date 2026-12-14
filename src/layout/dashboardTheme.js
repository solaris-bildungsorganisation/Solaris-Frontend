import logoDark from '../assets/images/logo-dark.png';
import logoNavy from '../assets/images/logo-navy.png';
import logoLight from '../assets/images/logo-light.png';

export const GOLD_PILL =
  'bg-[linear-gradient(100deg,#a98a45_0%,#d4bb76_48%,#b3934a_100%)] text-white font-semibold shadow-[0_6px_18px_rgba(170,140,70,.25)]';
export const NAVY_PILL = 'bg-[linear-gradient(100deg,#1b2b46_0%,#3c5a7c_55%,#1b2b46_100%)] text-white font-semibold';

/** Per-theme class strings and logo for the dashboard sidebar. */
export const THEME = {
  dark: {
    aside: 'bg-[#0f090c] shadow-[inset_0_0_0_1px_rgba(120,45,85,.4)]',
    heading: 'text-[#6f5b2e]',
    text: 'text-white/80',
    chev: 'text-white/45',
    pill: GOLD_PILL,
    dashActive: GOLD_PILL,
    sub: 'text-white/55',
    subActive: 'bg-[#2a1b1f] text-white font-semibold',
    logo: logoDark,
    rule: 'bg-white/[.06]',
    helpBox: 'bg-[#150b10] border-[#3a1e2c]/70',
    helpText: 'text-white/55',
    helpTitle: 'text-white',
    helpBtn: 'bg-[linear-gradient(115deg,#a78844_0%,#d8c07a_50%,#ad8e47_100%)]',
    badge: 'text-[#c9a64f] border-[#c9a64f]',
  },
  navy: {
    aside: 'bg-[linear-gradient(180deg,#192b42_0%,#123154_45%,#123156_58%,#18293f_100%)]',
    heading: 'text-[#8b7547]',
    text: 'text-white/85',
    chev: 'text-white/50',
    pill: GOLD_PILL,
    dashActive: GOLD_PILL,
    sub: 'text-white/60',
    subActive: 'bg-[#10233a] text-white font-semibold',
    logo: logoNavy,
    rule: 'bg-white/[.08]',
    helpBox: 'bg-[#112238] border-[#2b4663]',
    helpText: 'text-white/60',
    helpTitle: 'text-white',
    helpBtn: 'bg-[linear-gradient(115deg,#a78844_0%,#d8c07a_50%,#ad8e47_100%)]',
    badge: 'text-[#c9a64f] border-[#c9a64f]',
  },
  light: {
    aside: 'bg-white border-r border-[#e6eaee]',
    heading: 'text-[#a8996b]',
    text: 'text-[#3b4a5e]',
    chev: 'text-[#8a94a3]',
    pill: NAVY_PILL,
    dashActive: NAVY_PILL,
    sub: 'text-[#6b7686]',
    subActive: 'bg-[#e8edf3] text-[#1b2b46] font-semibold',
    logo: logoLight,
    rule: 'bg-[#e6eaee]',
    helpBox: 'bg-[#e9edf1] border-[#dde3ea]',
    helpText: 'text-[#5b6677]',
    helpTitle: 'text-[#1b2b46]',
    helpBtn: 'bg-[#1b2b46]',
    badge: 'text-[#1b2b46] border-[#1b2b46]',
  },
};

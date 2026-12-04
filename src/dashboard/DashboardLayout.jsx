import React, { useCallback, useState } from 'react';
import { Icon } from './icons';
import { Avatar } from './art';
import { NAV_SECTIONS } from './data';
import { useDismiss } from './hooks';
import { MENU_BOX } from './styles';
import PATHS from '../routes/paths';
import logoDark from './logo-dark.png';
import logoNavy from './logo-navy.png';
import logoLight from './logo-light.png';
import './dashboard.css';

const GOLD_PILL =
  'bg-[linear-gradient(100deg,#a98a45_0%,#d4bb76_48%,#b3934a_100%)] text-white font-semibold shadow-[0_6px_18px_rgba(170,140,70,.25)]';
const NAVY_PILL = 'bg-[linear-gradient(100deg,#1b2b46_0%,#3c5a7c_55%,#1b2b46_100%)] text-white font-semibold';

const THEME = {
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

function NavItem({ item, activeId, theme, onNavigate }) {
  const t = THEME[theme];
  const kids = item.children;
  const childActive = kids?.some((c) => c.id === activeId);
  const active = activeId === item.id;
  const isDash = item.id === 'dashboard';
  const highlighted = active || childActive;
  const target = item.path ?? kids?.[0]?.path;
  let state = t.text;
  if (isDash) state = active ? t.dashActive : `${t.text} font-semibold`;
  else if (highlighted) state = t.pill;
  return (
    <li className="px-4">
      <button
        type="button"
        onClick={() => target && onNavigate?.(target)}
        aria-current={active ? 'page' : undefined}
        aria-expanded={kids ? Boolean(childActive) : undefined}
        className={`flex h-[56px] w-full items-center gap-[14px] rounded-[10px] px-7 text-left text-[15px] ${state}`}
      >
        <Icon name={item.icon} size={21} strokeWidth={1.5} />
        <span className="flex-1">{item.label}</span>
        {!isDash && (
          <Icon
            name={childActive ? 'chevronDown' : 'chevronRight'}
            size={15}
            strokeWidth={1.8}
            className={highlighted ? 'text-white' : t.chev}
          />
        )}
      </button>
      {kids && childActive && (
        <ul className="mb-1 ml-[30px] mt-2 flex flex-col gap-1">
          {kids.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onNavigate?.(c.path)}
                aria-current={activeId === c.id ? 'page' : undefined}
                className={`h-[38px] w-[196px] rounded-md px-3 text-left text-[13px] ${
                  activeId === c.id ? t.subActive : t.sub
                }`}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function Sidebar({ theme = 'dark', activeId = 'dashboard', onNavigate }) {
  const t = THEME[theme];
  return (
    <aside className={`sticky top-0 flex h-screen w-[330px] shrink-0 flex-col overflow-hidden ${t.aside}`}>
      <div className="px-[34px] pt-4">
        <img src={t.logo} alt="Solaris Education" className="block h-[58px] w-[206px]" />
      </div>
      <div className={`mx-[34px] mt-[26px] h-px ${t.rule}`} />
      <nav className="mt-[36px] flex-1">
        {NAV_SECTIONS.map((s) => (
          <div key={s.id}>
            <p
              className={`flex h-[20px] items-center px-11 text-[13px] ${t.heading} ${
                s.tone === 'plain' ? 'font-medium' : 'font-semibold'
              }`}
            >
              {s.label}
            </p>
            <ul>
              {s.items.map((i) => (
                <NavItem key={i.id} item={i} activeId={activeId} theme={theme} onNavigate={onNavigate} />
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="relative mx-[45px] mb-[54px] mt-4 pt-[34px]">
        <span
          className={`absolute left-1/2 top-0 flex h-[68px] w-[68px] -translate-x-1/2 items-center justify-center rounded-full border-[5px] bg-black/30 ${t.badge}`}
        >
          <Icon name="help" size={34} strokeWidth={2} />
        </span>
        <div className={`flex flex-col items-center rounded-[10px] border px-5 pb-[26px] pt-12 text-center ${t.helpBox}`}>
          <strong className={`text-[16px] font-semibold ${t.helpTitle}`}>Help &amp; Support</strong>
          <span className={`mt-2 text-[14px] leading-[22px] ${t.helpText}`}>Have a problem?</span>
          <span className={`text-[14px] leading-[22px] ${t.helpText}`}>Send us a message</span>
          <button
            type="button"
            className={`mt-[26px] h-[48px] w-[200px] rounded-md text-[15px] font-semibold text-white shadow-[0_8px_18px_rgba(0,0,0,.35)] ${t.helpBtn}`}
          >
            Go to help center
          </button>
        </div>
      </div>
    </aside>
  );
}

const LANGUAGES = [
  { code: 'EN', label: 'English (EN)', short: 'English(EN)' },
  { code: 'GR', label: 'German (GR)', short: 'German(GR)' },
  { code: 'AR', label: '(AR) العربية', short: 'العربية(AR)', rtl: true },
];

export function LanguageMenu({ value = 'EN', onSelect }) {
  return (
    <div role="menu" className={`${MENU_BOX} right-3 top-[calc(100%+7px)] w-[170px] p-2`}>
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          role="menuitemradio"
          aria-checked={l.code === value}
          onClick={() => onSelect?.(l.code)}
          className={`flex h-[34px] w-full items-center justify-between rounded-md px-3 text-[13px] text-[#1f2937] hover:bg-[#f3f6f9] ${
            l.code === value ? 'bg-[#eef2f6] font-semibold' : ''
          }`}
        >
          <span style={l.rtl ? { fontFamily: "'Changa', sans-serif" } : undefined}>{l.label}</span>
          {l.code === value && (
            <span className="flex h-[14px] w-[14px] items-center justify-center rounded-full bg-[#206f6f] text-white">
              <Icon name="check" size={9} strokeWidth={3.2} />
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export function UserMenu({ onNavigate }) {
  const item = 'flex h-[38px] w-full items-center gap-3 px-2 text-left text-[12.5px] text-[#4b5563] hover:bg-[#f3f6f9]';
  return (
    <div role="menu" className={`${MENU_BOX} -right-1 top-[calc(100%+25px)] w-[246px] p-3`}>
      <div className="flex items-center gap-3 pb-3">
        <Avatar who="nick" size={36} />
        <div className="flex flex-col leading-tight">
          <strong className="text-[14px] font-semibold text-[#1f2937]">Nick McMilan</strong>
          <span className="text-[11px] text-[#6b7280]">nick.eng@gmail.com</span>
        </div>
      </div>
      <div className="-mx-3 h-px bg-[#eceff2]" />
      <button type="button" role="menuitem" className={item} onClick={() => onNavigate?.(PATHS.DASHBOARD_PROFILE)}>
        <Icon name="user" size={15} /> My Profile
      </button>
      <button type="button" role="menuitem" className={item}>
        <Icon name="account" size={15} /> <span className="flex-1">My Account</span>
        <Icon name="chevronRight" size={14} />
      </button>
      <div className="-mx-3 h-px bg-[#eceff2]" />
      <button
        type="button"
        role="menuitem"
        onClick={() => onNavigate?.(PATHS.LOGIN)}
        className="mt-3 h-[30px] w-full rounded-[5px] border border-[#cfd5dc] text-[12.5px] font-medium text-[#1f2937]"
      >
        Log out
      </button>
    </div>
  );
}

export function Topbar({ breadcrumb = ['Dashboard'], openMenu = null, onNavigate }) {
  const [menu, setMenu] = useState({
    lang: openMenu === 'lang' || openMenu === 'both',
    user: openMenu === 'user' || openMenu === 'both',
  });
  const [lang, setLang] = useState('EN');
  const anyOpen = menu.lang || menu.user;
  const closeAll = useCallback(() => setMenu({ lang: false, user: false }), []);
  useDismiss(anyOpen, closeAll);
  const toggle = (key) => setMenu((m) => ({ lang: false, user: false, [key]: !m[key] }));
  const current = LANGUAGES.find((l) => l.code === lang);

  return (
    <header className="relative z-20 flex h-[73px] shrink-0 items-center justify-between bg-white pl-10 pr-[35px]">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] text-[#5d7391]">
        {breadcrumb.map((c, i) => (
          <React.Fragment key={c}>
            {i > 0 && <Icon name="chevronRight" size={12} />}
            <span
              aria-current={i === breadcrumb.length - 1 ? 'page' : undefined}
              className={i === breadcrumb.length - 1 ? 'font-semibold text-[#345575]' : ''}
            >
              {c}
            </span>
          </React.Fragment>
        ))}
      </nav>
      <div className="flex items-center gap-[14px]">
        <button type="button" aria-label="Search" className="text-[#1f2937]">
          <Icon name="search" size={21} strokeWidth={1.6} />
        </button>
        <div className="relative" data-popover>
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={menu.lang}
            onClick={() => toggle('lang')}
            className="h-[28px] rounded-[3px] border border-[#d3d6da] px-[6px] text-[12px] text-[#6b7280]"
          >
            {current.short}
          </button>
          {menu.lang && (
            <LanguageMenu
              value={lang}
              onSelect={(code) => {
                setLang(code);
                closeAll();
              }}
            />
          )}
        </div>
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#eff6ff] text-[#206f6f]"
        >
          <Icon name="bell" size={19} />
          <i className="absolute right-[4px] top-[4px] h-[6px] w-[6px] rounded-full bg-[#16a34a]" />
        </button>
        <div className="relative" data-popover>
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={menu.user}
            onClick={() => toggle('user')}
            className="flex items-center gap-3"
          >
            <span className="text-[16px] font-medium text-[#1a1a1a]">Nick McMilan</span>
            <Avatar who="nick" size={36} className="ring-2 ring-[#2f6b60]/60" />
          </button>
          {menu.user && (
            <UserMenu
              onNavigate={(path) => {
                closeAll();
                onNavigate?.(path);
              }}
            />
          )}
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mx-[38px] mt-auto flex h-[49px] shrink-0 items-center justify-between border-t border-[#dfe3e7] text-[11px] text-[#6b7280]">
      <span>© 2026 Solaris. All rights reserved.</span>
      <span className="flex gap-3">
        <a href="#privacy">Privacy policy</a>
        <a href="#terms">Terms &amp; conditions</a>
        <a href="#cookies">Cookies</a>
      </span>
    </footer>
  );
}

/** Page shell used by every dashboard screen. */
export default function DashboardLayout({
  theme = 'dark',
  activeId = 'dashboard',
  breadcrumb = ['Dashboard'],
  openMenu = null,
  onNavigate,
  children,
  overlay = null,
}) {
  return (
    <div className="sd-app relative flex min-h-screen w-full bg-[#f2f5f7] text-[#1f2937]">
      <Sidebar theme={theme} activeId={activeId} onNavigate={onNavigate} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar breadcrumb={breadcrumb} openMenu={openMenu} onNavigate={onNavigate} />
        <main className="px-[38px] pb-10 pt-[25px]">{children}</main>
        <Footer />
      </div>
      {overlay}
    </div>
  );
}

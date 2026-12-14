import React, { useCallback, useState } from 'react';
import { Avatar } from '../shared/components/art';
import { Icon } from '../shared/components/icons';
import { useDismiss } from '../shared/hooks/useDismiss';
import { LanguageMenu } from './LanguageMenu';
import { UserMenu } from './UserMenu';
import { LANGUAGES } from './languages';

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

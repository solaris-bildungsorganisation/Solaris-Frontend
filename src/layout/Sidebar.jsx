import { Icon } from '../shared/components/icons';
import { NAV_SECTIONS } from '../shared/data';
import { THEME } from './dashboardTheme';
import { NavItem } from './NavItem';

/** Dashboard sidebar with navigation sections and the help card. */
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

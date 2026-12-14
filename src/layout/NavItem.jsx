import { Icon } from '../shared/components/icons';
import { THEME } from './dashboardTheme';

/** A single sidebar entry, including its nested children when active. */
export function NavItem({ item, activeId, theme, onNavigate }) {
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

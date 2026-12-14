import { Icon } from '../icons';
import { MENU_BOX } from '../../constants/styles';
import { Toggle } from './Toggle';

export function RowMenu({ actions, onSelect }) {
  return (
    <div role="menu" className={`${MENU_BOX} right-[10px] top-[44px] z-30 w-[214px] rounded-[10px] p-[6px]`}>
      {actions.map((a) => (
        <button
          key={a.label}
          type="button"
          role="menuitem"
          onClick={() => onSelect?.(a)}
          className={`flex h-[38px] w-full items-center gap-3 rounded-[6px] px-3 text-left text-[12.5px] ${
            a.primary
              ? 'bg-[linear-gradient(100deg,#1b2b46_0%,#3c5a7c_100%)] font-semibold text-white'
              : 'text-[#4b5563] hover:bg-[#f3f6f9]'
          }`}
        >
          <Icon name={a.icon} size={15} />
          <span className="flex-1 whitespace-nowrap">{a.label}</span>
          {a.toggle && <Toggle on />}
        </button>
      ))}
    </div>
  );
}

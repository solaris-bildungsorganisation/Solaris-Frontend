import { Icon } from '../shared/components/icons';
import { MENU_BOX } from '../shared/constants/styles';
import { LANGUAGES } from './languages';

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

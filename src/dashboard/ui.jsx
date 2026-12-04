import { useId } from 'react';
import { Icon } from './icons';
import { FLAG_COLORS } from './data';
import { MENU_BOX } from './styles';

const TONES = {
  ok: 'border-[#b7ebc9] bg-[#e9f9ef] text-[#16a34a]',
  mute: 'border-[#d5d9de] bg-[#f3f4f6] text-[#9aa3ad]',
  bad: 'border-[#fbc5cf] bg-[#ffe9ed] text-[#e11d48]',
  warn: 'border-[#fbd6a8] bg-[#fff0e0] text-[#e07a1f]',
  info: 'border-[#b9e0e0] bg-[#e6f4f4] text-[#206f6f]',
};
const STATUS_TONE = {
  Active: 'ok', Verified: 'ok', Inactive: 'mute', Deactivated: 'mute', Blocked: 'bad',
  Rejected: 'bad', Suspended: 'warn', Pending: 'warn', 'Under Review': 'info',
};
const DOT = { Active: 'bg-[#16a34a]', Blocked: 'bg-[#e11d48]' };

export function Badge({ children, dot = false }) {
  return (
    <span
      className={`inline-flex h-[26px] items-center gap-[6px] rounded-[4px] border px-[10px] text-[12px] font-medium ${TONES[STATUS_TONE[children] || 'mute']}`}
    >
      {dot && <i className={`h-[6px] w-[6px] rounded-full ${DOT[children] || 'bg-current'}`} />}
      {children}
    </span>
  );
}

export function Flag({ code, size = 18 }) {
  const colors = FLAG_COLORS[code] || ['#ddd', '#bbb'];
  const h = 16 / colors.length;
  const clipId = `flag-${code}-${useId().replace(/:/g, '')}`;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
      <defs>
        <clipPath id={clipId}>
          <circle cx="8" cy="8" r="8" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {colors.map((c, i) => (
          <rect key={i} x="0" y={h * i} width="16" height={h + 0.2} fill={c} />
        ))}
        {code === 'CA' && <circle cx="8" cy="8" r="2.2" fill="#e11d2e" />}
        {code === 'US' && <rect width="7" height="7" fill="#1c3f94" />}
        {code === 'TR' && <circle cx="8" cy="8" r="3" fill="#fff" />}
        {code === 'BR' && <circle cx="8" cy="8" r="3.6" fill="#1c3f94" />}
      </g>
    </svg>
  );
}

export function Checkbox({ checked = false }) {
  return (
    <span
      role="checkbox"
      aria-checked={checked}
      className={`inline-flex h-[18px] w-[18px] items-center justify-center rounded-[4px] border ${
        checked ? 'border-[#206f6f] bg-[#206f6f] text-white' : 'border-[#cfd5dc] bg-white'
      }`}
    >
      {checked && <Icon name="check" size={11} strokeWidth={3} />}
    </span>
  );
}

export function SortHead({ children, className = '' }) {
  return (
    <th className={`h-[48px] whitespace-nowrap bg-[#f7f8fa] px-4 text-left text-[12.5px] font-medium text-[#4b5563] ${className}`}>
      <span className="inline-flex items-center gap-2">
        {children}
        <svg width="9" height="12" viewBox="0 0 9 12" aria-hidden="true">
          <path d="M4.5 1 7.5 4.5h-6L4.5 1Z" fill="#9aa3ad" />
          <path d="M4.5 11 1.5 7.5h6L4.5 11Z" fill="#9aa3ad" />
        </svg>
      </span>
    </th>
  );
}

export function Toggle({ on = false }) {
  return (
    <span
      role="switch"
      aria-checked={on}
      className={`relative inline-block h-[16px] w-[28px] rounded-full ${on ? 'bg-[#206f6f]' : 'bg-[#d5dae0]'}`}
    >
      <i
        className={`absolute top-[2px] h-[12px] w-[12px] rounded-full bg-white shadow ${on ? 'left-[14px]' : 'left-[2px]'}`}
      />
    </span>
  );
}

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

export function Pagination({ from = 1, to = 10, total = 52, page = 2 }) {
  const btn = 'flex h-[28px] min-w-[28px] items-center justify-center rounded-[4px] text-[13px] text-[#4b5563]';
  return (
    <div className="flex items-center gap-2 text-[13px] text-[#6b7280]">
      <span className="mr-3">
        {from}-{to} of {total}
      </span>
      <button type="button" className={btn} aria-label="Previous">
        <Icon name="arrowLeft" size={14} />
      </button>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" className={`${btn} ${n === page ? 'bg-[#e9ecef] font-semibold text-[#1f2937]' : ''}`}>
          {n}
        </button>
      ))}
      <button type="button" className={`${btn} text-[#111827]`} aria-label="Next">
        <Icon name="arrowRight" size={14} />
      </button>
    </div>
  );
}

export function PerPage() {
  return (
    <div className="flex items-center gap-3 text-[13px] text-[#6b7280]">
      <span>Show</span>
      <button type="button" className="flex h-[30px] w-[54px] items-center justify-between rounded-[4px] border border-[#d5dae0] bg-white px-2 text-[#1f2937]">
        10
        <Icon name="chevronDown" size={13} />
      </button>
      <span>per page</span>
    </div>
  );
}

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

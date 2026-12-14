import { Icon } from '../../../shared/components/icons';

/** Applied-filter chip shown in the users table toolbar. */
export function Chip({ label, value }) {
  return (
    <span className="flex h-[32px] items-center gap-2 rounded-[4px] border border-[#d5dae0] bg-white px-3 text-[11px] text-[#6b7280]">
      {label} <b className="text-[12px] font-medium text-[#1f2937]">{value}</b>
      <Icon name="close" size={13} strokeWidth={2} className="ml-1 text-[#1f2937]" />
    </span>
  );
}

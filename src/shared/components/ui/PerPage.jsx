import { Icon } from '../icons';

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

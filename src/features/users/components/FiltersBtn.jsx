import { Icon } from '../../../shared/components/icons';

/** Teal "Filters" button shown in the users table toolbar. */
export function FiltersBtn() {
  return (
    <button
      type="button"
      className="flex h-[32px] items-center gap-2 rounded-[4px] border border-[#8fc3c3] bg-[#eef7f7] px-3 text-[12px] font-medium text-[#206f6f]"
    >
      <Icon name="filter" size={14} /> Filters
    </button>
  );
}

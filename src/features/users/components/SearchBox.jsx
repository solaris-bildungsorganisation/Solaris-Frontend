import { Icon } from '../../../shared/components/icons';

/** Static search field shown in the users table toolbar. */
export function SearchBox() {
  return (
    <label className="flex h-[32px] w-[238px] items-center gap-2 rounded-[4px] border border-[#e1e5ea] bg-[#fafbfc] px-3 text-[12px] text-[#9aa3ad]">
      <Icon name="search" size={14} /> Search users
    </label>
  );
}

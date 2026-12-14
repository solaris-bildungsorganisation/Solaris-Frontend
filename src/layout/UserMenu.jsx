import { Avatar } from '../shared/components/art';
import { Icon } from '../shared/components/icons';
import PATHS from '../shared/constants/paths';
import { MENU_BOX } from '../shared/constants/styles';

export function UserMenu({ onNavigate }) {
  const item = 'flex h-[38px] w-full items-center gap-3 px-2 text-left text-[12.5px] text-[#4b5563] hover:bg-[#f3f6f9]';
  return (
    <div role="menu" className={`${MENU_BOX} -right-1 top-[calc(100%+25px)] w-[246px] p-3`}>
      <div className="flex items-center gap-3 pb-3">
        <Avatar who="nick" size={36} />
        <div className="flex flex-col leading-tight">
          <strong className="text-[14px] font-semibold text-[#1f2937]">Nick McMilan</strong>
          <span className="text-[11px] text-[#6b7280]">nick.eng@gmail.com</span>
        </div>
      </div>
      <div className="-mx-3 h-px bg-[#eceff2]" />
      <button type="button" role="menuitem" className={item} onClick={() => onNavigate?.(PATHS.DASHBOARD_PROFILE)}>
        <Icon name="user" size={15} /> My Profile
      </button>
      <button type="button" role="menuitem" className={item}>
        <Icon name="account" size={15} /> <span className="flex-1">My Account</span>
        <Icon name="chevronRight" size={14} />
      </button>
      <div className="-mx-3 h-px bg-[#eceff2]" />
      <button
        type="button"
        role="menuitem"
        onClick={() => onNavigate?.(PATHS.LOGIN)}
        className="mt-3 h-[30px] w-full rounded-[5px] border border-[#cfd5dc] text-[12.5px] font-medium text-[#1f2937]"
      >
        Log out
      </button>
    </div>
  );
}

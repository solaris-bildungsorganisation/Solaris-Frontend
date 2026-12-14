import { Icon } from '../icons';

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

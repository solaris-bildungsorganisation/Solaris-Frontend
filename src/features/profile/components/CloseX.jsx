import { Icon } from '../../../shared/components/icons';

/** Round close button pinned to the top-right corner of a modal. */
export function CloseX({ onClick }) {
  return (
    <button
      type="button"
      aria-label="Close"
      onClick={onClick}
      className="absolute right-[-1px] top-[-1px] flex h-[26px] w-[26px] items-center justify-center rounded-full border border-[#d5dae0] bg-white text-[#6b7280]"
    >
      <Icon name="close" size={12} strokeWidth={2} />
    </button>
  );
}

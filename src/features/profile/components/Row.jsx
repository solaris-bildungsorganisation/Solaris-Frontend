import { Icon } from '../../../shared/components/icons';
import { TEAL } from '../constants';

/** Label/value row used inside the profile cards. */
export function Row({ label, children, action, tall = false, mono = false, compact = false, last = false }) {
  return (
    <div
      className={`flex items-center px-[22px] ${compact ? 'min-h-[32px]' : tall ? 'min-h-[74px]' : 'min-h-[46px]'} ${
        last || compact ? '' : 'border-b border-[#eef0f2]'
      }`}
    >
      <span className="w-[122px] shrink-0 text-[13px] text-[#6b7280]">{label}</span>
      <div className={`flex-1 text-[13px] text-[#1f2937] ${mono ? 'font-mono text-[12.5px]' : ''}`}>{children}</div>
      {action === 'edit' && <Icon name="editSquare" size={15} className={TEAL} />}
      {action && action !== 'edit' && (
        <a href="#a" className="border-b border-dotted border-[#3b8486] text-[11.5px] font-medium text-[#3b8486]">
          {action}
        </a>
      )}
    </div>
  );
}

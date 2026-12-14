import { DeactivatedIllustration } from '../../../shared/components/art';
import { BTN } from '../../../shared/constants/styles';
import { useEscape } from '../hooks/useEscape';
import { CloseX } from './CloseX';

/** "Account Deactivated" confirmation modal. */
export function DeactivatedModal({ onClose, onHome }) {
  useEscape(onClose);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75" role="dialog" aria-modal="true" aria-label="Account Deactivated">
      <div className="relative flex w-[500px] flex-col items-center rounded-[6px] bg-white px-[60px] pb-[44px] pt-[34px] text-center">
        <CloseX onClick={onClose} />
        <DeactivatedIllustration />
        <h2 className="mt-[26px] text-[18px] font-bold text-[#101a35]">Account Deactivated</h2>
        <p className="mt-[16px] text-[14px] leading-[34px] text-[#4b5675]">
          Your account has been deactivated. Please contact support if this is an error or for reactivation.
        </p>
        <button type="button" onClick={onHome} className={`${BTN.navy} mt-[26px] h-[44px] px-9 text-[14px]`}>
          Go to Home
        </button>
      </div>
    </div>
  );
}

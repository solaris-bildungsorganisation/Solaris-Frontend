import { WelcomeIllustration } from '../../../shared/components/art';
import { BTN } from '../../../shared/constants/styles';
import { useEscape } from '../hooks/useEscape';
import { CloseX } from './CloseX';

/** "Welcome to Solaris" onboarding modal. */
export function WelcomeModal({ onClose, onTour }) {
  useEscape(onClose);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75" role="dialog" aria-modal="true" aria-label="Welcome to Solaris">
      <div className="relative flex w-[500px] flex-col items-center rounded-[6px] bg-white px-[44px] pb-[34px] pt-[34px] text-center">
        <CloseX onClick={onClose} />
        <WelcomeIllustration />
        <h2 className="mt-[24px] text-[16px] font-bold tracking-[.2px] text-[#101a35]">WELCOME TO SOLARIS</h2>
        <h3 className="mt-[22px] text-[17px] font-semibold text-[#4b5675]">Together, We Build Opportunities</h3>
        <p className="mt-[22px] text-[14px] leading-[22px] text-[#4b5675]">
          Empowering learning, connecting skills, and creating meaningful opportunities for a brighter future.
        </p>
        <button type="button" onClick={onTour ?? onClose} className={`${BTN.navy} mt-[34px] h-[42px] px-8 text-[14px]`}>
          Show me around
        </button>
        <button type="button" onClick={onClose} className="mt-[26px] text-[13px] text-[#345575]">
          Skip the tour
        </button>
      </div>
    </div>
  );
}

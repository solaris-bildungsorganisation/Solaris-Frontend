import { useMemo } from 'react';
import { useOtpInput } from '../hooks/useOtpInput';

/**
 * Reusable 6-digit OTP input component.
 *
 * Features:
 * - Numeric-only entry (inputMode="numeric", maxLength=1)
 * - autoComplete="one-time-code" on the first input
 * - Auto-focuses the first box on mount
 * - Auto-advances to the next box when a digit is typed
 * - Backspace on an empty box moves focus to the previous box and clears it
 * - ArrowLeft / ArrowRight navigate between boxes
 * - Pasting a 6-digit code into any box distributes digits across all boxes
 * - Calls onComplete(code) automatically when all 6 digits are filled
 */
function OtpInput({
  length = 6,
  values,
  onChange,
  onComplete,
  hasError = false,
  disabled = false,
  errorId,
}) {
  const digitsArray = useMemo(
    () => (Array.isArray(values) ? values : Array(length).fill('')),
    [values, length],
  );

  const { inputRefs, handleChange, handleKeyDown, handlePaste } = useOtpInput({
    length,
    values: digitsArray,
    onChange,
    onComplete,
    isError: hasError,
    disabled,
  });

  return (
    <div
      className="otp-input-group"
      role="group"
      aria-label="Verification code"
    >
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          value={digitsArray[index] || ''}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={(e) => handlePaste(index, e)}
          onFocus={(e) => e.target.select()}
          disabled={disabled}
          aria-label={`Digit ${index + 1} of ${length}`}
          aria-invalid={Boolean(hasError)}
          aria-describedby={hasError && errorId ? errorId : undefined}
          className={`otp-box ${hasError ? 'otp-box--error' : ''}`}
        />
      ))}
    </div>
  );
}

export default OtpInput;

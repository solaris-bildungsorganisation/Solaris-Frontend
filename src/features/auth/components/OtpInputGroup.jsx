import { useMemo } from 'react';
import { useOtpInput } from '../hooks/useOtpInput';
import './OtpInputGroup.css';

/**
 * Reusable 6-digit OTP input group component.
 *
 * Props:
 * - value: array of digit strings (or 6-char string)
 * - onChange: callback receiving the updated array of digit strings
 * - onComplete: optional callback invoked with the full 6-digit string when filled
 * - length: number of OTP boxes (default 6)
 * - status: 'default' | 'error' | 'valid'
 * - disabled: boolean
 * - errorId: optional id of the error message element for aria-describedby
 */
function OtpInputGroup({
  value,
  values: legacyValues,
  onChange,
  onComplete,
  length = 6,
  status = 'default',
  hasError = false,
  disabled = false,
  errorId,
}) {
  const resolvedStatus =
    status !== 'default' ? status : hasError ? 'error' : 'default';
  const isError = resolvedStatus === 'error';
  const isValid = resolvedStatus === 'valid';

  const rawValues = value !== undefined ? value : legacyValues;
  const digitsArray = useMemo(
    () =>
      Array.isArray(rawValues)
        ? rawValues
        : typeof rawValues === 'string'
          ? Array.from({ length }, (_, idx) => rawValues[idx] || '')
          : Array(length).fill(''),
    [rawValues, length],
  );

  const { inputRefs, handleChange, handleKeyDown, handlePaste } = useOtpInput({
    length,
    values: digitsArray,
    onChange,
    onComplete,
    isError,
    disabled,
  });

  const statusModifier = isError
    ? 'otp-box--error'
    : isValid
      ? 'otp-box--valid'
      : '';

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
          aria-invalid={isError}
          aria-describedby={isError && errorId ? errorId : undefined}
          className={`otp-box ${statusModifier}`.trim()}
        />
      ))}
    </div>
  );
}

export default OtpInputGroup;

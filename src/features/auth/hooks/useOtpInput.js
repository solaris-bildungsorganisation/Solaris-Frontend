import { useEffect, useRef } from 'react';

/**
 * Shared behaviour for the OTP inputs: autofocus, auto-advance, backspace,
 * arrow navigation, paste distribution and completion callback.
 *
 * @param {object} options
 * @param {number} [options.length]
 * @param {string[]} options.values current digits
 * @param {(next: string[]) => void} [options.onChange]
 * @param {(code: string) => void} [options.onComplete]
 * @param {boolean} [options.isError]
 * @param {boolean} [options.disabled]
 */
export function useOtpInput({
  length = 6,
  values,
  onChange,
  onComplete,
  isError = false,
  disabled = false,
}) {
  const inputRefs = useRef([]);
  const lastCompletedCodeRef = useRef('');

  // Auto-focus the first box on mount
  useEffect(() => {
    if (inputRefs.current[0] && !disabled) {
      inputRefs.current[0].focus();
    }
  }, [disabled]);

  // Reset lastCompletedCodeRef when inputs are cleared so the user can re-enter
  useEffect(() => {
    const joined = values.join('');
    if (joined.length < length) {
      lastCompletedCodeRef.current = '';
    }
    if (isError && joined.length === 0 && inputRefs.current[0] && !disabled) {
      inputRefs.current[0].focus();
    }
  }, [values, length, isError, disabled]);

  const focusInput = (index) => {
    const clampedIndex = Math.max(0, Math.min(length - 1, index));
    const target = inputRefs.current[clampedIndex];
    if (target) {
      target.focus();
      target.select?.();
    }
  };

  const updateValues = (nextValues, nextFocusIndex) => {
    onChange?.(nextValues);

    if (typeof nextFocusIndex === 'number') {
      focusInput(nextFocusIndex);
    }

    const isAllFilled =
      nextValues.length === length &&
      nextValues.every((char) => /^[0-9]$/.test(char));

    if (isAllFilled) {
      const code = nextValues.join('');
      if (lastCompletedCodeRef.current !== code) {
        lastCompletedCodeRef.current = code;
        onComplete?.(code);
      }
    }
  };

  const handleChange = (index, e) => {
    const rawValue = e.target.value;
    const digitsOnly = rawValue.replace(/\D/g, '');

    if (!digitsOnly) {
      const nextValues = [...values];
      nextValues[index] = '';
      updateValues(nextValues);
      return;
    }

    // Multiple digits can arrive through one change event (e.g. mobile autofill)
    if (digitsOnly.length > 1) {
      const nextValues = [...values];
      const chars = digitsOnly.slice(0, length).split('');
      const startIndex = chars.length === length ? 0 : index;

      chars.forEach((digit, offset) => {
        if (startIndex + offset < length) {
          nextValues[startIndex + offset] = digit;
        }
      });

      const nextFocus = Math.min(startIndex + chars.length, length - 1);
      updateValues(nextValues, nextFocus);
      return;
    }

    const digit = digitsOnly.slice(-1);
    const nextValues = [...values];
    nextValues[index] = digit;

    const nextFocus = index < length - 1 ? index + 1 : index;
    updateValues(nextValues, nextFocus);
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const nextValues = [...values];

      if (values[index]) {
        nextValues[index] = '';
        updateValues(nextValues, index);
      } else if (index > 0) {
        nextValues[index - 1] = '';
        updateValues(nextValues, index - 1);
      }
      return;
    }

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (index > 0) {
        focusInput(index - 1);
      }
      return;
    }

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (index < length - 1) {
        focusInput(index + 1);
      }
      return;
    }

    // Typing a digit into a filled box replaces it and advances
    if (/^[0-9]$/.test(e.key) && values[index]) {
      e.preventDefault();
      const nextValues = [...values];
      nextValues[index] = e.key;
      const nextFocus = index < length - 1 ? index + 1 : index;
      updateValues(nextValues, nextFocus);
      return;
    }

    // Block non-digit printable keys (while allowing Ctrl/Cmd shortcuts)
    if (
      e.key.length === 1 &&
      !/^[0-9]$/.test(e.key) &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      e.preventDefault();
    }
  };

  const handlePaste = (index, e) => {
    e.preventDefault();
    const pastedData = e.clipboardData?.getData('text') || '';
    const digits = pastedData.replace(/\D/g, '').slice(0, length);

    if (!digits) {
      return;
    }

    const nextValues = [...values];
    // Distribute a full code across all boxes regardless of the box pasted into
    const startIndex = digits.length === length ? 0 : index;

    digits.split('').forEach((digit, offset) => {
      if (startIndex + offset < length) {
        nextValues[startIndex + offset] = digit;
      }
    });

    const lastFilledIndex = Math.min(
      startIndex + digits.length - 1,
      length - 1
    );
    updateValues(nextValues, lastFilledIndex);
  };

  return { inputRefs, handleChange, handleKeyDown, handlePaste };
}

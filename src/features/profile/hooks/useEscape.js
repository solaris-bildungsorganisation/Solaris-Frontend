import { useEffect } from 'react';

/** Closes a modal with the Escape key. */
export function useEscape(onClose) {
  useEffect(() => {
    if (!onClose) return undefined;
    const onKeyDown = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);
}

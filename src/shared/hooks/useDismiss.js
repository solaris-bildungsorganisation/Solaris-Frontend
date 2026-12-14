import { useEffect } from 'react';

/**
 * Closes a popover when the user presses Escape or clicks outside of it.
 * Every popover (trigger + panel) must be wrapped in an element with a `data-popover` attribute.
 */
export function useDismiss(open, close) {
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (!e.target.closest?.('[data-popover]')) close();
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, close]);
}

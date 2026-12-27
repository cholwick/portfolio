import { useEffect } from "react";

/**
 * Keyboard support for pop-ups: move focus into the open dialog, close it with
 * Escape, and put focus back where it was afterwards.
 */
export function useCloseOnEscape(isOpen: boolean, close: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement;
    document.querySelector<HTMLElement>('[role="dialog"] button')?.focus();
    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close]);
}

import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

let locks = 0;
export function useDialogA11y<T extends HTMLElement>(
  active: boolean,
): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;

    const previous =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const items = () => Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE));
    locks += 1;
    document.body.style.overflow = "hidden";
    (items()[0] ?? el).focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      e.stopPropagation(); //an inner dialog hadles Tab before an outer one
      const list = items();
      const first = list[0];
      const last = list[list.length - 1];
      if (!first || !last) {
        e.preventDefault();
        return;
      }

      const current = document.activeElement;
      const outside = !el.contains(current);
      if (e.shiftKey && (current === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (current === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    };

    el.addEventListener("keydown", onKey);

    return () => {
      el.removeEventListener("keydown", onKey);
      locks -= 1;
      if (locks === 0) document.body.style.overflow = "";
      previous?.focus();
    };
  }, [active]);

  return ref;
}

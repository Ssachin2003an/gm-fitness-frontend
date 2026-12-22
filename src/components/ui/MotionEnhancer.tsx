import { useEffect } from "react";

/**
 * Adds lightweight pointer motion to shared UI surfaces without changing
 * click handlers, API calls, or component state.
 */
export default function MotionEnhancer() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;

    let activeButton: HTMLElement | null = null;
    let activeCard: HTMLElement | null = null;

    const onPointerMove = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const button = target?.closest<HTMLElement>("[data-magnetic], .gm-button, .btn-click");
      if (button && !button.matches(":disabled")) {
        if (activeButton && activeButton !== button) {
          activeButton.style.removeProperty("--mag-x");
          activeButton.style.removeProperty("--mag-y");
        }
        activeButton = button;
        const rect = button.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) / Math.max(rect.width / 2, 1);
        const y = (event.clientY - rect.top - rect.height / 2) / Math.max(rect.height / 2, 1);
        button.style.setProperty("--mag-x", `${x * 4}px`);
        button.style.setProperty("--mag-y", `${y * 4}px`);
      }

      const card = target?.closest<HTMLElement>("[data-velocity-tilt], .gm-card, .team-summary-card");
      if (card) {
        if (activeCard && activeCard !== card) {
          activeCard.style.removeProperty("--tilt-x");
          activeCard.style.removeProperty("--tilt-y");
        }
        activeCard = card;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-y", `${x * 3}deg`);
        card.style.setProperty("--tilt-x", `${y * -3}deg`);
      }
    };

    const reset = (event: PointerEvent) => {
      const related = event.target as HTMLElement | null;
      if (activeButton && (!related || !activeButton.contains(related))) {
        activeButton.style.removeProperty("--mag-x");
        activeButton.style.removeProperty("--mag-y");
        activeButton = null;
      }
      if (activeCard && (!related || !activeCard.contains(related))) {
        activeCard.style.removeProperty("--tilt-x");
        activeCard.style.removeProperty("--tilt-y");
        activeCard = null;
      }
    };

    const onMenuTrigger = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const trigger = target?.closest<HTMLElement>("[data-origin-menu-trigger]");
      if (!trigger) return;
      const menu = trigger.parentElement?.querySelector<HTMLElement>(
        "[role='menu'], .gm-dropdown__menu, [data-origin-menu]"
      );
      if (!menu) return;
      const rect = menu.getBoundingClientRect();
      menu.style.setProperty("--menu-origin-x", `${Math.max(0, Math.min(rect.width, event.clientX - rect.left))}px`);
      menu.style.setProperty("--menu-origin-y", `${Math.max(0, Math.min(rect.height, event.clientY - rect.top))}px`);
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", reset);
    document.addEventListener("pointerdown", onMenuTrigger, true);
    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", reset);
      document.removeEventListener("pointerdown", onMenuTrigger, true);
    };
  }, []);

  return null;
}

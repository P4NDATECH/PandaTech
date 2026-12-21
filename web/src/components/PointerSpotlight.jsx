import { useEffect } from "react";

export default function PointerSpotlight() {
  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let pending;
    function move(event) {
      if (!media.matches) return;
      const card = event.target.closest?.(".feature-card, .service-card, .pricing-plan");
      if (!card) return;
      pending = { card, x: event.clientX, y: event.clientY };
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!pending) return;
        const { card: node, x, y } = pending;
        const bounds = node.getBoundingClientRect();
        node.style.setProperty("--pointer-x", `${x - bounds.left}px`);
        node.style.setProperty("--pointer-y", `${y - bounds.top}px`);
        pending = null;
      });
    }
    document.addEventListener("pointermove", move, { passive: true });
    return () => { document.removeEventListener("pointermove", move); cancelAnimationFrame(frame); };
  }, []);
  return null;
}

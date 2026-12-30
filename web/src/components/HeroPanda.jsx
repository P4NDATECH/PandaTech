import { useEffect, useRef } from "react";
import PandaMark from "./PandaMark";

// La cabeza y los ojos siguen el puntero con suavidad. Sin ratón o con movimiento reducido queda quieto.
export default function HeroPanda() {
  const ref = useRef(null);
  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const node = ref.current;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    const tick = () => {
      current.x += (target.x - current.x) * .09;
      current.y += (target.y - current.y) * .09;
      node.style.setProperty("--look-x", current.x.toFixed(3));
      node.style.setProperty("--look-y", current.y.toFixed(3));
      const moving = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > .002;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const move = event => {
      if (!media.matches) return;
      const box = node.getBoundingClientRect();
      if (box.bottom < 0) return;
      const clamp = value => Math.max(-1, Math.min(1, value));
      target.x = clamp((event.clientX - box.left - box.width / 2) / (window.innerWidth / 2));
      target.y = clamp((event.clientY - box.top - box.height / 2) / (window.innerHeight / 2));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(frame); };
  }, []);
  return <div className="hero-panda" ref={ref}><PandaMark size={520}/></div>;
}

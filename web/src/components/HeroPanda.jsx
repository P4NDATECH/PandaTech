import { useEffect, useRef, useState } from "react";
import PandaMark from "./PandaMark";

const clamp = value => Math.max(-1, Math.min(1, value));

// La mirada sigue el ratón o el dedo y, si nadie se mueve, pasea sola. Se calcula aquí, sin consultar
// el tipo de puntero ni los ajustes del sistema, para que funcione en cualquier navegador.
// Con animaciones reducidas (theme.css) se mueven los ojos y la nariz, pero no la cabeza.
export default function HeroPanda() {
  const ref = useRef(null);
  const [wink, setWink] = useState(0);
  useEffect(() => {
    const node = ref.current;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;
    let nextGlance = performance.now() + 2600;
    const tick = now => {
      const ease = 1 - Math.exp(-Math.min(now - last, 60) / 170);
      last = now;
      if (now > nextGlance) {
        const rest = Math.random() < .35;
        target.x = rest ? 0 : (Math.random() < .5 ? -1 : 1) * (.45 + Math.random() * .45);
        target.y = rest ? 0 : Math.random() * .9 - .4;
        nextGlance = now + 1500 + Math.random() * 1700;
      }
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      node.style.setProperty("--look-x", current.x.toFixed(3));
      node.style.setProperty("--look-y", current.y.toFixed(3));
      frame = requestAnimationFrame(tick);
    };
    const move = event => {
      const box = node.getBoundingClientRect();
      target.x = clamp((event.clientX - box.left - box.width / 2) / (window.innerWidth / 2));
      target.y = clamp((event.clientY - box.top - box.height / 2) / (window.innerHeight / 2));
      nextGlance = performance.now() + 2600;
    };
    // Fuera de la pantalla no gasta batería.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      node.classList.toggle("is-paused", !entry.isIntersecting);
      if (entry.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(tick); }
    });
    observer.observe(node);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
    };
  }, []);
  return <div className="hero-panda" ref={ref} onClick={() => setWink(count => count + 1)}>
    <div className={`panda-breathe ${wink ? `wink-${wink % 2}` : ""}`}><PandaMark size={460}/></div>
  </div>;
}

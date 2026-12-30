import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

export function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--reveal-delay", `${delay}s`);
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      node.classList.add("reveal-visible");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.classList.add("reveal-visible");
      observer.disconnect();
    // El margen superior incluye lo que ya quedó atrás: un salto rápido no deja secciones ocultas.
    }, { rootMargin: "100000px 0px -8% 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [delay]);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export function Eyebrow({ children }) { return <span className="eyebrow">{children}</span>; }

export function SectionHeading({ eyebrow, title, copy, align = "center" }) {
  return <Reveal className={`section-heading ${align}`}><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{copy && <p>{copy}</p>}</Reveal>;
}

export function Action({ children, secondary = false, className = "", ...props }) {
  return <button className={`action ${secondary ? "secondary" : ""} ${className}`} {...props}>{children}{!secondary && <ArrowUpRight size={16} aria-hidden="true" />}</button>;
}

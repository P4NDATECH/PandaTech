import { useEffect, useRef } from "react";

export default function PageTransition({ children, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.classList.add("page-enter-ready");
    const id = requestAnimationFrame(() => node.classList.add("page-enter-active"));
    return () => cancelAnimationFrame(id);
  }, []);
  return <div ref={ref} className={`page-transition ${className}`}>{children}</div>;
}

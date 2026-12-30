import { useSyncExternalStore } from "react";

// "full": animaciones completas. "soft": solo fundidos, para quien pide menos movimiento en su sistema.
// La elección hecha en el pie de página tiene prioridad sobre la del sistema.
const key = "pandatech-motion";
const system = window.matchMedia("(prefers-reduced-motion: reduce)");
const root = document.documentElement;
const listeners = new Set();

function saved() {
  try {
    const value = window.localStorage.getItem(key);
    return value === "full" || value === "soft" ? value : null;
  } catch { return null; }
}

function apply(mode) {
  root.dataset.motion = mode;
  listeners.forEach(listener => listener());
}

export function startMotion() {
  const sync = () => apply(saved() ?? (system.matches ? "soft" : "full"));
  sync();
  system.addEventListener("change", sync);
}

export function setMotion(mode) {
  try { window.localStorage.setItem(key, mode); } catch { /* Se aplica solo a esta visita. */ }
  apply(mode);
}

const subscribe = listener => { listeners.add(listener); return () => listeners.delete(listener); };
export const useSoftMotion = () => useSyncExternalStore(subscribe, () => root.dataset.motion === "soft");

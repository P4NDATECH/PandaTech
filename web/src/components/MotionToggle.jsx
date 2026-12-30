import { setMotion, useSoftMotion } from "../motion";

export default function MotionToggle() {
  const soft = useSoftMotion();
  return <button type="button" className="cookie-settings" onClick={() => setMotion(soft ? "full" : "soft")}>{soft ? "Activar todas las animaciones" : "Reducir animaciones"}</button>;
}

import { useState } from "react";
import { Link } from "react-router";

const key = "pandatech-cookie-preferences";
function readPreference() {
  try { return localStorage.getItem(key); } catch { return null; }
}
export default function CookiePreferences() {
  const [choice, setChoice] = useState(readPreference);
  const [open, setOpen] = useState(false);
  function save(value) {
    try { localStorage.setItem(key, value); } catch { /* Storage may be unavailable. */ }
    setChoice(value);
    setOpen(false);
  }
  return <>
    <button className="cookie-settings" type="button" onClick={() => setOpen(true)}>Preferencias de cookies</button>
    {(!choice || open) && <section className="cookie-panel" aria-label="Preferencias de cookies">
      <div><strong>Privacidad y cookies</strong><p>El sitio utiliza almacenamiento local para recordar tu elección. Actualmente no activa seguimiento publicitario ni analítica. <Link to="/legal#cookies" onClick={() => setOpen(false)}>Más información</Link></p></div>
      <div className="cookie-actions"><button type="button" onClick={() => save("rejected")}>Rechazar opcionales</button><button type="button" onClick={() => save("accepted")}>Aceptar opcionales</button></div>
    </section>}
  </>;
}

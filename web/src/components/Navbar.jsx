import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { Menu, X } from "lucide-react";
import PandaMark from "./PandaMark";

const links = [
  ["Servicios", "/servicios"],
  ["Referencias", "/referencias"],
  ["Guía", "/guia"],
  ["Recursos", "/recursos"],
  ["FAQ", "/faq"],
  ["Empresa", "/empresa"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 12); window.addEventListener("scroll", fn, { passive: true }); return () => window.removeEventListener("scroll", fn); }, []);
  useEffect(() => {
    if (!open) return;
    const close = event => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
    <nav aria-label="Navegación principal">
      <NavLink className="brand" to="/" onClick={() => setOpen(false)}><PandaMark size={38} /><span>PandaTech</span></NavLink>
      <div id="primary-links" className={`nav-links ${open ? "open" : ""}`}>
        {links.map(([name, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{name}</NavLink>)}
        <NavLink className="nav-quote" to="/cotizar" onClick={() => setOpen(false)}>Solicitar presupuesto</NavLink>
      </div>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="primary-links">{open ? <X /> : <Menu />}</button>
    </nav>
  </header>;
}

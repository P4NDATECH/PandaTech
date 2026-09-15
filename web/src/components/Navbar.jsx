import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { Menu, X } from "lucide-react";

const links = [
  ["Servicios", "/servicios"],
  ["Proyectos", "/proyectos"],
  ["Guía", "/guia"],
  ["Recursos", "/recursos"],
  ["FAQ", "/faq"],
  ["Empresa", "/empresa"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 12); window.addEventListener("scroll", fn); return () => window.removeEventListener("scroll", fn); }, []);
  return <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
    <nav aria-label="Navegación principal">
      <NavLink className="brand" to="/" onClick={() => setOpen(false)}><img src="/logo.png" alt="PandaTech" /><span>PandaTech</span><b>®</b></NavLink>
      <div className={`nav-links ${open ? "open" : ""}`}>
        {links.map(([name, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{name}</NavLink>)}
        <NavLink className="nav-quote" to="/cotizar" onClick={() => setOpen(false)}>Solicitar presupuesto</NavLink>
      </div>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </nav>
  </header>;
}

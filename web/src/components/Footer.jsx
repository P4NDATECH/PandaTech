import CookiePreferences from "./CookiePreferences";
import { Link } from "react-router";
import MotionToggle from "./MotionToggle";
import PandaMark from "./PandaMark";

export default function Footer() {
  return <footer className="footer">
    <div className="footer-main">
      <div>
        <Link className="footer-brand" to="/"><PandaMark size={64} /><span>PandaTech</span></Link>
        <p>Diseño y desarrollo de sitios web, aplicaciones web y soluciones digitales personalizadas.</p>
      </div>
      <div className="footer-columns">
        <div><b>Servicios</b><Link to="/servicios">Desarrollo web</Link><Link to="/servicios">Aplicaciones web</Link><Link to="/servicios">Soluciones personalizadas</Link></div>
        <div><b>Empresa</b><Link to="/referencias">Referencias</Link><Link to="/empresa">Sobre PandaTech</Link><Link to="/faq">Preguntas frecuentes</Link></div>
        <div><b>Contacto</b><Link to="/cotizar">Solicitar presupuesto</Link><Link to="/guia">Guía de soluciones</Link><Link to="/legal">Información legal</Link></div>
      </div>
    </div>
    <div className="footer-bottom"><span>© 2026 PandaTech. Todos los derechos reservados.</span><Link to="/legal">Aviso legal · Privacidad · Cookies · Condiciones</Link></div>
    <div className="footer-settings"><CookiePreferences /><MotionToggle /></div>
  </footer>;
}

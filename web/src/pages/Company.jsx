import { ArrowRight, ArrowUpRight, Eye, FileText, Handshake, Lock, MessageCircle, PencilRuler, Rocket, ScrollText, Tag } from "lucide-react";
import { Link } from "react-router";
import PandaMark from "../components/PandaMark";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal, SectionHeading } from "../components/ui";

const steps = [
  [MessageCircle, "Nos cuentas tu idea", "Rellenas la solicitud con tus palabras. Si algo no queda claro, te preguntamos.", "Recibes: una respuesta por correo"],
  [FileText, "Te enviamos la propuesta", "Definimos la solución, lo que incluye, el calendario estimado y el precio.", "Recibes: un presupuesto detallado"],
  [PencilRuler, "Diseñamos y desarrollamos", "Construimos la web a partir de lo acordado, cuidando el diseño y cada pantalla.", "Resultado: la web lista para revisar"],
  [Rocket, "Publicamos", "Probamos que todo funcione y ponemos la web en marcha.", "Recibes: tu web en línea"],
];
const promises = [
  [Tag, "Precios a la vista", "Publicamos nuestros precios de partida y lo que incluye cada plan.", "/servicios", "Ver planes"],
  [ScrollText, "Todo por escrito", "Alcance, calendario, precio y forma de pago se definen antes de empezar.", "/legal#condiciones", "Leer condiciones"],
  [Handshake, "Sin compromiso", "Pedir presupuesto no te obliga a nada. Decides cuando tengas la propuesta.", "/cotizar", "Pedir presupuesto"],
  [Lock, "Tus datos, protegidos", "Usamos lo que nos envías solo para gestionar tu solicitud.", "/legal#privacidad", "Leer privacidad"],
];

export default function Company() {
  return <PageTransition>
    <section className="page-hero company-hero"><Reveal><Eyebrow>Sobre PandaTech</Eyebrow><h1>Un estudio cercano para proyectos <em>bien hechos.</em></h1><p>Somos un estudio digital independiente. Diseñamos y desarrollamos webs y aplicaciones, y te lo explicamos todo sin tecnicismos.</p><div className="hero-actions"><Link className="action" to="/cotizar">Cuéntanos tu proyecto <ArrowRight size={18} aria-hidden="true"/></Link><Link className="text-link" to="/referencias">Ver referencias <ArrowRight size={17} aria-hidden="true"/></Link></div></Reveal><PandaMark size={300}/></section>

    <section className="home-section" id="proceso"><SectionHeading eyebrow="Cómo trabajamos" title="Sabrás qué pasa en cada momento." copy="Cuatro pasos, desde tu primera idea hasta la web publicada."/>
      <ol className="process">{steps.map(([Icon, title, copy, result], i) => <li key={title}><Reveal delay={i * .1}><span className="process-icon"><Icon size={26} aria-hidden="true"/></span><div><h3>{title}</h3><p>{copy}</p><small>{result}</small></div></Reveal></li>)}</ol>
    </section>

    <section className="company-promises"><SectionHeading eyebrow="Por qué confiar" title="Compromisos que puedes comprobar." copy="No te pedimos que nos creas: cada punto tiene un enlace para que lo veas."/>
      <div className="promise-grid">{promises.map(([Icon, title, copy, href, label], i) => <Reveal key={title} delay={i * .07}><article><Icon size={28} aria-hidden="true"/><h3>{title}</h3><p>{copy}</p><Link className="text-link" to={href}>{label} <ArrowRight size={16} aria-hidden="true"/></Link></article></Reveal>)}</div>
    </section>

    <section className="home-section company-proof"><Reveal><div><Eyebrow>Trabajo publicado</Eyebrow><h2>Míralo con tus propios ojos.</h2><p>La web de TRIMATER está en línea y la puedes visitar ahora mismo. También te contamos cómo funciona AulaControl, nuestra aplicación para pasar asistencia con QR.</p><div className="hero-actions"><a className="action" href="https://www.trimater.com" target="_blank" rel="noopener noreferrer">Visitar trimater.com <ArrowUpRight size={18} aria-hidden="true"/></a><Link className="text-link" to="/referencias">Todas las referencias <Eye size={18} aria-hidden="true"/></Link></div></div><Link className="company-shot" to="/referencias#trimater" aria-label="Ver la referencia de TRIMATER"><img src="/referencias/trimater.webp" alt="Portada de la web de TRIMATER" width="1280" height="800" loading="lazy"/></Link></Reveal></section>

    <section className="final-cta"><Reveal><Eyebrow>Trabajemos juntos</Eyebrow><h2>¿Tienes algo que <em>construir?</em></h2><p>Cuéntanos tu proyecto y veamos qué podemos hacer.</p><Link to="/cotizar" className="action">Solicitar presupuesto <ArrowRight size={18} aria-hidden="true"/></Link></Reveal></section>
  </PageTransition>;
}

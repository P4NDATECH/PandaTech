import { ArrowRight, Globe2, Layers3, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Link } from "react-router";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal, SectionHeading } from "../components/ui";
import PricingPlan from "../components/PricingPlan";
import { plans } from "../data/catalog";

const pillars = [
  [Globe2, "Diseño que comunica", "Interfaces claras, modernas y alineadas con la identidad de cada proyecto."],
  [Zap, "Rendimiento", "Construimos experiencias rápidas, responsive y preparadas para crecer."],
  [ShieldCheck, "Tecnología con criterio", "Elegimos herramientas por lo que aportan al proyecto y mantenemos el código bajo revisión."],
];

export default function Home() {
  return <PageTransition className="home">
    <section className="hero agency-hero">
      <div className="hero-copy"><Reveal><Eyebrow>PandaTech · Web Studio</Eyebrow><h1>Diseño y desarrollo para <em>productos digitales.</em></h1><p>Diseñamos y desarrollamos sitios web, aplicaciones y soluciones digitales para empresas, proyectos y personas que necesitan una presencia profesional.</p><div className="hero-actions"><Link className="action" to="/cotizar">Solicitar presupuesto <ArrowRight size={16}/></Link><Link className="text-link" to="/servicios">Explorar servicios <ArrowRight size={16}/></Link></div></Reveal><Reveal delay={.15} className="metric-row"><div><b>01</b><span>Diseño<br/>personalizado</span></div><div><b>02</b><span>Desarrollo<br/>moderno</span></div><div><b>03</b><span>Soluciones<br/>a medida</span></div></Reveal></div>
      <Reveal delay={.1} className="agency-visual"><div className="visual-window"><div className="visual-bar"><i/><i/><i/><span>PANDATECH / STUDIO</span></div><div className="visual-content"><span>DESIGN · CODE · DIGITAL</span><strong>Construimos<br/><em>lo que necesitas.</em></strong><div className="visual-lines"><i/><i/><i/></div></div></div><div className="visual-badge"><Sparkles size={15}/><span>Soluciones digitales</span></div></Reveal>
    </section>

    <section className="home-section home-pricing-preview">
      <SectionHeading eyebrow="Planes de desarrollo" title="Empieza con un alcance claro." copy="Tres puntos de partida para que puedas orientarte antes de solicitar una propuesta personalizada." />
      <div className="pricing-grid">{plans.map((plan, i) => <Reveal key={plan.id} delay={i * .07}><PricingPlan plan={plan} featured={i === 1} /></Reveal>)}</div>
      <div className="pricing-forward"><span>¿No sabes cuál encaja?</span><Link to="/guia">Usa el diagnóstico PandaTech <ArrowRight size={15}/></Link></div>
    </section>

    <section className="home-features"><SectionHeading eyebrow="Cómo trabajamos" title="Tecnología sin ruido." copy="Cada proyecto parte de una necesidad concreta y termina en una solución que puedes entender, usar y hacer crecer."/><div className="feature-grid">{pillars.map(([Icon,title,copy],i)=><Reveal delay={i*.1} key={title}><article className="feature-card"><Icon/><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></article></Reveal>)}</div></section>

    <section className="home-section services-preview"><SectionHeading eyebrow="Servicios" title="Desde una web hasta una solución completa." align="left"/><div className="service-preview-grid"><Reveal><Link to="/servicios"><Layers3/><span>01</span><h3>Desarrollo web</h3><p>Webs corporativas, landing pages, portfolios, catálogos y experiencias digitales.</p><b>Explorar servicio <ArrowRight/></b></Link></Reveal><Reveal delay={.1}><Link to="/servicios"><Globe2/><span>02</span><h3>Aplicaciones web</h3><p>Herramientas y plataformas con autenticación, datos, paneles y funcionalidades a medida.</p><b>Explorar servicio <ArrowRight/></b></Link></Reveal><Reveal delay={.2}><Link to="/servicios"><Sparkles/><span>03</span><h3>Soluciones personalizadas</h3><p>Cuando tu proyecto no cabe en un paquete, diseñamos una solución alrededor de tus requisitos.</p><b>Hablar del proyecto <ArrowRight/></b></Link></Reveal></div></section>

    <section className="diagnostic-banner"><Reveal><div><Eyebrow>Diagnóstico PandaTech</Eyebrow><h2>Describe lo que necesitas. Nosotros te orientamos.</h2><p>Selecciona tus objetivos y nuestro motor de recomendación analizará la combinación para sugerir un tipo de solución y un punto de partida.</p></div><Link className="action" to="/guia">Abrir diagnóstico <ArrowRight/></Link></Reveal></section>

    <section className="home-section project-home-preview"><SectionHeading eyebrow="Proyectos" title="Necesidades reales. Soluciones concretas." copy="Consulta algunos de los proyectos que utilizamos para mostrar cómo planteamos diferentes tipos de producto digital."/><div className="mini-project-grid"><Link to="/proyectos"><span>01 · Proyecto real</span><h3>TRIMATER</h3><p>Presencia digital, contenidos y recursos organizados en una experiencia institucional.</p><b>Ver proyectos <ArrowRight size={15}/></b></Link><Link to="/proyectos"><span>02 · Proyecto real</span><h3>AulaControl</h3><p>Aplicación educativa para grupos, estudiantes y control de asistencia.</p><b>Ver proyectos <ArrowRight size={15}/></b></Link><Link to="/proyectos"><span>03 · Proyecto propio</span><h3>PandaTech Studio</h3><p>La plataforma que reúne servicios, orientación, precios y solicitudes de presupuesto.</p><b>Ver proyectos <ArrowRight size={15}/></b></Link></div></section>

    <section className="guide-home-cta"><Reveal><div><Eyebrow>¿Todavía no lo tienes claro?</Eyebrow><h2>No necesitas conocimientos técnicos.</h2><p>La Guía de soluciones explica las diferencias entre cada tipo de proyecto y te permite obtener una recomendación antes de contactar con nosotros.</p><Link className="action" to="/guia">Abrir guía de soluciones <ArrowRight/></Link></div></Reveal></section>
    <section className="final-cta"><Reveal><Eyebrow>¿Tienes un proyecto?</Eyebrow><h2>Hablemos de lo que quieres <em>construir.</em></h2><p>Cuéntanos tu idea. Revisaremos tus necesidades y prepararemos una propuesta acorde al proyecto.</p><Link to="/cotizar" className="action">Solicitar presupuesto <ArrowRight/></Link></Reveal></section>
  </PageTransition>;
}

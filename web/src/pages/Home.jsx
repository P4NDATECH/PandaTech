import { ArrowRight, Globe2, GraduationCap, Landmark, Layers3, PanelsTopLeft, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router";
import HeroPanda from "../components/HeroPanda";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal, SectionHeading } from "../components/ui";
import PricingPlan from "../components/PricingPlan";
import PlanComparison from "../components/PlanComparison";
import { plans } from "../data/catalog";

const pillars = [
  [Globe2, "Diseño que comunica", "Interfaces claras, modernas y alineadas con la identidad de cada proyecto."],
  [Zap, "Rendimiento", "Construimos experiencias rápidas, responsive y preparadas para crecer."],
  [ShieldCheck, "Tecnología con criterio", "Elegimos herramientas por lo que aportan al proyecto y mantenemos el código bajo revisión."],
];

function Words({ children, from }) {
  return children.split(" ").map((word, index) => <Fragment key={word}>{index > 0 && " "}<span className="word" style={{ "--i": from + index }}><span>{word}</span></span></Fragment>);
}

export default function Home() {
  return <PageTransition className="home">
    <section className="hero">
      <div className="hero-copy">
        <h1><Words from={0}>Webs claras.</Words> <em><Words from={2}>Carácter de panda.</Words></em></h1>
        <p>Diseñamos y desarrollamos sitios web y productos digitales con una identidad clara, tecnología bien pensada y una experiencia hecha para cada proyecto.</p>
        <div className="hero-actions">
          <Link className="action" to="/cotizar">Solicitar presupuesto <ArrowRight size={17}/></Link>
          <Link className="text-link" to="/servicios">Explorar servicios <ArrowRight size={17}/></Link>
        </div>
      </div>
      <HeroPanda/>
    </section>

    <section className="home-section home-pricing-preview">
      <SectionHeading eyebrow="Planes de desarrollo" title="Empieza con un alcance claro." copy="Tres puntos de partida para que puedas orientarte antes de solicitar una propuesta personalizada." />
      <div className="pricing-grid">{plans.map((plan, i) => <Reveal key={plan.id} delay={i * .07}><PricingPlan plan={plan} featured={i === 1} /></Reveal>)}</div>
      <PlanComparison/><div className="pricing-forward"><span>¿No sabes cuál encaja?</span><Link to="/guia">Usa el diagnóstico PandaTech <ArrowRight size={15}/></Link></div>
    </section>

    <section className="home-features"><SectionHeading eyebrow="Cómo trabajamos" title="Tecnología sin ruido." copy="Cada proyecto parte de una necesidad concreta y termina en una solución que puedes entender, usar y hacer crecer."/><div className="feature-grid">{pillars.map(([Icon,title,copy],i)=><Reveal delay={i*.1} key={title}><article className="feature-card"><Icon/><h3>{title}</h3><p>{copy}</p></article></Reveal>)}</div></section>

    <section className="home-section services-preview"><SectionHeading eyebrow="Servicios" title="Desde una web hasta una solución completa." align="left"/><div className="service-preview-grid"><Reveal><Link to="/servicios"><Layers3/><h3>Desarrollo web</h3><p>Webs corporativas, landing pages, portfolios, catálogos y experiencias digitales.</p><b>Explorar servicio <ArrowRight/></b></Link></Reveal><Reveal delay={.1}><Link to="/servicios"><Globe2/><h3>Aplicaciones web</h3><p>Herramientas y plataformas con autenticación, datos, paneles y funcionalidades a medida.</p><b>Explorar servicio <ArrowRight/></b></Link></Reveal><Reveal delay={.2}><Link to="/servicios"><Sparkles/><h3>Soluciones personalizadas</h3><p>Cuando tu proyecto no cabe en un paquete, diseñamos una solución alrededor de tus requisitos.</p><b>Hablar del proyecto <ArrowRight/></b></Link></Reveal></div></section>

    <section className="diagnostic-banner"><Reveal><div><Eyebrow>Diagnóstico PandaTech</Eyebrow><h2>Describe lo que necesitas. Nosotros te orientamos.</h2><p>Selecciona tus objetivos y nuestro motor de recomendación analizará la combinación para sugerir un tipo de solución y un punto de partida.</p></div><Link className="action" to="/guia">Abrir diagnóstico <ArrowRight/></Link></Reveal></section>

    <section className="home-section project-home-preview"><SectionHeading eyebrow="Proyectos" title="Necesidades reales. Soluciones concretas." copy="Consulta algunos de los proyectos que utilizamos para mostrar cómo planteamos diferentes tipos de producto digital."/><div className="mini-project-grid"><Link to="/proyectos"><span>Proyecto real</span><h3><Landmark aria-hidden="true"/>TRIMATER</h3><p>Presencia digital, contenidos y recursos organizados en una experiencia institucional.</p><b>Ver proyectos <ArrowRight size={15}/></b></Link><Link to="/proyectos"><span>Proyecto real</span><h3><GraduationCap aria-hidden="true"/>AulaControl</h3><p>Aplicación educativa para grupos, estudiantes y control de asistencia.</p><b>Ver proyectos <ArrowRight size={15}/></b></Link><Link to="/proyectos"><span>Proyecto propio</span><h3><PanelsTopLeft aria-hidden="true"/>PandaTech Studio</h3><p>La plataforma que reúne servicios, orientación, precios y solicitudes de presupuesto.</p><b>Ver proyectos <ArrowRight size={15}/></b></Link></div></section>

    <section className="final-cta"><Reveal><Eyebrow>¿Tienes un proyecto?</Eyebrow><h2>Hablemos de lo que quieres <em>construir.</em></h2><p>Cuéntanos tu idea. Revisaremos tus necesidades y prepararemos una propuesta acorde al proyecto.</p><Link to="/cotizar" className="action">Solicitar presupuesto <ArrowRight/></Link></Reveal></section>
  </PageTransition>;
}

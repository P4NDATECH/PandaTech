import { Check, ArrowRight, Globe2, Sparkles, Code2 } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal } from "../components/ui";
import { webPlans } from "../data/catalog";

const process = [[Globe2, "01", "Hablamos", "Definimos qué necesitas, qué quieres transmitir y qué debe hacer la web."], [Sparkles, "02", "Diseñamos", "Creamos una interfaz moderna, responsive y alineada con tu marca."], [Code2, "03", "Construimos", "Desarrollamos, optimizamos, probamos y dejamos el proyecto listo para publicar."]];

export default function WebServices() {
  return <PageTransition className="services-page">
    <section className="page-hero services-hero"><Reveal><Eyebrow>PandaTech Web Studio</Eyebrow><h1>Tu página web.<br /><em>Sin plantillas aburridas.</em></h1><p>Diseñamos y desarrollamos sitios web modernos para negocios, proyectos, creadores y marcas. Tú pones la idea; nosotros la convertimos en una web que se ve y funciona como debe.</p><div className="hero-actions"><Link className="action" to="/cotizar">Quiero mi web <ArrowRight size={16} /></Link><a className="text-link" href="#planes">Ver precios <ArrowRight size={16} /></a></div></Reveal><Reveal delay={.12}><div className="services-showcase"><div className="browser-top"><i/><i/><i/><span>tuproyecto.es</span></div><div className="browser-body"><small>PANDATECH WEB</small><strong>Tu proyecto<br /><em>merece verse así.</em></strong><span>Diseño · Desarrollo · Optimización</span></div></div></Reveal></section>
    <section id="planes" className="pricing-section"><Reveal><Eyebrow>Catálogo web</Eyebrow><h2>Elige cómo <em>empezamos.</em></h2><p className="pricing-intro">Precios orientativos para proyectos estándar. Si tu idea necesita algo especial, hacemos una propuesta a medida.</p></Reveal><div className="pricing-grid">{webPlans.map((plan, i) => <Reveal delay={i * .08} key={plan.id}><article className={`pricing-card ${plan.popular ? "popular" : ""}`}>{plan.popular && <span className="popular-badge">MÁS ELEGIDO</span>}<div className="pricing-head"><div><small>PLAN</small><h3>{plan.name}</h3></div><b>{plan.price}</b></div><p>{plan.description}</p><ul>{plan.features.map(feature => <li key={feature}><Check size={15} />{feature}</li>)}</ul><Link to={`/cotizar?plan=${plan.id}`} className="pricing-button">Solicitar este plan <ArrowRight size={15} /></Link></article></Reveal>)}</div></section>
    <section className="web-process"><Reveal><Eyebrow>Cómo trabajamos</Eyebrow><h2>De idea a web <em>sin humo.</em></h2></Reveal><div className="process-grid">{process.map(([Icon, number, title, copy], i) => <Reveal delay={i * .08} key={number}><article><span>{number}</span><Icon /><h3>{title}</h3><p>{copy}</p></article></Reveal>)}</div></section>
    <section className="final-cta"><Reveal><Eyebrow>¿Listo?</Eyebrow><h2>Cuéntanos qué quieres <em>construir.</em></h2><p>Cuanto más nos cuentes, mejor podremos orientarte con el diseño, las funciones y el precio.</p><Link className="action" to="/cotizar">Pedir cotización <ArrowRight size={16} /></Link></Reveal></section>
  </PageTransition>;
}

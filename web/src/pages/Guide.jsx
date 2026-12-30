import { priceText } from "../data/price";
import { plans as catalogPlans } from "../data/catalog";
import { useMemo, useState } from "react";
import { ArrowRight, Check, ChevronRight, CircleHelp, Code2, Database, Globe2, Layers3, ShoppingCart, Workflow, Users, CalendarDays, PlugZap } from "lucide-react";
import { Link } from "react-router";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal, SectionHeading } from "../components/ui";

const needs = [
  { id: 1, icon: Globe2, title: "Presentar mi negocio", copy: "Quiero una presencia profesional para explicar quién soy, qué hago y cómo contactarme." },
  { id: 2, icon: Users, title: "Conseguir clientes", copy: "Quiero convertir visitas en contactos, solicitudes o clientes potenciales." },
  { id: 3, icon: ShoppingCart, title: "Vender online", copy: "Quiero vender productos o servicios por Internet y gestionar pedidos." },
  { id: 4, icon: Users, title: "Gestionar usuarios", copy: "Necesito cuentas, inicios de sesión, perfiles o diferentes tipos de usuario." },
  { id: 5, icon: CalendarDays, title: "Gestionar reservas", copy: "Quiero que mis clientes puedan reservar citas, clases, servicios o espacios." },
  { id: 6, icon: Database, title: "Gestionar datos", copy: "Necesito guardar información, consultar registros, estadísticas o un panel administrativo." },
  { id: 7, icon: Workflow, title: "Automatizar procesos", copy: "Quiero reducir tareas manuales y hacer que diferentes pasos ocurran automáticamente." },
  { id: 8, icon: PlugZap, title: "Conectar herramientas", copy: "Necesito APIs, pagos, correo, CRM, analítica u otros servicios externos conectados." },
  { id: 9, icon: Code2, title: "Crear un sistema propio", copy: "Tengo una idea específica y necesito una solución diseñada alrededor de mi forma de trabajar." },
];

function recommend(selected) {
  const s = new Set(selected);
  const has = (...ids) => ids.some(id => s.has(id));
  const all = (...ids) => ids.every(id => s.has(id));

  if (selected.length === 0) return null;

  if (s.has(3) && (has(4, 6, 7, 8, 9))) {
    return { solution: "Ecommerce personalizado", plan: "custom", reason: "Quieres vender online y además necesitas lógica, datos, integraciones o procesos propios. Una tienda estándar podría quedarse corta." };
  }
  if (s.has(3)) {
    return { solution: "Tienda online", plan: "custom", reason: "Tu necesidad principal es vender por Internet. La prioridad es una experiencia de compra clara, catálogo, pedidos y una base preparada para crecer." };
  }
  if (has(4, 6, 9) || (s.has(7) && has(6, 8))) {
    return { solution: "Aplicación web / sistema personalizado", plan: "custom", reason: "Hay usuarios, datos o procesos internos implicados. Esto ya se parece más a un sistema que a una web informativa." };
  }
  if (s.has(5) && s.has(4)) {
    return { solution: "Aplicación web de reservas", plan: "custom", reason: "Necesitas que tus usuarios entren, consulten disponibilidad y gestionen reservas. Una aplicación web encaja mejor." };
  }
  if (s.has(5)) {
    return { solution: "Web con sistema de reservas", plan: "business", reason: "Tu objetivo puede resolverse con una web profesional acompañada de un sistema de reservas integrado." };
  }
  if (s.has(7) || s.has(8)) {
    return { solution: "Solución web con integraciones", plan: "custom", reason: "Necesitas que la web se comunique con otras herramientas o automatice procesos. El alcance depende de las integraciones." };
  }
  if (all(1, 2) || s.has(2)) {
    return { solution: "Web orientada a captación", plan: "business", reason: "No solo quieres estar en Internet: quieres que la web ayude a generar oportunidades y transmitir confianza." };
  }
  return { solution: "Página web profesional", plan: "starter", reason: "Tu necesidad principal es presentar tu actividad de forma clara, profesional y preparada para evolucionar." };
}

const planPriceLabel = id => {
  const plan = catalogPlans.find(item => item.id === id);
  return plan ? `${plan.name} · ${plan.from ? "desde " : ""}${priceText(plan)} (IVA no incluido)` : "A medida";
};

export default function Guide() {
  const [selected, setSelected] = useState([]);
  const recommendation = useMemo(() => recommend(selected), [selected]);
  const toggle = id => setSelected(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);

  return <PageTransition>
    <section className="page-hero guide-hero"><Reveal><Eyebrow>Guía de soluciones</Eyebrow><h1>¿Qué solución necesitas <em>realmente?</em></h1><p>No necesitas conocer la terminología técnica. Selecciona lo que quieres conseguir y te mostraremos qué tipo de solución encaja mejor con tus necesidades.</p></Reveal></section>

    <section className="guide-section"><SectionHeading eyebrow="Antes de empezar" title="Las diferencias, de forma clara." copy="Cada solución responde a una necesidad diferente. Te explicamos sus características para que puedas tomar una decisión informada."/><div className="solution-explainer">
      {[
        [Globe2, "Página web", "Presenta información y comunica tu negocio, marca, servicios o proyecto.", "Ejemplo: una empresa que quiere explicar sus servicios y recibir contactos."],
        [Layers3, "Aplicación web", "Permite que los usuarios interactúen con datos, cuentas y funcionalidades desde el navegador.", "Ejemplo: una plataforma donde cada usuario tiene su cuenta y puede hacer acciones."],
        [Workflow, "Sistema personalizado", "Une funcionalidades, datos, procesos e integraciones para resolver una necesidad específica.", "Ejemplo: una herramienta interna para gestionar operaciones de una empresa."]
      ].map(([Icon,title,copy,example],i)=><Reveal key={title} delay={i*.08}><article className="solution-card"><Icon/><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p><small>{example}</small></article></Reveal>)}
    </div></section>

    <section className="guide-diagnostic"><SectionHeading eyebrow="Diagnóstico PandaTech" title="Define las necesidades de tu proyecto." copy="JARVIS utiliza un motor de recomendación basado en reglas para cruzar tus necesidades y sugerir una solución coherente. No se envían tus respuestas a un servicio de inteligencia artificial externo."/><div className="diagnostic-grid"><div className="need-list">{needs.map(({id,icon:Icon,title,copy})=>{const active=selected.includes(id);return <button key={id} className={`need-option ${active?"selected":""}`} onClick={()=>toggle(id)} aria-pressed={active}><span className="need-number">{String(id).padStart(2,"0")}</span><span className="need-icon"><Icon/></span><span className="need-copy"><b>{title}</b><small>{copy}</small></span><span className="need-check">{active?<Check/>:<ChevronRight/>}</span></button>})}</div>
      <aside className={`jarvis-recommendation ${recommendation?"has-result":""}`}><div className="jarvis-header"><div className="jarvis-mark">J</div><div><Eyebrow>JARVIS · Motor de recomendación</Eyebrow><h3>{recommendation?"JARVIS te recomienda":"Tu recomendación aparecerá aquí"}</h3></div></div>{recommendation?<><div className="recommendation-main"><span>Solución recomendada</span><strong>{recommendation.solution}</strong><p>{recommendation.reason}</p></div><div className="recommendation-plan"><span>Punto de partida</span><b>{planPriceLabel(recommendation.plan)}</b></div><Link className="action" to={`/cotizar?plan=${recommendation.plan}`}>Hablar sobre esta solución <ArrowRight size={16}/></Link></>:<div className="recommendation-empty"><CircleHelp/><p>Selecciona una o varias necesidades. El sistema analizará la combinación, no solo una respuesta aislada.</p></div>}</aside></div></section>

    <section className="guide-cta"><Reveal><Eyebrow>¿Sigues sin tenerlo claro?</Eyebrow><h2>No necesitas conocimientos técnicos.</h2><p>Explícanos qué quieres conseguir con tus propias palabras. Nosotros nos encargamos de convertirlo en una solución.</p><Link to="/cotizar" className="action">Describir mi proyecto <ArrowRight/></Link></Reveal></section>
  </PageTransition>;
}

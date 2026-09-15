import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal } from "../components/ui";

const resources = [
  { tag: "Guía", date: "PandaTech", title: "¿Qué diferencia hay entre una página web y una aplicación web?", copy: "Una explicación práctica para entender qué tipo de solución puede necesitar un negocio antes de solicitar un presupuesto.", href: "/guia", label: "Ver guía" },
  { tag: "Servicios", date: "PandaTech", title: "Cómo definimos el alcance de un proyecto digital", copy: "Qué información necesitamos para estimar un proyecto y por qué el alcance es importante antes de comenzar el desarrollo.", href: "/servicios", label: "Ver servicios" },
  { tag: "Presupuesto", date: "PandaTech", title: "Cómo preparar una solicitud de presupuesto", copy: "Una referencia para describir objetivos, funcionalidades, contenido e integraciones sin necesidad de conocimientos técnicos.", href: "/cotizar", label: "Solicitar presupuesto" },
];

export default function News() {
  return <PageTransition><section className="page-hero"><Reveal><Eyebrow>Recursos PandaTech</Eyebrow><h1>Información para tomar mejores <em>decisiones digitales.</em></h1><p>Guías y recursos prácticos sobre diseño, desarrollo web y soluciones digitales.</p></Reveal></section><section className="news-grid">{resources.map((item, i) => <Reveal key={item.title} delay={i * .08}><article className="news-card"><div><span>{item.tag}</span><small>{item.date}</small></div><h2>{item.title}</h2><p>{item.copy}</p><Link className="news-link" to={item.href}>{item.label} <ArrowUpRight size={14}/></Link></article></Reveal>)}</section></PageTransition>;
}

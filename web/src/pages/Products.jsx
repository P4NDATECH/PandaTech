import { Link } from "react-router-dom";
import { Bot, Gauge, MonitorCog, ArrowRight } from "lucide-react";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal } from "../components/ui";
import { products } from "../data/catalog";

const icons = { pandaos: MonitorCog, optimizer: Gauge, jarvis: Bot };
export default function Products() { return <PageTransition className="products-page"><section className="page-hero"><Reveal><Eyebrow>El ecosistema PandaTech</Eyebrow><h1>Herramientas con<br /><em>propósito.</em></h1><p>Software pensado para reducir la distancia entre una buena idea y lo que puedes hacer con ella.</p></Reveal></section><section className="products-grid">{products.map(({ slug, name, tag, status, copy, link }, i) => { const Icon = icons[slug]; return <Reveal key={slug} delay={i * .12}><article className={`product-card ${slug === "pandaos" ? "featured-product" : ""}`}><div className="card-top"><div className="icon-tile"><Icon /></div><span>{status}</span></div><small>{tag}</small><h2>{name}</h2><p>{copy}</p><Link to={link} className="card-link">{slug === "pandaos" ? "Conocer PandaOS" : "Descubrir"} <ArrowRight size={17} /></Link></article></Reveal>})}</section></PageTransition>; }

import { Link } from "react-router-dom";
import { MonitorCog, ArrowRight } from "lucide-react";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal } from "../components/ui";
import { products } from "../data/catalog";

export default function Products() {
  return <PageTransition className="products-page">
    <section className="page-hero"><Reveal><Eyebrow>El producto de PandaTech</Eyebrow><h1>Una idea.<br /><em>Bien ejecutada.</em></h1><p>PandaTech concentra ahora su desarrollo de producto en PandaOS: nuestro sistema optimizado para Windows, gaming y privacidad.</p></Reveal></section>
    <section className="products-grid single-product-grid">{products.map(({ name, tag, status, copy, link }) => <Reveal key={name}><article className="product-card featured-product"><div className="card-top"><div className="icon-tile"><MonitorCog /></div><span>{status}</span></div><small>{tag}</small><h2>{name}</h2><p>{copy}</p><Link to={link} className="card-link">Conocer PandaOS <ArrowRight size={17} /></Link></article></Reveal>)}</section>
    <section className="product-services-cta"><Reveal><Eyebrow>¿Tienes un proyecto?</Eyebrow><h2>También construimos <em>tu web.</em></h2><p>Si necesitas una página para tu negocio, marca o proyecto, mira nuestros planes y pide una cotización.</p><Link className="action" to="/servicios">Ver planes web <ArrowRight size={16} /></Link></Reveal></section>
  </PageTransition>;
}

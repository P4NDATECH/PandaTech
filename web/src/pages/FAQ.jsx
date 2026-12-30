import { useState } from "react";
import { ArrowRight, Euro, LayoutTemplate, Plus, Route, Search, Wrench } from "lucide-react";
import { Link } from "react-router";
import { faqGroups, searchFaqs } from "../data/faqs";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal } from "../components/ui";

const icons = { precios: Euro, proceso: Route, soluciones: LayoutTemplate, despues: Wrench };

export default function FAQ() {
  const [query, setQuery] = useState("");
  const groups = searchFaqs(query);
  const count = groups.reduce((total, group) => total + group.items.length, 0);
  return <PageTransition>
    <section className="page-hero compact"><Reveal><Eyebrow>Preguntas frecuentes</Eyebrow><h1>¿Tienes una duda? <em>Resuélvela aquí.</em></h1>
      <label className="faq-search"><Search size={20} aria-hidden="true"/><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Busca por ejemplo: precio, plazo…" aria-label="Buscar en las preguntas"/></label>
      <p className="faq-count" role="status">{query.trim() && (count ? `${count} ${count === 1 ? "respuesta encontrada" : "respuestas encontradas"}` : "No hemos encontrado esa duda. Prueba con otra palabra o escríbenos.")}</p>
    </Reveal></section>

    <section className="faq-page">
      {!query.trim() && <nav className="faq-topics" aria-label="Temas">{faqGroups.map(group => { const Icon = icons[group.id]; return <Link key={group.id} to={`#${group.id}`}><Icon size={26} aria-hidden="true"/><b>{group.title}</b><span>{group.copy}</span></Link>; })}</nav>}
      {groups.map(group => { const Icon = icons[group.id]; return <section className="faq-group" id={group.id} key={group.id}>
        <h2><Icon size={26} aria-hidden="true"/>{group.title}</h2>
        <div className="faq-list">{group.items.map(item => <details key={item.q}>
          <summary><span><b>{item.q}</b><small>{item.short}</small></span><Plus size={22} aria-hidden="true"/></summary>
          <div className="faq-answer"><p>{item.more}</p>{item.link && <Link className="text-link" to={item.link[0]}>{item.link[1]} <ArrowRight size={16} aria-hidden="true"/></Link>}</div>
        </details>)}</div>
      </section>; })}
    </section>

    <section className="final-cta"><Reveal><Eyebrow>¿No está tu pregunta?</Eyebrow><h2>Cuéntanos tu caso y <em>te orientamos.</em></h2><p>Escríbenos con tus palabras. No necesitas saber qué tipo de web quieres.</p><Link to="/cotizar" className="action">Contar mi caso <ArrowRight size={18} aria-hidden="true"/></Link></Reveal></section>
  </PageTransition>;
}

import { useState } from "react";
import { ArrowRight, ChevronDown, CheckCircle2 } from "lucide-react";
import { Link } from "react-router";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal, SectionHeading } from "../components/ui";
import { projects } from "../data/catalog";

export default function Projects() {
  const [open, setOpen] = useState(null);
  return <PageTransition>
    <section className="page-hero">
      <Reveal><Eyebrow>Trabajo seleccionado</Eyebrow><h1>Proyectos construidos con <em>un propósito.</em></h1><p>Una selección de proyectos reales y un escenario conceptual que muestran cómo abordamos diferentes necesidades digitales.</p></Reveal>
    </section>
    <section className="home-section projects-intro">
      <SectionHeading eyebrow="Casos de estudio" title="Primero entendemos el problema. Después construimos la solución." copy="No presentamos métricas que no podamos demostrar. En cada caso explicamos qué se buscaba resolver y qué tipo de solución se planteó." />
      <div className="case-grid project-cases">
        {projects.map((project, i) => {
          const expanded = open === project.id;
          return <Reveal key={project.id} delay={i * .06}>
            <article className={`case-card ${expanded ? "is-open" : ""}`}>
              <div className="case-card-top"><span className="case-number">0{i + 1}</span><span className="case-status">{project.status}</span></div>
              <span className="case-type">{project.type}</span>
              <h2>{project.name}</h2>
              <p>{project.copy}</p>
              <button className="case-toggle" onClick={() => setOpen(expanded ? null : project.id)} aria-expanded={expanded}>
                {expanded ? "Ocultar caso" : "Ver qué necesitaban"}<ChevronDown className={expanded ? "rotated" : ""} size={17} />
              </button>
              {expanded && <div className="case-details">
                <div><span>Necesidades</span><ul>{project.needs.map(item => <li key={item}><CheckCircle2 size={15} />{item}</li>)}</ul></div>
                <div><span>Solución planteada</span><p>{project.solution}</p></div>
              </div>}
            </article>
          </Reveal>;
        })}
      </div>
    </section>
    <section className="project-cta"><Reveal><Eyebrow>Tu proyecto puede ser el siguiente</Eyebrow><h2>Cuéntanos qué necesitas <em>resolver.</em></h2><p>Analizamos el objetivo, definimos el alcance y proponemos la solución adecuada antes de comenzar.</p><Link className="action" to="/cotizar">Solicitar presupuesto <ArrowRight size={16} /></Link></Reveal></section>
  </PageTransition>;
}

import { useState } from "react";
import { ArrowUpRight, ChevronDown, CheckCircle2, ExternalLink } from "lucide-react";
import { Link } from "react-router";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal, SectionHeading } from "../components/ui";
import { projects } from "../data/catalog";

const previewThemes = {
  trimater: ["TRIMATER", "Información · Galería · Recursos", "institutional"],
  aulacontrol: ["AulaControl", "Grupos · Asistencia · Estudiantes", "education"],
  "pandatech-studio": ["PandaTech", "Web Studio · Proyectos · Soluciones", "studio"],
  "nexo-office": ["NexoOffice", "Clientes · Proyectos · Seguimiento", "office"],
};

function ProjectPreview({ project }) {
  const [label, nav, theme] = previewThemes[project.id] || [project.name, project.type, "studio"];
  return (
    <div className={`project-browser project-browser-${theme}`}>
      <div className="project-browser-bar"><span/><span/><span/><small>{project.id}.pandatech</small><ExternalLink size={13}/></div>
      <div className="project-browser-content">
        <div className="project-mini-nav"><b>{label}</b><i>{nav}</i></div>
        <div className="project-preview-copy"><span>01 / EXPERIENCIA DIGITAL</span><strong>{label}<em>{theme === "education" ? " para simplificar." : " con intención."}</em></strong><p>Diseño limpio, navegación clara y una experiencia pensada para cada pantalla.</p><div className="project-preview-lines"><i/><i/><i/></div></div>
        <div className="project-preview-orbit"/>
      </div>
    </div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);
  return <PageTransition>
    <section className="page-hero projects-hero">
      <Reveal><Eyebrow>PandaTech Web Studio</Eyebrow><h1>Webs que convierten una idea en una <em>experiencia.</em></h1><p>Una selección de proyectos reales y conceptuales que muestran cómo diseñamos, desarrollamos y damos forma a productos digitales.</p><div className="projects-hero-meta"><span>04 proyectos</span><span>Diseño · Desarrollo · Producto</span></div></Reveal>
    </section>

    <section className="projects-showcase">
      <SectionHeading eyebrow="Proyectos seleccionados" title="Cada proyecto tiene su propia forma de existir." copy="No usamos una fórmula única. Adaptamos la arquitectura, la interfaz y la tecnología al objetivo de cada proyecto." />
      <div className="project-showcase-list">
        {projects.map((project, i) => {
          const expanded = open === project.id;
          return <Reveal key={project.id} delay={i * .08}>
            <article className={`project-showcase-card ${expanded ? "is-open" : ""}`}>
              <ProjectPreview project={project} />
              <div className="project-showcase-info">
                <div className="project-card-heading"><div><span className="case-number">0{i + 1}</span><span className="case-type">{project.type}</span></div><span className="case-status">{project.status}</span></div>
                <h2>{project.name}</h2>
                <p>{project.copy}</p>
                <div className="project-card-actions"><button className="case-toggle" onClick={() => setOpen(expanded ? null : project.id)} aria-expanded={expanded}>{expanded ? "Ocultar detalles" : "Ver detalles"}<ChevronDown className={expanded ? "rotated" : ""} size={16}/></button><span className="project-index">{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span></div>
                {expanded && <div className="case-details">
                  <div><span>Necesidades</span><ul>{project.needs.map(item => <li key={item}><CheckCircle2 size={15}/>{item}</li>)}</ul></div>
                  <div><span>Solución planteada</span><p>{project.solution}</p></div>
                </div>}
              </div>
            </article>
          </Reveal>;
        })}
      </div>
    </section>

    <section className="project-cta project-cta-premium"><Reveal><div className="project-cta-mark"><ArrowUpRight size={20}/></div><Eyebrow>Tu proyecto puede ser el siguiente</Eyebrow><h2>Hagamos algo que <em>merezca ser visto.</em></h2><p>Cuéntanos qué quieres construir y definimos contigo la mejor forma de llevarlo a la web.</p><Link className="action" to="/cotizar">Hablar del proyecto <ArrowUpRight size={16}/></Link></Reveal></section>
  </PageTransition>;
}

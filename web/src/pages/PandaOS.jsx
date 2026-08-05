import { Link } from "react-router-dom";
import { BookOpen, Check, ChevronRight, Download, Gamepad2, HardDrive, LockKeyhole, MonitorCog, ShieldCheck, Zap } from "lucide-react";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal, SectionHeading } from "../components/ui";

const features = [
  [Gamepad2, "Optimizado para gaming", "Prioriza una experiencia fluida cuando cada frame cuenta."],
  [Zap, "Mayor rendimiento", "Menos procesos innecesarios y un sistema centrado en responder."],
  [HardDrive, "Menor consumo de RAM", "Una base más ligera para que tus aplicaciones tengan espacio."],
  [MonitorCog, "Baja latencia", "Ajustes seleccionados para una respuesta más directa del sistema."],
  [LockKeyhole, "Mejor privacidad", "Más control sobre los servicios y ajustes que afectan a tus datos."],
  [ShieldCheck, "Windows optimizado", "Familiar por fuera, afinado para lo que haces por dentro."],
  [Check, "Fácil instalación", "Una guía oficial te acompañará para empezar con confianza."],
];
const versions = [["PandaOS Preview 2 Final", "Disponible", "Versión pública actual"], ["PandaOS 1.0", "En desarrollo", "Base estable para Windows 11"]];
const faqs = [["¿PandaOS ya está disponible?", "Sí. Preview 2 Final es la versión pública disponible para descargar."], ["¿Necesito conocimientos avanzados?", "No. La instalación está acompañada por una guía oficial paso a paso."], ["¿Sobre qué versión de Windows funciona?", "PandaOS se prepara sobre una base moderna de Windows 11."]];

export default function PandaOS() {
  return <PageTransition className="pandaos-page">
    <section className="pandaos-hero">
      <Reveal><Eyebrow>El sistema PandaTech</Eyebrow><div className="os-title"><img src="/logo.png" alt="" /><span>PandaOS</span></div><h1>Tu PC, lista para<br /><em>ir más lejos.</em></h1><p>Un Windows optimizado para rendimiento, gaming y privacidad, diseñado para sentirse ligero desde el primer inicio.</p><div className="hero-actions"><a className="action" href="https://www.mediafire.com/file/qoj257jdfrwhk0d/PandaOS-Preview-2-Final.zip/file" target="_blank" rel="noreferrer"><Download size={16} />Descargar PandaOS</a><Link className="action secondary" to="/tutoriales"><BookOpen size={16} />Documentación</Link></div><div className="os-release-card"><div><span>Versión</span><b>Preview 2 Final</b></div><div><span>Estado</span><b>Disponible</b></div><div><span>Formato</span><b>ZIP</b></div><div><span>Arquitectura</span><b>x64</b></div></div><p className="os-preview-note">Esta versión es una Preview pública. Si encuentras errores puedes reportarlos en futuras versiones.</p></Reveal>
      <Reveal delay={.15}><div className="os-visual" aria-label="Vista previa de PandaOS"><img src="/logo.png" alt="Logo PandaOS" /><div className="os-panel"><span>PANDAOS · PREVIEW 2 FINAL</span><b>Rendimiento<br />sin ruido.</b><i>Windows, optimizado para ti</i></div></div></Reveal>
    </section>
    <section className="pandaos-section"><SectionHeading eyebrow="Una base más inteligente" title="Diseñado para sentir la diferencia." copy="PandaOS reduce lo superfluo para poner el rendimiento y tu control al frente." /><div className="os-feature-grid">{features.map(([Icon, title, copy], index) => <Reveal key={title} delay={index * .06}><article className="os-feature"><Icon /><h3>{title}</h3><p>{copy}</p></article></Reveal>)}</div></section>
    <section className="pandaos-details"><Reveal><article><Eyebrow>Requisitos mínimos</Eyebrow><h2>Listo para equipos reales.</h2><ul><li><Check /> Procesador de 64 bits, 2 núcleos o superior</li><li><Check /> 4 GB de RAM (8 GB recomendados)</li><li><Check /> 64 GB de almacenamiento disponible</li><li><Check /> TPM 2.0 y arranque seguro compatibles</li></ul></article></Reveal><Reveal delay={.1}><article><Eyebrow>Changelog</Eyebrow><h2>Construido con cuidado.</h2><ul><li><Check /> Base de Windows 11 optimizada</li><li><Check /> Ajustes iniciales de privacidad</li><li><Check /> Servicios y tareas revisados</li><li><Check /> Instalación guiada en preparación</li></ul></article></Reveal></section>
    <section className="pandaos-section versions"><SectionHeading eyebrow="Lanzamientos" title="Versiones de PandaOS." /><div className="version-list">{versions.map(([name, status, note]) => <Reveal key={name}><article><div><b>{name}</b><span>{note}</span></div><em>{status}</em></article></Reveal>)}</div></section>
    <section className="pandaos-section faq-section"><SectionHeading eyebrow="Preguntas frecuentes" title="Todo claro desde el principio." /><div className="faq-list">{faqs.map(([question, answer]) => <Reveal key={question}><details><summary>{question}<ChevronRight /></summary><p>{answer}</p></details></Reveal>)}</div></section>
  </PageTransition>;
}

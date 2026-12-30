import { ArrowRight, ArrowUpRight, CalendarCheck, Check, FileDown, QrCode, Users } from "lucide-react";
import { Link } from "react-router";
import AttendanceDemo from "../components/AttendanceDemo";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal } from "../components/ui";

function Browser({ address, image, alt }) {
  return <div className="browser-frame"><div className="browser-bar"><i/><i/><i/><span>{address}</span></div><img src={image} alt={alt} width="1280" height="800" loading="lazy"/></div>;
}

function DoneList({ items }) {
  return <ul className="done-list">{items.map(item => <li key={item}><Check size={18} aria-hidden="true"/>{item}</li>)}</ul>;
}

const attendanceSteps = [
  [Users, "Se prepara el grupo", "El centro registra a sus estudiantes y los organiza por grupos."],
  [QrCode, "Se escanea el QR", "Al empezar la clase se abre la sesión y se leen los códigos."],
  [CalendarCheck, "La asistencia se guarda", "Cada lectura queda registrada en la sesión de ese día."],
  [FileDown, "Se consulta y se exporta", "El historial está siempre a mano y se puede descargar."],
];

export default function References() {
  return <PageTransition>
    <section className="page-hero"><Reveal><Eyebrow>Referencias</Eyebrow><h1>Trabajo real que puedes <em>ver y probar.</em></h1><p>La mejor forma de conocernos es mirar lo que hacemos. Estos son nuestros proyectos, explicados sin tecnicismos.</p></Reveal></section>

    <section className="reference-list">
      <Reveal><article className="reference" id="trimater">
        <a className="reference-media" href="https://www.trimater.com" target="_blank" rel="noopener noreferrer" aria-label="Abrir trimater.com en una pestaña nueva"><Browser address="www.trimater.com" image="/referencias/trimater.webp" alt="Portada de la web de TRIMATER"/></a>
        <div className="reference-copy">
          <Eyebrow>Web institucional · Publicada</Eyebrow><h2>TRIMATER</h2>
          <p>Una web para dar a conocer tres advocaciones de María: Guadalupe, Lourdes y Fátima. Reúne en un solo lugar su historia, su mensaje y sus contenidos.</p>
          <DoneList items={["Páginas propias para cada advocación", "Noticias, galería de imágenes y oración", "Un espacio para compartir testimonios", "Preparada para añadir nuevos contenidos"]}/>
          <a className="action" href="https://www.trimater.com" target="_blank" rel="noopener noreferrer">Visitar trimater.com <ArrowUpRight size={18} aria-hidden="true"/></a>
        </div>
      </article></Reveal>

      <Reveal><article className="reference reference-wide" id="aulacontrol">
        <div className="reference-copy">
          <Eyebrow>Aplicación web educativa</Eyebrow><h2>AulaControl</h2>
          <p>Pasar lista en papel quita tiempo de clase y los datos se pierden. AulaControl lo resuelve con códigos QR: se escanean y la asistencia queda guardada al momento.</p>
        </div>
        <AttendanceDemo/>
        <ol className="reference-steps">{attendanceSteps.map(([Icon, title, copy]) => <li key={title}><Icon size={26} aria-hidden="true"/><h3>{title}</h3><p>{copy}</p></li>)}</ol>
      </article></Reveal>

      <Reveal><article className="reference" id="pandatech-studio">
        <div className="reference-media"><Browser address="www.pandatechstudio.com" image="/referencias/pandatech.webp" alt="Portada de la web de PandaTech"/></div>
        <div className="reference-copy">
          <Eyebrow>Proyecto propio · Estás aquí</Eyebrow><h2>PandaTech Studio</h2>
          <p>Nuestra propia web es también una muestra de cómo trabajamos: diseño, animaciones, contenido y formularios hechos por nosotros.</p>
          <DoneList items={["Guía que recomienda una solución según lo que necesitas", "Solicitud de presupuesto en seis pasos", "Comparativa de planes con precios visibles", "Adaptada a móvil, tableta y ordenador"]}/>
          <Link className="text-link" to="/guia">Probar la guía de soluciones <ArrowRight size={17} aria-hidden="true"/></Link>
        </div>
      </article></Reveal>
    </section>

    <section className="final-cta"><Reveal><Eyebrow>Tu proyecto puede ser el siguiente</Eyebrow><h2>¿Hacemos el <em>tuyo?</em></h2><p>Cuéntanos qué quieres construir y te proponemos la mejor forma de llevarlo a la web.</p><Link className="action" to="/cotizar">Solicitar presupuesto <ArrowRight size={18} aria-hidden="true"/></Link></Reveal></section>
  </PageTransition>;
}

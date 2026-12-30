import { useState } from "react";
import { AppWindow, ArrowRight, Check, Globe2, RotateCcw } from "lucide-react";
import { Link } from "react-router";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal, SectionHeading } from "../components/ui";

const checklist = [
  ["Objetivo", "Sé qué quiero conseguir: contactos, ventas, reservas o informar."],
  ["Público", "Sé quién va a usar la web."],
  ["Contenido", "Tengo textos y fotos, o sé que necesito ayuda con ellos."],
  ["Páginas", "He pensado qué apartados debería tener."],
  ["Funciones", "He anotado si necesito cuentas, pagos, reservas u otras herramientas."],
  ["Ejemplos", "Tengo una o dos webs que me gustan."],
  ["Fecha", "Sé si hay un día límite para publicarla."],
];
const comparison = [
  ["Sirve para", "Informar y captar contactos", "Trabajar con datos y cuentas"],
  ["Tus usuarios", "Leen, consultan y escriben", "Entran, guardan y gestionan"],
  ["Ejemplo", "La web de un restaurante", "Una app para pasar asistencia"],
  ["Punto de partida", "Starter o Business", "Premium"],
];
const scope = [
  ["Cuántas páginas y qué contienen", "No es igual una sola página que una web con diez apartados."],
  ["Quién prepara textos e imágenes", "Tener el contenido listo acorta los plazos."],
  ["Qué debe hacer la web", "Pagos, reservas o cuentas de usuario añaden trabajo."],
  ["Con qué se conecta", "Cada herramienta externa hay que integrarla y probarla."],
];

export default function News() {
  const [done, setDone] = useState([]);
  const toggle = id => setDone(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const ready = done.length === checklist.length;
  return <PageTransition>
    <section className="page-hero"><Reveal><Eyebrow>Recursos</Eyebrow><h1>Prepara tu web <em>sin complicarte.</em></h1><p>Una lista para organizar tus ideas y dos guías cortas para entender qué necesitas.</p></Reveal></section>

    <section className="home-section resource-prepare" id="preparar"><SectionHeading eyebrow="Lista de preparación" title="¿Qué tienes ya listo?" copy="Marca lo que tengas claro. No hace falta completarla para pedir presupuesto."/>
      <div className="prepare-grid">
        <div className="prepare-list">{checklist.map(([title, copy]) => <label key={title}><input type="checkbox" checked={done.includes(title)} onChange={() => toggle(title)}/><i><Check size={16} aria-hidden="true"/></i><span><b>{title}</b>{copy}</span></label>)}</div>
        <aside className="prepare-status"><strong>{done.length}<small> de {checklist.length}</small></strong><div className="prepare-track"><i style={{ transform: `scaleX(${done.length / checklist.length})` }}/></div>
          <p role="status">{ready ? "Lo tienes todo. Con esto podemos prepararte una propuesta muy ajustada." : done.length > 3 ? "Vas muy bien. Ya puedes pedir presupuesto y completar el resto con nosotros." : "Empieza por el objetivo. Lo demás lo podemos definir contigo."}</p>
          <Link className="action" to="/cotizar">Pedir presupuesto <ArrowRight size={18} aria-hidden="true"/></Link>
          {done.length > 0 && <button type="button" className="prepare-reset" onClick={() => setDone([])}><RotateCcw size={16} aria-hidden="true"/>Empezar de nuevo</button>}
        </aside>
      </div>
    </section>

    <section className="home-section"><SectionHeading eyebrow="Guía rápida" title="¿Página web o aplicación?"/>
      <Reveal><table className="simple-table"><thead><tr><td/><th scope="col"><Globe2 size={24} aria-hidden="true"/>Página web</th><th scope="col"><AppWindow size={24} aria-hidden="true"/>Aplicación web</th></tr></thead><tbody>{comparison.map(([label, page, app]) => <tr key={label}><th scope="row">{label}</th><td>{page}</td><td>{app}</td></tr>)}</tbody></table>
      <Link className="text-link" to="/guia">Descubrir cuál necesito <ArrowRight size={17} aria-hidden="true"/></Link></Reveal>
    </section>

    <section className="home-section"><SectionHeading eyebrow="Guía rápida" title="De qué depende el precio." copy="El alcance es todo lo que incluye tu proyecto. Estas cuatro cosas son las que más lo cambian."/>
      <div className="scope-grid">{scope.map(([title, copy], i) => <Reveal key={title} delay={i * .06}><h3>{title}</h3><p>{copy}</p></Reveal>)}</div>
      <Link className="text-link" to="/servicios">Ver planes y precios <ArrowRight size={17} aria-hidden="true"/></Link>
    </section>
  </PageTransition>;
}

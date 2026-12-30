import { plans } from "../data/catalog";
import { ChevronDown } from "lucide-react";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal, SectionHeading } from "../components/ui";

const priceText = plans.map(plan => `${plan.name} ${plan.from ? "parte desde " : "cuesta "}${plan.eur.toLocaleString("es-ES")} €`).join(", ").replace(/, ([^,]*)$/, " y $1");
const faqs = [
  ["¿Qué diferencia hay entre una página web y una aplicación web?", "Una página web presenta información y facilita acciones como contactar, consultar servicios o navegar por contenidos. Una aplicación web permite además que los usuarios trabajen con cuentas, datos, procesos y funcionalidades desde el navegador."],
  ["¿Cuál es el precio de una web?", `${priceText}. Son precios sin IVA. El presupuesto final depende del alcance, contenido, funcionalidades e integraciones.`],
  ["¿Los precios incluyen dominio y alojamiento?", "Los costes de dominio, alojamiento y servicios de terceros se revisan según el proyecto y se especifican en la propuesta antes de comenzar."],
  ["¿Tengo que saber programación para trabajar con PandaTech?", "No. El objetivo de la fase inicial es precisamente convertir tus objetivos y necesidades en una definición técnica que puedas entender y aprobar."],
  ["¿Puedo solicitar solo una parte del proyecto?", "Sí. Podemos estudiar proyectos de diseño, desarrollo, integración o evolución siempre que el alcance sea claro y técnicamente viable."],
  ["¿Cuánto tarda un proyecto?", "El plazo depende del alcance. Una web corporativa puede resolverse en unas semanas, mientras que una aplicación o sistema personalizado requiere planificación, desarrollo y pruebas adicionales. El calendario estimado se acuerda antes de comenzar."],
  ["¿Qué ocurre después de solicitar presupuesto?", "Revisamos la información, identificamos las cuestiones que necesitemos aclarar y, cuando el alcance sea suficiente, preparamos una propuesta con solución, alcance, calendario estimado y presupuesto."],
  ["¿Puedo contratar mantenimiento después del lanzamiento?", "Sí. Podemos plantear mantenimiento, correcciones y evolución continua como un servicio independiente, según las necesidades del proyecto."],
  ["¿Trabajáis con clientes fuera de España?", "Sí. El trabajo puede gestionarse de forma remota y la propuesta se adapta a la ubicación y necesidades del cliente."],
  ["¿Qué información necesitáis para empezar?", "Es suficiente con explicar qué quieres conseguir, para quién es el proyecto y qué funcionalidades consideras importantes. Si todavía no tienes una definición técnica, la Guía de soluciones puede ayudarte."],
];

export default function FAQ() {
  return <PageTransition>
    <section className="page-hero compact"><Reveal><Eyebrow>Preguntas frecuentes</Eyebrow><h1>Respuestas claras antes de <em>empezar.</em></h1><p>Una referencia rápida para entender nuestros servicios, precios, proceso y alcance.</p></Reveal></section>
    <section className="faq-page"><SectionHeading eyebrow="FAQ" title="Lo que nuestros clientes suelen preguntar."/><div className="faq-list">{faqs.map(([question, answer], i) => <Reveal key={question} delay={i * .025}><details><summary>{question}<ChevronDown size={18}/></summary><p>{answer}</p></details></Reveal>)}</div></section>
  </PageTransition>;
}

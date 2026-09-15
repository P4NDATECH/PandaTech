import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal, SectionHeading } from "../components/ui";

const sections = [
  {
    title: "Aviso legal",
    body: [
      "PandaTech es un estudio independiente dedicado al diseño y desarrollo de sitios web, aplicaciones web y soluciones digitales personalizadas.",
      "Este sitio tiene carácter informativo y permite solicitar presupuestos de servicios. La información comercial publicada puede actualizarse para reflejar cambios en el catálogo, alcance o condiciones de los servicios.",
      "La identidad jurídica completa del titular, incluyendo nombre o razón social, NIF y domicilio, deberá incorporarse antes de utilizar este sitio como canal comercial definitivo. No se han inventado esos datos en esta versión."
    ]
  },
  {
    title: "Privacidad",
    body: [
      "Los formularios de PandaTech están destinados exclusivamente a recibir solicitudes de información y presupuestos. Los datos facilitados se utilizarán para responder a la solicitud y, cuando corresponda, preparar una propuesta comercial.",
      "No se venden ni se ceden los datos personales para fines publicitarios. Los datos se conservarán durante el tiempo necesario para gestionar la solicitud y cumplir las obligaciones legales aplicables.",
      "La información sobre el responsable del tratamiento, datos de contacto y procedimiento para ejercer derechos deberá completarse con los datos jurídicos definitivos del titular antes de la puesta en producción comercial."
    ]
  },
  {
    title: "Cookies",
    body: [
      "La versión actual del sitio está diseñada para funcionar sin depender de cookies publicitarias ni de herramientas de seguimiento de terceros.",
      "Si posteriormente se incorpora analítica, publicidad, mapas, vídeos incrustados u otros servicios que utilicen cookies o tecnologías similares, la política se actualizará y se implementará el mecanismo de consentimiento que corresponda antes de activar las cookies no necesarias."
    ]
  },
  {
    title: "Condiciones de servicio",
    body: [
      "Los servicios se presupuestan según el alcance acordado con cada cliente. Los precios publicados son puntos de partida y no constituyen una aceptación automática de un encargo.",
      "Antes de comenzar un proyecto se definirán por escrito el alcance, entregables, calendario estimado, precio, forma de pago, responsabilidades sobre contenidos y cualquier servicio de terceros necesario.",
      "Los cambios de alcance solicitados después de la aprobación del proyecto podrán requerir una revisión de calendario y presupuesto."
    ]
  }
];

export default function Legal() {
  return <PageTransition>
    <section className="page-hero compact"><Reveal><Eyebrow>Información legal</Eyebrow><h1>Transparencia y <em>confianza.</em></h1><p>Información sobre el funcionamiento del sitio, privacidad, cookies y contratación de servicios.</p></Reveal></section>
    <section className="legal-grid">
      {sections.map((section, i) => <Reveal key={section.title} delay={i * .06}><article><Eyebrow>{section.title}</Eyebrow>{section.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</article></Reveal>)}
    </section>
    <section className="home-section legal-note"><SectionHeading eyebrow="Antes de la publicación comercial" title="Información jurídica pendiente de identificación." copy="La redacción de estas políticas no sustituye la identificación legal del titular. Para publicar el sitio como canal comercial definitivo habrá que añadir los datos jurídicos reales del responsable y adaptar las cláusulas a la actividad y servicios contratados." /></section>
  </PageTransition>;
}

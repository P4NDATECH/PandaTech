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
    id: "privacidad",
    title: "Privacidad",
    body: [
      "Los formularios de PandaTech están destinados exclusivamente a recibir solicitudes de información y presupuestos. Los datos facilitados se utilizarán para responder a la solicitud y, cuando corresponda, preparar una propuesta comercial.",
      "El envío de solicitudes utiliza el proveedor de correo Resend cuando está configurado. El titular deberá confirmar los proveedores, las garantías de transferencia y los plazos de conservación aplicables antes de la publicación comercial.",
      "Para evitar envíos abusivos, el formulario limita las solicitudes por dirección IP y por correo, que se guardan cifradas de forma irreversible durante un máximo de 24 horas. Cuando está activada, la comprobación antibots la realiza Cloudflare Turnstile, que trata datos técnicos del navegador y la dirección IP.",
      "Puedes solicitar acceso, rectificación, supresión, limitación, oposición o portabilidad cuando proceda. El titular debe publicar un canal de contacto para ejercer estos derechos y explicar cómo tramitar las solicitudes. También podrás acudir a la autoridad de control competente. El canal y los datos del responsable están pendientes de completar antes de la publicación comercial."
    ]
  },
  {
    id: "cookies",
    title: "Cookies",
    body: [
      "La versión actual del sitio está diseñada para funcionar sin depender de cookies publicitarias ni de herramientas de seguimiento de terceros.",
      "Si posteriormente se incorpora analítica, publicidad, mapas, vídeos incrustados u otros servicios que utilicen cookies o tecnologías similares, la política se actualizará y se implementará el mecanismo de consentimiento que corresponda antes de activar las cookies no necesarias."
    ]
  },
  {
    id: "condiciones",
    title: "Condiciones de servicio",
    body: [
      "Los servicios se presupuestan según el alcance acordado con cada cliente. Los precios publicados no incluyen IVA, son puntos de partida y no constituyen una aceptación automática de un encargo.",
      "Antes de comenzar un proyecto se definirán por escrito el alcance, entregables, calendario estimado, precio, forma de pago, responsabilidades sobre contenidos y cualquier servicio de terceros necesario.",
      "Los cambios de alcance solicitados después de la aprobación del proyecto podrán requerir una revisión de calendario y presupuesto."
    ]
  }
  ,{
    id: "cancelaciones",
    title: "Cancelaciones y reembolsos",
    body: [
      "Las condiciones de cancelación, los hitos de pago y los posibles reembolsos deben acordarse por escrito antes de contratar, respetando los derechos legales aplicables.",
      "Pendiente de definir por el titular. Si se contrata con consumidores, deberán revisarse también las obligaciones de información y el derecho de desistimiento cuando corresponda."
    ]
  }
];

export default function Legal() {
  return <PageTransition>
    <section className="page-hero compact"><Reveal><Eyebrow>Información legal</Eyebrow><h1>Transparencia y <em>confianza.</em></h1><p>Información sobre el funcionamiento del sitio, privacidad, cookies y contratación de servicios.</p></Reveal></section>
    <section className="legal-grid">
      {sections.map((section, i) => <Reveal key={section.title} delay={i * .06}><article id={section.id || "aviso-legal"}><Eyebrow>{section.title}</Eyebrow>{section.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</article></Reveal>)}
    </section>
    <section className="home-section legal-note"><SectionHeading eyebrow="Antes de la publicación comercial" title="Información jurídica pendiente de identificación." copy="La redacción de estas políticas no sustituye la identificación legal del titular. Para publicar el sitio como canal comercial definitivo habrá que añadir los datos jurídicos reales del responsable y adaptar las cláusulas a la actividad y servicios contratados." /><ul className="legal-pending">
      <li>Nombre o razón social, NIF, domicilio y datos registrales si proceden.</li>
      <li>Contacto del responsable y canal para ejercer derechos y solicitar la eliminación de datos.</li>
      <li>Plazos de conservación, proveedores y transferencias internacionales aplicables.</li>
      <li>Condiciones de contratación, impuestos, cancelación y reembolsos.</li>
      <li>Confirmación de licencias de logotipo, imágenes y demás recursos.</li>
    </ul></section>
  </PageTransition>;
}

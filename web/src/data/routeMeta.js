export const routeMeta = {
  "/": ["PandaTech Studio — Diseño y desarrollo digital", "Diseño y desarrollo de sitios web, aplicaciones y soluciones digitales personalizadas."],
  "/servicios": ["Servicios y precios", "Consulta los servicios de desarrollo web y compara los planes Starter, Business y Premium."],
  "/guia": ["Guía de soluciones", "Explora tus necesidades y recibe una recomendación de solución digital."],
  "/proyectos": ["Proyectos", "Conoce los proyectos y escenarios conceptuales del estudio PandaTech."],
  "/faq": ["Preguntas frecuentes", "Resuelve dudas sobre servicios, precios y contratación de proyectos digitales."],
  "/cotizar": ["Solicitar presupuesto", "Describe tu proyecto y solicita un presupuesto a PandaTech."],
  "/recursos": ["Recursos", "Guías y recursos sobre diseño, desarrollo web y presupuestos."],
  "/empresa": ["Sobre PandaTech", "Conoce el estudio PandaTech y su enfoque de trabajo."],
  "/legal": ["Información legal", "Información sobre privacidad, cookies y condiciones de servicio de PandaTech."],
};
export function pageTitle(path) {
  const title = routeMeta[path]?.[0];
  return title ? (path === "/" ? title : `${title} | PandaTech`) : "Página no encontrada | PandaTech";
}

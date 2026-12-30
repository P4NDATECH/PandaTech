export const plans = [
  {
    id: "starter", name: "Starter", eyebrow: "Presencia profesional", eur: 349,
    audience: "Para pequeños negocios y profesionales.",
    description: "Una landing page profesional para presentar tu actividad.",
    features: ["Landing page profesional", "Diseño responsive", "Formulario de contacto", "SEO básico", "Diseño personalizado dentro del alcance del paquete"],
    delivery: "El alcance se confirma en el presupuesto.",
  },
  {
    id: "business", name: "Business", eyebrow: "Presencia multipágina", eur: 749,
    audience: "Para empresas que necesitan una presencia digital más completa.",
    description: "Una web multipágina adaptada a tu empresa.",
    features: ["Web multipágina", "Diseño personalizado", "Animaciones e interacciones", "SEO básico", "Formularios", "Adaptación móvil"],
    delivery: "El alcance se confirma en el presupuesto.",
  },
  {
    id: "custom", name: "Premium", eyebrow: "Desarrollo a medida", eur: 1490, from: true,
    audience: "Para proyectos personalizados.",
    description: "Una solución definida según las necesidades del proyecto.",
    features: ["Desarrollo personalizado", "Funcionalidades avanzadas", "Integraciones", "Diseño exclusivo", "Arquitectura adaptada al proyecto"],
    delivery: "El presupuesto final se define según el alcance y las integraciones.",
  },
];

const everyPlan = ["starter", "business", "custom"];
export const comparison = [
  { id: "design", label: "Diseño personalizado", copy: "Con tus colores y tu marca", plans: everyPlan },
  { id: "mobile", label: "Adaptada a móvil", copy: "Se ve bien en cualquier pantalla", plans: everyPlan },
  { id: "form", label: "Formulario de contacto", copy: "Recibe consultas en tu correo", plans: everyPlan },
  { id: "seo", label: "SEO básico", copy: "Preparada para aparecer en Google", plans: everyPlan },
  { id: "pages", label: "Varias páginas", copy: "Inicio, servicios, empresa y más", plans: ["business", "custom"] },
  { id: "motion", label: "Animaciones e interacciones", copy: "Una web con más vida", plans: ["business", "custom"] },
  { id: "exclusive", label: "Diseño exclusivo", copy: "Creado desde cero para ti", plans: ["custom"] },
  { id: "integrations", label: "Integraciones", copy: "Conecta tus herramientas", plans: ["custom"] },
  { id: "advanced", label: "Funcionalidades avanzadas", copy: "Usuarios, datos y paneles", plans: ["custom"] },
  { id: "shop", label: "Tienda online", copy: "Catálogo y pedidos", plans: ["custom"] },
  { id: "architecture", label: "Arquitectura a medida", copy: "Lista para crecer contigo", plans: ["custom"] },
];

export const projects = [
  {
    id: "trimater",
    name: "TRIMATER",
    type: "Sitio web institucional",
    status: "Proyecto real",
    copy: "Una presencia digital para una organización que necesitaba comunicar su actividad con claridad y reunir información, contenidos y recursos en un único espacio.",
    needs: ["Presentar la organización", "Organizar información y contenidos", "Publicar fotografías y recursos", "Facilitar el acceso a contenidos religiosos", "Mantener el sitio preparado para futuras secciones"],
    solution: "Arquitectura de contenidos, diseño responsive, galerías, navegación estructurada y una base preparada para incorporar nuevas publicaciones y recursos.",
  },
  {
    id: "aulacontrol",
    name: "AulaControl",
    type: "Aplicación web educativa",
    status: "Proyecto real",
    copy: "Aplicación para centros educativos orientada a simplificar el control de asistencia y la gestión de grupos y estudiantes.",
    needs: ["Registrar estudiantes", "Organizar grupos", "Controlar asistencia", "Consultar historial", "Generar registros y exportaciones"],
    solution: "Aplicación web con autenticación, base de datos, grupos, estudiantes, sesiones de asistencia, lectura de códigos QR, historial y exportación de información.",
  },
  {
    id: "pandatech-studio",
    name: "PandaTech Studio",
    type: "Plataforma corporativa",
    status: "Proyecto propio",
    copy: "La evolución del propio estudio: una plataforma para explicar servicios, orientar al cliente, mostrar precios y centralizar solicitudes de proyectos.",
    needs: ["Presentar servicios", "Explicar soluciones sin tecnicismos", "Orientar sobre el tipo de proyecto", "Mostrar planes y precios de partida", "Recibir solicitudes de presupuesto"],
    solution: "Sitio corporativo con guía de soluciones, motor de recomendación, planes de desarrollo, recursos, preguntas frecuentes y flujo privado de presupuesto.",
  },
  {
    id: "nexo-office",
    name: "NexoOffice",
    type: "Escenario conceptual",
    status: "Proyecto conceptual",
    copy: "Escenario creado para mostrar cómo PandaTech podría resolver la gestión interna de una empresa que ha superado sus herramientas actuales.",
    needs: ["Gestionar clientes", "Centralizar proyectos", "Asignar tareas", "Consultar documentación", "Generar seguimiento interno"],
    solution: "Portal privado con usuarios y roles, clientes, proyectos, tareas, documentación y panel de seguimiento. El proyecto es conceptual y no representa un cliente real.",
  },
];

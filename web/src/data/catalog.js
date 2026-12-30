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

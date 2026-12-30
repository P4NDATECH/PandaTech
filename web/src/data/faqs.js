import { plans } from "./catalog.js";
import { priceText } from "./price.js";

const prices = plans.map(plan => `${plan.name} ${plan.from ? "desde " : ""}${priceText(plan)}`).join(", ").replace(/, ([^,]*)$/, " y $1");

// Cada respuesta empieza por la idea principal (short) y luego la amplía (more).
export const faqGroups = [
  { id: "precios", title: "Precios y pagos", copy: "Cuánto cuesta y qué incluye", items: [
    { q: "¿Cuánto cuesta una web?", short: `${prices}, sin IVA.`, more: "Son puntos de partida. El precio final depende del contenido, las funciones y las integraciones que necesites, y lo conocerás antes de contratar.", link: ["/servicios", "Comparar los planes"] },
    { q: "¿El precio incluye dominio y alojamiento?", short: "No, se detallan aparte.", more: "El dominio es la dirección de tu web y el alojamiento, el lugar donde se guarda. Su coste depende del proyecto y aparece por separado en la propuesta, para que no haya sorpresas." },
    { q: "¿Pedir presupuesto me compromete a algo?", short: "No, es sin compromiso.", more: "Revisamos lo que nos cuentas y preparamos una propuesta. Tú decides después si quieres seguir adelante.", link: ["/cotizar", "Pedir presupuesto"] },
  ] },
  { id: "proceso", title: "Cómo trabajamos", copy: "Pasos, plazos e información", items: [
    { q: "¿Qué pasa después de pedir presupuesto?", short: "Revisamos tu solicitud y te respondemos por correo.", more: "Si falta algún dato, te lo preguntamos. Cuando el alcance esté claro, recibes una propuesta con la solución, el calendario estimado y el precio.", link: ["/empresa#proceso", "Ver el proceso completo"] },
    { q: "¿Cuánto tarda un proyecto?", short: "Una web puede estar lista en unas semanas.", more: "Una aplicación o un sistema a medida necesita más tiempo de planificación, desarrollo y pruebas. Acordamos el calendario contigo antes de empezar." },
    { q: "¿Qué necesitáis para empezar?", short: "Que nos cuentes qué quieres conseguir y para quién.", more: "No hace falta un documento técnico. Si tienes textos, fotos o webs que te gusten, ayudan mucho.", link: ["/recursos#preparar", "Usar la lista de preparación"] },
  ] },
  { id: "soluciones", title: "Tipos de web", copy: "Qué necesitas en tu caso", items: [
    { q: "¿Necesito una página web o una aplicación?", short: "Una página informa; una aplicación permite hacer cosas.", more: "Si quieres mostrar tu negocio y recibir contactos, basta con una página web. Si tus usuarios van a entrar con su cuenta, guardar datos o gestionar algo, necesitas una aplicación.", link: ["/guia", "Descubrir qué necesito"] },
    { q: "¿Tengo que saber de tecnología?", short: "No, de eso nos encargamos nosotros.", more: "Explícalo con tus palabras. Convertimos tu idea en una propuesta que puedas entender y aprobar." },
    { q: "¿Puedo encargar solo una parte?", short: "Sí, si el alcance está claro.", more: "Podemos ocuparnos solo del diseño, del desarrollo, de una integración o de mejorar una web que ya tienes." },
  ] },
  { id: "despues", title: "Después de publicar", copy: "Mantenimiento y cambios", items: [
    { q: "¿Os encargáis del mantenimiento?", short: "Sí, como servicio aparte.", more: "Podemos hacer correcciones, actualizar contenidos y añadir mejoras después del lanzamiento, según lo que necesites." },
    { q: "¿Y si quiero cambiar algo durante el proyecto?", short: "Se puede, y te avisamos antes si afecta al precio o al plazo.", more: "Los cambios pequeños suelen encajar. Si amplían lo acordado, revisamos contigo el presupuesto y el calendario antes de hacerlos." },
    { q: "¿Trabajáis con clientes fuera de España?", short: "Sí, trabajamos en remoto.", more: "Adaptamos la propuesta a tu ubicación. Los precios también se pueden consultar en dólares y pesos mexicanos." },
  ] },
];
const plain = text => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
export function searchFaqs(query) {
  const words = plain(query).split(/\s+/).filter(Boolean);
  return faqGroups.map(group => ({ ...group, items: group.items.filter(item => { const text = plain(`${group.title} ${item.q} ${item.short} ${item.more}`); return words.every(word => text.includes(word)); }) })).filter(group => group.items.length);
}

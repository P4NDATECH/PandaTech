# Informe de revisión y actualización de PandaTech

## Auditoría inicial

La aplicación conserva la arquitectura de React 19, React Router 8 y Vite 8. La navegación principal contiene nueve rutas públicas. Los componentes reutilizables incluyen navegación, pie, tarjetas de precios, transiciones y revelado al desplazarse. No se encontró una suite de pruebas automatizadas inicial. No se añadió Framer Motion. El proyecto ya trae interacciones CSS y dependencias adecuadas para transiciones ligeras.

Hallazgos principales

- El catálogo, el cotizador y las FAQ mostraban precios anteriores contradictorios.
- El sistema visual tenía varias capas de estilos que no coincidían con la paleta solicitada.
- La portada utilizaba una ilustración sintética de una ventana de producto.
- Faltaba consentimiento explícito de privacidad al enviar la solicitud.
- La identidad legal y el canal de derechos no están completos.
- La configuración de correo depende de secretos de Resend.
- No se especificaba el dominio público para generar canonical y sitemap.
- El logo PNG original ocupaba 1,42 MB. Se añadió una variante de 96 px de 3,6 KB para el encabezado y el pie.
- El contenido llama “proyectos reales” a TRIMATER y AulaControl, aunque esta revisión no verificó enlaces de demostración públicos. Conviene confirmar esos estados antes de publicar afirmaciones de casos de cliente.

## Cambios realizados

### Precios y producto

- Starter cuesta 299 € e incluye landing page, adaptación responsive, formulario, SEO básico y diseño personalizado dentro del paquete.
- Business cuesta 549 € e incluye web multipágina, diseño personalizado, animaciones, SEO básico, formularios y adaptación móvil.
- Premium parte de 899 € e incluye desarrollo a medida, funcionalidades avanzadas, integraciones y arquitectura adaptada.
- EUR, USD y MXN siguen disponibles. Las conversiones en USD y MXN se identifican como orientativas.
- Se añadió una tabla comparativa desplegable. La interfaz indica que los costes externos se detallan antes de contratar.
- Se sincronizaron FAQ, guía, selector del cotizador y catálogo.

### Experiencia e interfaz

- Se aplicó la paleta oscura solicitada y un acento violeta moderado.
- Se cambió la ilustración decorativa de la portada por una composición geométrica propia.
- Se configuraron tarjetas con borde interactivo sutil, animaciones de entrada, acordeones, interacción de presión, cabecera compacta y subrayados. Las animaciones decorativas respetan las preferencias de movimiento reducido y se limitan a dispositivos con puntero fino.
- Se conserva el diseño existente y se cargan rutas secundarias de forma diferida.
- Se corrigió el paso entre pantallas del cotizador para devolver el foco al título y la página a su posición inicial.
- Se ajustó el ancho mínimo y el desbordamiento en pantallas estrechas.
- Se añadió enlace para saltar al contenido, estado expandido y relaciones accesibles en la navegación móvil, atributos aria-pressed en las opciones del cotizador y etiquetas asociadas al consentimiento.
- Se retiró la fuente externa de Google Fonts para evitar una llamada de tercero al abrir la página.
- Se creó una variante ligera del logotipo y se añadió texto alternativo descriptivo a la ilustración nueva.

### Privacidad y contratación

- El cotizador solicita una casilla de privacidad antes del envío. El endpoint rechaza envíos sin consentimiento y valida nombre, correo, límites de longitud y campos básicos.
- El banner de preferencias muestra aceptar y rechazar con igual visibilidad. El sitio no activa analítica ni publicidad. La opción guarda la preferencia en almacenamiento local.
- Se ampliaron los apartados de cancelación, privacidad y derechos de los usuarios. La página deja visibles los datos que la empresa debe completar.
- El correo de confirmación al cliente se intenta enviar después de aceptar la notificación interna, sin fallar una solicitud ya recibida si la confirmación no se entrega.

### SEO y rendimiento

- Se definen títulos, descripciones y etiquetas Open Graph por ruta.
- Se crea robots.txt durante el build.
- Con VITE_SITE_URL se generan etiquetas canonical, URL Open Graph y sitemap.xml. No se fijó un dominio por conjetura.
- La configuración de Vercel incluye salida web/dist, rewrites para las rutas públicas y un wrapper para la función de cotización desde la raíz.
- Las páginas secundarias se dividen en paquetes. Se evitó cargar fuentes de terceros.
- El logo para navegación bajó de 1.421.155 bytes a 3.603 bytes.

## Archivos cambiados o creados

- package.json, vercel.json, api/quote.js
- web/package.json, web/vercel.json, web/vite.config.js, web/index.html, web/.env.example, web/api/quote.js
- web/src/App.jsx, web/src/main.jsx, web/src/index.css
- web/src/components/CookiePreferences.jsx, Footer.jsx, Navbar.jsx, PageMetadata.jsx, PlanComparison.jsx, PointerSpotlight.jsx, PricingPlan.jsx
- web/src/data/catalog.js, web/src/data/routeMeta.js
- web/src/pages/FAQ.jsx, Guide.jsx, Home.jsx, Legal.jsx, Projects.jsx, Quote.jsx, Services.jsx
- web/src/styles/upgrade.css
- web/tests/site.test.js
- Nuevo recurso web/public/logo-96.png

## Pruebas y estado

- npm test pasó. 3 tests, 0 fallos.
- npm run build pasó con Vite 8.3.0.
- node --check web/api/quote.js y node --check api/quote.js pasaron.
- git diff --check pasó.
- Las nueve rutas públicas cargaron en navegador y la consola no mostró errores ni advertencias durante esa comprobación.
- Se verificaron portada, servicios y cotizador en 320, 375, 768, 1024 y 1440 px. La prueba inicial detectó 15 px de desbordamiento horizontal en 320 px. Se corrigió y la medición final quedó en 305 px de contenido para 305 px de viewport.
- Se probó el cambio a USD y la apertura de la comparación de paquetes.
- Se probó avanzar por pasos del cotizador. No se hizo un envío real.

## Datos que requieren intervención manual

1. Definir VITE_SITE_URL con el dominio canónico real. Sin esta variable el build omite el sitemap con URL absolutas y los canonical.
2. Completar nombre o razón social, NIF, domicilio, datos registrales y contacto del responsable.
3. Confirmar plazos de conservación, proveedores y transferencias internacionales. Resend está incluido como proveedor de correo cuando se configura la función.
4. Escribir condiciones definitivas de desistimiento, cancelación, pagos y reembolsos con revisión jurídica.
5. Revisar licencias del logotipo, las imágenes y otros recursos existentes.
6. Configurar RESEND_API_KEY, PANDATECH_TO_EMAIL y PANDATECH_FROM_EMAIL en el despliegue. El envío no está operativo mientras falten esas variables.
7. Confirmar la condición de proyecto real de TRIMATER y AulaControl o enlazar demostraciones verificables.

La gestión de cookies implementada no constituye dictamen jurídico. La guía de la AEPD indica que aceptar y rechazar deben presentarse simultáneamente y con visibilidad equivalente, requisito aplicado en la interfaz.

Fuentes de referencia

- [AEPD, preguntas frecuentes sobre cookies](https://www.aepd.es/preguntas-frecuentes/17-internet-y-redes-sociales/FAQ-1707-importancia-de-las-cookies-en-la-proteccion-de-datos)
- [BOE, Ley 34/2002 de servicios de la sociedad de la información](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758)


## Segunda iteración — Hero y transición de divisa

### Hero

Se rehízo la primera sección sin cambiar el router ni la estructura de páginas. El Hero usa dos columnas en escritorio, un titular de dos líneas en las resoluciones de 1366 y 1920 px, texto más ancho, CTA principal y secundaria e indicadores de áreas de trabajo. El lado visual presenta un mockup de escritorio de diseño propio con navegación, proyecto destacado y superficies flotantes en violeta. En móvil, el mockup se reorganiza bajo el texto.

### Divisa

Se añadió Framer Motion como dependencia declarada del proyecto. El cambio entre EUR, USD y MXN anima únicamente el importe y el código/símbolo de moneda con AnimatePresence. El precio base en EUR se mantiene intacto, el formato de moneda queda asociado a la divisa activa y el contenedor reserva anchura para cambios. Se usa LazyMotion para cargar las funciones de animación bajo demanda y useReducedMotion para respetar esa preferencia.

### Comprobación de esta iteración

- Build de producción correcto y 3 tests aprobados.
- Cambios verificados para los tres paquetes en EUR, USD y MXN. Starter muestra 299 €, $323 USD y $6.010 MXN. Business muestra 549 €, $593 USD y $11.035 MXN. Premium muestra desde 899 €, desde $971 USD y desde $18.070 MXN.
- Sin errores ni avisos de consola al probar el cambio de moneda.
- Sin desbordamiento horizontal en los breakpoints comprobados. Se revisó el Hero en 1920 × 1080 y 1366 × 768, y también en tablet y móvil.
- npm audit --omit=dev no encontró vulnerabilidades de producción.

### Archivos propios de la segunda iteración

- web/package.json y web/package-lock.json para declarar Framer Motion.
- web/src/pages/Home.jsx para la composición del Hero.
- web/src/components/PricingPlan.jsx para el intercambio animado de precios.
- web/src/styles/upgrade.css para proporciones, mockup, movimiento y adaptación responsive.

- La auditoría completa detectó vulnerabilidades de desarrollo heredadas en Vite, React Router y source-map-js. npm audit fix actualizó las dependencias compatibles. Después, npm audit --prefix web y npm audit --omit=dev --prefix web reportaron 0 vulnerabilidades. El build final usa Vite 8.4.5.

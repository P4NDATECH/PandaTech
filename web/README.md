# PandaTech Studio

Sitio web corporativo de PandaTech para presentar servicios de diseño y desarrollo digital, orientar a clientes y recibir solicitudes privadas de presupuesto.

## Desarrollo

```bash
cd web
npm install
npm run dev
```

## Producción

```bash
npm run build
npm run preview
```

## Correo de presupuestos

El formulario de `/cotizar` está preparado para Vercel Functions y Resend. No se incluye ninguna clave en el repositorio.

Configura estas variables de entorno en Vercel:

- `RESEND_API_KEY`
- `PANDATECH_TO_EMAIL`
- `PANDATECH_FROM_EMAIL`
- `PANDATECH_FROM_NAME` (opcional, por defecto `PandaTech`)

`PANDATECH_FROM_EMAIL` debe pertenecer a un dominio autorizado por el proveedor de correo. El mensaje recibido permite responder directamente al correo del cliente mediante `Reply-To`.

## Protección del formulario

`/api/quote` admite 5 envíos por IP cada hora, 3 por buzón de correo cada 24 horas y 40 confirmaciones diarias en total (`api/_protection.js`).

- `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`: contador compartido. Sin ellas, cada instancia de la función cuenta por separado y el límite es solo aproximado.
- `VITE_TURNSTILE_SITE_KEY` y `TURNSTILE_SECRET_KEY`: control antibots de Cloudflare Turnstile. Configura las dos o ninguna, y vuelve a desplegar después: la primera se incluye al compilar.

## Seguridad

Antes de cada despliegue se recomienda ejecutar:

```bash
npm audit
npm run build
```

No se deben incluir archivos `.env` ni claves privadas en el repositorio.

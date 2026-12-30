import { LIMITS, clientIp, mailbox, verifyHuman, withinLimit } from "./_protection.js";

const json = (res, status, body) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
};

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>\"]/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
  }[char]));

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return json(res, 405, { message: "Método no permitido." });
  }

  // Vercel lanza una excepción al leer req.body si el JSON no es válido.
  let body;
  try {
    body = req.body;
  } catch {
    return json(res, 400, { message: "Solicitud no válida." });
  }

  const {
    name,
    email,
    company,
    projectType,
    plan,
    budget,
    timeline,
    message,
    website,
    consent,
    turnstileToken,
  } = body || {};

  // Honeypot anti-spam
  if (website) {
    return json(res, 200, { ok: true });
  }

  if (![name, email, projectType, message].every(v => typeof v === "string" && v.trim()) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      name.length > 160 || projectType.length > 100 || consent !== true ||
      [company, plan, budget, timeline].some(v => v != null && (typeof v !== "string" || v.length > 300))) {
    return json(res, 400, {
      message: "Completa los campos obligatorios.",
    });
  }

  if (String(message).length > 6000) {
    return json(res, 400, {
      message: "La descripción del proyecto es demasiado extensa.",
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.PANDATECH_TO_EMAIL;
  const from = process.env.PANDATECH_FROM_EMAIL;
  const fromName = process.env.PANDATECH_FROM_NAME || "PandaTech";

  if (!apiKey || !to || !from) {
    return json(res, 503, {
      message:
        "El servicio de recepción de solicitudes todavía no está configurado.",
    });
  }

  const ip = clientIp(req);
  if (!(await withinLimit("ip", ip))) {
    res.setHeader("Retry-After", String(LIMITS.ip.seconds));
    return json(res, 429, {
      message: "Has enviado varias solicitudes seguidas. Inténtalo de nuevo dentro de una hora.",
    });
  }

  const human = await verifyHuman(turnstileToken, ip);
  if (human !== "ok") {
    return json(res, human === "rejected" ? 403 : 503, {
      message: human === "rejected"
        ? "No hemos podido confirmar que eres una persona. Repite la comprobación y vuelve a enviar."
        : "La comprobación de seguridad no está disponible ahora mismo. Inténtalo de nuevo en unos minutos.",
    });
  }

  if (!(await withinLimit("email", mailbox(email)))) {
    res.setHeader("Retry-After", String(LIMITS.email.seconds));
    return json(res, 429, {
      message: "Ya hemos recibido varias solicitudes con este correo. Te responderemos lo antes posible.",
    });
  }

  const subject = `Nueva solicitud de presupuesto · ${projectType.replace(/[\r\n]/g, " ")}`;

  const safe = {
    name,
    email,
    company,
    projectType,
    plan,
    budget,
    timeline,
    message,
  };

  const html = `<!doctype html>
<html>
  <body style="margin:0;background:#f4f3f5;color:#19171c;font-family:Arial,sans-serif">
    <div style="max-width:680px;margin:32px auto;background:#fff;border:1px solid #e2dfe5;border-radius:16px;overflow:hidden">
      <div style="padding:28px 32px;border-bottom:1px solid #ece9ee">
        <strong style="font-size:20px">PandaTech</strong>
        <div style="margin-top:6px;color:#77727d;font-size:13px">
          Nueva solicitud de presupuesto
        </div>
      </div>

      <div style="padding:30px 32px">
        <h1 style="font-size:24px;margin:0 0 24px">
          ${escapeHtml(safe.projectType)}
        </h1>

        <p><strong>Nombre:</strong> ${escapeHtml(safe.name)}</p>
        <p><strong>Correo:</strong> ${escapeHtml(safe.email)}</p>
        <p><strong>Empresa / proyecto:</strong> ${escapeHtml(
          safe.company || "No indicado"
        )}</p>
        <p><strong>Plan:</strong> ${escapeHtml(
          safe.plan || "Orientación"
        )}</p>
        <p><strong>Presupuesto:</strong> ${escapeHtml(
          safe.budget || "No indicado"
        )}</p>
        <p><strong>Plazo:</strong> ${escapeHtml(
          safe.timeline || "No indicado"
        )}</p>

        <hr style="border:0;border-top:1px solid #ece9ee;margin:26px 0">

        <p style="white-space:pre-wrap;line-height:1.7">
          ${escapeHtml(safe.message)}
        </p>
      </div>
    </div>
  </body>
</html>`;

  // 1. Notificación interna para PandaTech
  // Al responder desde tu correo, Reply-To dirige directamente al cliente.
  let response;
  try {
  response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `${fromName} <${from}>`,
      to: [to],
      reply_to: email,
      subject,
      html,
    }),
  });

  } catch {
    return json(res, 502, { message: "No ha sido posible conectar con el servicio de correo." });
  }

  if (!response.ok) {
    return json(res, 502, {
      message:
        "No ha sido posible entregar la solicitud. Inténtalo de nuevo más tarde.",
    });
  }

  // La solicitud ya está entregada: si se agota el tope diario, solo se omite la confirmación.
  if (!(await withinLimit("confirmations", "global"))) {
    console.error("Tope diario de confirmaciones alcanzado.");
    return json(res, 200, { ok: true });
  }

  // 2. Confirmación para el cliente
  // Reply-To apunta al correo real de PandaTech.
  // presupuestos@pandatechstudio.com sigue siendo únicamente la dirección
  // emisora y no se presenta como una bandeja de entrada.
  const confirmation = `<!doctype html>
<html>
  <body style="margin:0;background:#f4f3f5;color:#19171c;font-family:Arial,sans-serif">
    <div style="max-width:680px;margin:32px auto;background:#fff;border:1px solid #e2dfe5;border-radius:16px;overflow:hidden">

      <div style="padding:28px 32px;border-bottom:1px solid #ece9ee">
        <strong style="font-size:20px">PandaTech</strong>
        <div style="margin-top:6px;color:#77727d;font-size:13px">
          Confirmación de solicitud
        </div>
      </div>

      <div style="padding:30px 32px">
        <h1 style="font-size:24px;margin:0 0 20px">
          Hemos recibido tu solicitud
        </h1>

        <p style="line-height:1.7">
          Gracias por contactar con PandaTech. Hemos recibido correctamente
          la información de tu proyecto y revisaremos el alcance antes de
          responder.
        </p>

        <p style="line-height:1.7">
          Si necesitamos alguna aclaración adicional, nos pondremos en
          contacto contigo utilizando la dirección de correo que has indicado
          en el formulario.
        </p>

        <p style="line-height:1.7">
          Si quieres añadir información a tu solicitud, puedes responder
          directamente a este correo.
        </p>

        <p style="margin-top:32px;color:#77727d;font-size:13px">
          PandaTech · Diseño y desarrollo digital
        </p>
      </div>

    </div>
  </body>
</html>`;

  try {
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `${fromName} <${from}>`,
      to: [email],
      reply_to: to,
      subject: "Hemos recibido tu solicitud · PandaTech",
      html: confirmation,
    }),
  });

  } catch {
    // La solicitud interna ya fue entregada. Evitar duplicados al reintentar.
  }
  return json(res, 200, { ok: true });
}
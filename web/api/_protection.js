import { createHash } from "node:crypto";

const HOUR = 60 * 60;
const DAY = 24 * HOUR;

export const LIMITS = {
  ip: { max: 5, seconds: HOUR },
  email: { max: 3, seconds: DAY },
  // Tope global de confirmaciones: protege la cuota de Resend si el ataque rota IP y correos.
  confirmations: { max: 40, seconds: DAY },
};

const memory = new Map();

function countInMemory(key, seconds) {
  const now = Date.now();
  if (memory.size > 5000) {
    for (const [storedKey, entry] of memory) if (entry.expires <= now) memory.delete(storedKey);
  }
  const entry = memory.get(key);
  if (!entry || entry.expires <= now) {
    memory.set(key, { count: 1, expires: now + seconds * 1000 });
    return 1;
  }
  entry.count += 1;
  return entry.count;
}

async function countInRedis(url, token, key, seconds) {
  const response = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify([["SET", key, "0", "EX", String(seconds), "NX"], ["INCR", key]]),
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error(`Redis ${response.status}`);
  const count = Number((await response.json())[1]?.result);
  if (!Number.isFinite(count)) throw new Error("Respuesta de Redis no válida");
  return count;
}

// Sin Redis, el contador vive en cada instancia de la función: frena ráfagas, pero no es global.
export async function withinLimit(name, value) {
  const { max, seconds } = LIMITS[name];
  // Se guarda un hash para no almacenar direcciones IP ni correos en claro.
  const key = `quote:${name}:${createHash("sha256").update(value).digest("hex")}`;
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (url && token) {
    try {
      return (await countInRedis(url, token, key, seconds)) <= max;
    } catch (error) {
      console.error("Límite de envíos: Redis no disponible, se usa memoria.", error.message);
    }
  }
  return countInMemory(key, seconds) <= max;
}

// Vercel sobrescribe estas cabeceras, así que el visitante no puede falsificarlas.
export function clientIp(req) {
  const header = req.headers?.["x-real-ip"] || req.headers?.["x-forwarded-for"] || "";
  return String(header).split(",")[0].trim() || "desconocida";
}

// ana+1@x.com y ana+2@x.com llegan al mismo buzón: cuentan como uno.
export function mailbox(email) {
  const [local, domain] = email.trim().toLowerCase().split("@");
  const base = local.split("+")[0] || local;
  const gmail = domain === "gmail.com" || domain === "googlemail.com";
  return gmail ? `${base.replaceAll(".", "")}@gmail.com` : `${base}@${domain}`;
}

// Devuelve "ok", "rejected" o "unavailable". Sin clave secreta, el control está desactivado.
export async function verifyHuman(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return "ok";
  if (typeof token !== "string" || !token || token.length > 2048) return "rejected";
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token, ...(ip !== "desconocida" && { remoteip: ip }) }),
      signal: AbortSignal.timeout(5000),
    });
    const result = await response.json();
    if (result.success) return "ok";
    const codes = result["error-codes"] || [];
    if (codes.some(code => code.includes("secret") || code === "internal-error")) {
      console.error("Turnstile:", codes.join(", "));
      return "unavailable";
    }
    return "rejected";
  } catch (error) {
    console.error("Turnstile no disponible:", error.message);
    return "unavailable";
  }
}

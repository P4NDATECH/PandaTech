import test, { beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import quote from "../api/quote.js";
import { LIMITS, mailbox } from "../api/_protection.js";

const realFetch = globalThis.fetch;
const realError = console.error;
let sent, redis, human, redisDown, run = 0;

beforeEach(() => {
  run += 1;
  sent = []; redis = new Map(); human = { success: true }; redisDown = false;
  console.error = () => {};
  Object.assign(process.env, {
    RESEND_API_KEY: "test", PANDATECH_TO_EMAIL: "estudio@example.com", PANDATECH_FROM_EMAIL: "web@example.com",
    UPSTASH_REDIS_REST_URL: "https://redis.test", UPSTASH_REDIS_REST_TOKEN: "test",
  });
  delete process.env.TURNSTILE_SECRET_KEY;
  globalThis.fetch = async (url, { body }) => {
    const data = JSON.parse(body);
    if (url.startsWith("https://redis.test")) {
      if (redisDown) throw new Error("caído");
      const key = data[1][1];
      redis.set(key, (redis.get(key) || 0) + 1);
      return { ok: true, json: async () => [{ result: "OK" }, { result: redis.get(key) }] };
    }
    if (url.includes("siteverify")) return { ok: true, json: async () => human };
    if (url.includes("resend")) { sent.push(data.to[0]); return { ok: true }; }
    throw new Error(`Petición inesperada: ${url}`);
  };
});
afterEach(() => { globalThis.fetch = realFetch; console.error = realError; });

async function send({ ip = "1.1.1.1", ...extra } = {}) {
  const res = { headers: {}, setHeader(name, value) { this.headers[name] = value; }, end() {} };
  await quote({
    method: "POST", headers: { "x-real-ip": ip },
    body: { name: "Ana", email: "ana@example.com", projectType: "Web", message: "Hola", consent: true, ...extra },
  }, res);
  return res;
}
const count = address => sent.filter(to => to === address).length;

test("una solicitud normal envía el aviso y la confirmación", async () => {
  assert.equal((await send()).statusCode, 200);
  assert.deepEqual(sent, ["estudio@example.com", "ana@example.com"]);
});
test("limita los envíos por IP aunque cambie el correo", async () => {
  const codes = [];
  for (let i = 0; i < 20; i++) codes.push((await send({ email: `p${i}@example.com` })).statusCode);
  assert.equal(codes.filter(code => code === 200).length, LIMITS.ip.max);
  assert.equal(codes.at(-1), 429);
  assert.equal((await send()).headers["Retry-After"], "3600");
});
test("limita los envíos a un correo aunque cambien la IP y el alias", async () => {
  for (let i = 0; i < 20; i++) await send({ ip: `2.2.2.${i}`, email: `Victima+${i}@example.com` });
  assert.equal(sent.filter(to => to.startsWith("Victima")).length, LIMITS.email.max);
});
test("el tope global corta las confirmaciones, no los avisos", async () => {
  for (let i = 0; i < 50; i++) await send({ ip: `3.3.3.${i}`, email: `p${i}@example.com` });
  assert.equal(count("estudio@example.com"), 50);
  assert.equal(sent.length - 50, LIMITS.confirmations.max);
});
test("si Redis falla, el límite sigue funcionando en memoria", async () => {
  redisDown = true;
  const codes = [];
  for (let i = 0; i < 10; i++) codes.push((await send({ ip: `caida-${run}`, email: `m${i}@example.com` })).statusCode);
  assert.equal(codes.filter(code => code === 200).length, LIMITS.ip.max);
});
test("Redis no recibe la IP ni el correo en claro", async () => {
  await send();
  assert.ok([...redis.keys()].every(key => !key.includes("1.1.1.1") && !key.includes("ana")));
});
test("con Turnstile activo, sin token válido no se envía nada", async () => {
  process.env.TURNSTILE_SECRET_KEY = "test";
  assert.equal((await send()).statusCode, 403);
  human = { success: false, "error-codes": ["timeout-or-duplicate"] };
  assert.equal((await send({ turnstileToken: "usado" })).statusCode, 403);
  human = { success: false, "error-codes": ["invalid-input-secret"] };
  assert.equal((await send({ turnstileToken: "x" })).statusCode, 503);
  assert.equal(sent.length, 0);
  human = { success: true };
  assert.equal((await send({ turnstileToken: "bueno" })).statusCode, 200);
});
test("la trampa descarta el envío y un JSON roto devuelve 400", async () => {
  assert.equal((await send({ website: "spam" })).statusCode, 200);
  assert.equal(sent.length, 0);
  const res = { setHeader() {}, end() {} };
  await quote({ method: "POST", headers: {}, get body() { throw new Error("Invalid JSON"); } }, res);
  assert.equal(res.statusCode, 400);
});
test("agrupa los alias de un mismo buzón", () => {
  assert.equal(mailbox("A.na+web@Gmail.com"), "ana@gmail.com");
  assert.equal(mailbox("a.na+web@example.com"), "a.na@example.com");
});

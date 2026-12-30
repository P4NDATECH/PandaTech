import test from "node:test";
import assert from "node:assert/strict";
import { comparison, plans } from "../src/data/catalog.js";
import { routeMeta, pageTitle } from "../src/data/routeMeta.js";
import { faqGroups, searchFaqs } from "../src/data/faqs.js";
import quote from "../api/quote.js";

test("catalog contains the published prices and currencies use EUR as base", () => {
  assert.deepEqual(plans.map(p => [p.id, p.eur, Boolean(p.from)]), [
    ["starter", 349, false], ["business", 749, false], ["custom", 1490, true]
  ]);
  assert.ok(plans.every(p => p.features.length > 0));
});
test("plan comparison only references existing plans and higher plans keep every benefit", () => {
  const order = plans.map(plan => plan.id);
  for (const row of comparison) assert.deepEqual(row.plans, order.slice(order.length - row.plans.length), row.id);
  assert.equal(new Set(comparison.map(row => row.id)).size, comparison.length);
});
test("all public routes have unique titles and descriptions", () => {
  const titles = Object.keys(routeMeta).map(pageTitle);
  assert.equal(new Set(titles).size, titles.length);
  assert.ok(Object.values(routeMeta).every(([, description]) => description.length > 20));
});
async function request(method, body) {
  let payload;
  const res = { setHeader() {}, end(value) { payload = JSON.parse(value); } };
  await quote({ method, body }, res);
  return { status: res.statusCode, payload };
}
test("quote endpoint rejects invalid requests before contacting email service", async () => {
  assert.equal((await request("GET")).status, 405);
  assert.equal((await request("POST", {})).status, 400);
  const valid = { name: "Prueba", email: "test@example.com", projectType: "Landing page", message: "Descripción", consent: true };
  assert.equal((await request("POST", { ...valid, email: "invalid" })).status, 400);
  assert.equal((await request("POST", { ...valid, consent: false })).status, 400);
  assert.equal((await request("POST", { ...valid, message: "a".repeat(6001) })).status, 400);
  assert.equal((await request("POST", { website: "bot" })).status, 200);
});

test("faq search ignores accents and case, and links point to public routes", () => {
  assert.ok(searchFaqs("cuanto CUESTA").some(group => group.items.some(item => item.q === "¿Cuánto cuesta una web?")));
  assert.equal(searchFaqs("zzzz").length, 0);
  assert.equal(searchFaqs("").length, faqGroups.length);
  for (const item of faqGroups.flatMap(group => group.items)) if (item.link) assert.ok(item.link[0].split("#")[0] in routeMeta, item.link[0]);
});

// Referencia del BCE del 30/12/2026. El precio base siempre es en euros.
export const currencies = {
  EUR: { rate: 1, symbol: "€" },
  USD: { rate: 1.06, symbol: "USD" },
  MXN: { rate: 21.12, symbol: "MXN" },
};
export const amount = (eur, currency = "EUR") => Math.round(eur * currencies[currency].rate).toLocaleString("es-ES", { useGrouping: "always" });
export const priceText = (plan, currency = "EUR") => `${amount(plan.eur, currency)}\u00a0${currencies[currency].symbol}`;

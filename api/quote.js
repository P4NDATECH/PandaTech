module.exports = async function handler(req, res) {
  const { default: quote } = await import("../web/api/quote.js");
  return quote(req, res);
};

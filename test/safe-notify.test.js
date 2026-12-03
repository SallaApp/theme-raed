const test = require("node:test");
const assert = require("node:assert");
const { JSDOM } = require("jsdom");
const safeNotifyOptions = require("../src/assets/js/partials/safe-notify");

const PAYLOAD = `<img src=x onerror="window.__xss=1">`;
const doc = new JSDOM("<body></body>").window.document;

test("string message becomes a text node, not HTML", () => {
  const { title } = safeNotifyOptions(PAYLOAD, doc);
  const host = doc.createElement("div");
  host.appendChild(title);
  assert.strictEqual(host.querySelectorAll("img").length, 0);
  assert.strictEqual(host.textContent, PAYLOAD);
});

test("object message drops html/footer and escapes string title", () => {
  const out = safeNotifyOptions({ title: PAYLOAD, html: PAYLOAD, footer: PAYLOAD, icon: "error" }, doc);
  assert.strictEqual("html" in out, false);
  assert.strictEqual("footer" in out, false);
  assert.strictEqual(out.icon, "error");
  assert.strictEqual(out.title.textContent, PAYLOAD);
  assert.strictEqual(out.title.querySelector("img"), null);
});

const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");

function mount(html) {
  const dom = new JSDOM(`<form class="product-form">${html}</form>`, { runScripts: "outside-only" });
  const { window } = dom;
  const src = fs.readFileSync(path.join(__dirname, "../src/assets/js/partials/price-refresh.js"), "utf8").replace(/export const/g, "var");
  window.eval(src);
  return { form: window.document.querySelector("form"), window };
}

const SIZE = `<input type="radio" name="options[1]" value="1" required>`;
const FILE = `<input type="file" name="options[2]" required><input type="text" name="hidden-options[2]" required>`;

test("empty required file option and its mirror do not block the price refresh", () => {
  const { form, window } = mount(`${SIZE}${FILE}`);
  form.querySelector("[name='options[1]']").checked = true;
  assert.strictEqual(window.canRefreshPrice(form), true);
});

test("add to cart still requires the file (native validity stays invalid)", () => {
  const { form, window } = mount(`${SIZE}${FILE}`);
  form.querySelector("[name='options[1]']").checked = true;
  assert.strictEqual(window.canRefreshPrice(form), true);
  assert.strictEqual(form.checkValidity(), false);
});

test("another unfilled required option still blocks the price refresh", () => {
  const { form, window } = mount(`${SIZE}${FILE}`);
  assert.strictEqual(window.canRefreshPrice(form), false);
});

test("form without file options behaves as before", () => {
  const { form, window } = mount(SIZE);
  assert.strictEqual(window.canRefreshPrice(form), false);
  form.querySelector("input").checked = true;
  assert.strictEqual(window.canRefreshPrice(form), true);
});

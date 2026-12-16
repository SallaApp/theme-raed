const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const path = require("node:path");
const { JSDOM } = require("jsdom");
const { settings } = require("../twilight.json");

// TWIG_AUTOLOAD=/path/to/store/vendor/autoload.php npm test
const skip = !process.env.TWIG_AUTOLOAD && "Set TWIG_AUTOLOAD to a Composer autoloader with Twig";
const editorDefault = settings.find(field => field.id === "sticky_add_to_cart").selected;

function render(page, saved) {
  const fixture = path.join(__dirname, "fixtures/render-product.php");
  const html = execFileSync("php", [fixture, JSON.stringify(saved), page], { encoding: "utf8" });
  return new JSDOM(html).window.document;
}

for (const [name, saved, enabled] of [
  ["missing", {}, editorDefault],
  ["true", { sticky_add_to_cart: true }, true],
  ['"1"', { sticky_add_to_cart: "1" }, true],
  ["false", { sticky_add_to_cart: false }, false],
  ['"0"', { sticky_add_to_cart: "0" }, false],
  ["null", { sticky_add_to_cart: null }, false],
]) {
  test(`product page keeps the bar and button in sync for ${name}`, { skip }, () => {
    const doc = render("product.single", saved);
    const button = doc.querySelector('[data-testid="store-product-add-to-cart"]');
    assert.ok(button);
    assert.equal(doc.body.classList.contains("is-sticky-product-bar"), enabled, "body class");
    assert.equal(button.hasAttribute("support-sticky-bar"), enabled, "button attribute");
  });
}

test("the product default does not change the home page", { skip }, () => {
  const hasClass = saved => render("index", saved).body.classList.contains("is-sticky-product-bar");
  assert.equal(hasClass({}), false);
  assert.equal(hasClass({ sticky_add_to_cart: null }), false);
  assert.equal(hasClass({ sticky_add_to_cart: true }), true);
  assert.equal(hasClass({ sticky_add_to_cart: false }), false);
});

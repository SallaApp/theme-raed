const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const path = require("node:path");
const { JSDOM } = require("jsdom");

const skip = !process.env.TWIG_AUTOLOAD && "Set TWIG_AUTOLOAD to a Composer autoloader with Twig";
const fixture = path.join(__dirname, "fixtures/render-product.php");

for (const [name, visible] of [["before launch", false], ["after launch", true], ["older backend", undefined]]) {
  test(`footer contacts ${name}`, { skip }, () => {
    const store = JSON.stringify({ show_footer_contacts: visible, contacts: { email: "help@example.com" } });
    const html = execFileSync("php", [fixture, "{}", "footer", store], { encoding: "utf8" });
    const doc = new JSDOM(html).window.document;
    assert.equal(!!doc.querySelector("salla-contacts"), visible !== false);
    assert.ok(doc.querySelector("salla-social"));
    assert.ok(doc.querySelector("salla-menu"));
  });
}

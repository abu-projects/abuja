import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { identifyClick } from "../src/analytics/clicks.js";
import { eventParameters } from "../src/analytics/core.js";
import { getPage, origin } from "../src/seo/site.mjs";
import { renderPage } from "../src/seo/render.mjs";

const template = readFileSync(new URL("../seo-page.html", import.meta.url), "utf8");

function clicks(href, dataset, source) {
  const anchor = {
    href: new URL(href, origin).href, dataset, ownerDocument: { location: { origin } },
    closest: () => null, matches: () => true, getAttribute: () => null,
    hasAttribute: key => key === "data-quote" && "quote" in dataset,
  };
  const events = [];
  identifyClick({ closest: () => anchor }, (name, data) => events.push([name, eventParameters(name, data)]), source);
  return events;
}

test("one event per destination, even for nested links, without URL or user input", () => {
  for (const [id, url, event, target_type] of [
    ["styleiq", "/praxis/styleiq/", "case_study_click", "case"],
    ["styleiq", "https://testflight.apple.com/join/test", "app_beta_click", "beta"],
    ["styleiq", getPage("styleiq").en.externalUrl, "case_demo_click", "demo"],
    ["mode-shop", getPage("mode-shop").de.externalUrl, "case_demo_click", "demo"],
    ["transpara", getPage("transpara").en.externalUrl, "case_demo_click", "demo"],
    ["rail-cycles", getPage("rail-cycles").de.externalUrl, "portfolio_click", "website"],
  ]) {
    assert.deepEqual(clicks(url + "?email=private", { portfolioClick: id }), [[event, { project_name: id, target_type }]]);
  }
  assert.deepEqual(clicks("https://example.org/path", {}), [["external_link_click", { destination_domain: "example.org" }]]);
  assert.deepEqual(eventParameters("case_demo_click", { target_type: "private", email: "secret" }), {});
});

test("quote clicks are separate from leads and service clicks identify the originating project", () => {
  assert.deepEqual(clicks("/#contact-form", { quote: "" }), [["quote_click", { cta_location: "content" }]]);
  assert.deepEqual(clicks("/leistungen/prozessautomatisierung/", { serviceClick: "workflow-automation" }, "rail-cycles"),
    [["service_click", { service_name: "workflow-automation", project_name: "rail-cycles" }]]);
});

for (const locale of ["de", "en"]) {
  test("local quote, RAIL service and TransPARA destination in " + locale, () => {
    const render = id => renderPage(template, getPage(id), locale, "/tanja/", true);
    const zug = render("zug");
    assert.match(zug, /data-contact data-quote/);
    assert.ok(zug.includes("data-portfolio-click=\"rail-cycles\""));
    const rail = render("rail-cycles").split("<main")[1].split("</main>")[0];
    assert.ok(rail.includes(`href="/tanja${getPage("workflow-automation")[locale].path}" data-service-click="workflow-automation"`));
    assert.equal(rail.match(/data-service-click="workflow-automation"/g)?.length, 1);
    assert.ok(render("transpara").includes("https://abuja-ch.github.io/transpara/v3/#booking"));
    assert.equal(render("transpara").split("<main")[1].split("</main>")[0].match(/data-service-click="web-apps"/g)?.length, 1);
    assert.match(render("styleiq"), /aria-label="[^"]*TestFlight[^"]*StyleIQ/);
    assert.match(render("online-store-cost"), /data-portfolio-click="mode-shop"/);
  });
}

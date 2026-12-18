#!/usr/bin/env node
// Run against a local Next production preview: node scripts/check-public-identity.mjs http://127.0.0.1:3182
import assert from "node:assert/strict";
import { load } from "cheerio";

const base = new URL(process.argv[2] ?? "http://127.0.0.1:3000");
const site = "https://sunnypatel.co.uk";
const personId = site + "/#person";

async function read(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response.text();
}

function graph(html) {
  return load(html)("script[type='application/ld+json']").toArray().flatMap((el) => {
    const node = JSON.parse(el.children.map((c) => c.data ?? "").join(""));
    return node["@graph"] ?? [node];
  });
}

const about = await read("/about/");
const $ = load(about);
const nodes = graph(about);
const person = nodes.filter((n) => n["@id"] === personId);
assert.equal(person.length, 1, "No duplicate Person declarations");
const profile = nodes.find((n) => n["@type"] === "ProfilePage");
assert.equal(profile.url, site + "/about/");
assert.equal(profile.mainEntity["@id"], personId);
assert.equal(person[0].mainEntityOfPage["@id"], profile["@id"]);
assert.equal($("#verify").length, 1);
assert.ok($("#verify").text().includes(person[0].description));
assert.equal($("link[rel=canonical]").attr("href"), site + "/about/");
const profiles = $("#verify a").toArray().map((el) => $(el).attr("href")).filter((href) => href.startsWith("https://"));
assert.deepEqual(profiles, person[0].sameAs);
assert.ok(!nodes.some((n) => JSON.stringify(n.sameAs ?? []).includes("clutch.co")));

const map = JSON.parse(await read("/entitymap.json"));
const mapPerson = map.entities.find((entity) => entity["@type"] === "Person");
assert.equal(mapPerson.description, person[0].description);
assert.deepEqual(mapPerson.sameAs, person[0].sameAs);
assert.ok($("#verify").text().includes(mapPerson.hasChunks[0].text));
assert.ok(graph(await read("/entitymap.html")).some((n) => n["@type"] === "Person" && n["@id"] === personId));
assert.equal(load(await read("/proof/"))("a[href='/about/#verify']").length, 1);
assert.equal(load(await read("/blog/what-is-entity-seo/"))("a[href='/about/#verify']").length, 1);
for (const href of ["/portfolio/", "/research/", "/ai-visibility-results/"]) {
  assert.equal($("#verify a").filter((_, el) => $(el).attr("href") === href).length, 1);
  await read(href);
}

console.log("Public identity, ProfilePage, evidence links and EntityMap agree.");

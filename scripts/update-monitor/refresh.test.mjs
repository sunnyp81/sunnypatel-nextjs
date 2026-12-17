import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { skipPreamble, clean, excerpt, estimateDays, matchUpdate, normaliseIncident, validate } from "./refresh.mjs";

const nov = { id: "nov", name: "November 2026 core update", type: "core", start: "2026-11-10T18:06:00+00:00", end: null };
const sep = { id: "sep", name: "September 2026 spam update", type: "spam", start: "2026-09-24T16:15:00+00:00", end: "2026-10-08T08:00:00+00:00" };
const now = Date.parse("2026-11-17T12:00:00Z");

test("clean strips markup, entities and CDATA", () => {
  assert.equal(clean("<![CDATA[<p>Core &amp; spam&#8217;s &mdash; update</p>]]>"), "Core & spam’s - update");
});

test("excerpt cuts on a word and adds an ellipsis", () => {
  const out = excerpt("word ".repeat(80), 200);
  assert.ok(out.length <= 201 && out.endsWith("…"));
});

test("matches items that name the update inside its window", () => {
  assert.equal(matchUpdate({ kind: "community", date: "2026-11-12T10:00:00Z", text: "Google's core update is moving things on several of the sites I track, mostly recipe and review pages, since Tuesday." }, [nov, sep], now), "nov");
  assert.equal(matchUpdate({ kind: "news", date: "2026-11-16T10:00:00Z", title: "Google Ranking Volatility Continues" }, [nov], now), "nov");
});

test("rejects off-topic, out-of-window and loose community matches", () => {
  assert.equal(matchUpdate({ kind: "community", date: "2026-11-12T10:00:00Z", text: "Game patch: core update for Valorant" }, [nov], now), null);
  assert.equal(matchUpdate({ kind: "community", date: "2026-11-12T10:00:00Z", text: "Google ranking volatility today" }, [nov], now), null);
  assert.equal(matchUpdate({ kind: "news", date: "2026-07-01T10:00:00Z", title: "Google core update rumours" }, [nov, sep], now), null);
});

test("drops sponsored and very short posts", () => {
  assert.equal(matchUpdate({ kind: "community", date: "2026-11-13T10:00:00Z", text: "SEO video recap covering the Google core update and much more this week. Sponsored by a tools company, watch now." }, [nov], now), null);
  assert.equal(matchUpdate({ kind: "community", date: "2026-11-13T10:00:00Z", text: "Google core update, COOL." }, [nov], now), null);
});

test("excerpt prefers a sentence end", () => {
  assert.equal(excerpt("First sentence is long enough to count as a real observation about how the core update moved my pages this week. Second one runs on and on past the limit of the cut " + "x ".repeat(60), 200), "First sentence is long enough to count as a real observation about how the core update moved my pages this week.");
});

test("normalises a Google incident and strips the docs link", () => {
  const i = normaliseIncident({ id: "x", begin: nov.start, external_desc: "November 2026 core update", uri: "incidents/x", updates: [{ when: nov.start, text: "Released the November 2026 core update <https://developers.google.com/x>, which applies globally." }] });
  assert.equal(i.status, "rolling-out");
  assert.equal(i.googleNotes[0].text, "Released the November 2026 core update, which applies globally.");
});

const pre = { when: "2026-11-24T15:03:11+00:00", text: "Preannounced the December 2026 core update. This update is scheduled to be released in December 2026." };
const incident = (updates, end) => ({ id: "dec", begin: "2026-11-24T15:02:00+00:00", end, external_desc: "December 2026 core update", uri: "incidents/dec", updates });

test("a preannounced update is scheduled, with no start", () => {
  const i = normaliseIncident(incident([pre]));
  assert.equal(i.status, "scheduled");
  assert.equal(i.start, null);
  assert.equal(i.announced, "2026-11-24T15:02:00+00:00");
  assert.deepEqual(validate({ updates: [i] }), []);
});

test("a preannounced update starts on the release date Google states, not the notice", () => {
  const rel = { when: "2026-12-16T16:35:47+00:00", text: "Released the December 2026 core update on December 2, 2026. The rollout may take up to 3 weeks to complete." };
  const i = normaliseIncident(incident([rel, pre]));
  assert.equal(i.status, "rolling-out");
  assert.equal(i.start, "2026-12-02");
  assert.equal(i.expectedDays, 21);
  const done = normaliseIncident(incident([rel, pre], "2026-12-20T10:00:00+00:00"));
  assert.equal(done.status, "complete");
  assert.equal(done.start, "2026-12-02");
});

test("a preannounced update falls back to the release note time", () => {
  const i = normaliseIncident(incident([pre, { when: "2026-12-02T17:00:00+00:00", text: "Released the December 2026 core update, which applies globally." }]));
  assert.equal(i.start, "2026-12-02T17:00:00+00:00");
});

test("reads Google's stated rollout length", () => {
  assert.equal(estimateDays("The rollout may take up to 2 weeks to complete."), 14);
  assert.equal(estimateDays("The rollout may take up to a week to complete."), 7);
  assert.equal(estimateDays("The rollout may take up to two weeks to complete."), 14);
  assert.equal(estimateDays("The rollout may take a few days to complete."), null);
});

test("coverage goes to the update it names when one is live and one is scheduled", () => {
  const dec = { id: "dec", name: "December 2026 core update", type: "core", announced: "2026-11-24T15:02:00+00:00", start: "2026-12-02", end: null, status: "rolling-out" };
  const jan = { id: "jan", name: "January 2027 core update", type: "core", announced: "2026-12-16T18:00:00+00:00", start: null, end: null, status: "scheduled" };
  const at = Date.parse("2026-12-17T12:00:00Z");
  const news = (title) => matchUpdate({ kind: "news", date: "2026-12-16T23:00:00Z", title }, [jan, dec], at);
  assert.equal(news("Google January 2027 Core Update Preannounced"), "jan");
  assert.equal(news("Google December 2026 Core Update Began Rolling Out"), "dec");
  assert.equal(news("Google Core Update Still Moving Rankings"), "dec");
});

test("validator rejects bad links and replacement characters", () => {
  const bad = { updates: [{ ...nov, url: "https://status.search.google.com/incidents/x", news: [{ url: "https://news.google.com/x", date: "2026-11-11", title: "a\uFFFD" }], community: [] }] };
  assert.equal(validate(bad).length, 2);
});

test("committed data validates", () => {
  const data = JSON.parse(readFileSync(new URL("../../src/data/live/update-monitor.json", import.meta.url), "utf8"));
  assert.deepEqual(validate(data), []);
});

test("skips greetings and newsletter preambles in posts", () => {
  assert.equal(skipPreamble("Good Morning Google Land! This is the 11/17 edition of Core Update Notes. GSC data shows recipe sites dropping."), "GSC data shows recipe sites dropping.");
  assert.equal(skipPreamble("Rankings are moving a lot today."), "Rankings are moving a lot today.");
});

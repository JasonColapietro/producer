import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Owner naming rules, 2026-12-21: the company's Organization is named "Suede"
// and its alternateName is exactly Suede AI and Suede Labs. The product's own
// node keeps its own earlier names, never the company's. Rule 2 puts Suede AI
// in titles, the first FAQ and footers, in one of two exact forms with Suede
// first: the label form and the sentence form.
const LABEL_FORM = "Suede (Suede AI)";
const SENTENCE_FORM = "Suede (also known as Suede AI)";
const layout = readFileSync(new URL("../../app/layout.tsx", import.meta.url), "utf8");
const dashboard = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");
const graph = layout.split('"@graph": [')[1];
const nodes = graph.split(/\n    \},?\n/);

test("the Suede Organization node is named Suede with the two alternate names", () => {
  const org = nodes.find((node) => node.includes('"@id": "https://suedeai.ai/#organization"'));
  assert.ok(org, "layout.tsx should carry the Suede Organization node");
  assert.match(org, /\n\s+name: "Suede",\n/);
  assert.match(org, /"alternateName": \["Suede AI","Suede Labs"\],/);
  assert.doesNotMatch(layout, /Suede Labs AI/);
});

test("the product node does not carry the company's names", () => {
  const software = nodes.find((node) => node.includes('"@type": "SoftwareApplication"'));
  assert.ok(software, "layout.tsx should carry the SoftwareApplication node");
  const names = JSON.parse(software.match(/alternateName: (\[[^\]]*\])/)[1]);
  for (const company of ["Suede", "Suede AI", "Suede Labs", "Suede Labs AI"]) {
    assert.ok(!names.includes(company), `SoftwareApplication alternateName lists ${company}`);
  }
});

test("the dashboard footer credits Suede (Suede AI), and names Suede AI no other way", () => {
  const footer = dashboard.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
  assert.match(footer, /the AI video studio by Suede \(Suede AI\)\./);
  const others = dashboard.split(LABEL_FORM).join(" ").split(SENTENCE_FORM).join(" ");
  assert.doesNotMatch(others, /\bSuede\s+(?:AI|Labs)\b|Suede AI SEO/i);
});

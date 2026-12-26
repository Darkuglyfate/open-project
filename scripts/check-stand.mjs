// Check the static export without making network requests.
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";

const root = path.resolve("out");
const html = readFileSync(path.join(root, "index.html"), "utf8");
const staging = process.env.NEXT_PUBLIC_ARTALYANS_STAGING === "1" || html.includes('content="noindex, nofollow"');
if (!staging) {
  console.log("Skipping isolated stand checks for a non-stand build.");
  process.exit(0);
}

assert.match(html, /name="robots" content="noindex, nofollow"/);
assert.match(html, /rel="canonical" href="https:\/\/artalyans\.com\/"/);
assert.match(html, /<title>ARTALYANS — роспись стен и фасадов на заказ по России<\/title>/);
assert.match(html, /name="description" content="Художественная роспись стен и фасадов/);
assert.equal(html.match(/name="yandex-verification"/g)?.length, 2);
const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
assert.equal(schema["@type"], "ProfessionalService");
assert.equal(schema.url, "https://artalyans.com/");
assert.ok(html.includes('href="mailto:' + schema.email + '"'));
assert.ok(html.includes('href="tel:' + schema.telephone.replaceAll("-", "") + '"'));

const works = JSON.parse(readFileSync("src/app/redesign/works.json", "utf8"));
const cards = [...html.matchAll(/<figure data-id="(\d+)"[^>]*>[\s\S]*?<\/figure>/g)];
assert.equal(cards.length, 33);
assert.deepEqual(cards.map(match => Number(match[1])), works.map(work => work.id));
assert.equal(new Set(works.map(work => work.id)).size, works.length);
for (const [index, work] of works.entries()) {
  assert.ok(![18, 20].includes(work.id));
  assert.ok(cards[index][0].includes('src="' + work.image + '"'));
  assert.ok(existsSync(path.join(root, work.image)), work.image);
  assert.ok(work.en && work.ru && work.us && work.title && work.alt);
}
for (const id of ["archive", "worksGrid", "studio", "clients", "places", "services", "process", "compare", "contact", "formLayer", "pearl"]) {
  assert.ok(html.includes('id="' + id + '"'), id);
}
const missing = readFileSync(path.join(root, "404.html"), "utf8");
assert.ok(missing.includes("Страница не найдена") && missing.includes('href="/"'));
const first = ["phone2a", "phone2a-compact", "desk2a", "words", "a66", "intFull0", "cardP3", "cardD3"];
for (let i = 1; i <= 4; i++) first.push("mark" + i, "mark" + i + "-compact");
for (const name of first) {
  const image = readFileSync(path.join(root, "artalyans", "first", name + ".webp"));
  assert.equal(image.toString("ascii", 8, 12), "WEBP", name);
}
assert.ok(html.includes('/artalyans/first/phone2a-compact.webp'));
const forbidden = /mc\.yandex\.(ru|com)|api\.emailjs\.com|109018491|ym-submit-leadform/;
assert.doesNotMatch(html, forbidden);
for (const folder of ["_next/static/chunks", "artalyans"]) {
  const dir = path.join(root, folder);
  for (const name of readdirSync(dir, { recursive: true })) {
    if (name.endsWith(".js")) assert.ok(!forbidden.test(readFileSync(path.join(dir, name), "utf8")), name);
  }
}
console.log("Stand export verified: SEO, contacts, 33 portfolio cards, sections, no live analytics or delivery.");

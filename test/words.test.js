// Pilnuje zasad dla wbudowanych talii: stałe rozmiary i brak powtórek między taliami.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const window = {};
new Function("window", fs.readFileSync(path.join(__dirname, "..", "words.js"), "utf8"))(window);

test("każda talia ma 60, 40, 30 albo 20 haseł", () => {
  for (const d of window.DECKS) assert.ok([60, 40, 30, 20].includes(d.words.length), `${d.name}: ${d.words.length}`);
});

test("żadne hasło się nie powtarza", () => {
  const seen = new Map();
  for (const d of window.DECKS) for (const w of d.words) {
    const k = w.trim().toLowerCase();
    assert.ok(!seen.has(k), `${w}: ${seen.get(k)} i ${d.name}`);
    seen.set(k, d.name);
  }
});

test("każde hasło pomijane w grze z dziećmi jest w którejś talii", () => {
  const all = new Set(window.DECKS.flatMap((d) => d.words));
  assert.ok(window.NOT_FOR_KIDS.length > 0);
  for (const w of window.NOT_FOR_KIDS) assert.ok(all.has(w), w);
});

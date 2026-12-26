// Uruchomienie: node --test
const test = require("node:test");
const assert = require("node:assert");
const G = require("../game.js");

const words = (n) => Array.from({ length: n }, (_, i) => "hasło " + i);
const sorted = (a) => a.slice().sort();
const game = (n = 6, teams = ["A", "B"]) => G.newGame({ teams, times: [30, 40, 50], pool: words(n) });
const begin = (s) => { if (s.phase === "intro") G.beginRound(s); G.startTurn(s); };
const clearRound = (s) => { begin(s); while (s.phase === "playing") G.answer(s, "ok"); G.confirmTurn(s); };

test("wbudowane talie: niepuste, unikalne id, bez powtórek, mieszczą się w limicie", () => {
  global.window = {};
  require("../words.js");
  const D = window.DECKS;
  assert.ok(D.length > 0);
  assert.equal(new Set(D.map((d) => d.id)).size, D.length);
  D.forEach((d) => assert.ok(d.id && d.name && d.words.length, d.name));
  assert.equal(G.available(D.map((d) => d.words)), D.reduce((n, d) => n + d.words.length, 0));
  D.forEach((d) => d.words.forEach((w) => assert.ok(w.length <= G.MAX_LEN, w)));
});

test("pełna gra: ta sama pula w 3 rundach, następna drużyna zaczyna kolejną rundę", () => {
  const s = game();
  for (let r = 0; r < 3; r++) {
    assert.equal(s.round, r);
    assert.equal(s.phase, "intro");
    assert.deepEqual(sorted(s.deck), sorted(s.pool));
    assert.equal(s.team, r % 2);
    begin(s);
    assert.equal(s.turn.leftMs, [30, 40, 50][r] * 1000);
    while (s.phase === "playing") G.answer(s, "ok");
    assert.equal(s.turn.end, "empty");
    G.confirmTurn(s);
    if (r < 2) { assert.ok(G.roundOver(s)); G.next(s); }
  }
  assert.equal(s.phase, "final");
  assert.deepEqual(s.teams.map((t) => t.scores), [[6, 0, 6], [0, 6, 0]]);
  assert.deepEqual(G.ranking(s).map((r) => [r.name, r.total, r.place]), [["A", 12, 1], ["B", 6, 2]]);
});

test("w rundach 1 i 3 nie da się pasować ani dać pudła, w 2 nie ma błędu", () => {
  const s = game();
  begin(s);
  assert.equal(G.answer(s, "pass"), false);
  assert.equal(G.answer(s, "miss"), false);
  assert.equal(s.turn.cards.length, 0);
  while (s.phase === "playing") G.answer(s, "ok");
  G.confirmTurn(s); G.next(s); begin(s);
  assert.equal(G.answer(s, "foul"), false);
  while (s.phase === "playing") G.answer(s, "ok");
  G.confirmTurn(s); G.next(s); begin(s);
  assert.equal(G.answer(s, "pass"), false);
  assert.equal(G.answer(s, "foul"), true);
});

test("runda 2: pas i pudło odkładają kartę do końca tury, potem wraca do puli", () => {
  const s = game(3);
  clearRound(s); G.next(s); begin(s);
  const first = G.current(s);
  G.answer(s, "pass");
  const second = G.current(s);
  assert.notEqual(second, first);
  G.answer(s, "miss");
  assert.equal(s.phase, "playing");
  G.answer(s, "ok");
  assert.equal(s.phase, "summary");
  assert.equal(s.turn.end, "empty");
  G.confirmTurn(s);
  assert.deepEqual(sorted(s.deck), sorted([first, second]));
  assert.equal(s.phase, "scores");
  assert.equal(G.roundOver(s), false);
  assert.equal(s.last.points, 1);
});

test("błąd: bez punktu, gramy dalej, karta wraca do puli dopiero po turze", () => {
  const s = game();
  begin(s);
  G.answer(s, "ok");
  const bad = G.current(s);
  G.answer(s, "foul");
  assert.equal(s.phase, "playing");
  assert.notEqual(G.current(s), bad);
  assert.ok(!s.deck.includes(bad));
  G.timeUp(s);
  G.confirmTurn(s);
  assert.equal(s.teams[0].scores[0], 1);
  assert.ok(s.deck.includes(bad));
  assert.equal(s.deck.length, 5);
  assert.equal(s.team, 1);
});

test("koniec czasu: bieżąca karta wraca do puli, ale można ją zaliczyć w podsumowaniu", () => {
  for (const fix of [false, true]) {
    const s = game();
    begin(s);
    G.answer(s, "ok");
    G.timeUp(s);
    assert.equal(s.turn.cards.length, 2);
    if (fix) G.toggleCard(s, 1);
    G.confirmTurn(s);
    assert.equal(s.teams[0].scores[0], fix ? 2 : 1);
    assert.equal(s.deck.length, fix ? 4 : 5);
  }
});

test("korekta po opróżnieniu puli przywraca rundę, a w rundzie 3 całą grę", () => {
  const s = game(3);
  begin(s);
  while (s.phase === "playing") G.answer(s, "ok");
  const w = s.turn.cards[1].w;
  G.toggleCard(s, 1);
  G.confirmTurn(s);
  assert.equal(G.roundOver(s), false);
  assert.deepEqual(s.deck, [w]);
  G.next(s); assert.equal(s.round, 0); assert.equal(s.phase, "handoff");
  clearRound(s); G.next(s); clearRound(s); G.next(s);
  begin(s);
  while (s.phase === "playing") G.answer(s, "ok");
  G.toggleCard(s, 0);
  G.confirmTurn(s);
  assert.equal(s.phase, "scores");
  G.next(s); clearRound(s);
  assert.equal(s.phase, "final");
  assert.equal(s.teams.reduce((a, t) => a + G.total(t), 0), 9);
});

test("losowa rozgrywka 3 drużyn: żadna karta nie ginie, stan przeżywa zapis do JSON", () => {
  for (let k = 0; k < 200; k++) {
    let s = game(12, ["A", "B", "C"]);
    let guard = 0;
    while (s.phase !== "final" && guard++ < 5000) {
      s = JSON.parse(JSON.stringify(s));
      if (s.phase === "intro") G.beginRound(s);
      else if (s.phase === "handoff") G.startTurn(s);
      else if (s.phase === "playing") {
        if (Math.random() < 0.15) G.timeUp(s);
        else { const a = G.ALLOWED[s.round]; G.answer(s, a[Math.floor(Math.random() * a.length)]); }
      } else if (s.phase === "summary") {
        if (Math.random() < 0.2) G.toggleCard(s, 0);
        G.confirmTurn(s);
      } else G.next(s);
      const seen = s.deck.length + (s.turn ? s.turn.cards.length : 0);
      const scored = s.teams.reduce((a, t) => a + t.scores[s.round], 0);
      assert.equal(seen + scored, 12);
    }
    assert.equal(s.phase, "final");
    [0, 1, 2].forEach((r) => assert.equal(s.teams.reduce((a, t) => a + t.scores[r], 0), 12));
  }
});

test("remis daje wspólne miejsce", () => {
  const s = game(6, ["A", "B", "C"]);
  s.teams[0].scores = [1, 0, 0]; s.teams[1].scores = [2, 2, 0]; s.teams[2].scores = [0, 0, 4];
  assert.deepEqual(G.ranking(s).map((r) => [r.name, r.place]), [["B", 1], ["C", 1], ["A", 3]]);
});

test("własne hasła: duplikaty bez względu na wielkość liter i odstępy, limit długości", () => {
  const r = G.addPhrases(["Żaba"], " żaba \n\nKot  w butach\r\nkot w butach\n" + "x".repeat(61));
  assert.deepEqual(r.list, ["Żaba", "Kot w butach"]);
  assert.deepEqual([r.added, r.dupes, r.tooLong], [1, 2, 1]);
  assert.equal(G.checkEdit(r.list, 0, "KOT w butach"), "dupe");
  assert.equal(G.checkEdit(r.list, 1, "KOT w butach"), "ok");
  assert.equal(G.checkEdit(r.list, 1, "  "), "empty");
});

test("losowanie puli: po równo z talii, bez powtórek, najpierw nieużyte", () => {
  const a = words(20), b = ["x1", "x2", "HASŁO 1"];
  let { words: p, used } = G.pickPool([a, b], 10, []);
  assert.equal(p.length, 10);
  assert.equal(G.unique(p).length, 10);
  assert.ok(p.includes("x1") && p.includes("x2"));
  assert.equal(G.pickPool([a, b], 100, []).words.length, 22);
  const one = G.pickPool([a], 10, []);
  const two = G.pickPool([a], 10, one.used);
  assert.equal(new Set([...one.words, ...two.words]).size, 20);
  const three = G.pickPool([a], 10, two.used);
  assert.deepEqual(sorted(three.words), sorted(one.words));
});

test("odliczanie: zaczyna wolno, stale przyspiesza i nie zależy od długości tury", () => {
  for (const turn of [5000, 30000, 300000]) {
    let left = turn, prev = Infinity, n = 0;
    assert.equal(G.beatGap(turn, turn), 1000);
    while (left > 0) {
      const gap = G.beatGap(left, turn);
      assert.ok(gap <= prev && gap >= 90);
      prev = gap; left -= gap; n++;
    }
    assert.ok(prev < 200, "na końcu szybko");
    assert.ok(n < 400);
  }
});

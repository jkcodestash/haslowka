// Czysta logika gry: bez DOM, bez zegara, bez localStorage. Stan jest zwykłym obiektem JSON.
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Game = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const STATE_VERSION = 1;
  const MAX_LEN = 60;
  const MIN_POOL = 5;

  // Odpowiedzi dozwolone w kolejnych rundach.
  const ALLOWED = [
    ["ok", "foul"],
    ["ok", "miss", "pass"],
    ["ok", "foul"]
  ];

  const clean = (s) => String(s).replace(/\s+/g, " ").trim();
  const key = (s) => clean(s).toLocaleLowerCase("pl");

  function shuffle(list, rng) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor((rng || Math.random)() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function unique(words) {
    const seen = new Set();
    return words.map(clean).filter((w) => {
      const k = key(w);
      if (!k || seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }

  // Dodaje hasła z tekstu (jedno w wierszu). Zwraca nową listę i podsumowanie.
  function addPhrases(list, text) {
    const seen = new Set(list.map(key));
    const out = list.slice();
    const res = { added: 0, dupes: 0, tooLong: 0 };
    for (const line of String(text).split(/\r\n|\r|\n/)) {
      const w = clean(line);
      if (!w) continue;
      if (w.length > MAX_LEN) res.tooLong++;
      else if (seen.has(key(w))) res.dupes++;
      else {
        seen.add(key(w));
        out.push(w);
        res.added++;
      }
    }
    res.list = out;
    return res;
  }

  // Zwraca "ok", "empty", "long" albo "dupe".
  function checkEdit(list, index, text) {
    const w = clean(text);
    if (!w) return "empty";
    if (w.length > MAX_LEN) return "long";
    return list.some((x, i) => i !== index && key(x) === key(w)) ? "dupe" : "ok";
  }

  const available = (decks) => unique([].concat(...decks)).length;

  // Losuje pulę po równo z każdej talii, najpierw z haseł jeszcze nieużytych.
  // decks: tablica tablic haseł, used: tablica kluczy. Zwraca { words, used }.
  function pickPool(decks, count, used, rng) {
    const usedSet = new Set(used || []);
    const queues = shuffle(decks, rng).map((d) => {
      const words = shuffle(unique(d), rng);
      return words.filter((w) => !usedSet.has(key(w))).concat(words.filter((w) => usedSet.has(key(w))));
    });
    const taken = new Set();
    const words = [];
    let progress = true;
    while (words.length < count && progress) {
      progress = false;
      for (const q of queues) {
        while (q.length && taken.has(key(q[0]))) q.shift();
        if (!q.length || words.length >= count) continue;
        const w = q.shift();
        taken.add(key(w));
        words.push(w);
        progress = true;
      }
    }
    // Talia ograna w całości zaczyna od nowa.
    words.forEach((w) => usedSet.add(key(w)));
    for (const d of decks) {
      const keys = unique(d).map(key);
      if (keys.every((k) => usedSet.has(k))) keys.forEach((k) => taken.has(k) || usedSet.delete(k));
    }
    return { words, used: [...usedSet] };
  }

  function newGame({ teams, times, pool, starter = 0 }, rng) {
    const s = {
      v: STATE_VERSION,
      teams: teams.map((name) => ({ name, scores: [0, 0, 0] })),
      times: times.slice(),
      pool: pool.slice(),
      starter: starter % teams.length,
      team: starter % teams.length,
      round: 0,
      phase: "",
      deck: [],
      turn: null,
      last: null
    };
    startRound(s, rng);
    return s;
  }

  function startRound(s, rng) {
    s.deck = shuffle(s.pool, rng);
    s.phase = "intro";
  }

  function beginRound(s) {
    if (s.phase === "intro") s.phase = "handoff";
  }

  function startTurn(s) {
    if (s.phase !== "handoff") return;
    s.turn = { cards: [], leftMs: s.times[s.round] * 1000, end: null };
    s.phase = "playing";
  }

  const current = (s) => (s.phase === "playing" ? s.deck[0] : null);

  function endTurn(s, reason) {
    s.turn.end = reason;
    s.phase = "summary";
  }

  // Zwraca true, jeśli odpowiedź została przyjęta.
  function answer(s, result) {
    if (s.phase !== "playing" || !ALLOWED[s.round].includes(result)) return false;
    s.turn.cards.push({ w: s.deck.shift(), r: result, ok: result === "ok" });
    if (!s.deck.length) endTurn(s, "empty");
    return true;
  }

  function timeUp(s) {
    if (s.phase !== "playing") return false;
    s.turn.leftMs = 0;
    s.turn.cards.push({ w: s.deck.shift(), r: "time", ok: false });
    endTurn(s, "time");
    return true;
  }

  function toggleCard(s, i) {
    if (s.phase !== "summary" || !s.turn.cards[i]) return;
    s.turn.cards[i].ok = !s.turn.cards[i].ok;
  }

  function confirmTurn(s, rng) {
    if (s.phase !== "summary") return;
    const points = s.turn.cards.filter((c) => c.ok).length;
    const back = s.turn.cards.filter((c) => !c.ok).map((c) => c.w);
    s.teams[s.team].scores[s.round] += points;
    s.deck = shuffle(s.deck.concat(back), rng);
    s.last = { team: s.team, points };
    s.turn = null;
    s.team = (s.team + 1) % s.teams.length;
    s.phase = !s.deck.length && s.round === 2 ? "final" : "scores";
  }

  const roundOver = (s) => s.phase === "scores" && !s.deck.length;

  function next(s, rng) {
    if (s.phase !== "scores") return;
    if (s.deck.length) s.phase = "handoff";
    else {
      s.round++;
      startRound(s, rng);
    }
  }

  // Odstęp do następnego uderzenia odliczania: od sekundy na początku do 90 ms na końcu.
  // Przy długich turach przyspieszanie zaczyna się dopiero w ostatniej minucie.
  const beatGap = (leftMs, turnMs) => 90 + 910 * Math.min(1, leftMs / Math.min(turnMs, 60000));

  const total = (t) => t.scores.reduce((a, b) => a + b, 0);

  // Drużyny od najlepszej, z miejscami ex aequo.
  function ranking(s) {
    const rows = s.teams.map((t, i) => ({ i, name: t.name, scores: t.scores, total: total(t) }));
    rows.sort((a, b) => b.total - a.total || a.i - b.i);
    rows.forEach((r) => (r.place = 1 + rows.filter((x) => x.total > r.total).length));
    return rows;
  }

  return {
    STATE_VERSION, MAX_LEN, MIN_POOL, ALLOWED,
    clean, key, shuffle, unique, addPhrases, checkEdit, available, pickPool,
    newGame, beginRound, startTurn, current, answer, timeUp, toggleCard, confirmTurn, roundOver, next, beatGap, total, ranking
  };
});

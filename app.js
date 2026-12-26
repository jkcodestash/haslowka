(function () {
  "use strict";
  const G = window.Game;
  const DECKS = window.DECKS || [];
  const OWN = "wlasne";
  const DEFAULTS = { teams: ["", ""], times: [30, 30, 30], count: 40, off: [], sound: true };
  const TIME = { min: 5, max: 300, step: 5 };
  const MAX_TEAMS = 8;
  const LOCK_MS = 450;

  const app = document.getElementById("app");
  const $ = (sel) => app.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const plural = (n, one, few, many) => {
    const d = n % 10, h = n % 100;
    return n + " " + (n === 1 ? one : d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many);
  };
  const nPhrases = (n) => plural(n, "hasło", "hasła", "haseł");
  const nPoints = (n) => plural(n, "punkt", "punkty", "punktów");

  const ROUNDS = [
    {
      title: "Mów, ile chcesz",
      lead: "Opisuj hasło dowolnymi słowami.",
      rules: [
        ["no", "Bez dźwięków naśladujących, angielskiego, literowania i słów z hasła"],
        ["yes", "Zgadujący próbują do skutku"],
        ["no", "Nie wolno pasować"]
      ]
    },
    {
      title: "Jedno słowo",
      lead: "Mówisz dokładnie jedno słowo i ani jednego więcej.",
      rules: [
        ["no", "Zgadujący mają tylko jedną próbę"],
        ["yes", "Możesz pasować bez kary"],
        ["yes", "Pudła i pasy wracają do puli po turze"]
      ]
    },
    {
      title: "Pokazuj",
      lead: "Same gesty. Żadnych słów ani dźwięków.",
      rules: [
        ["yes", "Zgadujący próbują do skutku"],
        ["no", "Nie wolno pasować"]
      ]
    }
  ];
  const REASONS = { ok: "cofnięte", miss: "pudło", pass: "pas", foul: "błąd", time: "koniec czasu" };
  const ENDS = { time: "Koniec czasu", empty: "Nie ma więcej kart" };

  /* ---------- pamięć ---------- */

  const store = {
    get(k, fallback) {
      try {
        const v = JSON.parse(localStorage.getItem("haslowka." + k));
        return v == null ? fallback : v;
      } catch { return fallback; }
    },
    set(k, v) {
      try { localStorage.setItem("haslowka." + k, JSON.stringify(v)); return true; } catch { return false; }
    },
    del(k) { try { localStorage.removeItem("haslowka." + k); } catch { /* brak dostępu */ } }
  };

  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const int = (v, fallback) => (Number.isFinite(parseInt(v, 10)) ? parseInt(v, 10) : fallback);

  function loadSettings() {
    const raw = store.get("settings", {}) || {};
    const s = { ...DEFAULTS, teams: DEFAULTS.teams.slice() };
    if (Array.isArray(raw.teams) && raw.teams.length >= 2) s.teams = raw.teams.slice(0, MAX_TEAMS).map(String);
    s.times = [0, 1, 2].map((i) => clamp(int((raw.times || [])[i], 30), TIME.min, TIME.max));
    s.count = Math.max(G.MIN_POOL, int(raw.count, DEFAULTS.count));
    // Zapisujemy talie wyłączone, więc nowe są domyślnie włączone, a usunięte po prostu znikają.
    const ids = DECKS.map((d) => d.id).concat(OWN);
    s.off = (Array.isArray(raw.off) ? raw.off : []).filter((id) => ids.includes(id));
    if (DECKS.every((d) => s.off.includes(d.id)) && (s.off.includes(OWN) || !own.length)) s.off = [];
    s.sound = raw.sound !== false;
    return s;
  }

  let own = store.get("own", []);
  if (!Array.isArray(own)) own = [];
  own = G.unique(own);
  let settings = loadSettings();
  let game = store.get("game", null);
  if (!game || game.v !== G.STATE_VERSION) game = null;
  let screen = "setup"; // używane tylko poza grą: "setup" albo "own"

  const saveSettings = () => store.set("settings", settings);
  const saveGame = () => (game ? store.set("game", game) : store.del("game"));
  const allDecks = () => DECKS.concat({ id: OWN, name: "Moje hasła", words: own });
  const chosenDecks = () => allDecks().filter((d) => d.words.length && !settings.off.includes(d.id));

  /* ---------- dźwięk, ekran ---------- */

  let ctx = null, out = null;
  function unlockAudio() {
    if (!settings.sound) return;
    try {
      if (navigator.audioSession) navigator.audioSession.type = "playback"; // gra mimo przełącznika wyciszenia
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        out = ctx.createDynamicsCompressor(); // nakładające się dźwięki nie trzeszczą
        out.connect(ctx.destination);
      }
      if (ctx.state !== "running") ctx.resume().catch(() => {});
    } catch { ctx = null; }
  }
  // Przy pierwszym dotknięciu telefon włącza dźwięk z opóźnieniem, więc czekamy, aż będzie gotowy.
  function whenAudio(fn) {
    if (!ctx || !settings.sound) return;
    if (ctx.state === "running") fn();
    else ctx.resume().then(fn).catch(() => {});
  }
  // Nuty: [częstotliwość, start, długość]; cut to opcjonalny filtr przytłumiający wysokie tony.
  function play(notes, type, gain, cut) {
    if (!ctx || !settings.sound || ctx.state !== "running") return;
    for (const [freq, at, len] of notes) {
      const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      if (cut) {
        const f = ctx.createBiquadFilter();
        f.type = "lowpass";
        f.frequency.setValueAtTime(cut, t);
        f.frequency.exponentialRampToValueAtTime(cut * 3, t + len);
        o.connect(f).connect(g).connect(out);
      } else o.connect(g).connect(out);
      o.start(t);
      o.stop(t + len + 0.02);
    }
  }
  const sfx = {
    ok: () => play([[660, 0, 0.12], [990, 0.08, 0.18]], "triangle", 0.5),
    no: () => play([[260, 0, 0.14]], "triangle", 0.5),
    // Napięcie jak w teleturnieju (własna kompozycja): trzy uderzenia i długi, niepokojący akord.
    round() {
      play([0, 0.5, 1].flatMap((t) => [[110, t, 0.4], [164.8, t, 0.4], [220, t, 0.4]]), "sawtooth", 0.22, 500);
      play([[116.5, 1.5, 2.2], [233.1, 1.5, 2.2], [277.2, 1.5, 2.2], [349.2, 1.5, 2.2]], "sawtooth", 0.2, 450);
      play([[880, 1.5, 0.5], [932.3, 1.75, 0.5], [880, 2, 0.5], [932.3, 2.25, 1.2]], "sine", 0.12);
    },
    turn: () => play([[116.5, 0, 0.9], [233.1, 0, 0.9], [349.2, 0, 0.9], [466.2, 0.12, 0.8]], "sawtooth", 0.2, 600),
    // Im bliżej końca (near od 0 do 1), tym wyżej i głośniej.
    beat: (at, near) => play([[330 + 190 * near, at, 0.085]], "triangle", 0.28 + 0.25 * near),
    gong() {
      play([[196, 0, 3.6], [197.5, 0, 3.4]], "sine", 0.4);
      play([[293, 0, 2.8], [415, 0, 2.3]], "sine", 0.28);
      play([[587, 0, 1.6], [831, 0, 1], [1109, 0, 0.5]], "sine", 0.14);
    }
  };

  function flash() {
    const el = document.getElementById("flash");
    el.className = "";
    void el.offsetWidth;
    el.className = "on";
  }

  let wake = null;
  async function keepAwake(on) {
    if (!on) { if (wake) wake.release().catch(() => {}); wake = null; return; }
    if (!navigator.wakeLock || wake || document.hidden) return;
    try {
      const lock = await navigator.wakeLock.request("screen");
      wake = lock;
      lock.addEventListener("release", () => { if (wake === lock) wake = null; });
    } catch { /* np. tryb oszczędzania energii */ }
  }

  let toastTimer = 0;
  function toast(text, action) {
    const el = document.getElementById("toast");
    el.innerHTML = `<span>${esc(text)}</span>` + (action ? `<button type="button">${esc(action.label)}</button>` : "");
    if (action) el.querySelector("button").onclick = () => { el.className = ""; action.run(); };
    el.className = "on";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.className = ""), action ? 6000 : 3500);
  }

  function ask(title, text, yes, no) {
    const d = document.getElementById("dialog");
    d.innerHTML = `<form method="dialog"><h2>${esc(title)}</h2><p>${esc(text)}</p>
      <button class="btn" value="yes">${esc(yes)}</button><button class="btn plain" value="no">${esc(no)}</button></form>`;
    d.returnValue = "no";
    d.showModal();
    return new Promise((r) => {
      d.querySelectorAll("button").forEach((b) => (b.onclick = () => r(b.value === "yes")));
      d.oncancel = () => r(false);
    });
  }

  /* ---------- grafika ---------- */

  const flameSvg = `<svg class="flame" viewBox="0 0 40 56" aria-hidden="true"><path class="f1" d="M20 0C24 14 38 22 38 37a18 18 0 0 1-36 0C2 22 16 14 20 0Z"/><path class="f2" d="M20 22c2 7 9 11 9 19a9 9 0 0 1-18 0c0-8 7-12 9-19Z"/></svg>`;
  const matchHtml = (id) => `<div class="match" ${id ? `id="${id}"` : ""} aria-hidden="true"><i class="wood"></i><i class="burnt"></i><span class="tip">${flameSvg}</span></div>`;
  const ROUND_ART = [
    `<path class="p" d="M10 14h140v78H72l-26 24V92H10Z"/><path class="l" d="M28 34h104M28 53h84M28 72h98"/>`,
    `<path class="p" d="M10 14h140v78H72l-26 24V92H10Z"/><path class="l thick" d="M54 53h52"/>`,
    `<path class="f1" d="M80 0c4 10 15 16 15 28a15 15 0 0 1-30 0c0-12 11-18 15-28Z"/><circle class="k" cx="80" cy="34" r="10"/><path class="s" d="M80 44v38M80 54 44 26M80 54l38-20M80 82l-24 34M80 82l30 28"/>`
  ];
  const art = (r) => `<svg class="art" viewBox="0 0 160 120" aria-hidden="true">${ROUND_ART[r]}</svg>`;

  /* ---------- ekrany ---------- */

  const teamName = (i) => game.teams[i].name;
  const roundTag = () => `<p class="tag">Runda ${game.round + 1} z 3: ${ROUNDS[game.round].title}</p>`;
  const quitBtn = `<button type="button" class="link" data-act="quit">Zakończ grę</button>`;

  const stepper = (name, value, unit, label) => `<div class="step">
      <button type="button" data-act="step" data-f="${name}" data-d="-1" aria-label="${label}: mniej">−</button>
      <label><input inputmode="numeric" data-num="${name}" value="${value}" aria-label="${label}" maxlength="3">${unit ? `<span>${unit}</span>` : ""}</label>
      <button type="button" data-act="step" data-f="${name}" data-d="1" aria-label="${label}: więcej">+</button>
    </div>`;

  const views = {
    setup() {
      return `<div class="page">
        <header class="logo"><h1>Hasłówka</h1>${matchHtml()}<p>Trzy rundy, te same hasła, jeden telefon</p></header>
        <section><h2>Drużyny</h2>
          <ul class="teams">${settings.teams.map((t, i) => `<li>
            <input data-team="${i}" value="${esc(t)}" placeholder="Drużyna ${i + 1}" aria-label="Nazwa drużyny ${i + 1}" maxlength="20" autocomplete="off" enterkeyhint="done">
            ${settings.teams.length > 2 ? `<button type="button" class="x" data-act="team-del" data-i="${i}" aria-label="Usuń drużynę ${i + 1}">×</button>` : ""}</li>`).join("")}</ul>
          ${settings.teams.length < MAX_TEAMS ? `<button type="button" class="btn plain" data-act="team-add">Dodaj drużynę</button>` : ""}
        </section>
        <section><h2>Czas na turę</h2>
          ${ROUNDS.map((r, i) => `<div class="row"><span><b>Runda ${i + 1}</b><br>${r.title}</span>${stepper("t" + i, settings.times[i], "s", "Czas w rundzie " + (i + 1))}</div>`).join("")}
        </section>
        <section><h2>Hasła</h2>
          <div class="bulk"><button type="button" class="link" data-act="decks-all">Zaznacz wszystkie</button><button type="button" class="link" data-act="decks-none">Odznacz wszystkie</button></div>
          <ul class="decks">${allDecks().map((d) => `<li><label class="${d.words.length ? "" : "off"}">
            <input type="checkbox" data-deck="${esc(d.id)}" ${d.words.length && !settings.off.includes(d.id) ? "checked" : ""} ${d.words.length ? "" : "disabled"}>
            <span>${esc(d.name)}</span><b>${d.words.length}</b></label></li>`).join("")}</ul>
          <button type="button" class="btn plain" data-act="own">${own.length ? "Edytuj moje hasła" : "Dodaj swoje hasła"}</button>
          <div class="row"><span><b>Ile haseł w puli</b></span>${stepper("count", settings.count, "", "Liczba haseł w puli")}</div>
          <p class="note" id="pool-note" role="status"></p>
        </section>
        <section><label class="row"><b>Dźwięki</b><input type="checkbox" data-sound ${settings.sound ? "checked" : ""}></label></section>
        <div class="dock"><button type="button" class="btn big" data-act="new">Zaczynamy</button></div>
      </div>`;
    },

    own() {
      return `<div class="page">
        <button type="button" class="link back" data-act="setup">← Wróć do ustawień</button>
        <h1 class="h">Moje hasła</h1>
        <section>
          <label for="add"><b>Nowe hasła, każde w osobnym wierszu</b></label>
          <textarea id="add" rows="4" autocomplete="off" placeholder="Wujek Staszek&#10;Wyjazd do Zakopanego"></textarea>
          <button type="button" class="btn" data-act="own-add">Dodaj</button>
          <label class="btn plain file">Wczytaj z pliku .txt<input type="file" id="file" accept=".txt,text/plain"></label>
        </section>
        <section id="own-list">${ownList(false)}</section>
      </div>`;
    },

    intro() {
      const r = ROUNDS[game.round];
      return `<div class="full">
        <p class="tag">Runda ${game.round + 1} z 3</p>
        ${art(game.round)}
        <h1 class="huge">${r.title}</h1>
        <p class="lead">${r.lead}</p>
        <ul class="rules">${r.rules.map(([k, t]) => `<li class="${k}">${t}</li>`).join("")}</ul>
        <p class="meta">${nPhrases(game.pool.length)} w puli, ${game.times[game.round]} s na turę</p>
        <button type="button" class="btn big" data-act="begin">Jasne, gramy</button>
        ${quitBtn}
      </div>`;
    },

    handoff() {
      return `<div class="full">
        ${roundTag()}
        <div class="grow center"><p class="lead">Telefon bierze</p>
          <h1 class="huge name">${esc(teamName(game.team))}</h1>
          <p class="meta">Ekran widzi tylko osoba, która ${["opisuje", "podpowiada", "pokazuje"][game.round]}.<br>W puli: ${nPhrases(game.deck.length)}.</p></div>
        <button type="button" class="btn big" data-act="start">Start, ${game.times[game.round]} s</button>
        ${quitBtn}
      </div>`;
    },

    playing() {
      const two = game.round === 1;
      return `<div class="play">
        <div class="top"><b id="secs" role="timer"></b>
          <div class="who"><strong>${esc(teamName(game.team))}</strong><span id="got"></span></div>
          <button type="button" class="pause" data-act="pause" aria-label="Pauza"><i></i><i></i></button></div>
        ${matchHtml("burn")}
        <div class="card" id="card"><p id="phrase"></p></div>
        <div class="acts" id="acts">
          <button type="button" class="btn big ok" data-act="ans" data-r="ok">Zgadnięte</button>
          ${two
            ? `<div class="pair"><button type="button" class="btn big no" data-act="ans" data-r="miss">Pudło</button><button type="button" class="btn big no" data-act="ans" data-r="pass">Pas</button></div>`
            : `<button type="button" class="hold" id="hold"><i></i><span>Błąd (przytrzymaj)</span></button>`}
        </div>
        <div class="acts" id="paused" hidden><button type="button" class="btn big" data-act="resume">Graj dalej</button>${quitBtn}</div>
      </div>`;
    },

    summary() {
      const c = game.turn.cards;
      return `<div class="full">
        <p class="tag">${ENDS[game.turn.end]}</p>
        <h1 class="h">${esc(teamName(game.team))}: <span id="sum">${nPoints(c.filter((x) => x.ok).length)}</span></h1>
        <p class="note">Coś się nie zgadza? Dotknij hasła, żeby to zmienić.</p>
        <ul class="cards grow">${c.map((x, i) => `<li>${cardRow(x, i)}</li>`).join("")}</ul>
        <button type="button" class="btn big" data-act="confirm">Zatwierdź</button>
      </div>`;
    },

    scores() {
      const over = G.roundOver(game);
      return `<div class="full">
        <p class="tag">${over ? "Koniec rundy " + (game.round + 1) : "Runda " + (game.round + 1) + " z 3"}</p>
        <h1 class="h">${esc(teamName(game.last.team))}: +${game.last.points}</h1>
        <div class="grow">${table()}
        <p class="meta">${over ? "Te same hasła wracają do puli." : "W puli: " + nPhrases(game.deck.length) + "."}</p></div>
        <button type="button" class="btn big" data-act="next">${over ? "Runda " + (game.round + 2) : "Dalej: " + esc(teamName(game.team))}</button>
        ${quitBtn}
      </div>`;
    },

    final() {
      const best = G.ranking(game).filter((r) => r.place === 1);
      return `<div class="full">
        <p class="tag">Koniec gry</p>
        <div class="center">${matchHtml()}<h1 class="huge name">${best.map((b) => esc(b.name)).join(" i ")}</h1>
        <p class="lead">${best.length > 1 ? "Remis! " : "Wygrana! "}${nPoints(best[0].total)}</p></div>
        <div class="grow">${table()}</div>
        <button type="button" class="btn big" data-act="rematch">Rewanż z nowymi hasłami</button>
        <button type="button" class="btn plain" data-act="end">Zmień ustawienia</button>
      </div>`;
    }
  };

  function ownList(open) {
    if (!own.length) return `<p class="note">Nie masz jeszcze własnych haseł.</p>`;
    return `<details ${open ? "open" : ""}><summary>Pokaż listę (${own.length})</summary>
      <ul class="own">${own.map((w, i) => `<li><input data-own="${i}" value="${esc(w)}" maxlength="${G.MAX_LEN}" aria-label="Hasło ${i + 1}" autocomplete="off" enterkeyhint="done">
      <button type="button" class="x" data-act="own-del" data-i="${i}" aria-label="Usuń: ${esc(w)}">×</button></li>`).join("")}</ul></details>
      <div class="pair"><button type="button" class="btn plain" data-act="copy">Kopiuj wszystkie</button>
      <button type="button" class="btn plain" data-act="share">${navigator.share ? "Udostępnij" : "Zapisz plik"}</button></div>`;
  }

  const cardRow = (x, i) => `<button type="button" data-act="toggle" data-i="${i}" aria-pressed="${x.ok}">
      <i aria-hidden="true">${x.ok ? "✓" : "✕"}</i><span>${esc(x.w)}</span><small>${x.ok ? "zgadnięte" : REASONS[x.r]}</small></button>`;

  const table = () => `<table><thead><tr><th scope="col">Drużyna</th><th scope="col">R1</th><th scope="col">R2</th><th scope="col">R3</th><th scope="col">Suma</th></tr></thead>
    <tbody>${G.ranking(game).map((r) => `<tr><th scope="row">${r.place}. ${esc(r.name)}</th>${r.scores.map((p, i) =>
      `<td>${i > game.round ? "–" : p}</td>`).join("")}<td class="sum">${r.total}</td></tr>`).join("")}</tbody></table>`;

  let lockUntil = 0;
  let shown = "";
  function render() {
    const name = game ? game.phase : screen;
    const themed = game && game.phase !== "final";
    document.body.dataset.theme = themed ? "r" + (game.round + 1) : "home";
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.body).backgroundColor;
    app.innerHTML = views[name]();
    if (name !== shown) { window.scrollTo(0, 0); lockUntil = Date.now() + LOCK_MS; }
    shown = name;
    if (name === "setup") updatePool();
    if (name === "playing") { setupHold(); showCard(); paint(); }
    keepAwake(!!game && game.phase !== "final");
  }

  /* ---------- ustawienia ---------- */

  function updatePool() {
    const avail = G.available(chosenDecks().map((d) => d.words));
    const note = $("#pool-note");
    const few = avail < G.MIN_POOL;
    note.textContent = !avail ? "Zaznacz przynajmniej jedną talię."
      : few ? `Zaznaczone talie mają tylko ${nPhrases(avail)}. Do gry potrzeba co najmniej ${G.MIN_POOL}.`
      : settings.count > avail ? `Zaznaczone talie mają tylko ${nPhrases(avail)}, więc tyle trafi do gry.`
      : `Do wyboru: ${nPhrases(avail)}. Losujemy po równo z każdej talii.`;
    note.classList.toggle("warn", few || settings.count > avail);
    $('[data-act="new"]').disabled = few;
  }

  function setDecks(on) {
    // Pustych talii nie wyłączamy, żeby później dodane własne hasła od razu były w grze.
    settings.off = on ? [] : allDecks().filter((d) => d.words.length).map((d) => d.id);
    app.querySelectorAll("[data-deck]:not(:disabled)").forEach((c) => { c.checked = on; });
    saveSettings(); updatePool();
  }

  function setNumber(field, value) {
    if (field === "count") settings.count = clamp(value, G.MIN_POOL, 999);
    else settings.times[+field[1]] = clamp(value, TIME.min, TIME.max);
    saveSettings();
    $(`[data-num="${field}"]`).value = field === "count" ? settings.count : settings.times[+field[1]];
    updatePool();
  }

  function startGame(starter) {
    const decks = chosenDecks().map((d) => d.words);
    const picked = G.pickPool(decks, settings.count, store.get("used", []));
    if (picked.words.length < G.MIN_POOL) { game = null; screen = "setup"; return; }
    store.set("used", picked.used);
    const teams = settings.teams.map((t, i) => G.clean(t) || "Drużyna " + (i + 1));
    game = G.newGame({ teams, times: settings.times, pool: picked.words, starter });
  }

  function saveOwn(list, open) {
    own = list;
    if (!store.set("own", own)) toast("Nie udało się zapisać haseł w telefonie.");
    $("#own-list").innerHTML = ownList(open);
  }

  function addOwn(text) {
    const r = G.addPhrases(own, text);
    if (!r.added && !r.dupes && !r.tooLong) { toast("Wpisz najpierw hasło."); return false; }
    const d = $("#own-list details");
    if (!own.length && r.added) { settings.off = settings.off.filter((x) => x !== OWN); saveSettings(); }
    const parts = [r.added ? "Dodano " + nPhrases(r.added) : "Nic nie dodano"];
    if (r.dupes) parts.push("powtórki: " + r.dupes);
    if (r.tooLong) parts.push(`dłuższe niż ${G.MAX_LEN} znaków: ` + r.tooLong);
    toast(parts.join(", ") + ".");
    saveOwn(r.list, !!d && d.open);
    return true;
  }

  /* ---------- tura ---------- */

  let ticker = 0, deadline = 0, lastTick = 0, lastSec = 0, nextBeat = 0;
  const running = () => ticker !== 0;

  function run() {
    if (!game || game.phase !== "playing" || running()) return;
    deadline = Date.now() + game.turn.leftMs;
    lastTick = Date.now();
    lastSec = Math.ceil(game.turn.leftMs / 1000);
    const fresh = game.turn.leftMs === game.times[game.round] * 1000;
    if (fresh) sfx.turn();
    nextBeat = game.turn.leftMs - (fresh ? 1000 : 300);
    ticker = setInterval(tick, 100);
    lockUntil = Date.now() + LOCK_MS;
    showCard();
    paint();
  }

  function halt() {
    clearInterval(ticker);
    ticker = 0;
  }

  function pause() {
    if (!running()) return;
    // Gdy system zamroził stronę, liczy się czas ostatniego działania zegara.
    if (Date.now() - lastTick < 2500) game.turn.leftMs = Math.max(0, deadline - Date.now());
    halt();
    saveGame();
    showCard();
    paint();
  }

  // Uderzenia planujemy z małym wyprzedzeniem, żeby rytm był równy mimo niedokładnego zegara.
  function beats() {
    const left = game.turn.leftMs, turnMs = game.times[game.round] * 1000;
    while (nextBeat > 0 && left - nextBeat < 220) {
      const late = left - nextBeat < -150;
      if (!late) sfx.beat(Math.max(0, left - nextBeat) / 1000, 1 - Math.min(1, nextBeat / Math.min(turnMs, 60000)));
      nextBeat -= G.beatGap(nextBeat, turnMs);
    }
  }

  function tick() {
    const now = Date.now();
    if (now - lastTick > 2500) return pause();
    lastTick = now;
    game.turn.leftMs = Math.max(0, deadline - now);
    if (!game.turn.leftMs) {
      halt();
      G.timeUp(game);
      sfx.gong();
      flash();
      saveGame();
      return render();
    }
    const sec = Math.ceil(game.turn.leftMs / 1000);
    if (sec !== lastSec) {
      lastSec = sec;
      saveGame();
    }
    beats();
    paint();
  }

  function paint() {
    const left = game.turn.leftMs, sec = Math.ceil(left / 1000);
    $("#secs").textContent = sec;
    $("#got").textContent = "Zgadnięte: " + game.turn.cards.filter((c) => c.ok).length;
    $("#burn").style.setProperty("--left", left / (game.times[game.round] * 1000));
    $(".play").classList.toggle("hurry", sec <= 5 && running());
  }

  function showCard() {
    const on = running();
    const p = $("#phrase");
    $("#card").classList.toggle("covered", !on);
    p.textContent = on ? G.current(game) : "Pauza";
    $("#acts").hidden = !on;
    $("#paused").hidden = on;
    $(".pause").hidden = !on;
    if (on) {
      p.classList.remove("deal");
      void p.offsetWidth;
      p.classList.add("deal");
    }
    fit();
  }

  // Największy rozmiar liter, przy którym hasło mieści się na karcie bez łamania słów.
  function fit() {
    const card = $("#card"), p = $("#phrase");
    if (!card) return;
    const cs = getComputedStyle(card);
    const w = card.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const h = card.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    let lo = 14, hi = 110;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      p.style.fontSize = mid + "px";
      if (p.scrollWidth <= w + 0.5 && p.offsetHeight <= h) lo = mid; else hi = mid;
    }
    p.style.fontSize = lo + "px";
  }

  function reply(result) {
    if (!running() || Date.now() < lockUntil) return;
    if (!G.answer(game, result)) return;
    lockUntil = Date.now() + LOCK_MS;
    (result === "ok" ? sfx.ok : sfx.no)();
    if (game.phase !== "playing") { halt(); saveGame(); return render(); }
    saveGame();
    showCard();
    paint();
  }

  function setupHold() {
    const b = $("#hold");
    if (!b) return;
    let t = 0;
    const down = (e) => {
      if (e.type === "keydown" && (e.repeat || (e.key !== "Enter" && e.key !== " "))) return;
      clearTimeout(t);
      b.classList.add("on");
      t = setTimeout(() => { b.classList.remove("on"); reply("foul"); }, 800);
    };
    const up = () => { clearTimeout(t); b.classList.remove("on"); };
    b.addEventListener("pointerdown", down);
    b.addEventListener("keydown", down);
    ["pointerup", "pointerleave", "pointercancel", "keyup", "blur"].forEach((n) => b.addEventListener(n, up));
    b.addEventListener("contextmenu", (e) => e.preventDefault());
  }

  /* ---------- akcje ---------- */

  const go = () => { saveGame(); render(); };
  const roundSound = () => { if (game && game.phase === "intro") whenAudio(sfx.round); };

  const actions = {
    "team-add"() {
      settings.teams.push("");
      saveSettings(); render();
      app.querySelectorAll("[data-team]")[settings.teams.length - 1].focus();
    },
    "team-del"(el) { settings.teams.splice(+el.dataset.i, 1); saveSettings(); render(); },
    step(el) {
      const f = el.dataset.f, step = f === "count" ? 5 : TIME.step, d = +el.dataset.d;
      const now = f === "count" ? settings.count : settings.times[+f[1]];
      setNumber(f, d > 0 ? (Math.floor(now / step) + 1) * step : (Math.ceil(now / step) - 1) * step);
    },
    "decks-all"() { setDecks(true); },
    "decks-none"() { setDecks(false); },
    own() { screen = "own"; render(); },
    setup() { screen = "setup"; render(); },
    new() { startGame(0); go(); roundSound(); },
    begin() { G.beginRound(game); go(); },
    start() { G.startTurn(game); go(); run(); },
    ans(el) { reply(el.dataset.r); },
    pause,
    resume: run,
    toggle(el) {
      const i = +el.dataset.i;
      G.toggleCard(game, i);
      saveGame();
      const li = el.parentElement;
      li.innerHTML = cardRow(game.turn.cards[i], i);
      li.firstElementChild.focus({ preventScroll: true });
      $("#sum").textContent = nPoints(game.turn.cards.filter((x) => x.ok).length);
    },
    confirm() { G.confirmTurn(game); go(); },
    next() { G.next(game); go(); roundSound(); },
    rematch() { startGame(game.starter + 1); go(); roundSound(); },
    end() { game = null; screen = "setup"; go(); },
    async quit() {
      if (await ask("Zakończyć grę?", "Wyniki tej gry przepadną.", "Zakończ grę", "Graj dalej")) actions.end();
    },
    "own-add"() {
      const t = $("#add");
      if (addOwn(t.value)) t.value = "";
    },
    "own-del"(el) {
      const i = +el.dataset.i, w = own[i];
      saveOwn(own.filter((_, j) => j !== i), true);
      toast("Usunięto: " + w, {
        label: "Cofnij",
        run() {
          const list = own.slice();
          if (!list.some((x) => G.key(x) === G.key(w))) list.splice(i, 0, w);
          if (screen === "own" && !game) saveOwn(list, true);
          else { own = list; store.set("own", own); if (!game) render(); }
        }
      });
    },
    async copy() {
      try { await navigator.clipboard.writeText(own.join("\n")); toast("Skopiowano " + nPhrases(own.length) + "."); }
      catch { toast("Nie udało się skopiować. Użyj drugiego przycisku."); }
    },
    async share() {
      const text = own.join("\n");
      if (navigator.share) {
        try { await navigator.share({ title: "Hasłówka: moje hasła", text }); }
        catch (e) { if (e.name !== "AbortError") toast("Nie udało się udostępnić."); }
        return;
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
      a.download = "haslowka-moje-hasla.txt";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    }
  };

  // Blokada chroni przed podwójnym dotknięciem i przyciskiem, który pojawił się pod palcem.
  const LOCKED = new Set(["begin", "start", "confirm", "next", "rematch", "end", "toggle", "new", "resume"]);

  app.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || el.disabled) return;
    unlockAudio();
    if (LOCKED.has(el.dataset.act) && Date.now() < lockUntil) return;
    actions[el.dataset.act](el);
  });

  app.addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset.team) { settings.teams[+t.dataset.team] = t.value; saveSettings(); }
  });

  app.addEventListener("focusin", (e) => { if (e.target.dataset.num) e.target.select(); });

  app.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("input:not([type=checkbox]):not([type=file])")) e.target.blur();
  });

  app.addEventListener("change", async (e) => {
    const t = e.target;
    if (t.dataset.num) {
      const f = t.dataset.num;
      setNumber(f, int(t.value, f === "count" ? settings.count : settings.times[+f[1]]));
    } else if (t.dataset.deck) {
      settings.off = settings.off.filter((x) => x !== t.dataset.deck);
      if (!t.checked) settings.off.push(t.dataset.deck);
      saveSettings(); updatePool();
    } else if (t.dataset.sound !== undefined) {
      settings.sound = t.checked;
      saveSettings(); unlockAudio(); sfx.ok();
    } else if (t.dataset.own) {
      const i = +t.dataset.own, res = G.checkEdit(own, i, t.value);
      if (res === "ok") { own[i] = G.clean(t.value); store.set("own", own); }
      else toast(res === "dupe" ? "Takie hasło już jest na liście." : res === "long" ? "Hasło jest za długie." : "Puste hasło. Żeby je usunąć, użyj ×.");
      t.value = own[i];
    } else if (t.id === "file" && t.files[0]) {
      try { addOwn(await t.files[0].text()); } catch { toast("Nie udało się odczytać pliku."); }
      t.value = "";
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
    else keepAwake(!!game && game.phase !== "final");
  });
  window.addEventListener("pagehide", pause);
  window.addEventListener("resize", () => { if (game && game.phase === "playing") fit(); });

  render(); // zapisana gra wraca tam, gdzie była, a przerwana tura czeka na pauzie

  if ("serviceWorker" in navigator && location.protocol.startsWith("http"))
    navigator.serviceWorker.register("sw.js").catch(() => {});
})();

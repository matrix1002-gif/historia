/* Historia — « Mémoire du Royaume » : retrouve les paires de cartes. Manche 1 : 2 cartes (1 paire), manche 2 : 4 cartes,
   manche 3 : 6 cartes… jusqu'à 24 cartes. Une minute maximum par manche, rien n'est montré avant. Si le temps est écoulé, la partie s'arrête. */
(function () {
  var SV = function (inner) { return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>"; };
  var ICONS = [
    { c: "#2f4fa8", s: SV('<path fill="currentColor" stroke="none" d="M24 4c-4 6-5 12-3 18l-6-5c-3 5-1 10 5 11l-4 6h16l-4-6c6-1 8-6 5-11l-6 5c2-6 1-12-3-18z"/><path d="M14 40h20"/>') },
    { c: "#b0862a", s: SV('<path d="M8 34L6 16l11 9 7-13 7 13 11-9-2 18z"/><path d="M9 40h30"/>') },
    { c: "#8a8f9c", s: SV('<path d="M24 4l3.5 7v19h-7V11z"/><path d="M14 30h20"/><path d="M24 30v10"/>') },
    { c: "#6b4e9a", s: SV('<path d="M12 31a12 12 0 0 1 24 0z"/><path d="M10 35h28"/><path d="M24 9v8"/><path d="M20 24h8"/>') },
    { c: "#a8472f", s: SV('<path d="M9 42V18h6v-4h4v4h10v-4h4v4h6v24z"/><path d="M20 42v-9a4 4 0 0 1 8 0v9"/><path d="M9 27h30"/>') },
    { c: "#9a6612", s: SV('<path d="M24 5v38M5 24h38"/><path d="M17 5h14M17 43h14M5 17v14M43 17v14"/>') },
    { c: "#2f8a5b", s: SV('<path d="M12 8h24v28a4 4 0 0 1-4 4H14a4 4 0 0 0 4-4V12a4 4 0 0 0-6-4z"/><path d="M20 18h12M20 24h12M20 30h8"/>') },
    { c: "#b3303f", s: SV('<path d="M24 5l14 5v12c0 10-6 17-14 21C16 39 10 32 10 22V10z"/><path d="M24 14v22M16 22h16"/>') },
    { c: "#2f7a99", s: SV('<path d="M6 31h36l-5 10H11z"/><path d="M24 6v25"/><path d="M24 8l14 19H24zM24 12L12 27h12z"/>') },
    { c: "#7a6a2a", s: SV('<path d="M18 42l3-18h6l3 18z"/><path d="M24 24L10 14M24 24l14-10M24 24L14 38M24 24l10 14"/>') },
    { c: "#5b3a8a", s: SV('<path d="M7 42V24l7-6V9h4v8l6-5 6 5V9h4v9l7 6v18z"/><path d="M20 42v-8a4 4 0 0 1 8 0v8"/><circle cx="24" cy="24" r="3"/>') },
    { c: "#c8323c", s: SV('<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="5"/>') }
  ];
  var BACK = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M24 7c-3.600 5-4.600 10.400-2.700 16.200l-5.300-4.200c-2.700 4.400-.9 9 4.400 9.800L17 34h14l-3.400-5.200c5.300-.8 7.100-5.400 4.400-9.800l-5.300 4.200C28.600 17.400 27.600 12 24 7z"/></svg>';
  var ROUND_S = 60;

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var VARIANTS = 8;   /* 12 symboles x 8 teintes = 96 paires différentes : de quoi aller très loin */
  function layout(board, n) {
    var W = board.clientWidth || 340, H = board.clientHeight || 520, gap = n > 30 ? 6 : 10, best = null;
    for (var c = 2; c <= 12; c++) {
      var w = Math.min(150, (W - gap * (c - 1)) / c), h = w * 1.2, rows = Math.ceil(n / c);
      if (rows * h + gap * (rows - 1) <= H && (!best || w > best.w)) best = { c: c, w: w, gap: gap };
    }
    if (!best) { var c2 = Math.ceil(Math.sqrt(n * 0.8 * W / H)); best = { c: c2, w: Math.max(24, (W - gap * (c2 - 1)) / c2), gap: gap }; }
    board.style.setProperty("--cols", best.c); board.style.setProperty("--cw", best.w + "px"); board.style.setProperty("--gap", best.gap + "px");
  }

  function create(root, o) {
    o = o || {};
    var EN = o.lang === "en", L = function (fr, en) { return EN ? en : fr; };
    var sfx = o.sfx || function () {}, buzz = o.buzz || function () {};
    var round = 0, cards = [], open = [], lock = false, left = 0, deadline = 0, timer = 0, dead = false, over = false, running = false, lastTick = 0;
    root.innerHTML = '<div class="mm-top"><div class="mm-chip"><small>' + L("MANCHE", "ROUND") + '</small><b id="mm-r">1</b></div><div class="mm-time"><i id="mm-bar"></i><span id="mm-sec">60</span></div><div class="mm-chip"><small>' + L("PAIRES", "PAIRS") + '</small><b id="mm-p">0</b></div></div><div class="mm-board" id="mm-board"></div>';
    var board = root.querySelector("#mm-board"), bar = root.querySelector("#mm-bar"), sec = root.querySelector("#mm-sec");
    function $(id) { return root.querySelector("#" + id); }

    function deal() {
      round++;
      var pairs = Math.min(ICONS.length * VARIANTS, round), pool = [], deck = [];
      for (var v = 0; v < VARIANTS; v++) shuffle(ICONS.map(function (_, i) { return i; })).forEach(function (i) { pool.push({ id: i, v: v }); });
      pool.slice(0, pairs).forEach(function (k) { deck.push(k, { id: k.id, v: k.v }); });
      shuffle(deck);
      cards = deck.map(function (k) { return { id: k.id, v: k.v, key: k.id + "-" + k.v, done: false }; });
      open = []; lock = false; left = pairs; deadline = performance.now() + ROUND_S * 1000; lastTick = performance.now();
      $("mm-r").textContent = round; $("mm-p").textContent = left;
      layout(board, deck.length);
      board.innerHTML = cards.map(function (c, i) {
        var ic = ICONS[c.id];
        return '<button class="mm-card" data-i="' + i + '" aria-label="' + L("Carte", "Card") + ' ' + (i + 1) + '"><span class="mm-in"><span class="mm-bk">' + BACK + '</span><span class="mm-fr" style="color:' + ic.c + ';filter:hue-rotate(' + (c.v * 47) + 'deg)">' + ic.s + (c.v ? '<em class="mm-pip">' + new Array(c.v + 1).join("•") + "</em>" : "") + "</span></span></button>";
      }).join("");
    }

    function pop(text, sub) {
      var d = document.createElement("div"); d.className = "mm-pop"; d.innerHTML = "<b>" + text + "</b><small>" + sub + "</small>";
      root.appendChild(d); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 900);
    }

    function pick(i) {
      if (dead || over || !running || lock) return;
      var c = cards[i]; if (!c || c.done || open.indexOf(i) >= 0) return;
      var el = board.children[i]; el.classList.add("up"); open.push(i); sfx("tap");
      if (open.length < 2) return;
      var a = open[0], b = open[1];
      if (cards[a].key === cards[b].key) {
        cards[a].done = cards[b].done = true; left--; $("mm-p").textContent = left; open = [];
        var ea = board.children[a], eb = board.children[b];
        setTimeout(function () { ea.classList.add("ok"); eb.classList.add("ok"); }, 180);
        buzz(15);
        if (left === 0) {
          sfx("fanfare");
          var done = round;
          pop(L("Manche ", "Round ") + done + L(" réussie ✓", " cleared ✓"), L("Cartes : ", "Cards: ") + ((done + 1) * 2));
          setTimeout(function () { if (!dead && !over) deal(); }, 380);
        } else sfx("good");
      } else {
        lock = true; sfx("bad"); buzz(25);
        setTimeout(function () {
          if (dead) return;
          board.children[a] && board.children[a].classList.remove("up"); board.children[b] && board.children[b].classList.remove("up");
          open = []; lock = false;
        }, 650);
      }
    }

    function tick() {
      if (dead || over || !running) return;
      var now = performance.now(), d = now - lastTick; lastTick = now;
      if (d > 400) deadline += d - 100;            /* onglet en arrière-plan : le chrono ne court pas */
      var rem = Math.max(0, (deadline - now) / 1000);
      bar.style.width = (rem / ROUND_S * 100) + "%"; sec.textContent = Math.ceil(rem);
      root.classList.toggle("mm-low", rem <= 10);
      if (rem <= 0) finish();
    }

    function finish() {
      if (over) return; over = true; running = false; clearInterval(timer); sfx("lose");
      var rounds = round - 1;
      if (o.onEnd) o.onEnd({ rounds: rounds, reached: round, pairsLeft: left });
    }

    window.addEventListener("resize", function () { if (!dead && cards.length) layout(board, cards.length); });
    board.addEventListener("click", function (e) { var b = e.target.closest(".mm-card"); if (b) pick(+b.getAttribute("data-i")); });
    var api = {
      start: function () { if (dead) return; over = false; running = true; round = 0; root.querySelectorAll(".mm-pop").forEach(function (n) { n.remove(); }); deal(); clearInterval(timer); timer = setInterval(tick, 100); },
      destroy: function () { dead = true; running = false; clearInterval(timer); root.innerHTML = ""; },
      _state: function () { return { over: over, rounds: Math.max(0, round - 1) }; }
    };
    return api;
  }
  window.HistoriaMemory = { create: create, ROUND_S: ROUND_S };
})();

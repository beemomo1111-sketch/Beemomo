(function () {
  var L = window.VocabLogic;
  var DATA = window.VOCAB || { units: [] };
  var PAGE = document.body.getAttribute("data-page") || "home";
  var MODE = document.body.getAttribute("data-mode") || "";
  var BOOK_KEY = "vocab-u1-16-mistakes-" + (MODE === "write" ? "write" : "choice");
  var BOOK_CHOICE = "vocab-u1-16-mistakes-choice";
  var BOOK_WRITE = "vocab-u1-16-mistakes-write";
  var ALL = [];

  DATA.units.forEach(function (u) {
    u.words.forEach(function (w) {
      w.unitId = u.id;
      w.unitTitle = u.title;
      ALL.push(w);
    });
  });

  function el(tag, attrs) {
    var node = document.createElement(tag);
    var props = attrs || {};
    Object.keys(props).forEach(function (key) {
      var value = props[key];
      if (value == null || value === false) return;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else node.setAttribute(key, value === true ? "" : String(value));
    });
    for (var i = 2; i < arguments.length; i++) {
      var child = arguments[i];
      if (child == null || child === false) continue;
      node.appendChild(typeof child === "string" || typeof child === "number" ? document.createTextNode(String(child)) : child);
    }
    return node;
  }

  function S(tag, attrs) {
    var node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    var props = attrs || {};
    Object.keys(props).forEach(function (key) {
      var value = props[key];
      if (value == null || value === false) return;
      node.setAttribute(key, String(value));
    });
    for (var i = 2; i < arguments.length; i++) if (arguments[i]) node.appendChild(arguments[i]);
    return node;
  }

  function catSVG(mood) {
    var svg = S("svg", { viewBox: "0 0 160 148", class: "mascot", role: "img", "aria-label": "小茶" });
    svg.appendChild(S("path", { d: "M46 118 C20 108 16 86 40 84", fill: "none", stroke: "#5C4A3A", "stroke-width": "4", "stroke-linecap": "round" }));
    svg.appendChild(S("polygon", { points: "46,70 34,28 72,52", fill: "#F3D7B5", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linejoin": "round" }));
    svg.appendChild(S("polygon", { points: "50,64 42,38 66,54", fill: "#F0C2B8" }));
    svg.appendChild(S("polygon", { points: "114,70 126,28 88,52", fill: "#F3D7B5", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linejoin": "round" }));
    svg.appendChild(S("polygon", { points: "110,64 118,38 94,54", fill: "#F0C2B8" }));
    svg.appendChild(S("ellipse", { cx: "80", cy: "112", rx: "38", ry: "24", fill: "#F3D7B5", stroke: "#5C4A3A", "stroke-width": "3" }));
    svg.appendChild(S("circle", { cx: "80", cy: "74", r: "40", fill: "#F6E2CC", stroke: "#5C4A3A", "stroke-width": "3" }));
    svg.appendChild(S("path", { d: "M50 98 Q80 118 110 98 Q102 112 80 116 Q58 112 50 98 Z", fill: "#9CAF96" }));
    svg.appendChild(S("circle", { cx: "80", cy: "108", r: "5", fill: "#E7B7B1", stroke: "#5C4A3A", "stroke-width": "2" }));
    svg.appendChild(S("ellipse", { cx: "54", cy: "84", rx: "8", ry: "5", fill: "#F3C3BC" }));
    svg.appendChild(S("ellipse", { cx: "106", cy: "84", rx: "8", ry: "5", fill: "#F3C3BC" }));
    if (mood === "cheer" || mood === "celebrate") {
      svg.appendChild(S("path", { d: "M58 70 Q66 62 74 70", fill: "none", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linecap": "round" }));
      svg.appendChild(S("path", { d: "M86 70 Q94 62 102 70", fill: "none", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linecap": "round" }));
    } else if (mood === "comfort") {
      svg.appendChild(S("path", { d: "M58 72 Q66 68 74 72", fill: "none", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linecap": "round" }));
      svg.appendChild(S("path", { d: "M86 72 Q94 68 102 72", fill: "none", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linecap": "round" }));
    } else {
      svg.appendChild(S("circle", { cx: "66", cy: "70", r: "4.5", fill: "#5C4A3A" }));
      svg.appendChild(S("circle", { cx: "94", cy: "70", r: "4.5", fill: "#5C4A3A" }));
      svg.appendChild(S("circle", { cx: "67.6", cy: "68.4", r: "1.4", fill: "#fff" }));
      svg.appendChild(S("circle", { cx: "95.6", cy: "68.4", r: "1.4", fill: "#fff" }));
    }
    svg.appendChild(S("path", { d: "M52 78 H42 M54 84 H40 M108 78 H118 M106 84 H120", fill: "none", stroke: "#5C4A3A", "stroke-width": "1.6", "stroke-linecap": "round" }));
    svg.appendChild(S("ellipse", { cx: "80", cy: "80", rx: "4", ry: "3", fill: "#D98986" }));
    if (mood === "comfort") svg.appendChild(S("path", { d: "M72 90 Q80 86 88 90", fill: "none", stroke: "#5C4A3A", "stroke-width": "2.5", "stroke-linecap": "round" }));
    else svg.appendChild(S("path", { d: "M70 88 Q80 98 90 88", fill: "none", stroke: "#5C4A3A", "stroke-width": "2.5", "stroke-linecap": "round" }));
    if (mood === "cheer" || mood === "celebrate") {
      svg.appendChild(S("ellipse", { cx: "46", cy: "78", rx: "10", ry: "8", fill: "#F6E2CC", stroke: "#5C4A3A", "stroke-width": "3" }));
      svg.appendChild(S("ellipse", { cx: "114", cy: "78", rx: "10", ry: "8", fill: "#F6E2CC", stroke: "#5C4A3A", "stroke-width": "3" }));
    } else if (mood === "wave") {
      svg.appendChild(S("ellipse", { cx: "122", cy: "48", rx: "10", ry: "8", fill: "#F6E2CC", stroke: "#5C4A3A", "stroke-width": "3" }));
      svg.appendChild(S("ellipse", { cx: "58", cy: "120", rx: "11", ry: "7", fill: "#F6E2CC", stroke: "#5C4A3A", "stroke-width": "3" }));
    } else {
      svg.appendChild(S("ellipse", { cx: "52", cy: "120", rx: "11", ry: "7", fill: "#F6E2CC", stroke: "#5C4A3A", "stroke-width": "3" }));
      svg.appendChild(S("ellipse", { cx: "108", cy: "120", rx: "11", ry: "7", fill: "#F6E2CC", stroke: "#5C4A3A", "stroke-width": "3" }));
    }
    if (mood === "cheer" || mood === "celebrate") {
      svg.appendChild(S("path", { d: "M22 36 l6 2 l-6 2 l-2 6 l-2-6 l-6-2 l6-2 l2-6 z", fill: "#E7B7B1" }));
      svg.appendChild(S("path", { d: "M136 32 l5 1.5 l-5 1.5 l-1.5 5 l-1.5-5 l-5-1.5 l5-1.5 l1.5-5 z", fill: "#A9C4D4" }));
    }
    if (mood === "celebrate") {
      svg.appendChild(S("circle", { cx: "28", cy: "22", r: "4", fill: "#E7B7B1" }));
      svg.appendChild(S("circle", { cx: "136", cy: "20", r: "3", fill: "#9CAF96" }));
      svg.appendChild(S("circle", { cx: "18", cy: "64", r: "3.5", fill: "#A9C4D4" }));
      svg.appendChild(S("circle", { cx: "144", cy: "70", r: "4", fill: "#E3C56B" }));
    }
    if (mood === "comfort") {
      svg.appendChild(S("path", { d: "M120 86 c8 0 12 8 6 12 c-8 4-14-2-12-8 c2-2 4-4 6-4 z", fill: "#E7B7B1", stroke: "#5C4A3A", "stroke-width": "2" }));
    }
    return svg;
  }

  function btn(label, onClick, kind, action) {
    var b = el("button", { type: "button", class: "btn" + (kind ? " " + kind : ""), text: label });
    if (action) b.setAttribute("data-action", action);
    b.addEventListener("click", onClick);
    return b;
  }

  function findWord(id) {
    var i;
    for (i = 0; i < ALL.length; i++) if (ALL[i].id === id) return ALL[i];
    return null;
  }

  function findUnit(id) {
    var i;
    for (i = 0; i < DATA.units.length; i++) if (String(DATA.units[i].id) === String(id)) return DATA.units[i];
    return null;
  }

  function reviewUnit() {
    return { id: "R", title: "總複習", words: ALL.slice() };
  }

  function shuffle(arr, seed) {
    var a = arr.slice();
    var s = seed || 1;
    var i;
    for (i = a.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      var j = Math.floor((s / 233280) * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function readBook(key) {
    try {
      var raw = localStorage.getItem(key);
      var obj = raw ? JSON.parse(raw) : null;
      if (!obj || typeof obj !== "object" || !obj.units) return { units: {} };
      return obj;
    } catch (err) { return { units: {} }; }
  }

  function writeBook(key, book) {
    try { localStorage.setItem(key, JSON.stringify(book)); } catch (err) {}
  }

  function bookCount(key) {
    var book = readBook(key);
    var n = 0;
    Object.keys(book.units).forEach(function (id) { n += (book.units[id].items || []).length; });
    return n;
  }

  function saveItems(unitId, title, items) {
    var book = readBook(BOOK_KEY);
    var id = String(unitId);
    if (!items || !items.length) delete book.units[id];
    else book.units[id] = { title: title, items: items, at: Date.now() };
    writeBook(BOOK_KEY, book);
  }

  var speakToken = 0;
  var sharedAudio = null;
  var audioPrimed = false;
  var playGen = 0;
  var loadedFile = "";
  var SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";

  function getAudio() {
    if (!sharedAudio && typeof Audio === "function") {
      sharedAudio = new Audio();
      sharedAudio.preload = "auto";
      sharedAudio.setAttribute("playsinline", "");
      sharedAudio.setAttribute("webkit-playsinline", "");
    }
    return sharedAudio;
  }

  function primeAudio() {
    if (audioPrimed) return;
    var audio = getAudio();
    if (!audio) return;
    audioPrimed = true;
    var gen = playGen;
    try {
      loadedFile = "";
      audio.src = SILENCE;
      var played = audio.play();
      if (played && typeof played.then === "function") {
        played.then(function () {
          if (playGen !== gen) return;
          try { audio.pause(); } catch (e1) {}
        }).catch(function () {
          if (playGen !== gen) return;
          audioPrimed = false;
        });
      }
    } catch (err) { audioPrimed = false; }
    try {
      if (window.speechSynthesis && typeof window.SpeechSynthesisUtterance === "function") {
        var u = new window.SpeechSynthesisUtterance(" ");
        u.volume = 0;
        u.lang = "en-US";
        window.speechSynthesis.speak(u);
      }
    } catch (e2) {}
  }

  function fallbackSpeak(text) {
    try {
      if (!text || !window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== "function") return;
      var synth = window.speechSynthesis;
      if (typeof synth.cancel === "function") synth.cancel();
      var u = new window.SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.86;
      var voices = typeof synth.getVoices === "function" ? synth.getVoices() : [];
      var v = null;
      var i;
      for (i = 0; i < voices.length; i++) { if (voices[i].lang === "en-US") { v = voices[i]; break; } }
      if (!v) { for (i = 0; i < voices.length; i++) { if (voices[i].lang && voices[i].lang.indexOf("en") === 0) { v = voices[i]; break; } } }
      if (v) u.voice = v;
      synth.speak(u);
    } catch (err) {}
  }

  function stopSpeak() {
    speakToken += 1;
    playGen += 1;
    if (sharedAudio) { try { sharedAudio.pause(); } catch (e1) {} }
    try { if (window.speechSynthesis && window.speechSynthesis.cancel) window.speechSynthesis.cancel(); } catch (e2) {}
  }

  function speak(word) {
    try {
      if (!word) return;
      var text = word.en || word;
      var file = word.file;
      var token = ++speakToken;
      playGen += 1;
      try { if (window.speechSynthesis && window.speechSynthesis.cancel) window.speechSynthesis.cancel(); } catch (e2) {}
      var audio = getAudio();
      if (!file || !audio) { fallbackSpeak(text); return; }
      try { audio.pause(); } catch (e3) {}
      if (loadedFile !== file) {
        loadedFile = file;
        audio.src = "audio/" + file + ".mp3";
      }
      try { audio.currentTime = 0; } catch (e4) {}
      var used = false;
      function fail(err) {
        if (used || token !== speakToken) return;
        var name = err && (err.name || "");
        if (name === "AbortError") return;
        used = true;
        fallbackSpeak(text);
      }
      audio.onerror = function () { fail(); };
      var played = audio.play();
      if (played && typeof played.catch === "function") played.catch(fail);
    } catch (err) { fallbackSpeak(word && word.en ? word.en : ""); }
  }

  function pic(word, lazy) {
    var wrap = el("div", { class: "pic" });
    var img = el("img", { src: "images/" + word.file + ".webp", alt: word.zh, decoding: "async" });
    if (lazy) img.setAttribute("loading", "lazy");
    wrap.appendChild(img);
    return wrap;
  }

  function starsRow(n) {
    var p = el("p", { class: "stars", "aria-label": n + " 顆星" });
    var i;
    for (i = 0; i < 3; i++) p.appendChild(el("span", { class: i < n ? "on" : "off", text: "★" }));
    return p;
  }

  function sumStars(results) {
    var n = 0;
    (results || []).forEach(function (r) { n += r && r.stars ? r.stars : 0; });
    return n;
  }

  function bigCount(got, max) {
    if (!max || got <= 0) return 0;
    if (got >= max) return 3;
    if (got * 3 >= max * 2) return 2;
    return 1;
  }

  var state = {
    screen: "home",
    unit: null,
    words: [],
    qIndex: 0,
    results: [],
    seed: (Date.now() % 200000) + 3,
    phase: "ask",
    draft: "",
    attempts: 0,
    hintLevel: 0,
    hintPresses: 0,
    hidden: {},
    options: [],
    qType: "pic-word",
    builtFor: "",
    didPlay: "",
    pendingWrong: "",
    practice: false,
    mistakeItems: null,
    fromBook: false,
    again: false,
    confirmClear: false,
    hide: "",
    cardMode: {},
    unitFilter: "all",
    keepScroll: false
  };

  function current() { return state.words[state.qIndex]; }

  function makeOptions(word) {
    var pool = ALL.filter(function (w) { return w.en.toLowerCase() !== word.en.toLowerCase(); });
    var same = pool.filter(function (w) { return w.unitId === word.unitId; });
    var source = same.length >= 2 ? same : pool;
    var picked = shuffle(source, state.seed + state.qIndex * 17).slice(0, 2);
    var i;
    if (picked.length < 2) {
      for (i = 0; i < pool.length && picked.length < 2; i++) {
        if (picked.indexOf(pool[i]) < 0) picked.push(pool[i]);
      }
    }
    return shuffle([word].concat(picked), state.seed + state.qIndex * 29 + 5);
  }

  function prepareQuestion() {
    var word = current();
    if (!word) return;
    var key = word.id + ":" + state.qIndex + ":" + (state.practice ? "p" : "m");
    if (state.builtFor === key) return;
    state.builtFor = key;
    state.phase = "ask";
    state.draft = "";
    state.attempts = 0;
    state.hintLevel = 0;
    state.hintPresses = 0;
    state.hidden = {};
    state.pendingWrong = "";
    state.didPlay = "";
    var types = ["pic-word", "word-pic", "audio-word"];
    state.qType = MODE === "write" ? "write" : types[state.qIndex % 3];
    state.options = MODE === "choice" ? makeOptions(word) : [];
  }

  function maybeAutoplay() {
    if (PAGE !== "play" || state.screen !== "quiz" || state.phase !== "ask") return;
    var word = current();
    if (!word) return;
    var key = state.builtFor;
    if (!key || state.didPlay === key) return;
    state.didPlay = key;
    speak(word);
  }

  function unitWords(unit) {
    if (unit.id === "R") return shuffle(ALL.slice(), state.seed);
    return unit.words.slice();
  }

  function openIntro(unit) {
    stopSpeak();
    state.unit = unit;
    state.words = unitWords(unit);
    state.qIndex = 0;
    state.results = [];
    state.practice = false;
    state.fromBook = false;
    state.mistakeItems = null;
    state.builtFor = "";
    state.screen = "intro";
    render({ top: true });
  }

  function begin() {
    primeAudio();
    state.qIndex = 0;
    state.results = [];
    state.builtFor = "";
    state.screen = "quiz";
    render({ top: true });
  }

  function goMenu() {
    if (state.practice && state.screen === "quiz") savePartial();
    stopSpeak();
    state.practice = false;
    state.fromBook = false;
    state.confirmClear = false;
    state.screen = PAGE === "home" ? "home" : "menu";
    render({ top: true });
  }

  function resultItem(rec, word) {
    return {
      id: word.id,
      wrong: rec.wrong || "",
      fixed: !!rec.retry,
      spelling: MODE === "write" && !!rec.spelling
    };
  }

  function collect(results, words) {
    var items = [];
    results.forEach(function (rec, i) {
      if (!rec || rec.ok) return;
      if (words[i]) items.push(resultItem(rec, words[i]));
    });
    return items;
  }

  function savePartial() {
    if (!state.unit) return;
    var items = collect(state.results, state.words);
    var prev = {};
    (state.mistakeItems || []).forEach(function (it) { prev[it.id] = it; });
    var j;
    for (j = state.results.length; j < state.words.length; j++) {
      var id = state.words[j].id;
      if (prev[id]) items.push(prev[id]);
    }
    saveItems(state.unit.id, state.unit.title, items);
    state.mistakeItems = items;
  }

  function endRound() {
    var items = collect(state.results, state.words);
    saveItems(state.unit.id, state.unit.title, items);
    state.mistakeItems = items;
    state.practice = false;
    state.again = false;
    state.screen = items.length ? "mistakes" : "score";
    render({ top: true });
  }

  function endPractice() {
    var items = collect(state.results, state.words);
    saveItems(state.unit.id, state.unit.title, items);
    state.mistakeItems = items;
    state.practice = false;
    state.again = true;
    state.screen = items.length ? "mistakes" : "cleared";
    render({ top: true });
  }

  function nextQ() {
    if (state.qIndex + 1 >= state.words.length) {
      if (state.practice) endPractice();
      else endRound();
      return;
    }
    state.qIndex += 1;
    state.builtFor = "";
    state.screen = "quiz";
    render({ top: true });
  }

  function startPractice(items) {
    var words = [];
    (items || []).forEach(function (it) {
      var w = findWord(it.id);
      if (w) words.push(w);
    });
    if (!words.length) return;
    primeAudio();
    state.practice = true;
    state.words = shuffle(words, state.seed + 17);
    state.qIndex = 0;
    state.results = [];
    state.builtFor = "";
    state.screen = "quiz";
    state.seed += 1;
    render({ top: true });
  }

  function replay() {
    primeAudio();
    state.seed += 11;
    var unit = state.unit;
    state.practice = false;
    state.fromBook = false;
    state.words = unitWords(unit);
    state.qIndex = 0;
    state.results = [];
    state.builtFor = "";
    state.screen = "quiz";
    render({ top: true });
  }

  function finish(rec) {
    if (state.phase === "done") return;
    state.phase = "done";
    state.results = state.results.concat([rec]);
    speak(current());
    render({ top: true });
  }

  function submitWrite() {
    if (state.phase === "done") return;
    var word = current();
    var text = state.draft || "";
    if (!L.normalize(text)) return;
    if (L.sameWord(text, word)) {
      var retried = state.attempts > 0;
      finish({
        ok: !retried,
        retry: retried,
        wrong: state.pendingWrong || "",
        stars: L.starsFor(state.hintLevel, retried, state.hintLevel >= 3),
        spelling: retried && L.isSpelling(state.pendingWrong || "", word.en)
      });
      return;
    }
    if (!state.pendingWrong) state.pendingWrong = text;
    state.attempts += 1;
    if (state.attempts >= 2) {
      finish({
        ok: false,
        retry: false,
        wrong: text || state.pendingWrong,
        stars: 0,
        spelling: L.isSpelling(text || state.pendingWrong, word.en)
      });
      return;
    }
    state.phase = "retry";
    render({ keepScroll: true, focus: true });
  }

  function choose(opt) {
    if (state.phase === "done") return;
    var word = current();
    var ok = opt.id === word.id;
    finish({
      ok: ok,
      retry: false,
      wrong: ok ? "" : opt.en,
      stars: ok ? L.starsFor(state.hintPresses, false, false) : 0,
      spelling: false
    });
  }

  function useHint() {
    var word = current();
    if (MODE === "write") {
      if (state.hintLevel < 3) state.hintLevel += 1;
      render({ keepScroll: true, focus: true });
      return;
    }
    state.hintPresses += 1;
    if (state.hintPresses === 1) {
      var i;
      for (i = 0; i < state.options.length; i++) {
        var opt = state.options[i];
        if (opt.id !== word.id && !state.hidden[opt.id]) { state.hidden[opt.id] = true; break; }
      }
    } else {
      speak(word);
    }
    render({ keepScroll: true });
  }

  function marked(child, correct) {
    var marks = L.letterMarks(child, correct);
    var line = el("p", { class: "diff", lang: "en" });
    if (!marks.length) line.appendChild(el("span", { class: "bad", text: "（空白）" }));
    marks.forEach(function (m) { line.appendChild(el("span", { class: m.bad ? "bad" : "ok", text: m.t })); });
    return line;
  }

  function renderHome(app) {
    if (state.screen === "book") { renderHomeBook(app); return; }
    var choiceN = bookCount(BOOK_CHOICE);
    var writeN = bookCount(BOOK_WRITE);
    app.appendChild(el("section", { class: "hero" },
      catSVG("wave"),
      el("div", {},
        el("p", { class: "kicker", text: "Unit 1–16" }),
        el("h1", { class: "lead", text: "英文單字" }),
        el("p", { class: "sub", text: "小茶陪你看圖、聽發音、玩遊戲。共 " + ALL.length + " 個單字。" })
      )
    ));
    var actions = el("div", { class: "stack" });
    actions.appendChild(el("a", { class: "btn primary", href: "list.html?unit=all" }, "看單字表"));
    actions.appendChild(el("a", { class: "btn pink", href: "choice.html" }, "選擇題"));
    actions.appendChild(el("a", { class: "btn blue", href: "write.html" }, "手寫拼字"));
    actions.appendChild(btn("我的錯題本 · " + (choiceN + writeN) + " 題", function () { state.screen = "book"; state.confirmClear = false; render({ top: true }); }, "ghost", "book"));
    app.appendChild(actions);
    var list = el("div", { class: "unit-list" });
    DATA.units.forEach(function (u) {
      var a = el("a", { class: "unit-card", href: "list.html?unit=" + u.id });
      a.appendChild(el("span", { class: "unit-no", text: String(u.id) }));
      var copy = el("span", { class: "unit-copy" });
      copy.appendChild(el("span", { class: "unit-title", text: u.title }));
      copy.appendChild(el("span", { class: "unit-sub", lang: "en", text: u.words.slice(0, 3).map(function (w) { return w.en; }).join(", ") + "…" }));
      a.appendChild(copy);
      a.appendChild(el("span", { class: "unit-count", text: u.words.length + " 個" }));
      list.appendChild(a);
    });
    app.appendChild(list);
    app.appendChild(el("p", { class: "links" },
      el("a", { href: "單字表_U1-16.pdf" }, "下載單字表 PDF"),
      " · ",
      el("a", { href: "../index.html" }, "回 Beemomo"),
      " · ",
      el("a", { href: "../chiikawa-grammar/index.html" }, "文法 Unit 1–8"),
      " · ",
      el("a", { href: "../chiikawa-grammar-u9-16/index.html" }, "文法 Unit 9–16")
    ));
  }

  function renderHomeBook(app) {
    var choiceN = bookCount(BOOK_CHOICE);
    var writeN = bookCount(BOOK_WRITE);
    var card = el("div", { class: "card" });
    card.appendChild(catSVG("comfort"));
    card.appendChild(el("p", { class: "kicker", text: "我的錯題本" }));
    card.appendChild(el("h2", { class: "lead", text: (choiceN + writeN) ? "這些單字還想再練。" : "目前沒有錯題。" }));
    card.appendChild(el("p", { class: "sub", text: "錯題只存在這台裝置，不會上傳。" }));
    card.appendChild(el("p", { class: "sub", text: "選擇題 " + choiceN + " 題 · 手寫 " + writeN + " 題" }));
    var actions = el("div", { class: "stack" });
    actions.appendChild(el("a", { class: "btn primary", href: "choice.html?book=1" }, "選擇題錯題本"));
    actions.appendChild(el("a", { class: "btn blue", href: "write.html?book=1" }, "手寫錯題本"));
    if ((choiceN + writeN) && !state.confirmClear) {
      actions.appendChild(btn("清除錯題本", function () { state.confirmClear = true; render(); }, "ghost", "clear-book"));
    }
    if (state.confirmClear) {
      card.appendChild(el("p", { class: "sub", text: "確定清除這台裝置上的選擇題和手寫錯題嗎？" }));
      actions.appendChild(btn("確定清除", function () {
        try { localStorage.removeItem(BOOK_CHOICE); localStorage.removeItem(BOOK_WRITE); } catch (err) {}
        state.confirmClear = false;
        render();
      }, "primary", "confirm-clear"));
      actions.appendChild(btn("再想想", function () { state.confirmClear = false; render(); }, "ghost", "cancel-clear"));
    }
    actions.appendChild(btn("回首頁", function () { state.screen = "home"; state.confirmClear = false; render({ top: true }); }, "ghost", "home"));
    card.appendChild(actions);
    app.appendChild(card);
  }

  function shows(word) {
    var en = state.hide !== "en";
    var zh = state.hide !== "zh";
    var mode = state.cardMode[word.id];
    if (mode === "zh-off") zh = false;
    if (mode === "zh-on") zh = true;
    return { en: en, zh: zh };
  }

  function renderList(app) {
    var head = el("div", { class: "print-head" }, el("b", { text: "英文單字 Unit 1–16" }), el("div", { text: "小茶的單字本" }));
    app.appendChild(head);
    app.appendChild(el("p", { class: "kicker no-print", text: "單字表" }));
    app.appendChild(el("h1", { class: "lead no-print", text: "看圖、聽一聽" }));
    var bar = el("div", { class: "unit-bar no-print" });
    function chip(id, label) {
      var b = el("button", { type: "button", class: "chip" + (String(state.unitFilter) === String(id) ? " on" : ""), text: label });
      b.setAttribute("aria-pressed", String(state.unitFilter) === String(id));
      b.addEventListener("click", function () {
        state.unitFilter = id;
        state.cardMode = {};
        var url = "list.html?unit=" + encodeURIComponent(id);
        history.replaceState(null, "", url);
        render({ top: true });
      });
      bar.appendChild(b);
    }
    chip("all", "全部");
    DATA.units.forEach(function (u) { chip(u.id, "U" + u.id); });
    app.appendChild(bar);
    var tools = el("div", { class: "toolbar no-print" });
    function tool(label, hide, action) {
      var b = el("button", { type: "button", class: "chip" + (state.hide === hide ? " on" : ""), text: label });
      b.setAttribute("data-action", action);
      b.addEventListener("click", function () { state.hide = hide; state.cardMode = {}; render({ keepScroll: true }); });
      tools.appendChild(b);
    }
    tool("隱藏中文", "zh", "hide-zh");
    tool("隱藏英文", "en", "hide-en");
    tool("全部顯示", "", "show-all");
    var printBtn = el("button", { type: "button", class: "chip", text: "列印" });
    printBtn.addEventListener("click", function () { window.print(); });
    tools.appendChild(printBtn);
    tools.appendChild(el("a", { class: "chip", href: "單字表_U1-16.pdf" }, "下載 PDF"));
    app.appendChild(tools);
    var words = [];
    DATA.units.forEach(function (u) {
      if (state.unitFilter !== "all" && String(u.id) !== String(state.unitFilter)) return;
      u.words.forEach(function (w) { words.push(w); });
    });
    app.appendChild(el("p", { class: "sub no-print", text: words.length + " 個單字。點圖或「聽」可以發音。翻面可以遮住中文。" }));
    var grid = el("div", { class: "word-grid" });
    words.forEach(function (w) {
      var vis = shows(w);
      var card = el("article", { class: "wcard" + (vis.zh ? "" : " hide-zh") + (vis.en ? "" : " hide-en") });
      var picBtn = el("button", { type: "button", class: "pic-btn", "aria-label": "聽 " + w.en });
      picBtn.appendChild(pic(w, true));
      picBtn.addEventListener("click", function () { speak(w); });
      card.appendChild(picBtn);
      var enBtn = el("button", { type: "button", class: "en-btn", lang: "en" });
      enBtn.appendChild(el("span", { class: "en-real", text: w.en }));
      enBtn.appendChild(el("span", { class: "en-mask", text: "？" }));
      enBtn.addEventListener("click", function () { speak(w); });
      card.appendChild(enBtn);
      var zh = el("p", { class: "zh-line card-zh" });
      zh.appendChild(el("span", { class: "zh-real", text: w.zh }));
      zh.appendChild(el("span", { class: "zh-mask", text: "？" }));
      card.appendChild(zh);
      var row = el("div", { class: "card-actions" });
      var hear = el("button", { type: "button", class: "icon-btn", text: "聽", "aria-label": "聽 " + w.en });
      hear.addEventListener("click", function () { speak(w); });
      var flip = el("button", { type: "button", class: "icon-btn", text: "翻面" });
      flip.addEventListener("click", function () {
        var now = shows(w).zh;
        state.cardMode[w.id] = now ? "zh-off" : "zh-on";
        render({ keepScroll: true });
      });
      row.appendChild(hear);
      row.appendChild(flip);
      card.appendChild(row);
      grid.appendChild(card);
    });
    app.appendChild(grid);
    var unitLink = state.unitFilter === "all" ? "" : ("?unit=" + state.unitFilter);
    app.appendChild(el("p", { class: "links no-print" },
      el("a", { href: "choice.html" + unitLink }, "這個範圍玩選擇題"),
      " · ",
      el("a", { href: "write.html" + unitLink }, "手寫拼字"),
      " · ",
      el("a", { href: "index.html" }, "回首頁")
    ));
  }

  function renderMenu(app) {
    var n = bookCount(BOOK_KEY);
    app.appendChild(el("p", { class: "kicker", text: MODE === "write" ? "手寫拼字" : "選擇題" }));
    app.appendChild(el("h1", { class: "lead", text: MODE === "write" ? "看圖，寫出英文。" : "看圖、聽一聽、選答案。" }));
    app.appendChild(el("p", { class: "sub", text: MODE === "write" ? "大小寫都可以。寫錯可以再改一次。" : "有時選單字，有時選圖，有時只聽聲音。" }));
    app.appendChild(el("div", { class: "hero" }, catSVG("wave")));
    var top = el("div", { class: "stack" });
    top.appendChild(btn("我的錯題本 · " + n + " 題", function () { state.confirmClear = false; state.screen = "book"; render({ top: true }); }, "ghost", "book"));
    top.appendChild(btn("總複習 · " + ALL.length + " 個單字", function () { openIntro(reviewUnit()); }, "pink", "review"));
    app.appendChild(top);
    var list = el("div", { class: "unit-list" });
    DATA.units.forEach(function (u) {
      var b = el("button", { type: "button", class: "unit-card", "data-unit": String(u.id) });
      b.appendChild(el("span", { class: "unit-no", text: String(u.id) }));
      var copy = el("span", { class: "unit-copy" });
      copy.appendChild(el("span", { class: "unit-title", text: u.title }));
      copy.appendChild(el("span", { class: "unit-sub", lang: "en", text: u.words.slice(0, 3).map(function (w) { return w.en; }).join(", ") }));
      b.appendChild(copy);
      b.appendChild(el("span", { class: "unit-count", text: u.words.length + " 個" }));
      b.addEventListener("click", function () { openIntro(u); });
      list.appendChild(b);
    });
    app.appendChild(list);
    app.appendChild(el("p", { class: "links" },
      el("a", { href: "index.html" }, "回單字本"),
      " · ",
      el("a", { href: "list.html" }, "單字表"),
      " · ",
      el("a", { href: MODE === "write" ? "choice.html" : "write.html" }, MODE === "write" ? "選擇題" : "手寫拼字")
    ));
  }

  function renderIntro(app) {
    var u = state.unit;
    var card = el("div", { class: "card" });
    card.appendChild(catSVG("wave"));
    card.appendChild(el("p", { class: "kicker", text: u.id === "R" ? "總複習" : u.title }));
    card.appendChild(el("h2", { class: "lead", text: state.words.length + " 個單字" }));
    card.appendChild(el("p", { class: "sub", text: MODE === "write" ? "看圖和中文，寫出英文。提示用得越多，星星越少。" : "看圖選單字、看單字選圖，或聽聲音選單字。提示會拿掉一個錯的選項。" }));
    var actions = el("div", { class: "stack" });
    actions.appendChild(btn("開始", begin, "primary", "start"));
    actions.appendChild(btn("回單元", goMenu, "ghost", "home"));
    card.appendChild(actions);
    app.appendChild(card);
  }

  function renderQuiz(app) {
    prepareQuestion();
    var word = current();
    var total = state.words.length;
    var done = state.results.length;
    var pct = Math.round((done / total) * 100);
    var label = state.practice ? "錯題練習" : (state.unit.id === "R" ? "總複習" : state.unit.title);
    app.appendChild(el("div", {},
      el("div", { class: "qmeta" },
        el("span", { text: label }),
        el("span", { text: "星星 " + sumStars(state.results) })
      ),
      el("p", { class: "sub", text: "第 " + (state.qIndex + 1) + " 題 / 共 " + total + " 題" }),
      el("div", { class: "bar", "aria-hidden": "true" }, el("span", { style: "width:" + pct + "%" }))
    ));
    var layout = el("div", { class: "quiz-layout" });
    var left = el("div", {});
    if (MODE === "write" || state.qType === "pic-word" || state.phase === "done") {
      var tap = el("button", { type: "button", class: "pic-btn quiz-pic", "aria-label": "再聽一次" });
      tap.appendChild(pic(word, false));
      tap.addEventListener("click", function () { speak(word); });
      left.appendChild(tap);
    } else if (state.qType === "audio-word") {
      var big = el("button", { type: "button", class: "btn pink listen-big", text: "聽" });
      big.addEventListener("click", function () { speak(word); });
      left.appendChild(big);
    } else {
      left.appendChild(el("p", { class: "word-big", lang: "en", text: word.en }));
    }
    var again = el("button", { type: "button", class: "btn ghost", text: "再聽一次" });
    again.addEventListener("click", function () { speak(word); });
    left.appendChild(again);
    layout.appendChild(left);
    var right = el("div", {});
    var help = "看圖，選出英文單字。";
    if (MODE === "write") help = "看圖，寫出英文單字。";
    else if (state.qType === "word-pic") help = "看單字，選出正確的圖。";
    else if (state.qType === "audio-word") help = "聽一聽，選出英文單字。";
    right.appendChild(el("p", { class: "prompt", text: help }));
    if (MODE === "write") right.appendChild(el("p", { class: "word-big", text: word.zh }));
    if (MODE === "choice") {
      var box = el("div", { class: state.qType === "word-pic" ? "choices pic-choices" : "choices" });
      state.options.forEach(function (opt, i) {
        if (state.hidden[opt.id]) return;
        var pickedWrong = state.phase === "done" && state.results[state.qIndex] && state.results[state.qIndex].wrong === opt.en && opt.id !== word.id;
        var cls = "choice";
        if (state.qType === "word-pic") cls = "pic-choice";
        if (state.phase === "done") {
          if (opt.id === word.id) cls += " right";
          else if (pickedWrong) cls += " wrong";
          else cls += " dim";
        }
        var b = el("button", { type: "button", class: cls, "data-value": opt.en });
        if (state.qType === "word-pic") {
          b.setAttribute("aria-label", "圖片選項 " + (i + 1));
          var img = el("img", { src: "images/" + opt.file + ".webp", alt: "" });
          b.appendChild(img);
        } else {
          b.setAttribute("lang", "en");
          b.textContent = opt.en;
        }
        if (state.phase === "done") b.disabled = true;
        b.addEventListener("click", function () { choose(opt); });
        box.appendChild(b);
      });
      right.appendChild(box);
      if (state.phase !== "done") right.appendChild(btn(state.hintPresses ? "再提示" : "提示", useHint, "ghost", "hint"));
    } else if (state.phase !== "done") {
      if (state.hintLevel > 0) right.appendChild(el("p", { class: "hint-tiles", lang: "en", text: L.hintText(word.en, state.hintLevel) }));
      var row = el("div", { class: "write-row" });
      var input = el("input", {
        type: "text",
        value: state.draft,
        autocomplete: "off",
        autocapitalize: "off",
        autocorrect: "off",
        spellcheck: "false",
        "aria-label": "寫出英文單字",
        placeholder: "寫在這裡"
      });
      input.addEventListener("input", function () { state.draft = input.value; });
      row.appendChild(input);
      row.appendChild(btn("送出", submitWrite, "primary", "submit"));
      right.appendChild(row);
      var hintLabel = state.hintLevel === 0 ? "提示" : state.hintLevel === 1 ? "再提示" : state.hintLevel === 2 ? "看全部" : "答案在上面";
      var hintBtn = btn(hintLabel, useHint, "ghost", "hint");
      if (state.hintLevel >= 3) hintBtn.disabled = true;
      right.appendChild(hintBtn);
      state._focus = input;
    }
    if (state.phase === "retry") {
      var recBox = el("div", { class: "react", "aria-live": "polite" });
      recBox.appendChild(catSVG("comfort"));
      var msg = el("div", {});
      msg.appendChild(el("p", { text: "有幾個字母不一樣。" }));
      msg.appendChild(marked(state.draft || state.pendingWrong, word.en));
      msg.appendChild(el("p", { text: "這個字有 " + L.letterCount(word.en) + " 個字母，開頭是 " + word.en.charAt(0).toUpperCase() + "。改一改再送出。" }));
      recBox.appendChild(msg);
      right.appendChild(recBox);
    }
    if (state.phase === "done") {
      var rec = state.results[state.qIndex];
      var box2 = el("div", { class: "react", "aria-live": "polite" });
      var good = rec.ok || rec.retry;
      box2.appendChild(catSVG(good ? "cheer" : "comfort"));
      var copy = el("div", {});
      if (rec.ok) copy.appendChild(el("p", { text: "答對了！" }));
      else if (rec.retry) copy.appendChild(el("p", { text: "改對了！" }));
      else copy.appendChild(el("p", { text: "沒關係，我們看正確的拼法。" }));
      copy.appendChild(starsRow(rec.stars || 0));
      if (!rec.ok) {
        if (MODE === "write" && rec.wrong) copy.appendChild(marked(rec.wrong, word.en));
        else if (rec.wrong) copy.appendChild(el("p", { text: "你選的：" + rec.wrong }));
      }
      copy.appendChild(el("p", { class: "answer-line", lang: "en", text: word.en }));
      copy.appendChild(el("p", { class: "zh-line", text: word.zh }));
      box2.appendChild(copy);
      right.appendChild(box2);
      right.appendChild(btn(state.qIndex + 1 >= total ? "看結果" : "下一題", nextQ, "primary", "next"));
    }
    right.appendChild(btn("回單元", goMenu, "ghost", "home"));
    layout.appendChild(right);
    app.appendChild(layout);
  }

  function mistakeCard(item) {
    var w = findWord(item.id);
    if (!w) return el("div");
    var card = el("article", { class: "mistake-card" });
    card.appendChild(pic(w, true));
    var copy = el("div", {});
    copy.appendChild(el("p", { class: "answer-line", lang: "en", text: w.en }));
    copy.appendChild(el("p", { class: "zh-line", text: w.zh }));
    if (item.fixed) copy.appendChild(el("span", { class: "tag", text: "後來改對了，我們再練一次" }));
    if (item.spelling) copy.appendChild(el("span", { class: "tag spell", text: "錯字" }));
    if (MODE === "write") {
      copy.appendChild(el("p", { class: "zh-line", text: "你寫的：" }));
      copy.appendChild(marked(item.wrong, w.en));
    } else if (item.wrong) {
      copy.appendChild(el("p", { text: "你選的：" + item.wrong }));
    }
    var hear = el("button", { type: "button", class: "btn ghost", text: "聽發音" });
    hear.addEventListener("click", function () { speak(w); });
    copy.appendChild(hear);
    card.appendChild(copy);
    return card;
  }

  function renderMistakeGroups(parent, items) {
    var groups = MODE === "write"
      ? [{ title: "錯字", note: "這個字和正解很像。", spell: true }, { title: "再認一次", note: "這個單字再看一次。", spell: false }]
      : [{ title: "再認一次", note: "這個單字再看一次。", spell: false }];
    groups.forEach(function (g) {
      var list = items.filter(function (it) { return !!it.spelling === g.spell; });
      if (!list.length) return;
      parent.appendChild(el("p", { class: "kicker", text: g.title }));
      parent.appendChild(el("p", { class: "sub", text: g.note }));
      var wrap = el("div", { class: "mistake-list" });
      list.forEach(function (it) { wrap.appendChild(mistakeCard(it)); });
      parent.appendChild(wrap);
    });
  }

  function renderMistakes(app) {
    var items = state.mistakeItems || [];
    var card = el("div", { class: "card" });
    card.appendChild(catSVG("comfort"));
    card.appendChild(el("p", { class: "kicker", text: "錯題整理" }));
    card.appendChild(el("h2", { class: "lead", text: state.again ? "還有這幾個字" : "沒關係，我們一起看。" }));
    card.appendChild(el("p", { class: "sub", text: (state.unit.id === "R" ? "總複習" : state.unit.title) + " · " + items.length + " 個" }));
    renderMistakeGroups(card, items);
    var actions = el("div", { class: "stack" });
    if (items.length) actions.appendChild(btn("錯題練習", function () { startPractice(items); }, "primary", "practice"));
    actions.appendChild(btn("先停下來", function () { state.screen = state.fromBook ? "book" : "score"; render({ top: true }); }, "ghost", "stop"));
    actions.appendChild(btn("回單元", goMenu, "ghost", "home"));
    card.appendChild(actions);
    app.appendChild(card);
  }

  function renderCleared(app) {
    var card = el("div", { class: "card" },
      catSVG("celebrate"),
      starsRow(3),
      el("h2", { class: "lead", text: "錯題都練對了！" }),
      el("p", { class: "sub", text: "小茶好開心。這些字你記住了。" })
    );
    var actions = el("div", { class: "stack" });
    actions.appendChild(btn("回單元", goMenu, "primary", "home"));
    if (state.unit && state.unit.id !== "R" && !state.fromBook) {
      var next = findUnit(Number(state.unit.id) + 1);
      if (next) actions.appendChild(btn("下一單元", function () { openIntro(next); }, "pink", "next-unit"));
    }
    card.appendChild(actions);
    app.appendChild(card);
  }

  function renderScore(app) {
    var max = state.words.length * 3;
    var got = sumStars(state.results);
    var perfect = !(state.mistakeItems && state.mistakeItems.length);
    var card = el("div", { class: "card" });
    card.appendChild(catSVG(perfect ? "celebrate" : "cheer"));
    card.appendChild(starsRow(bigCount(got, max)));
    card.appendChild(el("h2", { class: "lead", text: perfect ? "全部答對！" : "練習完成！" }));
    card.appendChild(el("p", { class: "sub", text: "得到 " + got + " / " + max + " 顆星" }));
    var actions = el("div", { class: "stack" });
    actions.appendChild(btn("再玩一次", replay, "primary", "replay"));
    if (state.mistakeItems && state.mistakeItems.length) actions.appendChild(btn("錯題整理", function () { state.screen = "mistakes"; render({ top: true }); }, "pink", "mistakes"));
    if (state.unit && state.unit.id !== "R") {
      var next = findUnit(Number(state.unit.id) + 1);
      if (next) actions.appendChild(btn("下一單元", function () { openIntro(next); }, "", "next-unit"));
    }
    actions.appendChild(btn("回單元", goMenu, "ghost", "home"));
    card.appendChild(actions);
    app.appendChild(card);
  }

  function renderBook(app) {
    var book = readBook(BOOK_KEY);
    var ids = Object.keys(book.units);
    var card = el("div", { class: "card" });
    card.appendChild(el("p", { class: "kicker", text: "我的錯題本" }));
    card.appendChild(el("h2", { class: "lead", text: ids.length ? "這些單字還想再練。" : "目前沒有錯題。" }));
    card.appendChild(el("p", { class: "sub", text: "錯題只存在這台裝置，不會上傳。" }));
    var list = el("div", { class: "unit-list" });
    ids.forEach(function (id) {
      var rec = book.units[id];
      var b = el("button", { type: "button", class: "unit-card" });
      b.appendChild(el("span", { class: "unit-no", text: id === "R" ? "總" : id }));
      var copy = el("span", { class: "unit-copy" });
      copy.appendChild(el("span", { class: "unit-title", text: rec.title || ("Unit " + id) }));
      copy.appendChild(el("span", { class: "unit-sub", text: (rec.items || []).length + " 個錯字" }));
      b.appendChild(copy);
      b.addEventListener("click", function () {
        state.unit = id === "R" ? reviewUnit() : (findUnit(id) || { id: id, title: rec.title, words: [] });
        state.mistakeItems = rec.items || [];
        state.fromBook = true;
        state.again = false;
        state.practice = false;
        state.screen = "mistakes";
        render({ top: true });
      });
      list.appendChild(b);
    });
    card.appendChild(list);
    var actions = el("div", { class: "stack" });
    if (ids.length && !state.confirmClear) actions.appendChild(btn("清除錯題本", function () { state.confirmClear = true; render(); }, "ghost", "clear-book"));
    if (state.confirmClear) {
      card.appendChild(el("p", { class: "sub", text: "確定清除這台裝置上的錯題嗎？" }));
      actions.appendChild(btn("確定清除", function () {
        try { localStorage.removeItem(BOOK_KEY); } catch (err) {}
        state.confirmClear = false;
        state.mistakeItems = [];
        render();
      }, "primary", "confirm-clear"));
      actions.appendChild(btn("再想想", function () { state.confirmClear = false; render(); }, "ghost", "cancel-clear"));
    }
    actions.appendChild(btn("回單元", goMenu, "ghost", "home"));
    card.appendChild(actions);
    app.appendChild(card);
  }

  function render(opts) {
    var app = document.getElementById("app");
    if (!app) return;
    var y = opts && opts.top ? 0 : (opts && opts.keepScroll ? window.scrollY : 0);
    if (!opts) y = 0;
    app.textContent = "";
    if (PAGE === "home") renderHome(app);
    else if (PAGE === "list") renderList(app);
    else if (state.screen === "menu") renderMenu(app);
    else if (state.screen === "intro") renderIntro(app);
    else if (state.screen === "quiz") renderQuiz(app);
    else if (state.screen === "mistakes") renderMistakes(app);
    else if (state.screen === "cleared") renderCleared(app);
    else if (state.screen === "score") renderScore(app);
    else if (state.screen === "book") renderBook(app);
    else renderMenu(app);
    if (opts && opts.focus && state._focus) {
      try { state._focus.focus(); } catch (err) {}
    }
    window.scrollTo(0, y);
    if (PAGE === "play" && state.screen === "quiz" && state.phase === "ask") maybeAutoplay();
  }

  document.addEventListener("pointerdown", primeAudio, true);
  document.addEventListener("touchstart", primeAudio, true);
  document.addEventListener("click", primeAudio, true);

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" || PAGE !== "play" || MODE !== "write") return;
    if (state.screen !== "quiz" || state.phase === "done") return;
    if (!e.target || e.target.tagName !== "INPUT") return;
    e.preventDefault();
    submitWrite();
  });

  var brand = document.querySelector(".brand");
  if (brand && !brand.querySelector("svg")) brand.insertBefore(catSVG("wave"), brand.firstChild);

  var params = new URLSearchParams(location.search);
  if (PAGE === "home") {
    state.screen = params.get("book") ? "book" : "home";
  } else if (PAGE === "list") {
    state.unitFilter = params.get("unit") || "all";
    if (state.unitFilter !== "all" && !findUnit(state.unitFilter)) state.unitFilter = "all";
  } else if (params.get("book")) {
    state.screen = "book";
  } else if (params.get("review")) {
    state.unit = reviewUnit();
    state.words = unitWords(state.unit);
    state.screen = "intro";
  } else if (params.get("unit")) {
    var u = findUnit(params.get("unit"));
    if (u) {
      state.unit = u;
      state.words = unitWords(u);
      state.screen = "intro";
    } else state.screen = "menu";
  } else state.screen = "menu";

  render(PAGE === "list" ? { keepScroll: false, top: true } : { top: true });
})();

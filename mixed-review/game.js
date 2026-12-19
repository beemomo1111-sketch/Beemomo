/* 小蜜的綜合練習
   Original bee mascot (not official character art).
   Narration: en-US-JennyNeural mp3, speechSynthesis fallback.
*/
(function () {
  "use strict";

  var L = window.MixedLogic;
  var DATA = window.MIXED || { bank: [], ranges: [] };
  var VOCAB = window.VOCAB || { units: [] };
  var PAGE = document.body.getAttribute("data-page") || "play";
  var MODE = document.body.getAttribute("data-mode") || "choice";
  var BOOK_KEY = "mixed-review-mistakes-" + (MODE === "write" ? "write" : "choice");
  var FACE_STORE = "mixed-review-faces";
  var AUDIO = window.MIXED_AUDIO || {};
  var CHEERS = ["答對了！小蜜好開心！", "你好厲害！", "太棒了！", "小蜜為你拍手！"];
  var CHALLENGE_CHEERS = ["挑戰成功！", "挑戰題也好厲害！", "小蜜為你加油！"];
  var RETRY_CHEER = "改對了！";
  var RETRY_CHALLENGE = "挑戰題改對了！你好用心。";
  var SOFT = ["沒關係，再看一次。", "差一點點，看答案喔。", "沒關係，下一題加油。"];
  var KIND_ZH = { grammar: "文法", vocab: "單字", trans: "中翻英" };

  var ALL_WORDS = [];
  VOCAB.units.forEach(function (u) {
    u.words.forEach(function (w) {
      w.unitId = u.id;
      ALL_WORDS.push(w);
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

  function beeSVG(mood) {
    var svg = S("svg", { viewBox: "0 0 160 148", class: "mascot", role: "img", "aria-label": "小蜜" });
    svg.appendChild(S("ellipse", { cx: "46", cy: "54", rx: "26", ry: "16", fill: "#eef8ff", stroke: "#5C4A3A", "stroke-width": "3", transform: "rotate(-32 46 54)" }));
    svg.appendChild(S("ellipse", { cx: "114", cy: "54", rx: "26", ry: "16", fill: "#eef8ff", stroke: "#5C4A3A", "stroke-width": "3", transform: "rotate(32 114 54)" }));
    svg.appendChild(S("ellipse", { cx: "80", cy: "96", rx: "34", ry: "28", fill: "#ffd84a", stroke: "#5C4A3A", "stroke-width": "3" }));
    svg.appendChild(S("path", { d: "M50 88 H110", fill: "none", stroke: "#3a2a00", "stroke-width": "7", "stroke-linecap": "round" }));
    svg.appendChild(S("path", { d: "M48 100 H112", fill: "none", stroke: "#3a2a00", "stroke-width": "7", "stroke-linecap": "round" }));
    svg.appendChild(S("path", { d: "M54 112 H106", fill: "none", stroke: "#3a2a00", "stroke-width": "7", "stroke-linecap": "round" }));
    svg.appendChild(S("circle", { cx: "80", cy: "62", r: "30", fill: "#ffe56a", stroke: "#5C4A3A", "stroke-width": "3" }));
    svg.appendChild(S("path", { d: "M62 36 Q58 18 70 28", fill: "none", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linecap": "round" }));
    svg.appendChild(S("path", { d: "M98 36 Q102 18 90 28", fill: "none", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linecap": "round" }));
    svg.appendChild(S("circle", { cx: "70", cy: "26", r: "4", fill: "#ffb6c8", stroke: "#5C4A3A", "stroke-width": "2" }));
    svg.appendChild(S("circle", { cx: "90", cy: "26", r: "4", fill: "#ffb6c8", stroke: "#5C4A3A", "stroke-width": "2" }));
    svg.appendChild(S("ellipse", { cx: "62", cy: "70", rx: "7", ry: "4", fill: "#ffb6c8" }));
    svg.appendChild(S("ellipse", { cx: "98", cy: "70", rx: "7", ry: "4", fill: "#ffb6c8" }));
    if (mood === "cheer" || mood === "celebrate") {
      svg.appendChild(S("path", { d: "M62 58 Q70 50 78 58", fill: "none", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linecap": "round" }));
      svg.appendChild(S("path", { d: "M82 58 Q90 50 98 58", fill: "none", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linecap": "round" }));
    } else if (mood === "comfort") {
      svg.appendChild(S("path", { d: "M62 60 Q70 56 78 60", fill: "none", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linecap": "round" }));
      svg.appendChild(S("path", { d: "M82 60 Q90 56 98 60", fill: "none", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linecap": "round" }));
    } else {
      svg.appendChild(S("circle", { cx: "68", cy: "60", r: "4.2", fill: "#5C4A3A" }));
      svg.appendChild(S("circle", { cx: "92", cy: "60", r: "4.2", fill: "#5C4A3A" }));
      svg.appendChild(S("circle", { cx: "69.4", cy: "58.5", r: "1.3", fill: "#fff" }));
      svg.appendChild(S("circle", { cx: "93.4", cy: "58.5", r: "1.3", fill: "#fff" }));
    }
    if (mood === "comfort") svg.appendChild(S("path", { d: "M72 76 Q80 72 88 76", fill: "none", stroke: "#5C4A3A", "stroke-width": "2.5", "stroke-linecap": "round" }));
    else svg.appendChild(S("path", { d: "M70 74 Q80 84 90 74", fill: "none", stroke: "#5C4A3A", "stroke-width": "2.5", "stroke-linecap": "round" }));
    if (mood === "cheer" || mood === "celebrate") {
      svg.appendChild(S("path", { d: "M24 34 l6 2 l-6 2 l-2 6 l-2-6 l-6-2 l6-2 l2-6 z", fill: "#e7b7b1" }));
      svg.appendChild(S("path", { d: "M132 30 l5 1.5 l-5 1.5 l-1.5 5 l-1.5-5 l-5-1.5 l5-1.5 l1.5-5 z", fill: "#a9c4d4" }));
    }
    return svg;
  }

  function sproutSVG(mood) {
    var svg = S("svg", { viewBox: "0 0 160 148", class: "mascot", role: "img", "aria-label": "小芽" });
    svg.appendChild(S("ellipse", { cx: "80", cy: "118", rx: "34", ry: "16", fill: "#c8e6c0", stroke: "#5C4A3A", "stroke-width": "3" }));
    svg.appendChild(S("circle", { cx: "80", cy: "78", r: "36", fill: "#f6e2cc", stroke: "#5C4A3A", "stroke-width": "3" }));
    svg.appendChild(S("path", { d: "M80 42 C70 18 92 10 96 28 C110 16 118 36 96 46", fill: "#9caf96", stroke: "#5C4A3A", "stroke-width": "3" }));
    svg.appendChild(S("ellipse", { cx: "62", cy: "86", rx: "7", ry: "4", fill: "#f3c3bc" }));
    svg.appendChild(S("ellipse", { cx: "98", cy: "86", rx: "7", ry: "4", fill: "#f3c3bc" }));
    if (mood === "cheer" || mood === "celebrate") {
      svg.appendChild(S("path", { d: "M62 74 Q70 66 78 74", fill: "none", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linecap": "round" }));
      svg.appendChild(S("path", { d: "M82 74 Q90 66 98 74", fill: "none", stroke: "#5C4A3A", "stroke-width": "3", "stroke-linecap": "round" }));
    } else {
      svg.appendChild(S("circle", { cx: "68", cy: "76", r: "4.2", fill: "#5C4A3A" }));
      svg.appendChild(S("circle", { cx: "92", cy: "76", r: "4.2", fill: "#5C4A3A" }));
    }
    svg.appendChild(S("path", { d: "M70 90 Q80 100 90 90", fill: "none", stroke: "#5C4A3A", "stroke-width": "2.5", "stroke-linecap": "round" }));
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
    for (i = 0; i < ALL_WORDS.length; i++) if (ALL_WORDS[i].id === id) return ALL_WORDS[i];
    return null;
  }

  function findRange(id) {
    var i;
    for (i = 0; i < DATA.ranges.length; i++) if (DATA.ranges[i].id === id) return DATA.ranges[i];
    return DATA.ranges[0];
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

  function readFaces() {
    try {
      var raw = localStorage.getItem(FACE_STORE);
      var obj = raw ? JSON.parse(raw) : {};
      return obj && typeof obj === "object" ? obj : {};
    } catch (err) { return {}; }
  }

  function writeFaces(obj) {
    try { localStorage.setItem(FACE_STORE, JSON.stringify(obj)); return true; }
    catch (err) { return false; }
  }

  function faceUrl(who) {
    var url = readFaces()[who];
    return typeof url === "string" && url.indexOf("data:image/") === 0 ? url : "";
  }

  function fileToFace(file, done) {
    if (!file) { done(""); return; }
    var reader = new FileReader();
    reader.onerror = function () { done(""); };
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 300;
        var w = img.naturalWidth || img.width || 1;
        var h = img.naturalHeight || img.height || 1;
        var scale = Math.min(1, max / Math.max(w, h));
        var canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(w * scale));
        canvas.height = Math.max(1, Math.round(h * scale));
        var ctx = canvas.getContext("2d");
        if (!ctx) { done(""); return; }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        try { done(canvas.toDataURL("image/jpeg", 0.82)); }
        catch (err) { done(""); }
      };
      img.onerror = function () { done(""); };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  }

  function portrait(who, mood) {
    var custom = faceUrl(who);
    if (custom) return el("img", { class: "portrait-photo", src: custom, alt: "" });
    return who === "sprout" ? sproutSVG(mood) : beeSVG(mood);
  }

  function readBook() {
    try {
      var raw = localStorage.getItem(BOOK_KEY);
      var obj = raw ? JSON.parse(raw) : null;
      if (!obj || typeof obj !== "object" || !obj.units) return { units: {} };
      return obj;
    } catch (err) { return { units: {} }; }
  }

  function writeBook(book) {
    try { localStorage.setItem(BOOK_KEY, JSON.stringify(book)); } catch (err) {}
  }

  function bookCount() {
    var book = readBook();
    var n = 0;
    Object.keys(book.units).forEach(function (id) { n += (book.units[id].items || []).length; });
    return n;
  }

  function saveRangeMistakes(range, items) {
    var book = readBook();
    var id = String(range.id);
    if (!items || !items.length) delete book.units[id];
    else book.units[id] = { title: range.title, items: items, at: Date.now() };
    writeBook(book);
  }

  var speakToken = 0;
  var sharedAudio = null;
  var audioPrimed = false;
  var playGen = 0;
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

  function speakSrc(src, text) {
    try {
      if (!text && !src) return;
      var token = ++speakToken;
      playGen += 1;
      try { if (window.speechSynthesis && window.speechSynthesis.cancel) window.speechSynthesis.cancel(); } catch (e2) {}
      var audio = getAudio();
      if (!src || !audio) { fallbackSpeak(text); return; }
      try { audio.pause(); } catch (e3) {}
      audio.src = src;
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
    } catch (err) { fallbackSpeak(text || ""); }
  }

  function speakText(text) {
    if (!text) return;
    speakSrc(AUDIO[text] || "", text);
  }

  function speakWord(word) {
    if (!word) return;
    speakSrc("../vocab-u1-16/audio/" + word.file + ".mp3", word.en);
  }

  function speakQuestion(q, full) {
    if (!q) return;
    if (q.kind === "vocab" && q.word && !full) speakWord(q.word);
    else speakText(q.sentence || q.en || (q.word && q.word.en) || "");
  }

  function picEl(file, alt) {
    var wrap = el("div", { class: "photo-scene" });
    wrap.appendChild(el("img", { src: "../vocab-u1-16/images/" + file + ".webp", alt: alt || "", decoding: "async" }));
    return wrap;
  }

  function hydrate(raw) {
    var q = {};
    Object.keys(raw).forEach(function (k) { q[k] = raw[k]; });
    if (q.kind === "vocab") {
      var word = findWord(q.wordId);
      q.word = word;
      if (word) {
        q.en = word.en;
        q.zh = word.zh;
        q.answer = word.en;
        q.sentence = word.en;
        q.promptZh = word.zh;
        q.alts = word.alts;
        q.photo = word.file;
        q.alt = word.zh;
        q.hint = "這個字有 " + String(word.en).replace(/[^A-Za-z]/g, "").length + " 個字母。";
        q.meaning = word.zh;
        if (q.vtype === "audio-word") q.promptEn = "聽一聽，選出英文單字。";
        else if (q.vtype === "zh-en") q.promptEn = "看中文，選出英文。";
        else q.promptEn = "看圖，選出英文單字。";
        q.choices = vocabChoices(word);
      }
    }
    return q;
  }

  function vocabChoices(word) {
    var pool = ALL_WORDS.filter(function (w) { return w.id !== word.id && w.en !== word.en; });
    var picks = shuffle(pool, (word.en.length * 17) + word.unitId * 9).slice(0, 2);
    return shuffle([word.en, picks[0].en, picks[1].en], word.unitId * 13 + word.en.length);
  }

  function bankFor(rangeId, kind) {
    return DATA.bank.filter(function (q) {
      if (kind && kind !== "all" && q.kind !== kind) return false;
      if (q.challenge) return false;
      if (rangeId === "all") return true;
      return q.range === rangeId;
    }).map(hydrate);
  }

  function challengesFor(rangeId, kind) {
    var rid = rangeId === "all" ? null : rangeId;
    var list = DATA.bank.filter(function (q) {
      if (!q.challenge) return false;
      if (kind && kind !== "all" && q.kind !== kind) return false;
      if (rangeId === "all") return true;
      return q.range === rangeId;
    }).map(hydrate);
    if (rangeId === "all" && list.length > 2) {
      list = shuffle(list, state.seed + 3).slice(0, 2);
    }
    return list;
  }

  function buildRound(rangeId, kind, seed) {
    var challenges = challengesFor(rangeId, kind);
    var pool;
    if (kind && kind !== "all") {
      pool = shuffle(bankFor(rangeId, kind), seed);
    } else if (rangeId === "all") {
      var g = shuffle(bankFor("all", "grammar"), seed);
      var vds = shuffle(bankFor("all", "vocab"), seed + 1);
      var ts = shuffle(bankFor("all", "trans"), seed + 2);
      pool = shuffle(g.slice(0, 4).concat(vds.slice(0, 4), ts.slice(0, 4)), seed + 5);
    } else {
      pool = shuffle(
        shuffle(bankFor(rangeId, "grammar"), seed).slice(0, 4)
          .concat(shuffle(bankFor(rangeId, "vocab"), seed + 1).slice(0, 4), shuffle(bankFor(rangeId, "trans"), seed + 2).slice(0, 4)),
        seed + 8
      );
    }
    return pool.concat(challenges);
  }

  var state = {
    screen: PAGE === "gate" ? "gate" : "home",
    rangeId: "u14",
    kind: "all",
    questions: [],
    qIndex: 0,
    results: [],
    seed: (Date.now() % 200000) + 3,
    picked: "",
    attempts: 0,
    draft: "",
    hintLevel: 0,
    pendingWrong: "",
    practice: false,
    practiceIds: null,
    mistakeItems: null,
    fromBook: false,
    again: false,
    confirmClear: false,
    facesOpen: false,
    faceNote: "",
    didPlay: ""
  };

  function current() { return state.questions[state.qIndex]; }

  function resetWrite() {
    state.attempts = 0;
    state.draft = "";
    state.hintLevel = 0;
    state.pendingWrong = "";
  }

  function startRange(id) {
    stopSpeak();
    state.rangeId = id;
    state.questions = buildRound(id, state.kind, state.seed);
    state.qIndex = 0;
    state.results = [];
    state.picked = "";
    state.practice = false;
    state.practiceIds = null;
    state.fromBook = false;
    state.mistakeItems = null;
    state.didPlay = "";
    resetWrite();
    state.seed += 1;
    state.screen = "quiz";
    render({ top: true });
  }

  function persistOpenMistakes() {
    if (!state.questions.length || !state.results.length) return;
    var range = findRange(state.rangeId);
    var items = collectMistakes(state.results, state.questions);
    if (state.practice) {
      var prev = {};
      (state.mistakeItems || []).forEach(function (it) { prev[it.id] = it; });
      var answered = {};
      state.results.forEach(function (rec, i) {
        if (state.questions[i]) answered[state.questions[i].id] = true;
      });
      (state.mistakeItems || []).forEach(function (it) {
        if (!answered[it.id]) items.push(it);
      });
    }
    saveRangeMistakes(range, items);
  }

  function goHome() {
    stopSpeak();
    persistOpenMistakes();
    state.screen = PAGE === "gate" ? "gate" : "home";
    state.practice = false;
    render({ top: true });
  }

  function maybeAutoplay() {
    if (state.screen !== "quiz") return;
    var q = current();
    if (!q || q.kind !== "vocab") return;
    var finished = state.results.length > state.qIndex;
    if (finished) return;
    var key = q.id + ":" + state.qIndex + ":" + (state.practice ? "p" : "r");
    if (state.didPlay === key) return;
    state.didPlay = key;
    speakWord(q.word);
  }

  function record(ok, wrong, retry) {
    var q = current();
    state.results[state.qIndex] = {
      ok: !!ok,
      retry: !!retry,
      wrong: wrong || "",
      stars: L.starsFor(state.hintLevel, !!retry, !ok && !retry),
      id: q.id
    };
  }

  function choose(value) {
    if (state.results.length > state.qIndex) return;
    var q = current();
    state.picked = value;
    var ok = q.kind === "vocab" ? (value === q.en) : (value === q.answer);
    record(ok, ok ? "" : value, false);
    if (ok) speakQuestion(q, true);
    render();
  }

  function writeTarget(q) {
    if (q.kind === "vocab") return q.en;
    if (MODE === "write" && q.writeAs === "blank") return q.answer;
    return q.sentence;
  }

  function writeOk(input, q) {
    if (q.kind === "vocab") return L.sameWord(input, q.word);
    if (q.writeAs === "blank") {
      if (L.sameAnswer(input, { answer: q.answer, sentence: q.answer, also: q.also })) return true;
      return L.sameAnswer(input, q);
    }
    return L.sameAnswer(input, q);
  }

  function submitWrite() {
    var q = current();
    var input = state.draft || "";
    if (writeOk(input, q)) {
      var retry = state.attempts >= 1;
      record(true, retry ? (state.pendingWrong || input) : "", retry);
      speakQuestion(q, true);
      render();
      return;
    }
    if (state.attempts < 1) {
      state.attempts = 1;
      state.pendingWrong = input;
      render({ focus: true });
      return;
    }
    record(false, state.pendingWrong || input, false);
    speakQuestion(q, true);
    render();
  }

  function next() {
    stopSpeak();
    state.picked = "";
    resetWrite();
    state.didPlay = "";
    if (state.qIndex + 1 < state.questions.length) {
      state.qIndex += 1;
      render({ top: true });
      return;
    }
    endRound();
  }

  function collectMistakes(results, questions) {
    var items = [];
    (results || []).forEach(function (rec, i) {
      if (!rec || rec.ok) return;
      var q = questions[i];
      if (!q) return;
      items.push({
        id: q.id,
        wrong: rec.wrong || "",
        fixed: !!rec.retry,
        spelling: L.isSpelling(rec.wrong || "", q)
      });
    });
    return items;
  }

  function endRound() {
    var range = findRange(state.rangeId);
    if (state.practice) {
      var still = collectMistakes(state.results, state.questions);
      saveRangeMistakes(range, still);
      state.practice = false;
      state.practiceIds = null;
      state.mistakeItems = still;
      state.again = true;
      state.screen = still.length ? "mistakes" : "cleared";
      render({ top: true });
      return;
    }
    var items = collectMistakes(state.results, state.questions);
    saveRangeMistakes(range, items);
    state.mistakeItems = items;
    state.fromBook = false;
    state.again = false;
    state.screen = items.length ? "mistakes" : "score";
    render({ top: true });
  }

  function startPractice(items) {
    var ids = (items || []).map(function (it) { return it.id; });
    var qs = ids.map(function (id) {
      var i;
      for (i = 0; i < DATA.bank.length; i++) if (DATA.bank[i].id === id) return hydrate(DATA.bank[i]);
      return null;
    }).filter(Boolean);
    if (!qs.length) return;
    state.practice = true;
    state.questions = shuffle(qs, state.seed + 17);
    state.practiceIds = state.questions.map(function (q) { return q.id; });
    state.qIndex = 0;
    state.results = [];
    state.picked = "";
    resetWrite();
    state.didPlay = "";
    state.seed += 1;
    state.screen = "quiz";
    render({ top: true });
  }

  function findQ(id) {
    var i;
    for (i = 0; i < DATA.bank.length; i++) if (DATA.bank[i].id === id) return hydrate(DATA.bank[i]);
    return null;
  }

  function openBook() {
    state.confirmClear = false;
    state.screen = "book";
    render({ top: true });
  }

  function openSaved(id) {
    var rec = readBook().units[String(id)];
    if (!rec) return;
    state.rangeId = id;
    state.mistakeItems = rec.items || [];
    state.fromBook = true;
    state.again = false;
    state.practice = false;
    state.screen = "mistakes";
    render({ top: true });
  }

  function markedLine(marks, cls) {
    var line = el("p", { class: cls, lang: "en" });
    marks.forEach(function (m, i) {
      if (i) line.appendChild(document.createTextNode(" "));
      line.appendChild(el("span", { class: m.bad ? "bad-word" : "ok-word", text: m.text }));
    });
    return line;
  }

  function letterLine(marks) {
    var line = el("p", { class: "diff-line", lang: "en" });
    marks.forEach(function (m) {
      line.appendChild(el("span", { class: m.bad ? "bad-word" : "ok-word", text: m.t }));
    });
    return line;
  }

  function facePanel() {
    var gear = btn(state.facesOpen ? "⚙ 收起" : "⚙ 換角色圖", function () {
      state.facesOpen = !state.facesOpen;
      state.faceNote = "";
      render();
    }, "ghost", "faces");
    if (!state.facesOpen) return el("div", { class: "face-tools" }, gear);
    var card = el("div", { class: "card face-card" });
    card.appendChild(el("p", { class: "caption", text: "從手機或 iPad 選一張圖。圖片只存在這台裝置，不會上傳。" }));
    [{ id: "bee", zh: "小蜜" }, { id: "sprout", zh: "小芽" }].forEach(function (f) {
      var row = el("label", { class: "face-pick" });
      row.appendChild(portrait(f.id, "happy"));
      row.appendChild(el("span", { class: "face-name", text: f.zh }));
      var input = el("input", { type: "file", accept: "image/*", "aria-label": "選擇" + f.zh + "的圖" });
      input.addEventListener("change", function () {
        var file = input.files && input.files[0];
        fileToFace(file, function (data) {
          if (!data) {
            state.faceNote = "這張圖讀不到，請換一張。";
            state.facesOpen = true;
            render();
            return;
          }
          var faces = readFaces();
          faces[f.id] = data;
          if (!writeFaces(faces)) state.faceNote = "這張圖太大，換一張小一點的。";
          else state.faceNote = f.zh + "換好了。";
          state.facesOpen = true;
          render();
        });
      });
      row.appendChild(input);
      card.appendChild(row);
    });
    card.appendChild(btn("恢復原本圖", function () {
      try { localStorage.removeItem(FACE_STORE); } catch (err) {}
      state.faceNote = "已恢復原本的圖。";
      state.facesOpen = true;
      render();
    }, "ghost", "reset-faces"));
    if (state.faceNote) card.appendChild(el("p", { class: "face-note", text: state.faceNote }));
    return el("div", { class: "face-tools" }, gear, card);
  }

  function kindFilters() {
    var row = el("div", { class: "filters" });
    [["all", "全部混合"], ["grammar", "只練文法"], ["vocab", "只練單字"], ["trans", "只練中翻英"]].forEach(function (pair) {
      var b = btn(pair[1], function () { state.kind = pair[0]; render(); }, state.kind === pair[0] ? "sun" : "ghost", "kind-" + pair[0]);
      row.appendChild(b);
    });
    return row;
  }

  function renderGate(app) {
    var cards = el("div", { class: "unit-list" });
    var choice = el("a", { class: "unit-card version-card", href: "choice.html" });
    choice.appendChild(el("span", { class: "unit-no", text: "選" }));
    var ccopy = el("span", { class: "unit-copy" });
    ccopy.appendChild(el("span", { class: "unit-title", text: "選擇版" }));
    ccopy.appendChild(el("span", { class: "unit-sub", text: "看題目，點一個大按鈕。" }));
    choice.appendChild(ccopy);
    var write = el("a", { class: "unit-card version-card", href: "write.html", style: "--tone:#d9f2ff;--edge:#a9d4ef" });
    write.appendChild(el("span", { class: "unit-no", text: "寫" }));
    var wcopy = el("span", { class: "unit-copy" });
    wcopy.appendChild(el("span", { class: "unit-title", text: "手寫輸入版" }));
    wcopy.appendChild(el("span", { class: "unit-sub", text: "自己寫答案。縮寫和完整式都可以。" }));
    write.appendChild(wcopy);
    cards.appendChild(choice);
    cards.appendChild(write);
    app.appendChild(el("section", {},
      el("div", { class: "hero-mascot" }, portrait("bee", "wave")),
      el("p", { class: "kicker", text: "Unit 1–16" }),
      el("p", { class: "lead", text: "小蜜的綜合練習" }),
      el("p", { class: "sublead", text: "文法、單字、中翻英混在一起。只用課本 Unit 1–16 學過的內容。先選一種玩法。" }),
      facePanel(),
      el("div", { class: "card book-gate" },
        el("p", { class: "kicker", text: "我的錯題本" }),
        el("p", { class: "sublead", text: bookCount() ? ("這台裝置有 " + bookCount() + " 題錯題。") : "答錯的題會留在這台裝置，之後可以再練。" }),
        el("div", { class: "actions" },
          el("a", { class: "btn primary", href: "choice.html?book=open" }, "選擇版錯題本"),
          el("a", { class: "btn", href: "write.html?book=open" }, "手寫版錯題本")
        )
      ),
      cards
    ));
  }

  function renderHome(app) {
    var list = el("div", { class: "unit-list" });
    DATA.ranges.forEach(function (r) {
      var card = el("button", { type: "button", class: "unit-card", "data-range": r.id, style: "--tone:" + r.tone + ";--edge:" + r.edge });
      card.appendChild(el("span", { class: "unit-no", text: r.no || "★" }));
      var copy = el("span", { class: "unit-copy" });
      copy.appendChild(el("span", { class: "unit-title", text: r.title }));
      copy.appendChild(el("span", { class: "unit-sub", text: r.sub }));
      card.appendChild(copy);
      card.addEventListener("click", function () { startRange(r.id); });
      list.appendChild(card);
    });
    app.appendChild(el("section", {},
      el("div", { class: "hero-mascot" }, portrait("bee", "wave")),
      el("p", { class: "kicker", text: MODE === "write" ? "手寫輸入版" : "選擇版" }),
      el("p", { class: "lead", text: MODE === "write" ? "看題目，自己寫出英文。" : "看題目，點正確答案。" }),
      el("p", { class: "sublead", text: "每一回都有文法、單字和中翻英，最後 2 題是挑戰題。可以先選要練的類型。" }),
      kindFilters(),
      facePanel(),
      btn("我的錯題本 · " + bookCount() + " 題", openBook, "ghost", "book"),
      list,
      el("p", { class: "links" },
        el("a", { href: "index.html" }, "選玩法"),
        " · ",
        el("a", { href: MODE === "write" ? "choice.html" : "write.html" }, MODE === "write" ? "選擇版" : "手寫輸入版")
      )
    ));
  }

  function renderQuiz(app) {
    var range = findRange(state.rangeId);
    var q = current();
    if (!q) { goHome(); return; }
    var finished = state.results.length > state.qIndex;
    var writeRetry = MODE === "write" && !finished && state.attempts === 1;
    var stars = el("ol", { class: "mini-stars" });
    state.questions.forEach(function (_, i) {
      var mark = "☆";
      var cls = "";
      if (i < state.results.length) {
        if (state.results[i].ok && !state.results[i].retry) { mark = "⭐"; cls = "on"; }
        else if (state.results[i].retry) { mark = "🌟"; cls = "retry"; }
        else { mark = "💧"; cls = "miss"; }
      }
      stars.appendChild(el("li", { class: cls, text: mark }));
    });
    var pct = Math.round((state.results.length / state.questions.length) * 100);
    var top = el("div", { class: "quiz-top" },
      el("p", { class: "unit-label", text: (state.practice ? "錯題練習 · " : "") + range.title }),
      el("p", { class: "q-count", text: "第 " + (state.qIndex + 1) + " 題 / 共 " + state.questions.length + " 題" }),
      el("div", { class: "bar", "aria-hidden": "true" }, el("span", { style: "width:" + pct + "%" })),
      stars
    );
    var card = el("div", { class: "card" });
    if (q.challenge) card.appendChild(el("p", { class: "challenge-badge", text: "⭐ 挑戰題" }));
    card.appendChild(el("p", { class: "kind-badge", text: KIND_ZH[q.kind] || "" }));
    if (q.photo) {
      var tap = el("button", { type: "button", class: "pic-btn", "aria-label": "再聽一次" });
      tap.appendChild(picEl(q.photo, q.alt || q.zh || ""));
      tap.addEventListener("click", function () { speakQuestion(q, q.kind !== "vocab"); });
      card.appendChild(tap);
    }
    if (q.kind === "trans") {
      card.appendChild(el("p", { class: "prompt-zh big-zh", text: q.zh }));
      card.appendChild(el("p", { class: "prompt-en", text: "把這句中文變成英文。" }));
    } else if (q.kind === "vocab") {
      card.appendChild(el("p", { class: "prompt-zh big-zh", text: q.zh }));
      card.appendChild(el("p", { class: "prompt-en", text: MODE === "write" ? "看圖和中文，寫出英文單字。" : q.promptEn }));
    } else {
      var prompt = el("p", { class: "prompt-en", lang: "en" });
      if (String(q.promptEn).indexOf("___") >= 0) {
        var parts = q.promptEn.split("___");
        prompt.appendChild(document.createTextNode(parts[0]));
        prompt.appendChild(el("span", { class: "blank" + (finished ? " show" : ""), text: finished ? q.answer : "？" }));
        prompt.appendChild(document.createTextNode(parts[1] || ""));
      } else prompt.textContent = q.promptEn;
      if (q.wrong) card.appendChild(el("p", { class: "wrong-src", lang: "en", text: q.wrong }));
      card.appendChild(prompt);
      card.appendChild(el("p", { class: "prompt-zh", text: q.promptZh }));
    }
    card.appendChild(btn("再聽一次", function () { speakQuestion(q, q.kind !== "vocab" || finished); }, "ghost tiny", "listen"));

    if (MODE === "choice") {
      var choices = el("div", { class: "choices" + (q.kind !== "vocab" && String(q.choices[0] || "").length > 12 ? " sentences" : "") });
      var opts = shuffle(q.choices, state.seed * 1000 + state.qIndex + 7);
      opts.forEach(function (choice) {
        var cls = "choice";
        if (finished) {
          var right = q.kind === "vocab" ? q.en : q.answer;
          if (choice === right) cls += " right";
          else if (choice === state.picked) cls += " wrong";
          else cls += " dim";
        }
        var button = el("button", { type: "button", class: cls, "data-value": choice, lang: "en", text: choice });
        if (finished) button.disabled = true;
        button.addEventListener("click", function () { choose(choice); });
        choices.appendChild(button);
      });
      card.appendChild(choices);
      if (!finished) {
        card.appendChild(btn("💡 提示", function () {
          state.hintLevel = Math.min(3, (state.hintLevel || 0) + 1);
          render();
        }, "ghost", "hint"));
        if (state.hintLevel) card.appendChild(el("p", { class: "hint-pop", text: q.hint }));
      }
    } else if (!finished) {
      var box = el("div", { class: "write-box" });
      var placeholder = q.kind === "vocab" ? "寫出英文單字" : (q.writeAs === "blank" ? "寫出空格的字" : "寫出整句英文");
      var input = el("textarea", {
        class: "write-input",
        lang: "en",
        rows: q.kind === "vocab" || q.writeAs === "blank" ? "2" : "3",
        placeholder: placeholder,
        enterkeyhint: "done",
        autocapitalize: "off",
        autocorrect: "off",
        autocomplete: "off",
        spellcheck: "false",
        "aria-label": "寫出答案"
      });
      input.value = state.draft || "";
      input.addEventListener("input", function () { state.draft = input.value; });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); state.draft = input.value; submitWrite(); }
      });
      box.appendChild(input);
      var row = el("div", { class: "actions" });
      row.appendChild(btn(writeRetry ? "再試一次" : "送出", function () { submitWrite(); }, "primary", "submit"));
      row.appendChild(btn("💡 提示", function () {
        state.hintLevel = Math.min(3, state.hintLevel + 1);
        render({ focus: true });
      }, "ghost", "hint"));
      box.appendChild(row);
      if (state.hintLevel) {
        var target = writeTarget(q);
        var hintShow = q.kind === "vocab" || q.writeAs === "blank" ? L.hintText(target, state.hintLevel) : (state.hintLevel >= 2 ? q.hint : ("開頭：" + String(target).charAt(0)));
        box.appendChild(el("p", { class: "hint-pop", lang: q.kind === "vocab" ? "en" : "", text: hintShow }));
        if (q.kind !== "vocab") box.appendChild(el("p", { class: "hint-line", text: q.hint }));
      }
      card.appendChild(box);
      state._focus = input;
    }

    if (writeRetry) {
      var target = writeTarget(q);
      var retryBox = el("div", { class: "feedback bad", role: "status" });
      retryBox.appendChild(el("div", { class: "face" }, portrait("bee", "comfort")));
      var retryText = el("div");
      retryText.appendChild(el("p", { class: "cheer", text: "再試一次。看哪一個字不一樣。" }));
      retryText.appendChild(el("p", { class: "meaning", text: "你寫的：" }));
      if (q.kind === "vocab") retryText.appendChild(letterLine(L.letterMarks(state.draft, target)));
      else retryText.appendChild(markedLine(L.diffMarks(state.draft, L.gradeTarget(state.draft, q)).childMarks, "diff-line"));
      retryText.appendChild(el("p", { class: "hint-line", text: q.hint }));
      retryBox.appendChild(retryText);
      card.appendChild(retryBox);
    }

    if (finished) {
      var rec = state.results[state.qIndex];
      var ok = !!(rec && (rec.ok || rec.retry));
      var cheer = SOFT[(state.qIndex + state.seed) % SOFT.length];
      if (rec && rec.ok && !rec.retry) cheer = (q.challenge ? CHALLENGE_CHEERS : CHEERS)[(state.qIndex + state.seed) % 3];
      else if (rec && rec.retry) cheer = q.challenge ? RETRY_CHALLENGE : RETRY_CHEER;
      var text = el("div");
      text.appendChild(el("p", { class: "cheer", text: cheer }));
      text.appendChild(el("p", { class: "spoken", lang: "en", text: q.sentence }));
      text.appendChild(el("p", { class: "meaning", text: q.meaning || q.zh || q.promptZh }));
      if (!(rec && (rec.ok || rec.retry))) text.appendChild(el("p", { class: "hint-line", text: q.hint }));
      var last = state.qIndex + 1 >= state.questions.length;
      var actions = el("div", { class: "actions" });
      actions.appendChild(btn(last ? (state.practice ? "看結果" : "完成") : "下一題", next, "primary", "next"));
      actions.appendChild(btn("再聽一次", function () { speakQuestion(q, true); }, "ghost", "listen"));
      text.appendChild(actions);
      card.appendChild(el("div", { class: "feedback " + (ok ? "ok" : "bad") + (q.challenge && ok ? " challenge" : ""), role: "status" },
        el("div", { class: "face" }, portrait(ok ? "sprout" : "bee", ok ? "cheer" : "comfort")),
        text
      ));
    }

    var homeRow = el("div", { class: "stack" });
    homeRow.appendChild(btn("回首頁", goHome, "ghost", "home"));
    app.appendChild(el("section", {}, top, card, homeRow));
  }

  function mistakeCard(item) {
    var q = findQ(item.id);
    var card = el("div", { class: "mistake-card" + (item.spelling ? " spell" : "") });
    if (!q) return card;
    if (q.photo) card.appendChild(picEl(q.photo, q.alt || ""));
    card.appendChild(el("p", { class: "kind-badge", text: KIND_ZH[q.kind] || "" }));
    card.appendChild(el("p", { class: "prompt-zh", text: q.promptZh || q.zh }));
    if (q.kind !== "vocab") card.appendChild(el("p", { class: "prompt-en", lang: "en", text: q.promptEn }));
    if (item.fixed) card.appendChild(el("p", { class: "mistake-tag", text: "後來改對了，我們再練一次" }));
    if (item.spelling) card.appendChild(el("p", { class: "mistake-tag spell-tag", text: "錯字" }));
    card.appendChild(el("p", { class: "meaning", text: MODE === "write" ? "你寫的：" : "你選的：" }));
    if (MODE === "write" && item.wrong) {
      if (q.kind === "vocab") card.appendChild(letterLine(L.letterMarks(item.wrong, q.en)));
      else card.appendChild(markedLine(L.diffMarks(item.wrong, L.gradeTarget(item.wrong, q)).childMarks, "diff-line"));
    } else card.appendChild(el("p", { class: "spoken", lang: "en", text: item.wrong || "（空白）" }));
    card.appendChild(el("p", { class: "meaning", text: "正解：" }));
    card.appendChild(el("p", { class: "spoken", lang: "en", text: q.sentence }));
    var listen = el("button", { type: "button", class: "btn tiny", text: "聽正解" });
    listen.addEventListener("click", function () {
      if (q.kind === "vocab") speakWord(q.word);
      else speakText(q.sentence);
    });
    card.appendChild(listen);
    return card;
  }

  function renderMistakes(app) {
    var items = state.mistakeItems || [];
    app.appendChild(el("p", { class: "kicker", text: "錯題整理" }));
    app.appendChild(el("p", { class: "lead", text: items.length ? ("這回有 " + items.length + " 題要再看一次。") : "沒有錯題。" }));
    items.forEach(function (it) { app.appendChild(mistakeCard(it)); });
    var actions = el("div", { class: "actions" });
    if (items.length) actions.appendChild(btn("錯題再練一次", function () { startPractice(items); }, "primary", "practice"));
    if (!state.fromBook) actions.appendChild(btn("看成績", function () { state.screen = "score"; render({ top: true }); }, "sun", "score"));
    actions.appendChild(btn("回首頁", goHome, "ghost", "home"));
    app.appendChild(actions);
  }

  function renderCleared(app) {
    app.appendChild(el("div", { class: "card" },
      el("div", { class: "hero-mascot" }, portrait("sprout", "celebrate")),
      el("p", { class: "lead", text: "錯題都練熟了！" }),
      btn("回首頁", goHome, "primary", "home")
    ));
  }

  function renderScore(app) {
    var range = findRange(state.rangeId);
    var correct = 0;
    state.results.forEach(function (r) { if (r && (r.ok || r.retry)) correct += 1; });
    var total = state.questions.length;
    var level = !total || correct <= 0 ? 0 : correct === total ? 3 : correct * 3 >= total * 2 ? 2 : 1;
    var stars = el("p", { class: "big-stars", "aria-label": level + " 顆星" });
    var i;
    for (i = 0; i < 3; i++) stars.appendChild(el("span", { class: i < level ? "on" : "off", text: "★" }));
    var card = el("div", { class: "card" },
      el("div", { class: "hero-mascot" }, portrait(level >= 2 ? "sprout" : "bee", level ? "cheer" : "comfort")),
      stars,
      el("p", { class: "lead", text: correct === total ? "全部答對！" : "再玩一次會更熟！" }),
      el("p", { class: "sublead", text: range.title + " 答對 " + correct + " / " + total })
    );
    var actions = el("div", { class: "actions" });
    if (state.mistakeItems && state.mistakeItems.length) actions.appendChild(btn("錯題整理", function () { state.screen = "mistakes"; render(); }, "primary", "mistakes"));
    actions.appendChild(btn("再玩一次", function () { startRange(state.rangeId); }, "sun", "retry"));
    actions.appendChild(btn("回首頁", goHome, "ghost", "home"));
    card.appendChild(actions);
    app.appendChild(card);
  }

  function renderBook(app) {
    var book = readBook();
    var ids = Object.keys(book.units);
    app.appendChild(el("p", { class: "kicker", text: "我的錯題本" }));
    app.appendChild(el("p", { class: "lead", text: ids.length ? "點一個範圍，再看錯題。" : "現在沒有錯題。" }));
    ids.forEach(function (id) {
      var rec = book.units[id];
      var b = el("button", { type: "button", class: "unit-card" });
      b.appendChild(el("span", { class: "unit-title", text: rec.title || id }));
      b.appendChild(el("span", { class: "unit-count", text: (rec.items || []).length + " 題" }));
      b.addEventListener("click", function () { openSaved(id); });
      app.appendChild(b);
    });
    if (ids.length && !state.confirmClear) app.appendChild(btn("清除錯題本", function () { state.confirmClear = true; render(); }, "ghost", "clear-book"));
    if (state.confirmClear) {
      app.appendChild(el("p", { class: "sublead", text: "真的要清除這台裝置上的錯題嗎？" }));
      app.appendChild(btn("確定清除", function () {
        try { localStorage.removeItem(BOOK_KEY); } catch (err) {}
        state.confirmClear = false;
        render();
      }, "primary", "confirm-clear"));
    }
    app.appendChild(btn("回首頁", goHome, "ghost", "home"));
  }

  function render(opts) {
    var app = document.getElementById("app");
    if (!app) return;
    var y = opts && opts.top ? 0 : window.scrollY;
    app.textContent = "";
    if (state.screen === "book") renderBook(app);
    else if (PAGE === "gate" || state.screen === "gate") renderGate(app);
    else if (state.screen === "home") renderHome(app);
    else if (state.screen === "quiz") renderQuiz(app);
    else if (state.screen === "mistakes") renderMistakes(app);
    else if (state.screen === "cleared") renderCleared(app);
    else if (state.screen === "score") renderScore(app);
    else renderHome(app);
    if (opts && opts.focus && state._focus) {
      try { state._focus.focus(); } catch (err) {}
    }
    window.scrollTo(0, y);
    maybeAutoplay();
    if (state.screen === "mistakes") {
      var firstVocab = (state.mistakeItems || []).map(function (it) { return findQ(it.id); }).filter(function (q) { return q && q.kind === "vocab"; })[0];
      if (firstVocab && firstVocab.word) speakWord(firstVocab.word);
    }
  }

  document.addEventListener("pointerdown", primeAudio, true);
  document.addEventListener("touchstart", primeAudio, true);
  document.addEventListener("click", primeAudio, true);

  var params = new URLSearchParams(location.search);
  if (params.get("book")) state.screen = "book";
  if (PAGE === "gate") state.screen = params.get("book") ? "book" : "gate";

  var brand = document.querySelector(".brand");
  if (brand && !brand.querySelector("svg")) brand.insertBefore(beeSVG("wave"), brand.firstChild);

  render({ top: true });
})();

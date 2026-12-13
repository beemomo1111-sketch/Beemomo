(function () {
  var root = typeof globalThis === "undefined" ? this : globalThis;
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
    for (var i = 2; i < arguments.length; i++) {
      if (arguments[i]) node.appendChild(arguments[i]);
    }
    return node;
  }

  function T(text, attrs) {
    var node = S("text", attrs);
    node.textContent = text;
    return node;
  }

  function round(v) { return Math.round(v * 100) / 100; }

  function face(g, mood, y) {
    g.appendChild(S("ellipse", { cx: "-18", cy: String(y + 8), rx: "6", ry: "3.2", fill: "#ffb6c8", opacity: "0.9" }));
    g.appendChild(S("ellipse", { cx: "18", cy: String(y + 8), rx: "6", ry: "3.2", fill: "#ffb6c8", opacity: "0.9" }));
    var r = mood === "shy" ? "3.1" : "4.2";
    g.appendChild(S("circle", { cx: "-13", cy: String(y), r: r, fill: "#5c4638" }));
    g.appendChild(S("circle", { cx: "13", cy: String(y), r: r, fill: "#5c4638" }));
    g.appendChild(S("circle", { cx: "-11.4", cy: String(y - 1.8), r: "1.5", fill: "#fff" }));
    g.appendChild(S("circle", { cx: "14.6", cy: String(y - 1.8), r: "1.5", fill: "#fff" }));
    if (mood === "sad") {
      g.appendChild(S("path", { d: "M-20 " + (y - 10) + " Q-13 " + (y - 14) + " -7 " + (y - 9), fill: "none", stroke: "#5c4638", "stroke-width": "2", "stroke-linecap": "round" }));
      g.appendChild(S("path", { d: "M7 " + (y - 9) + " Q13 " + (y - 14) + " 20 " + (y - 10), fill: "none", stroke: "#5c4638", "stroke-width": "2", "stroke-linecap": "round" }));
      g.appendChild(S("path", { d: "M-8 " + (y + 16) + " Q0 " + (y + 10) + " 8 " + (y + 16), fill: "none", stroke: "#5c4638", "stroke-width": "2.4", "stroke-linecap": "round" }));
      return;
    }
    if (mood === "ask") {
      g.appendChild(S("ellipse", { cx: "0", cy: String(y + 14), rx: "4.5", ry: "5.5", fill: "#5c4638" }));
      return;
    }
    if (mood === "excited" || mood === "run") {
      g.appendChild(S("ellipse", { cx: "0", cy: String(y + 15), rx: "7", ry: "6.5", fill: "#5c4638" }));
      g.appendChild(S("ellipse", { cx: "0", cy: String(y + 17), rx: "4", ry: "3", fill: "#f4a3b8" }));
      return;
    }
    var my = y + 14;
    var dy = mood === "shy" ? 3 : 7;
    var w = mood === "shy" ? 5 : 9;
    g.appendChild(S("path", { d: "M-" + w + " " + my + " Q0 " + (my + dy) + " " + w + " " + my, fill: "none", stroke: "#5c4638", "stroke-width": "2.5", "stroke-linecap": "round" }));
  }

  function body(g, fill, stroke, rx, ry, cy) {
    g.appendChild(S("ellipse", { cx: "0", cy: String(cy), rx: String(rx), ry: String(ry), fill: fill, stroke: stroke, "stroke-width": "3" }));
  }

  function feet(g, fill, stroke) {
    g.appendChild(S("ellipse", { cx: "-14", cy: "-8", rx: "11", ry: "8", fill: fill, stroke: stroke, "stroke-width": "3" }));
    g.appendChild(S("ellipse", { cx: "14", cy: "-8", rx: "11", ry: "8", fill: fill, stroke: stroke, "stroke-width": "3" }));
  }

  function arms(g, mood, fill, stroke) {
    var y = (mood === "excited" || mood === "run") ? -58 : -40;
    g.appendChild(S("ellipse", { cx: "-38", cy: String(y), rx: "8", ry: "6", fill: fill, stroke: stroke, "stroke-width": "3" }));
    g.appendChild(S("ellipse", { cx: "38", cy: String(y), rx: "8", ry: "6", fill: fill, stroke: stroke, "stroke-width": "3" }));
  }

  function roundEar(g, x, fill, stroke, inner) {
    g.appendChild(S("ellipse", { cx: String(x), cy: "-76", rx: "12", ry: "14", fill: fill, stroke: stroke, "stroke-width": "3" }));
    g.appendChild(S("ellipse", { cx: String(x), cy: "-76", rx: "6", ry: "8", fill: inner }));
  }

  function petals(g, x, y, r, color) {
    var i;
    for (i = 0; i < 5; i++) {
      var a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      g.appendChild(S("circle", { cx: round(x + Math.cos(a) * r), cy: round(y + Math.sin(a) * r), r: String(Math.max(3.5, r * 0.46)), fill: color }));
    }
    g.appendChild(S("circle", { cx: String(x), cy: String(y), r: String(Math.max(3, r * 0.4)), fill: "#ffe08a" }));
  }

  function drawChiikawa(mood) {
    var g = S("g");
    roundEar(g, -22, "#fff6de", "#e4c98a", "#f6c6b0");
    roundEar(g, 22, "#fff6de", "#e4c98a", "#f6c6b0");
    body(g, "#fff6de", "#e4c98a", 33, 31, -42);
    g.appendChild(S("ellipse", { cx: "0", cy: "-32", rx: "16", ry: "12", fill: "#fffdf8" }));
    feet(g, "#fff6de", "#e4c98a");
    arms(g, mood, "#fff6de", "#e4c98a");
    face(g, mood, -50);
    return g;
  }

  function drawHachiware(mood) {
    var g = S("g");
    g.appendChild(S("path", { d: "M-24 -60 L-40 -96 L-8 -64 Z", fill: "#b7c9d6", stroke: "#8aa4b5", "stroke-width": "2", "stroke-linejoin": "round" }));
    g.appendChild(S("path", { d: "M-22 -68 L-34 -88 L-12 -68 Z", fill: "#f7c3d0" }));
    g.appendChild(S("path", { d: "M24 -60 L40 -96 L8 -64 Z", fill: "#fff", stroke: "#ead9bf", "stroke-width": "2", "stroke-linejoin": "round" }));
    g.appendChild(S("path", { d: "M22 -68 L34 -88 L12 -68 Z", fill: "#f7c3d0" }));
    body(g, "#fff", "#ead9bf", 32, 30, -40);
    g.appendChild(S("ellipse", { cx: "-18", cy: "-46", rx: "9", ry: "7", fill: "#d5e2ea" }));
    feet(g, "#fff", "#ead9bf");
    arms(g, mood, "#fff", "#ead9bf");
    face(g, mood, -48);
    g.appendChild(S("path", { d: "M-3.2 -40 Q0 -33 3.2 -40 Q0 -36 -3.2 -40", fill: "#f2a3b5" }));
    g.appendChild(S("path", { d: "M-18 -38 H-36 M-16 -33 H-34 M18 -38 H36 M16 -33 H34", fill: "none", stroke: "#5c4638", "stroke-width": "1.7", "stroke-linecap": "round" }));
    g.appendChild(S("path", { d: "M-14 -24 L0 -18 L-14 -12 Z", fill: "#7eb6ff" }));
    g.appendChild(S("path", { d: "M14 -24 L0 -18 L14 -12 Z", fill: "#7eb6ff" }));
    g.appendChild(S("circle", { cx: "0", cy: "-18", r: "3.5", fill: "#4c9be8" }));
    return g;
  }

  function drawUsagi(mood) {
    var g = S("g");
    var show = mood === "happy" ? "excited" : mood;
    g.appendChild(S("ellipse", { cx: "-14", cy: "-104", rx: "11", ry: "28", fill: "#ffe56b", stroke: "#e3c24e", "stroke-width": "3" }));
    g.appendChild(S("ellipse", { cx: "-14", cy: "-104", rx: "5", ry: "16", fill: "#ffc2d4" }));
    var tilt = S("g", { transform: "rotate(14 16 -78)" });
    tilt.appendChild(S("ellipse", { cx: "16", cy: "-104", rx: "11", ry: "28", fill: "#ffe56b", stroke: "#e3c24e", "stroke-width": "3" }));
    tilt.appendChild(S("ellipse", { cx: "16", cy: "-104", rx: "5", ry: "16", fill: "#ffc2d4" }));
    g.appendChild(tilt);
    body(g, "#ffe56b", "#e3c24e", 32, 30, -40);
    feet(g, "#ffe56b", "#e3c24e");
    arms(g, show, "#ffe56b", "#e3c24e");
    face(g, show, -48);
    petals(g, 32, -120, 8, "#ff8fab");
    return g;
  }

  function drawMomonga(mood) {
    var g = S("g");
    g.appendChild(S("ellipse", { cx: "0", cy: "-36", rx: "54", ry: "18", fill: "#e7c6f5", stroke: "#d7b0ea", "stroke-width": "3" }));
    roundEar(g, -16, "#f7b7c8", "#e7a0b4", "#ffd0dc");
    roundEar(g, 16, "#f7b7c8", "#e7a0b4", "#ffd0dc");
    body(g, "#f7b7c8", "#e7a0b4", 28, 26, -40);
    feet(g, "#f7b7c8", "#e7a0b4");
    arms(g, mood, "#f7b7c8", "#e7a0b4");
    face(g, mood, -48);
    return g;
  }

  function drawKurimanju(mood) {
    var g = S("g");
    g.appendChild(S("circle", { cx: "0", cy: "-36", r: "32", fill: "#c68642", stroke: "#a86d32", "stroke-width": "3" }));
    g.appendChild(S("path", { d: "M-10 -58 Q0 -44 8 -60", fill: "none", stroke: "#e8c07a", "stroke-width": "3", "stroke-linecap": "round" }));
    g.appendChild(S("ellipse", { cx: "14", cy: "-64", rx: "9", ry: "4", fill: "#7dce82", transform: "rotate(-30 14 -64)" }));
    feet(g, "#a86d32", "#8d5a28");
    arms(g, mood, "#e8c07a", "#a86d32");
    face(g, mood, -40);
    return g;
  }

  function drawRakko(mood) {
    var g = S("g");
    g.appendChild(S("ellipse", { cx: "-30", cy: "-18", rx: "16", ry: "9", fill: "#8d5e3c", transform: "rotate(-28 -30 -18)" }));
    g.appendChild(S("ellipse", { cx: "-12", cy: "-70", rx: "8", ry: "8", fill: "#8d5e3c" }));
    g.appendChild(S("ellipse", { cx: "12", cy: "-70", rx: "8", ry: "8", fill: "#8d5e3c" }));
    body(g, "#8d5e3c", "#6e452c", 32, 30, -38);
    g.appendChild(S("ellipse", { cx: "2", cy: "-30", rx: "16", ry: "14", fill: "#f6d7b0" }));
    feet(g, "#6e452c", "#5a3824");
    arms(g, mood, "#8d5e3c", "#6e452c");
    face(g, mood, -46);
    g.appendChild(S("ellipse", { cx: "0", cy: "-38", rx: "4", ry: "3", fill: "#6e452c" }));
    g.appendChild(S("path", { d: "M-12 -36 H-30 M12 -36 H30", fill: "none", stroke: "#5c4638", "stroke-width": "1.5", "stroke-linecap": "round" }));
    return g;
  }

  function drawWho(who, mood) {
    if (who === "hachiware") return drawHachiware(mood);
    if (who === "usagi") return drawUsagi(mood);
    if (who === "momonga") return drawMomonga(mood);
    if (who === "kurimanju") return drawKurimanju(mood);
    if (who === "rakko") return drawRakko(mood);
    return drawChiikawa(mood);
  }
  function character(who, mood) { return drawWho(who, mood); }

  var FACE_STORE = "chiikawa-grammar-faces";
  var FACE_PICKS = [
    { id: "chiikawa", zh: "吉伊卡哇" },
    { id: "hachiware", zh: "小八" },
    { id: "usagi", zh: "烏薩奇" }
  ];
  var FRIENDS = [
    { id: "chiikawa", en: "Chiikawa", zh: "吉伊卡哇" },
    { id: "hachiware", en: "Hachiware", zh: "小八" },
    { id: "usagi", en: "Usagi", zh: "兔兔" },
    { id: "momonga", en: "Momonga", zh: "飛鼠" },
    { id: "kurimanju", en: "Kurimanju", zh: "栗子饅頭" },
    { id: "rakko", en: "Rakko", zh: "海獺" }
  ];
  var TONES = [
    { c: "#ffe1ee", e: "#e7a8c0" },
    { c: "#e3f4ff", e: "#a9d4ef" },
    { c: "#fff3c9", e: "#e6c15a" }
  ];
  var UNIT_TONES = ["#ffd0e3", "#d9f2ff", "#ffe8bf", "#e4f8d8", "#f3e1ff", "#ffe0d4", "#d9f6f2", "#fff0c8", "#f7e4ff"];
  var UNIT_EDGES = ["#f3b7cc", "#a9d4ef", "#e6c15a", "#9ed48a", "#d4b4ef", "#efb39a", "#8fd0c6", "#e6c15a", "#c9a6e6"];
  var CHEERS = ["Yaha! 答對了！", "Ura! 好厲害！", "Yaha! 你真棒！", "Ura! 太好了！"];
  var CHALLENGE_CHEERS = ["Yaha! 挑戰成功！", "Ura! 挑戰題也好厲害！", "Yaha! Chiikawa 為你加油！"];
  var RETRY_CHEER = "改對了！";
  var RETRY_CHALLENGE = "挑戰題改對了！你好用心。";
  var SOFT = ["沒關係，再看一次。", "差一點點！", "我們看正確答案。"];
  var PAGE = (typeof document !== "undefined" && document.body && document.body.getAttribute("data-page")) || "play";
  var MODE = (typeof document !== "undefined" && document.body && document.body.getAttribute("data-mode")) || "choice";
  var UNITS = (root.U916 && root.U916.units) || [];
  var AUDIO = root.U916_AUDIO || {};

  function normalize(raw) {
    var s = String(raw == null ? "" : raw).toLowerCase();
    s = s.replace(/[\u2018\u2019\u201B\u2032`]/g, "'");
    s = s.replace(/[,，.。!！?？]/g, " ");
    s = s.replace(/\s+/g, " ").trim();
    var reps = [
      [/\bi'm\b/g, "i am"],
      [/\bdon't\b/g, "do not"],
      [/\bdont\b/g, "do not"],
      [/\bdoesn't\b/g, "does not"],
      [/\bdoesnt\b/g, "does not"],
      [/\bcan't\b/g, "cannot"],
      [/\bcant\b/g, "cannot"],
      [/\bisn't\b/g, "is not"],
      [/\bisnt\b/g, "is not"],
      [/\baren't\b/g, "are not"],
      [/\barent\b/g, "are not"],
      [/\bhe's\b/g, "he is"],
      [/\bshe's\b/g, "she is"],
      [/\bit's\b/g, "it is"],
      [/\bwe're\b/g, "we are"],
      [/\bthey're\b/g, "they are"],
      [/\byou're\b/g, "you are"],
      [/\bthat's\b/g, "that is"],
      [/\bwhat's\b/g, "what is"],
      [/\bcan not\b/g, "cannot"]
    ];
    var i;
    for (i = 0; i < reps.length; i++) s = s.replace(reps[i][0], reps[i][1]);
    return s.replace(/\s+/g, " ").trim();
  }

  function accepted(q) {
    var list = [q.answer, q.sentence];
    if (q.also) list = list.concat(q.also);
    return list;
  }

  function sameAnswer(input, q) {
    var got = normalize(input);
    if (!got) return false;
    var list = accepted(q);
    var i;
    for (i = 0; i < list.length; i++) {
      if (got === normalize(list[i])) return true;
    }
    return false;
  }

  function normTokens(raw) {
    var n = normalize(raw);
    return n ? n.split(" ") : [];
  }

  function diffMarks(child, correct) {
    var a = normTokens(child);
    var b = normTokens(correct);
    var i;
    var childMarks = [];
    var answerMarks = [];
    var len = Math.max(a.length, b.length);
    for (i = 0; i < len; i++) {
      var bad = a[i] !== b[i];
      if (i < a.length) childMarks.push({ text: a[i], bad: bad });
      if (i < b.length) answerMarks.push({ text: b[i], bad: bad });
    }
    return { childMarks: childMarks, answerMarks: answerMarks };
  }

  function readFaces() {
    try {
      var raw = localStorage.getItem(FACE_STORE);
      var obj = raw ? JSON.parse(raw) : {};
      return obj && typeof obj === "object" ? obj : {};
    } catch (err) { return {}; }
  }

  function writeFaces(obj) {
    try {
      localStorage.setItem(FACE_STORE, JSON.stringify(obj));
      return true;
    } catch (err) { return false; }
  }

  function faceUrl(who) {
    var faces = readFaces();
    var url = faces[who];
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
    var svg = S("svg", { viewBox: "-70 -148 140 162", "aria-hidden": "true", preserveAspectRatio: "xMidYMid meet" });
    svg.appendChild(character(who, mood || "happy"));
    return svg;
  }

  function photoEl(name, alt) {
    var wrap = el("div", { class: "photo-scene" });
    wrap.appendChild(el("img", { src: "images/" + name + ".webp", alt: alt || "", loading: "lazy", decoding: "async" }));
    return wrap;
  }

  function allLines() {
    var lines = [];
    function add(text) {
      if (text && lines.indexOf(text) < 0) lines.push(text);
    }
    FRIENDS.forEach(function (f) { add(f.en); });
    UNITS.forEach(function (u) {
      (u.hear || []).forEach(function (h) { add(h.say); });
      u.questions.forEach(function (q) { add(q.sentence); });
    });
    return lines;
  }

  function validate(units) {
    var errors = [];
    var vowels = { egg: 1, ant: 1, eagle: 1, umbrella: 1, octopus: 1, iguana: 1, orange: 1, eraser: 1, owl: 1 };
    var banned = ["an dog", "an boy", "an teacher", "an hamster", "a octopus", "a owl", "a iguana", "a orange", "an fish", "have not", "aren't have", "don't can", "can flies", "can swims", "mine book", "it hat"];
    if (!units || units.length !== 9) errors.push("want 9 units");
    (units || []).forEach(function (u) {
      if (!u.questions || u.questions.length !== 12) errors.push("unit " + u.id + " count");
      (u.questions || []).forEach(function (q, i) {
        var where = u.id + ":" + (i + 1);
        if (i >= 10 && !q.challenge) errors.push("need challenge " + where);
        if (i < 10 && q.challenge) errors.push("early challenge " + where);
        if (!q.photo || !q.alt || !q.promptEn || !q.promptZh || !q.sentence || !q.meaning || !q.hint || !q.answer) errors.push("missing field " + where);
        if (!q.choices || q.choices.length !== 3) errors.push("choices " + where);
        if (q.choices && q.choices.indexOf(q.answer) < 0) errors.push("answer not in choices " + where);
        if (q.choices && q.choices.length === 3 && (q.choices[0] === q.choices[1] || q.choices[0] === q.choices[2] || q.choices[1] === q.choices[2])) errors.push("dup choice " + where);
        if (q.task === "fill" && q.promptEn.indexOf("___") < 0) errors.push("fill blank " + where);
        if (q.task === "unscramble" && (!q.tiles || !q.tiles.length)) errors.push("tiles " + where);
        if (q.task === "fix" && !q.wrong) errors.push("wrong " + where);
        if (q.task === "ask" && !q.source) errors.push("source " + where);
        var spoken = String(q.sentence || "") + " " + String(q.answer || "");
        var low = spoken.toLowerCase();
        banned.forEach(function (bad) { if (low.indexOf(bad) >= 0) errors.push("banned " + bad + " " + where); });
        var words = String(q.sentence || "").replace(/[.?]/g, "").split(/\s+/);
        var n;
        for (n = 0; n < words.length - 1; n++) {
          var w = words[n].toLowerCase();
          var next = words[n + 1].toLowerCase().replace(/[^a-z]/g, "");
          if (w === "a" && vowels[next]) errors.push("a+vowel " + where);
          if (w === "an" && next && !vowels[next]) errors.push("an+other " + where);
        }
        if (!sameAnswer(q.answer, q)) errors.push("self " + where);
      });
    });
    return errors;
  }

  var state = { screen: "home", mode: "one", unitIndex: 0, qIndex: 0, picked: "", results: [], scores: {}, seed: 3, facesOpen: false, faceNote: "", attempts: 0, draft: "", showHint: false, practice: false, practiceIndices: null, pendingWrong: "", mistakeItems: null, fromBook: false, again: false, confirmClear: false };
  var speakToken = 0;
  var currentAudio = null;

  function fallbackSpeak(text) {
    try {
      if (!text || !window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== "function") return;
      var synth = window.speechSynthesis;
      if (typeof synth.cancel === "function") synth.cancel();
      var u = new window.SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.86;
      u.pitch = 1.05;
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
    if (currentAudio) { try { currentAudio.pause(); } catch (e1) {} currentAudio = null; }
    try { if (window.speechSynthesis && window.speechSynthesis.cancel) window.speechSynthesis.cancel(); } catch (e2) {}
  }

  function speak(text) {
    try {
      if (!text) return;
      var token = ++speakToken;
      if (currentAudio) { try { currentAudio.pause(); } catch (e1) {} currentAudio = null; }
      try { if (window.speechSynthesis && window.speechSynthesis.cancel) window.speechSynthesis.cancel(); } catch (e2) {}
      var src = AUDIO[text];
      if (!src || typeof Audio !== "function") { fallbackSpeak(text); return; }
      var audio = new Audio(src);
      currentAudio = audio;
      var used = false;
      function fail() {
        if (used || token !== speakToken) return;
        used = true;
        if (currentAudio === audio) currentAudio = null;
        fallbackSpeak(text);
      }
      audio.addEventListener("error", fail);
      var played = audio.play();
      if (played && typeof played.catch === "function") played.catch(fail);
    } catch (err) { fallbackSpeak(text); }
  }

  function shuffle(arr, seed) {
    var a = arr.slice();
    var s = seed;
    var i;
    for (i = a.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      var j = Math.floor((s / 233280) * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function btn(label, onClick, kind, action) {
    var b = el("button", { type: "button", class: "btn" + (kind ? " " + kind : ""), text: label });
    if (action) b.setAttribute("data-action", action);
    b.addEventListener("click", onClick);
    return b;
  }

  function starLevel(correct, total) {
    if (!total || correct <= 0) return 0;
    if (correct === total) return 3;
    if (correct * 3 >= total * 2) return 2;
    return 1;
  }

  function scoreMessage(correct, total) {
    if (correct === total) return "Yaha! 全部答對！";
    if (total && correct * 3 >= total * 2) return "Ura! 你好棒！";
    if (correct > 0) return "做得好，再玩一次會更熟！";
    return "沒關係，我們再試一次！";
  }

  function starsBig(n) {
    var d = el("p", { class: "big-stars", "aria-label": n + " 顆星" });
    var i;
    for (i = 0; i < 3; i++) d.appendChild(el("span", { class: i < n ? "on" : "off", text: "★" }));
    return d;
  }

  function correctCount(results) {
    var n = 0;
    results.forEach(function (r) { if (r && r.ok) n += 1; });
    return n;
  }

  function totalQuestions() {
    var n = 0;
    UNITS.forEach(function (u) { n += u.questions.length; });
    return n;
  }

  function unitLabel(u) { return String(u.id) === "F" ? "總" : String(u.id); }

  function resetWrite() {
    state.attempts = 0;
    state.draft = "";
    state.showHint = false;
    state.pendingWrong = "";
  }

  var BOOK_KEY = "chiikawa-grammar-u916-mistakes";
  var FUN_WORD = { a: 1, an: 1, the: 1, is: 1, are: 1, am: 1, not: 1, this: 1, that: 1, these: 1, those: 1, he: 1, she: 1, it: 1, we: 1, you: 1, they: 1, i: 1, who: 1, what: 1, yes: 1, no: 1, do: 1, does: 1, can: 1, my: 1, your: 1, his: 1, her: 1, its: 1, our: 1, their: 1 };

  function quizQuestions() {
    var u = UNITS[state.unitIndex];
    if (state.practice && state.practiceIndices) {
      return state.practiceIndices.map(function (i) { return u.questions[i]; });
    }
    return u.questions;
  }

  function clearPractice() {
    state.practice = false;
    state.practiceIndices = null;
    state.pendingWrong = "";
  }

  function edits(a, b) {
    if (a === b) return 0;
    if (!a || !b) return 9;
    if (Math.abs(a.length - b.length) > 2) return 9;
    var prev = [];
    var i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var cur = [i];
      for (j = 1; j <= b.length; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(cur[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      prev = cur;
    }
    return prev[b.length];
  }

  function isSpelling(wrong, q) {
    if (!wrong || !q) return false;
    var got = normTokens(wrong);
    var options = [q.answer, q.sentence];
    var best = q.sentence;
    var bestDiff = 99;
    var n;
    for (n = 0; n < options.length; n++) {
      var diff = Math.abs(normTokens(options[n]).length - got.length);
      if (diff < bestDiff) { bestDiff = diff; best = options[n]; }
    }
    var want = normTokens(best);
    if (!got.length || got.length !== want.length) return false;
    var spell = 0;
    var other = 0;
    for (n = 0; n < got.length; n++) {
      if (got[n] === want[n]) continue;
      if (FUN_WORD[got[n]] || FUN_WORD[want[n]]) { other += 1; continue; }
      var dist = edits(got[n], want[n]);
      if (dist >= 1 && dist <= 2) spell += 1;
      else other += 1;
    }
    return spell > 0 && other === 0;
  }

  function showWrong(q, wrong) {
    if (!wrong) return "（空白）";
    var choices = (q && q.choices) || [];
    var i;
    for (i = 0; i < choices.length; i++) {
      var c = choices[i];
      if (c && typeof c === "object" && c.id === wrong) return c.alt || wrong;
    }
    return wrong;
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
    Object.keys(book.units).forEach(function (id) {
      n += (book.units[id].items || []).length;
    });
    return n;
  }

  function saveUnitMistakes(unit, items) {
    var book = readBook();
    var id = String(unit.id);
    if (!items || !items.length) delete book.units[id];
    else book.units[id] = { title: unit.title, items: items, at: Date.now() };
    writeBook(book);
  }

  function collectMistakes(results, indexMap) {
    var unit = UNITS[state.unitIndex];
    var items = [];
    (results || []).forEach(function (rec, i) {
      if (!rec || rec.ok) return;
      var qIndex = indexMap ? indexMap[i] : i;
      var q = unit.questions[qIndex];
      if (!q) return;
      items.push({
        qIndex: qIndex,
        wrong: rec.wrong || "",
        fixed: !!rec.retry,
        spelling: isSpelling(rec.wrong || "", q)
      });
    });
    return items;
  }

  function endRound() {
    var unit = UNITS[state.unitIndex];
    if (state.practice) {
      var still = collectMistakes(state.results, state.practiceIndices);
      saveUnitMistakes(unit, still);
      state.practice = false;
      state.practiceIndices = null;
      state.mistakeItems = still;
      state.again = true;
      state.screen = still.length ? "mistakes" : "cleared";
      render();
      return;
    }
    var items = collectMistakes(state.results, null);
    saveUnitMistakes(unit, items);
    state.mistakeItems = items;
    state.fromBook = false;
    state.again = false;
    state.scores[unit.id] = { correct: correctCount(state.results), total: unit.questions.length };
    state.screen = items.length ? "mistakes" : "score";
    render();
  }

  function startPractice(items) {
    var indices = (items || []).map(function (it) { return it.qIndex; }).filter(function (i) {
      return UNITS[state.unitIndex].questions[i];
    });
    if (!indices.length) return;
    state.practice = true;
    state.practiceIndices = shuffle(indices, state.seed + 17);
    state.qIndex = 0;
    state.results = [];
    state.picked = "";
    resetWrite();
    state.seed += 1;
    state.screen = "quiz";
    render();
  }

  function stopPractice() {
    var unit = UNITS[state.unitIndex];
    var prev = {};
    (state.mistakeItems || []).forEach(function (it) { prev[it.qIndex] = it; });
    var items = [];
    state.results.forEach(function (rec, i) {
      if (!rec || rec.ok) return;
      var qIndex = state.practiceIndices[i];
      var q = unit.questions[qIndex];
      items.push({ qIndex: qIndex, wrong: rec.wrong || (prev[qIndex] && prev[qIndex].wrong) || "", fixed: !!rec.retry, spelling: q ? isSpelling(rec.wrong || "", q) : false });
    });
    var j;
    for (j = state.results.length; j < (state.practiceIndices || []).length; j++) {
      var idx = state.practiceIndices[j];
      if (prev[idx]) items.push(prev[idx]);
    }
    saveUnitMistakes(unit, items);
    state.practice = false;
    state.practiceIndices = null;
    state.mistakeItems = items;
    state.again = true;
    state.screen = items.length ? "mistakes" : "cleared";
    render();
  }

  function openBook() {
    state.confirmClear = false;
    state.screen = "book";
    render();
  }

  function openSaved(id) {
    var book = readBook();
    var rec = book.units[String(id)];
    if (!rec) return;
    var i;
    for (i = 0; i < UNITS.length; i++) if (String(UNITS[i].id) === String(id)) break;
    if (i >= UNITS.length) return;
    state.unitIndex = i;
    state.mistakeItems = rec.items || [];
    state.fromBook = true;
    state.again = false;
    state.practice = false;
    state.screen = "mistakes";
    render();
  }

  function clearBook() {
    try { localStorage.removeItem(BOOK_KEY); } catch (err) {}
    state.confirmClear = false;
    state.mistakeItems = [];
    render();
  }

  function mistakePicture(q) {
    if (!q || !q.photo) return null;
    return el("div", { class: "pic-frame mistake-photo" }, photoEl(q.photo, q.alt || ""));
  }

  function mistakeCard(q, item) {
    var card = el("div", { class: "mistake-card" + (item.spelling ? " spell" : "") });
    var pic = mistakePicture(q);
    if (pic) card.appendChild(pic);
    card.appendChild(el("p", { class: "prompt-zh", text: q.promptZh }));
    card.appendChild(el("p", { class: "prompt-en", lang: "en", text: q.promptEn }));
    if (item.fixed) card.appendChild(el("p", { class: "mistake-tag", text: "後來改對了，我們再練一次" }));
    if (item.spelling) card.appendChild(el("p", { class: "mistake-tag spell-tag", text: "錯字" }));
    var you = el("div");
    you.appendChild(el("p", { class: "meaning", text: MODE === "write" ? "你寫的：" : "你選的：" }));
    if (MODE === "write" && item.wrong) you.appendChild(markedLine(diffMarks(item.wrong, q.sentence).childMarks, "diff-line"));
    else you.appendChild(el("p", { class: "spoken", lang: "en", text: showWrong(q, item.wrong) }));
    card.appendChild(you);
    card.appendChild(el("p", { class: "meaning", text: "正解：" }));
    card.appendChild(el("p", { class: "spoken", lang: "en", text: q.sentence }));
    var listen = el("button", { type: "button", class: "btn tiny", text: "聽正解" });
    listen.addEventListener("click", function () { speak(q.sentence); });
    card.appendChild(listen);
    return card;
  }

  function renderMistakeGroups(parent, items) {
    var unit = UNITS[state.unitIndex];
    var groups = [
      { title: "錯字", note: "這個字和正解很像。", spell: true },
      { title: "句子再看一次", note: "整句再對一次。", spell: false }
    ];
    groups.forEach(function (g) {
      var list = items.filter(function (it) { return !!it.spelling === g.spell; });
      if (!list.length) return;
      parent.appendChild(el("p", { class: "mistake-kicker", text: g.title }));
      parent.appendChild(el("p", { class: "caption", text: g.note }));
      list.forEach(function (item) {
        var q = unit.questions[item.qIndex];
        if (q) parent.appendChild(mistakeCard(q, item));
      });
    });
  }

  function renderMistakes(app) {
    var u = UNITS[state.unitIndex];
    var items = state.mistakeItems || [];
    var card = el("div", { class: "card" });
    card.appendChild(el("div", { class: "score-face" }, portrait("chiikawa", "shy")));
    card.appendChild(el("p", { class: "kicker", text: "錯題整理" }));
    card.appendChild(el("h2", { class: "lead", text: state.again ? "還有這幾題" : "沒關係，我們一起看。" }));
    card.appendChild(el("p", { class: "sublead", text: (String(u.id) === "F" ? "期末" : "Unit " + u.id) + " " + u.title + " · " + items.length + " 題" }));
    renderMistakeGroups(card, items);
    var actions = el("div", { class: "actions" });
    if (items.length) actions.appendChild(btn("錯題練習", function () { startPractice(items); }, "primary", "practice"));
    actions.appendChild(btn("先停下來", function () {
      state.screen = state.fromBook ? "book" : "score";
      render();
    }, "ghost", "stop"));
    if (state.mode === "all" && !state.fromBook) {
      var last = state.unitIndex + 1 >= UNITS.length;
      actions.appendChild(btn(last ? "看總成績" : "下一單元 Next", goNextUnit, "sun", "continue"));
    }
    actions.appendChild(btn("回首頁 Home", goHome, "ghost", "home"));
    card.appendChild(actions);
    app.appendChild(card);
  }

  function renderCleared(app) {
    var u = UNITS[state.unitIndex];
    var actions = el("div", { class: "actions" });
    actions.appendChild(btn("回首頁 Home", goHome, "primary", "home"));
    if (state.mode === "all" && !state.fromBook) {
      var last = state.unitIndex + 1 >= UNITS.length;
      actions.appendChild(btn(last ? "看總成績" : "下一單元 Next", goNextUnit, "sun", "continue"));
    }
    app.appendChild(el("div", { class: "card" },
      el("div", { class: "score-face" }, portrait("usagi", "excited")),
      starsBig(3),
      el("p", { class: "score-title", text: "錯題都練對了！" }),
      el("p", { class: "sublead", text: "Yaha! " + (String(u.id) === "F" ? "期末" : "Unit " + u.id) + " 的錯題練習完成了。" }),
      actions
    ));
  }

  function renderBook(app) {
    var book = readBook();
    var ids = Object.keys(book.units);
    var card = el("div", { class: "card" });
    card.appendChild(el("p", { class: "kicker", text: "我的錯題本" }));
    card.appendChild(el("h2", { class: "lead", text: ids.length ? "這些題還想再練。" : "目前沒有錯題。" }));
    card.appendChild(el("p", { class: "caption", text: "錯題只存在這台裝置，不會上傳。" }));
    if (!ids.length) card.appendChild(el("p", { class: "sublead", text: "玩完一個單元，答錯的題會出現在這裡。Yaha!" }));
    var list = el("div", { class: "unit-list" });
    ids.forEach(function (id) {
      var rec = book.units[id];
      var b = el("button", { type: "button", class: "unit-card", "data-book-unit": id });
      b.appendChild(el("span", { class: "unit-no", text: id === "F" ? "總" : id }));
      var copy = el("span", { class: "unit-copy" });
      copy.appendChild(el("span", { class: "unit-title", text: rec.title || ("Unit " + id) }));
      copy.appendChild(el("span", { class: "unit-sub", text: (rec.items || []).length + " 題錯題" }));
      b.appendChild(copy);
      b.addEventListener("click", function () { openSaved(id); });
      list.appendChild(b);
    });
    card.appendChild(list);
    var actions = el("div", { class: "actions" });
    if (ids.length && !state.confirmClear) actions.appendChild(btn("清除錯題本", function () { state.confirmClear = true; render(); }, "ghost", "clear-book"));
    if (state.confirmClear) {
      card.appendChild(el("p", { class: "hint-line", text: "確定清除這台裝置上的錯題嗎？" }));
      actions.appendChild(btn("確定清除", clearBook, "primary", "confirm-clear"));
      actions.appendChild(btn("再想想", function () { state.confirmClear = false; render(); }, "ghost", "cancel-clear"));
    }
    actions.appendChild(btn("回首頁 Home", goHome, "ghost", "home"));
    card.appendChild(actions);
    app.appendChild(card);
  }


  function goHome() { stopSpeak(); state.screen = "home"; state.picked = ""; clearPractice(); state.fromBook = false; resetWrite(); render(); }

  function startUnit(i) {
    stopSpeak();
    state.mode = "one";
    state.unitIndex = i;
    state.scores = {};
    state.qIndex = 0;
    state.results = [];
    state.picked = "";
    clearPractice();
    state.fromBook = false;
    resetWrite();
    state.screen = "rule";
    render();
  }

  function startAll() {
    stopSpeak();
    state.mode = "all";
    state.unitIndex = 0;
    state.scores = {};
    state.qIndex = 0;
    state.results = [];
    state.picked = "";
    clearPractice();
    state.fromBook = false;
    resetWrite();
    state.screen = "rule";
    render();
  }

  function begin() {
    state.qIndex = 0;
    state.results = [];
    state.picked = "";
    clearPractice();
    resetWrite();
    state.screen = "quiz";
    render();
  }

  function choose(value) {
    if (state.picked) return;
    var q = quizQuestions()[state.qIndex];
    state.picked = value;
    var ok = value === q.answer;
    state.results = state.results.concat([{ ok: ok, retry: false, wrong: ok ? "" : value }]);
    if (ok) speak(q.sentence);
    render();
  }

  function finishWrite(ok, retry) {
    var q = quizQuestions()[state.qIndex];
    var wrong = retry ? (state.pendingWrong || state.draft || "") : (!ok ? (state.draft || state.pendingWrong || "") : "");
    state.picked = state.draft || " ";
    state.results = state.results.concat([{ ok: ok, retry: !!retry, wrong: wrong }]);
    state.pendingWrong = "";
    if (ok) speak(q.sentence);
    render();
  }

  function submitWrite() {
    var q = quizQuestions()[state.qIndex];
    if (state.results.length > state.qIndex) return;
    var text = state.draft || "";
    if (!normalize(text)) return;
    if (sameAnswer(text, q)) {
      finishWrite(state.attempts === 0, state.attempts > 0);
      return;
    }
    if (!state.pendingWrong) state.pendingWrong = text;
    state.attempts += 1;
    state.picked = text;
    if (state.attempts >= 2) finishWrite(false, false);
    else render();
  }

  function next() {
    var total = quizQuestions().length;
    state.picked = "";
    resetWrite();
    if (state.qIndex + 1 < total) { state.qIndex += 1; render(); return; }
    endRound();
  }

  function retryUnit() {
    state.qIndex = 0;
    state.results = [];
    state.picked = "";
    clearPractice();
    resetWrite();
    state.seed += 1;
    state.screen = "quiz";
    render();
  }

  function goNextUnit() {
    if (state.unitIndex + 1 >= UNITS.length) { state.screen = "final"; render(); return; }
    state.unitIndex += 1;
    state.qIndex = 0;
    state.results = [];
    state.picked = "";
    clearPractice();
    state.fromBook = false;
    resetWrite();
    state.screen = "rule";
    render();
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
    FACE_PICKS.forEach(function (f) {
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

  function friendsRow() {
    var friends = el("div", { class: "friend-row" });
    FRIENDS.forEach(function (f) {
      var b = el("button", { type: "button", class: "friend" });
      b.appendChild(portrait(f.id, "happy"));
      b.appendChild(el("span", { class: "en", lang: "en", text: f.en }));
      b.appendChild(el("span", { class: "zh", text: f.zh }));
      b.addEventListener("click", function () { speak(f.en); });
      friends.appendChild(b);
    });
    return friends;
  }

  function renderGate(app) {
    var cards = el("div", { class: "unit-list" });
    var choice = el("a", { class: "unit-card version-card", href: "choice.html" });
    choice.appendChild(el("span", { class: "unit-no", text: "選" }));
    var ccopy = el("span", { class: "unit-copy" });
    ccopy.appendChild(el("span", { class: "unit-title", text: "選擇題版" }));
    ccopy.appendChild(el("span", { class: "unit-sub", text: "看圖，點一個大按鈕。" }));
    choice.appendChild(ccopy);
    var write = el("a", { class: "unit-card version-card", href: "write.html", style: "--tone:#d9f2ff;--edge:#a9d4ef" });
    write.appendChild(el("span", { class: "unit-no", text: "寫" }));
    var wcopy = el("span", { class: "unit-copy" });
    wcopy.appendChild(el("span", { class: "unit-title", text: "手寫輸入版" }));
    wcopy.appendChild(el("span", { class: "unit-sub", text: "自己寫答案。可以用 Apple Pencil 或鍵盤。" }));
    write.appendChild(wcopy);
    cards.appendChild(choice);
    cards.appendChild(write);
    app.appendChild(el("section", {},
      el("p", { class: "kicker", lang: "en", text: "Units 9–16" }),
      el("p", { class: "lead", text: "吉伊卡哇文法 Unit 9–16" }),
      el("p", { class: "sublead", text: "Be、a/an/the、have/has、所有格、can。每單元 12 題，最後 2 題是挑戰題。期末總複習也有 12 題。" }),
      el("p", { class: "caption", text: "點朋友，聽名字。 Tap a friend." }),
      friendsRow(),
      facePanel(),
      el("div", { class: "card book-gate" },
        el("p", { class: "kicker", text: "我的錯題本" }),
        el("p", { class: "sublead", text: bookCount() ? ("這台裝置有 " + bookCount() + " 題錯題。選一種玩法再練。") : "答錯的題會留在這台裝置，之後可以再練。" }),
        el("div", { class: "actions" },
          el("a", { class: "btn primary", href: "choice.html?book=open" }, "選擇題錯題本"),
          el("a", { class: "btn", href: "write.html?book=open" }, "手寫錯題本")
        )
      ),
      cards,
      el("p", { class: "links" },
        el("a", { href: "../vocab-u1-16/index.html" }, "單字 Unit 1–16"),
        " · ",
        el("a", { href: "../chiikawa-grammar/index.html" }, "Unit 1–8 文法"),
        " · ",
        el("a", { href: "../pronoun-adventure/index.html" }, "代名詞第一回")
      )
    ));
  }

  function renderHome(app) {
    var list = el("div", { class: "unit-list" });
    UNITS.forEach(function (u, i) {
      var card = el("button", { type: "button", class: "unit-card", "data-unit": String(u.id), style: "--tone:" + UNIT_TONES[i] + ";--edge:" + UNIT_EDGES[i] });
      card.appendChild(el("span", { class: "unit-no", text: unitLabel(u) }));
      var copy = el("span", { class: "unit-copy" });
      copy.appendChild(el("span", { class: "unit-title", text: u.title }));
      copy.appendChild(el("span", { class: "unit-sub", lang: "en", text: u.sub }));
      card.appendChild(copy);
      card.appendChild(el("span", { class: "unit-count", text: u.questions.length + " 題" }));
      card.addEventListener("click", function () { startUnit(i); });
      list.appendChild(card);
    });
    var lead = MODE === "write" ? "看圖、自己寫、聽句子！" : "看圖、點答案、聽句子！";
    var sub = MODE === "write" ? "Write the answer. Units 9–16." : "Look, tap, and listen! Units 9–16.";
    var step3 = MODE === "write" ? "3. Write." : "3. Tap.";
    var step3zh = MODE === "write" ? "自己寫答案。" : "點正確答案。";
    app.appendChild(el("section", {},
      el("p", { class: "kicker", text: MODE === "write" ? "手寫輸入版" : "選擇題版" }),
      el("p", { class: "lead", text: lead }),
      el("p", { class: "sublead", lang: "en", text: sub }),
      el("ol", { class: "steps" },
        el("li", { class: "step" }, el("b", { lang: "en", text: "1. Pick a unit." }), el("span", { text: "選一個單元。" })),
        el("li", { class: "step" }, el("b", { lang: "en", text: "2. Look." }), el("span", { text: "先看圖。" })),
        el("li", { class: "step" }, el("b", { lang: "en", text: step3 }), el("span", { text: step3zh })),
        el("li", { class: "step" }, el("b", { lang: "en", text: "4. Listen!" }), el("span", { text: "聽句子。" }))
      ),
      el("p", { class: "caption", text: "點朋友，聽名字。 Tap a friend." }),
      friendsRow(),
      facePanel(),
      btn("我的錯題本 · " + bookCount() + " 題", openBook, "ghost", "book"),
      btn("全部挑戰 Play all · " + totalQuestions() + " 題", startAll, "sun play-all", "all"),
      list,
      el("p", { class: "links" },
        el("a", { href: "index.html" }, "選玩法"),
        " · ",
        el("a", { href: MODE === "write" ? "choice.html" : "write.html" }, MODE === "write" ? "選擇題版" : "手寫輸入版"),
        " · ",
        el("a", { href: "../vocab-u1-16/index.html" }, "單字 Unit 1–16"),
        " · ",
        el("a", { href: "../chiikawa-grammar/index.html" }, "Unit 1–8")
      )
    ));
  }

  function renderRule(app) {
    var u = UNITS[state.unitIndex];
    var hearRow = el("div", { class: "hear-row" });
    (u.hear || []).forEach(function (h) {
      var b = el("button", { type: "button", class: "hear" });
      b.appendChild(el("span", { lang: "en", text: h.say }));
      b.appendChild(el("small", { text: h.zh }));
      b.addEventListener("click", function () { speak(h.say); });
      hearRow.appendChild(b);
    });
    var card = el("div", { class: "card" },
      el("p", { class: "kicker", text: String(u.id) === "F" ? "期末" : "Unit " + u.id }),
      el("h2", { class: "lead", text: u.title }),
      el("p", { class: "rule-en", lang: "en", text: u.ruleEn }),
      el("p", { class: "rule-zh", text: u.ruleZh })
    );
    if (u.hear && u.hear.length) {
      card.appendChild(el("p", { class: "caption", text: "點單字聽一聽。 Tap a word." }));
      card.appendChild(hearRow);
    }
    var actions = el("div", { class: "stack" });
    actions.appendChild(btn("開始 Start", begin, "primary", "start"));
    actions.appendChild(btn("回首頁 Home", goHome, "ghost", "home"));
    card.appendChild(actions);
    app.appendChild(card);
  }

  function promptNode(q, reveal) {
    var prompt = el("p", { class: "prompt-en", lang: "en" });
    if (q.task === "fill") {
      var parts = q.promptEn.split("___");
      prompt.appendChild(document.createTextNode(parts[0]));
      var shown = reveal ? q.answer : "？";
      prompt.appendChild(el("span", { class: "blank" + (reveal ? " show" : ""), text: shown }));
      prompt.appendChild(document.createTextNode(parts[1] || ""));
    } else prompt.textContent = q.promptEn;
    return prompt;
  }

  function markedLine(marks, cls) {
    var line = el("p", { class: cls, lang: "en" });
    marks.forEach(function (m, i) {
      if (i) line.appendChild(document.createTextNode(" "));
      line.appendChild(el("span", { class: m.bad ? "mark-bad" : "mark-good", text: m.text }));
    });
    return line;
  }

  function longChoice(q) {
    var i;
    if (q.task === "unscramble" || q.task === "fix" || q.task === "ask") return true;
    for (i = 0; i < q.choices.length; i++) if (q.choices[i].length > 18) return true;
    return false;
  }

  function renderQuiz(app) {
    var u = UNITS[state.unitIndex];
    var round = quizQuestions();
    var q = round[state.qIndex];
    var finished = state.results.length > state.qIndex;
    var writeRetry = MODE === "write" && !finished && state.attempts === 1;
    var stars = el("ol", { class: "mini-stars" });
    round.forEach(function (_, i) {
      var mark = "☆";
      var cls = "";
      if (i < state.results.length) {
        if (state.results[i].ok) { mark = "⭐"; cls = "on"; }
        else if (state.results[i].retry) { mark = "🌟"; cls = "retry"; }
        else { mark = "💧"; cls = "miss"; }
      }
      stars.appendChild(el("li", { class: cls, text: mark }));
    });
    var pct = Math.round((state.results.length / round.length) * 100);
    var top = el("div", { class: "quiz-top" },
      el("p", { class: "unit-label", text: (state.practice ? "錯題練習 · " : (String(u.id) === "F" ? "期末 · " : "Unit " + u.id + " · ")) + u.title }),
      el("p", { class: "q-count", text: "第 " + (state.qIndex + 1) + " 題 / 共 " + round.length + " 題" }),
      el("div", { class: "bar", "aria-hidden": "true" }, el("span", { style: "width:" + pct + "%" })),
      stars
    );
    var layout = el("div", { class: "quiz-layout" });
    layout.appendChild(el("div", { class: "pic-frame" }, photoEl(q.photo, q.alt)));
    var copy = el("div", { class: "quiz-copy" });
    if (q.challenge) copy.appendChild(el("p", { class: "challenge-badge", text: "⭐ 挑戰題" }));
    copy.appendChild(promptNode(q, finished));
    copy.appendChild(el("p", { class: "prompt-zh", text: q.promptZh }));
    if (q.tiles) {
      var tiles = el("div", { class: "tiles" });
      q.tiles.forEach(function (tile) { tiles.appendChild(el("span", { class: "tile", lang: "en", text: tile })); });
      copy.appendChild(tiles);
    }
    if (q.wrong) copy.appendChild(el("p", { class: "wrong-box", lang: "en", text: "錯：" + q.wrong }));
    if (q.source) copy.appendChild(el("p", { class: "wrong-box", lang: "en", text: q.source }));
    if (MODE === "choice") {
      var kind = longChoice(q) ? "sentences" : "words";
      var choices = el("div", { class: "choices " + kind });
      var opts = shuffle(q.choices, state.seed * 1000 + state.unitIndex * 50 + state.qIndex + 7);
      opts.forEach(function (choice, i) {
        var cls = "choice";
        if (finished) {
          if (choice === q.answer) cls += " right";
          else if (choice === state.picked) cls += " wrong";
          else cls += " dim";
        }
        var tone = TONES[i % TONES.length];
        var button = el("button", { type: "button", class: cls, lang: "en", style: "--c:" + tone.c + ";--e:" + tone.e, "data-value": choice, text: choice });
        if (finished) button.disabled = true;
        button.addEventListener("click", function () { choose(choice); });
        choices.appendChild(button);
      });
      copy.appendChild(choices);
    } else if (!finished) {
      var box = el("div", { class: "write-box" });
      var input = el("textarea", {
        class: "write-input",
        lang: "en",
        rows: "2",
        placeholder: q.task === "fill" ? "寫出空格的字" : "寫出整句",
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
      input.addEventListener("focus", function () {
        setTimeout(function () { if (input.scrollIntoView) input.scrollIntoView({ block: "center" }); }, 280);
      });
      box.appendChild(input);
      var row = el("div", { class: "actions" });
      row.appendChild(btn(writeRetry ? "再試一次" : "送出", function () { submitWrite(); }, "primary", "submit"));
      row.appendChild(btn("💡 提示", function () {
        state.showHint = true;
        render();
      }, "ghost", "hint"));
      box.appendChild(row);
      if (state.showHint) {
        var letter = String(q.answer || "").replace(/^\s+/, "").charAt(0);
        box.appendChild(el("p", { class: "hint-pop", text: "第一個字母：" + letter }));
      }
      copy.appendChild(box);
    }
    layout.appendChild(copy);
    var card = el("div", { class: "card", "data-unit": String(u.id), "data-index": String(state.qIndex) });
    card.appendChild(layout);
    if (writeRetry) {
      var marks = diffMarks(state.draft, q.sentence);
      var retryBox = el("div", { class: "feedback bad", role: "status" });
      retryBox.appendChild(el("div", { class: "face" }, portrait("chiikawa", "sad")));
      var retryText = el("div");
      retryText.appendChild(el("p", { class: "cheer", text: "再試一次。看哪一個字不一樣。" }));
      retryText.appendChild(el("p", { class: "meaning", text: "你寫的：" }));
      retryText.appendChild(markedLine(marks.childMarks, "diff-line"));
      retryText.appendChild(el("p", { class: "meaning", text: "正解：" }));
      retryText.appendChild(markedLine(marks.answerMarks, "diff-line"));
      retryText.appendChild(el("p", { class: "spoken", lang: "en", text: q.sentence }));
      retryText.appendChild(el("p", { class: "hint-line", text: q.hint }));
      retryBox.appendChild(retryText);
      card.appendChild(retryBox);
    }
    if (finished) {
      var rec = state.results[state.qIndex];
      var ok = !!(rec && (rec.ok || rec.retry));
      var cheer = SOFT[(state.qIndex + state.seed) % SOFT.length];
      if (rec && rec.ok) cheer = (q.challenge ? CHALLENGE_CHEERS : CHEERS)[(state.qIndex + state.seed) % (q.challenge ? CHALLENGE_CHEERS.length : CHEERS.length)];
      else if (rec && rec.retry) cheer = q.challenge ? RETRY_CHALLENGE : RETRY_CHEER;
      var text = el("div");
      text.appendChild(el("p", { class: "cheer", text: cheer }));
      text.appendChild(el("p", { class: "spoken", lang: "en", text: q.sentence }));
      text.appendChild(el("p", { class: "meaning", text: q.meaning }));
      if (!(rec && rec.ok)) text.appendChild(el("p", { class: "hint-line", text: q.hint }));
      var last = state.qIndex + 1 >= round.length;
      var actions = el("div", { class: "actions" });
      actions.appendChild(btn(last ? (state.practice ? "看結果" : "完成") : "下一題 Next", next, "primary", "next"));
      actions.appendChild(btn("再聽一次 Listen", function () { speak(q.sentence); }, "ghost", "listen"));
      text.appendChild(actions);
      var mood = ok ? "excited" : "sad";
      var who = rec && rec.ok && q.challenge ? "chiikawa" : (ok ? "usagi" : "chiikawa");
      card.appendChild(el("div", { class: "feedback " + (ok ? "ok" : "bad") + (q.challenge && rec && rec.ok ? " challenge" : ""), role: "status" },
        el("div", { class: "face" }, portrait(who, mood)),
        text
      ));
    }
    var homeRow = el("div", { class: "stack" });
    if (state.practice) homeRow.appendChild(btn("先停下來", stopPractice, "ghost", "stop-practice"));
    homeRow.appendChild(btn("回首頁 Home", goHome, "ghost", "home"));
    app.appendChild(el("section", {}, top, card, homeRow));
  }

  function renderScore(app) {
    var u = UNITS[state.unitIndex];
    var correct = state.scores[u.id] ? state.scores[u.id].correct : correctCount(state.results);
    var total = u.questions.length;
    var level = starLevel(correct, total);
    var card = el("div", { class: "card" },
      el("div", { class: "score-face" }, portrait(level >= 2 ? "usagi" : "chiikawa", level === 0 ? "shy" : "excited")),
      starsBig(level),
      el("p", { class: "score-title", text: scoreMessage(correct, total) }),
      el("p", { class: "score-count", text: (String(u.id) === "F" ? "期末" : "Unit " + u.id) + " 答對 " + correct + " / " + total })
    );
    var mini = el("ol", { class: "mini-stars" });
    u.questions.forEach(function (_, i) {
      var rec = state.results[i];
      var mark = "💧";
      var cls = "miss";
      if (rec && rec.ok) { mark = "⭐"; cls = "on"; }
      else if (rec && rec.retry) { mark = "🌟"; cls = "retry"; }
      mini.appendChild(el("li", { class: cls, text: mark }));
    });
    card.appendChild(mini);
    if (!(state.mistakeItems && state.mistakeItems.length)) card.appendChild(el("p", { class: "sublead", text: "這單元沒有錯題，你好棒！" }));
    var actions = el("div", { class: "actions" });
    if (state.mistakeItems && state.mistakeItems.length) actions.appendChild(btn("錯題整理", function () { state.screen = "mistakes"; render(); }, "primary", "mistakes"));
    actions.appendChild(btn("再玩一次 Retry", retryUnit, "primary", "retry"));
    if (state.mode === "all") {
      var last = state.unitIndex + 1 >= UNITS.length;
      actions.appendChild(btn(last ? "看總成績" : "下一單元 Next", goNextUnit, "sun", "continue"));
    }
    actions.appendChild(btn("回首頁 Home", goHome, "ghost", "home"));
    card.appendChild(actions);
    app.appendChild(card);
  }

  function renderFinal(app) {
    var correct = 0;
    var total = 0;
    var list = el("div");
    UNITS.forEach(function (u) {
      var rec = state.scores[u.id] || { correct: 0, total: u.questions.length };
      correct += rec.correct;
      total += rec.total;
      var level = starLevel(rec.correct, rec.total);
      var stars = "";
      var i;
      for (i = 0; i < 3; i++) stars += i < level ? "★" : "☆";
      list.appendChild(el("div", { class: "unit-score" },
        el("span", { class: "name", text: (String(u.id) === "F" ? "期末 " : "Unit " + u.id + " ") + u.title }),
        el("span", { class: "frac", text: rec.correct + "/" + rec.total }),
        el("span", { class: "stars", text: stars })
      ));
    });
    var actions = el("div", { class: "actions" });
    actions.appendChild(btn("再玩全部 Retry all", startAll, "primary", "all"));
    actions.appendChild(btn("回首頁 Home", goHome, "ghost", "home"));
    app.appendChild(el("div", { class: "card" },
      el("div", { class: "score-face" }, portrait("usagi", "excited")),
      starsBig(starLevel(correct, total)),
      el("p", { class: "score-title", text: scoreMessage(correct, total) }),
      el("p", { class: "score-count", text: "全部答對 " + correct + " / " + total }),
      list,
      actions
    ));
  }

  function render() {
    var app = document.getElementById("app");
    if (!app) return;
    app.setAttribute("data-screen", state.screen);
    app.setAttribute("data-mode", MODE);
    app.replaceChildren();
    if (PAGE === "gate") renderGate(app);
    else if (state.screen === "home") renderHome(app);
    else if (state.screen === "rule") renderRule(app);
    else if (state.screen === "quiz") renderQuiz(app);
    else if (state.screen === "score") renderScore(app);
    else if (state.screen === "mistakes") renderMistakes(app);
    else if (state.screen === "book") renderBook(app);
    else if (state.screen === "cleared") renderCleared(app);
    else renderFinal(app);
    if (state.screen === "quiz" && (state.picked || state.attempts)) {
      var fb = app.querySelector(".feedback");
      if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: "nearest" });
      var field = app.querySelector(".write-input");
      if (field) field.focus();
    } else if (typeof window !== "undefined" && window.scrollTo) window.scrollTo(0, 0);
  }

  root.__u916 = {
    units: UNITS,
    validate: function () { return validate(UNITS); },
    lines: allLines,
    normalize: normalize,
    sameAnswer: sameAnswer,
    diffMarks: diffMarks
  };

  function boot() {
    if (typeof document === "undefined") return;
    function start() {
      var brand = document.getElementById("brand");
      if (brand) brand.addEventListener("click", function () {
        if (PAGE === "gate") return;
        goHome();
      });
      if (PAGE !== "gate" && typeof location !== "undefined" && String(location.search || "").indexOf("book=open") >= 0) state.screen = "book";
      render();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  }
  boot();
})();

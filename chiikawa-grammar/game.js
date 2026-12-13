/* 吉伊卡哇英文文法大冒險
   Original chibi drawings (not official art).
   Narration: en-US-JennyNeural mp3, speechSynthesis fallback.
*/
(function () {
  "use strict";

  var FONT = "PingFang TC, Hiragino Maru Gothic ProN, Noto Sans TC, Microsoft JhengHei, WenQuanYi Micro Hei, Droid Sans Fallback, sans-serif";
  var FEET_NEAR = 184;
  var FEET_FAR = 150;
  var TONES = [
    { c: "#ffd0e4", e: "#e7a0bf" },
    { c: "#cfe8ff", e: "#8ebbe8" },
    { c: "#fff0b8", e: "#e6cf78" },
    { c: "#c8f3dc", e: "#8ed4ae" },
    { c: "#e6d9ff", e: "#c0b0e6" }
  ];
  var UNIT_TONES = ["#ffd0e4", "#cfe8ff", "#fff0b8", "#c8f3dc", "#e6d9ff", "#ffd9c8", "#d7f4ff", "#ffe0ef"];
  var UNIT_EDGES = ["#e7a0bf", "#8ebbe8", "#e6cf78", "#8ed4ae", "#c0b0e6", "#e7b39a", "#9fd4ea", "#e7b0c8"];
  var CHEERS = ["Yaha! 答對了！", "Ura! 好厲害！", "Yaha! 你真棒！", "Ura! 太好了！"];
  var CHALLENGE_CHEERS = ["Yaha! 挑戰成功！", "Ura! 挑戰題也好厲害！", "Yaha! Chiikawa 為你加油！"];
  var SOFT = ["沒關係，再看一次。", "差一點點，看答案喔。", "沒關係，下一題加油。"];
  var WHOS = { chiikawa: 1, hachiware: 1, usagi: 1, momonga: 1, kurimanju: 1, rakko: 1 };
  var PROPS = { apple: 1, yapple: 1, orange: 1, egg: 1, umbrella: 1, book: 1, cake: 1, icecream: 1, fish: 1, box: 1, candy: 1, star: 1, mouse: 1, cat: 1, flower: 1, ball: 1, block: 1, toys: 1, hat: 1, pencil: 1, desk: 1, eraser: 1, ant: 1, insect: 1, elephant: 1, dog: 1, igloo: 1, school: 1, park: 1, tree: 1, octopus: 1, peach: 1, watch: 1, bus: 1, brush: 1, dish: 1, fox: 1, boy: 1, girl: 1, teacher: 1, doctor: 1, queen: 1, king: 1, cook: 1, dancer: 1, singer: 1, firefighter: 1, prince: 1, princess: 1, baker: 1, farmer: 1, dentist: 1, vet: 1, reporter: 1, artist: 1, nurse: 1, clown: 1, robot: 1, owl: 1, lamp: 1, cup: 1, bench: 1, bear: 1, rabbit: 1, tiger: 1, bird: 1, hamster: 1, panda: 1, gorilla: 1, melon: 1, kite: 1, cloud: 1, crayon: 1, shoe: 1, lemon: 1, airplane: 1, paintbrush: 1, boot: 1, balloon: 1, house: 1, car: 1, hospital: 1, police: 1, pilot: 1, student: 1, sock: 1, ufo: 1, frog: 1, lion: 1, chair: 1, monkey: 1, coach: 1 };
  var MOODS = { happy: 1, sad: 1, excited: 1, shy: 1, ask: 1, run: 1 };
  var BGS = { meadow: 1, sea: 1, dusk: 1 };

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

  function starPoints(cx, cy, outer, inner) {
    var pts = [];
    var i;
    for (i = 0; i < 10; i++) {
      var ang = -Math.PI / 2 + (i * Math.PI) / 5;
      var r = i % 2 === 0 ? outer : inner;
      pts.push(round(cx + Math.cos(ang) * r) + "," + round(cy + Math.sin(ang) * r));
    }
    return pts.join(" ");
  }

  function appleShape(color, stroke) {
    var g = S("g");
    g.appendChild(S("circle", { cx: "0", cy: "-22", r: "22", fill: color, stroke: stroke, "stroke-width": "3" }));
    g.appendChild(S("path", { d: "M0 -44 Q2 -58 -2 -50", fill: "none", stroke: "#8d5e3c", "stroke-width": "3", "stroke-linecap": "round" }));
    g.appendChild(S("ellipse", { cx: "10", cy: "-50", rx: "8", ry: "4", fill: "#7dce82", transform: "rotate(28 10 -50)" }));
    return g;
  }

  function addShape(g, tag, attrs) { g.appendChild(S(tag, attrs)); }

  function personIcon(shirt, hair, extra) {
    var g = S("g");
    addShape(g, "circle", { cx: "0", cy: "-58", r: "14", fill: "#f6c6b0", stroke: "#e4b09a", "stroke-width": "2" });
    if (hair === "long") {
      addShape(g, "path", { d: "M-12 -62 Q-20 -40 -8 -34", fill: "#5c4638" });
      addShape(g, "path", { d: "M12 -62 Q20 -40 8 -34", fill: "#5c4638" });
      addShape(g, "path", { d: "M-12 -66 Q0 -80 12 -66", fill: "#5c4638" });
    } else {
      addShape(g, "path", { d: "M-13 -64 Q0 -80 13 -64 Q8 -70 0 -68 Q-8 -70 -13 -64", fill: "#5c4638" });
    }
    addShape(g, "ellipse", { cx: "0", cy: "-30", rx: "16", ry: "16", fill: shirt, stroke: "#5c4638", "stroke-width": "2" });
    addShape(g, "ellipse", { cx: "-10", cy: "-8", rx: "7", ry: "5", fill: shirt, stroke: "#5c4638", "stroke-width": "2" });
    addShape(g, "ellipse", { cx: "10", cy: "-8", rx: "7", ry: "5", fill: shirt, stroke: "#5c4638", "stroke-width": "2" });
    addShape(g, "circle", { cx: "-5", cy: "-60", r: "1.7", fill: "#5c4638" });
    addShape(g, "circle", { cx: "5", cy: "-60", r: "1.7", fill: "#5c4638" });
    addShape(g, "path", { d: "M-4 -54 Q0 -50 4 -54", fill: "none", stroke: "#5c4638", "stroke-width": "1.6", "stroke-linecap": "round" });
    if (extra === "crown") addShape(g, "path", { d: "M-12 -70 L-8 -84 L0 -72 L8 -84 L12 -70 Z", fill: "#ffe08a", stroke: "#e6c15a", "stroke-width": "1.5", "stroke-linejoin": "round" });
    if (extra === "chef") addShape(g, "ellipse", { cx: "0", cy: "-76", rx: "12", ry: "8", fill: "#fff", stroke: "#ead9bf", "stroke-width": "2" });
    if (extra === "cross") {
      addShape(g, "rect", { x: "-2", y: "-40", width: "4", height: "14", rx: "1", fill: "#ef5b4c" });
      addShape(g, "rect", { x: "-6", y: "-36", width: "12", height: "4", rx: "1", fill: "#ef5b4c" });
    }
    if (extra === "book") addShape(g, "rect", { x: "8", y: "-36", width: "14", height: "10", rx: "2", fill: "#7eb6ff", stroke: "#4c9be8", "stroke-width": "1.5" });
    if (extra === "note") addShape(g, "text", { x: "14", y: "-48", "font-size": "16", fill: "#e56b93" });
    if (extra === "helmet") addShape(g, "path", { d: "M-14 -66 Q0 -86 14 -66", fill: "#ef5b4c", stroke: "#c4473a", "stroke-width": "2" });
    if (extra === "straw") addShape(g, "ellipse", { cx: "0", cy: "-70", rx: "16", ry: "5", fill: "#e6c15a" });
    if (extra === "nose") addShape(g, "circle", { cx: "0", cy: "-56", r: "3.2", fill: "#ef5b4c" });
    if (extra === "bow") addShape(g, "circle", { cx: "12", cy: "-70", r: "4", fill: "#ff8fab" });
    if (extra === "cap") addShape(g, "path", { d: "M-14 -68 Q0 -84 14 -68 L16 -64 H-16 Z", fill: "#3d5a80", stroke: "#2a4060", "stroke-width": "1.5" });
    if (extra === "note") g.lastChild.textContent = "♪";
    return g;
  }

  function petIcon(color, ears) {
    var g = S("g");
    if (ears === "long") {
      addShape(g, "ellipse", { cx: "-8", cy: "-48", rx: "5", ry: "16", fill: color, stroke: "#5c4638", "stroke-width": "2" });
      addShape(g, "ellipse", { cx: "8", cy: "-48", rx: "5", ry: "16", fill: color, stroke: "#5c4638", "stroke-width": "2" });
    }
    addShape(g, "ellipse", { cx: "0", cy: "-24", rx: "20", ry: "16", fill: color, stroke: "#5c4638", "stroke-width": "2" });
    addShape(g, "ellipse", { cx: "-8", cy: "-6", rx: "6", ry: "4", fill: color, stroke: "#5c4638", "stroke-width": "2" });
    addShape(g, "ellipse", { cx: "8", cy: "-6", rx: "6", ry: "4", fill: color, stroke: "#5c4638", "stroke-width": "2" });
    if (ears === "round" || ears === "point" || ears === "floppy") {
      var ey = ears === "floppy" ? "-30" : "-40";
      addShape(g, "ellipse", { cx: "-14", cy: ey, rx: ears === "point" ? "5" : "7", ry: ears === "point" ? "8" : "6", fill: color, stroke: "#5c4638", "stroke-width": "2" });
      addShape(g, "ellipse", { cx: "14", cy: ey, rx: ears === "point" ? "5" : "7", ry: ears === "point" ? "8" : "6", fill: color, stroke: "#5c4638", "stroke-width": "2" });
    }
    addShape(g, "circle", { cx: "-7", cy: "-26", r: "2", fill: "#5c4638" });
    addShape(g, "circle", { cx: "7", cy: "-26", r: "2", fill: "#5c4638" });
    addShape(g, "path", { d: "M-4 -20 Q0 -16 4 -20", fill: "none", stroke: "#5c4638", "stroke-width": "1.6", "stroke-linecap": "round" });
    if (ears === "stripe") {
      addShape(g, "path", { d: "M-8 -34 V-16 M0 -36 V-14 M8 -34 V-16", stroke: "#5c4638", "stroke-width": "2", fill: "none" });
    }
    return g;
  }

  function icon(id) {
    var jobs = {
      boy: ["#7eb6ff", "short", ""], girl: ["#ff8fab", "long", "bow"], teacher: ["#7eb6ff", "short", "book"],
      doctor: ["#ffffff", "short", "cross"], queen: ["#c9a6ff", "long", "crown"], king: ["#7eb6ff", "short", "crown"],
      cook: ["#fff", "short", "chef"], dancer: ["#ffb7d5", "long", ""], singer: ["#c9a6ff", "short", "note"],
      firefighter: ["#ef5b4c", "short", "helmet"], prince: ["#7eb6ff", "short", "crown"], princess: ["#ffb7d5", "long", "crown"],
      baker: ["#fff6de", "short", "chef"], farmer: ["#c8f3dc", "short", "straw"], dentist: ["#fff", "short", "cross"],
      vet: ["#d7f4ff", "short", "cross"], reporter: ["#7eb6ff", "short", "note"], artist: ["#e6d9ff", "long", "note"],
      nurse: ["#fff", "long", "cross"], clown: ["#fff", "short", "nose"],
      police: ["#3d5a80", "short", "cap"], pilot: ["#7eb6ff", "short", "cap"], student: ["#ffe08a", "short", "book"]
    };
    if (jobs[id]) return personIcon(jobs[id][0], jobs[id][1], jobs[id][2]);
    var pets = { dog: ["#c68642", "floppy"], fox: ["#e07d18", "point"], bear: ["#8d5e3c", "round"], rabbit: ["#fff", "long"], hamster: ["#e8c07a", "round"], panda: ["#fff", "round"] };
    if (pets[id]) return petIcon(pets[id][0], pets[id][1]);
    if (id === "tiger") {
      var tg = petIcon("#e07d18", "round");
      addShape(tg, "path", { d: "M-10 -30 V-18 M0 -32 V-16 M10 -30 V-18", stroke: "#5c4638", "stroke-width": "2", fill: "none" });
      return tg;
    }
    var g = S("g");
    if (id === "hat") {
      addShape(g, "ellipse", { cx: "0", cy: "-10", rx: "22", ry: "6", fill: "#7eb6ff", stroke: "#4c9be8", "stroke-width": "2" });
      addShape(g, "path", { d: "M-12 -12 L-8 -36 L8 -36 L12 -12 Z", fill: "#7eb6ff", stroke: "#4c9be8", "stroke-width": "2" });
      return g;
    }
    if (id === "pencil") {
      addShape(g, "rect", { x: "-4", y: "-40", width: "8", height: "28", fill: "#ffe14a", stroke: "#e6c15a", "stroke-width": "2" });
      addShape(g, "path", { d: "M-4 -12 L0 0 L4 -12 Z", fill: "#f6c6b0" });
      addShape(g, "rect", { x: "-4", y: "-46", width: "8", height: "6", fill: "#ff8fab" });
      return g;
    }
    if (id === "desk") {
      addShape(g, "rect", { x: "-24", y: "-18", width: "48", height: "8", rx: "2", fill: "#c68642" });
      addShape(g, "rect", { x: "-20", y: "-10", width: "4", height: "10", fill: "#a86d32" });
      addShape(g, "rect", { x: "16", y: "-10", width: "4", height: "10", fill: "#a86d32" });
      return g;
    }
    if (id === "eraser") {
      addShape(g, "rect", { x: "-16", y: "-18", width: "32", height: "16", rx: "4", fill: "#ff8fab", stroke: "#e56b93", "stroke-width": "2" });
      return g;
    }
    if (id === "ant" || id === "insect") {
      addShape(g, "circle", { cx: "0", cy: "-28", r: "7", fill: "#5c4638" });
      addShape(g, "ellipse", { cx: "0", cy: "-14", rx: "8", ry: "10", fill: "#5c4638" });
      addShape(g, "path", { d: "M-4 -34 Q-10 -44 -2 -36 M4 -34 Q10 -44 2 -36", fill: "none", stroke: "#5c4638", "stroke-width": "2" });
      if (id === "insect") {
        addShape(g, "ellipse", { cx: "-14", cy: "-20", rx: "10", ry: "6", fill: "#d7f4ff", stroke: "#8aa4b5", "stroke-width": "2" });
        addShape(g, "ellipse", { cx: "14", cy: "-20", rx: "10", ry: "6", fill: "#d7f4ff", stroke: "#8aa4b5", "stroke-width": "2" });
      }
      return g;
    }
    if (id === "elephant") {
      addShape(g, "ellipse", { cx: "0", cy: "-28", rx: "22", ry: "16", fill: "#b7c9d6", stroke: "#8aa4b5", "stroke-width": "2" });
      addShape(g, "ellipse", { cx: "-16", cy: "-30", rx: "8", ry: "10", fill: "#b7c9d6", stroke: "#8aa4b5", "stroke-width": "2" });
      addShape(g, "path", { d: "M8 -24 Q16 -8 8 -4", fill: "none", stroke: "#8aa4b5", "stroke-width": "4", "stroke-linecap": "round" });
      addShape(g, "circle", { cx: "-4", cy: "-30", r: "2", fill: "#5c4638" });
      return g;
    }
    if (id === "igloo") {
      addShape(g, "path", { d: "M-26 -4 Q0 -48 26 -4 Z", fill: "#fff", stroke: "#d5e2ea", "stroke-width": "3" });
      addShape(g, "path", { d: "M-8 -4 Q0 -16 8 -4 Z", fill: "#d7f4ff" });
      return g;
    }
    if (id === "school" || id === "hospital" || id === "house") {
      addShape(g, "polygon", { points: "-24,-20 0,-40 24,-20", fill: id === "hospital" ? "#fff" : "#ef5b4c" });
      addShape(g, "rect", { x: "-20", y: "-20", width: "40", height: "20", fill: id === "hospital" ? "#fff" : "#fff6de", stroke: "#e4c98a", "stroke-width": "2" });
      if (id === "hospital") {
        addShape(g, "rect", { x: "-2", y: "-16", width: "4", height: "12", fill: "#ef5b4c" });
        addShape(g, "rect", { x: "-6", y: "-12", width: "12", height: "4", fill: "#ef5b4c" });
      } else addShape(g, "rect", { x: "-5", y: "-12", width: "10", height: "12", fill: "#c68642" });
      return g;
    }
    if (id === "park" || id === "tree") {
      addShape(g, "rect", { x: "-3", y: "-16", width: "6", height: "16", fill: "#a86d32" });
      addShape(g, "circle", { cx: "0", cy: "-28", r: "14", fill: "#7dce82" });
      if (id === "park") addShape(g, "rect", { x: "10", y: "-8", width: "16", height: "4", fill: "#c68642" });
      return g;
    }
    if (id === "octopus") {
      addShape(g, "circle", { cx: "0", cy: "-28", r: "14", fill: "#c9a6ff", stroke: "#8a6ad8", "stroke-width": "2" });
      addShape(g, "path", { d: "M-12 -18 Q-18 0 -8 -2 M-4 -16 Q-6 0 0 -2 M4 -16 Q8 0 6 -2 M12 -18 Q18 0 8 -2", fill: "none", stroke: "#8a6ad8", "stroke-width": "3", "stroke-linecap": "round" });
      addShape(g, "circle", { cx: "-5", cy: "-30", r: "2", fill: "#5c4638" });
      addShape(g, "circle", { cx: "5", cy: "-30", r: "2", fill: "#5c4638" });
      return g;
    }
    if (id === "peach" || id === "lemon" || id === "melon") {
      var col = id === "lemon" ? "#ffe14a" : id === "melon" ? "#8fd4a4" : "#ffb7a8";
      addShape(g, "circle", { cx: "0", cy: "-16", r: "14", fill: col, stroke: "#e6c15a", "stroke-width": "2" });
      addShape(g, "ellipse", { cx: "6", cy: "-28", rx: "6", ry: "3", fill: "#7dce82" });
      return g;
    }
    if (id === "watch") {
      addShape(g, "rect", { x: "-6", y: "-36", width: "12", height: "10", rx: "2", fill: "#5c4638" });
      addShape(g, "circle", { cx: "0", cy: "-16", r: "12", fill: "#fff", stroke: "#5c4638", "stroke-width": "3" });
      addShape(g, "rect", { x: "-6", y: "-6", width: "12", height: "6", rx: "2", fill: "#5c4638" });
      addShape(g, "path", { d: "M0 -16 V-22 M0 -16 H5", stroke: "#5c4638", "stroke-width": "2" });
      return g;
    }
    if (id === "bus" || id === "car" || id === "coach") {
      addShape(g, "rect", { x: "-22", y: "-24", width: "44", height: "18", rx: "4", fill: id === "car" ? "#7eb6ff" : "#ffe14a", stroke: "#5c4638", "stroke-width": "2" });
      addShape(g, "circle", { cx: "-12", cy: "-4", r: "4", fill: "#5c4638" });
      addShape(g, "circle", { cx: "12", cy: "-4", r: "4", fill: "#5c4638" });
      return g;
    }
    if (id === "brush" || id === "paintbrush") {
      addShape(g, "rect", { x: "-3", y: "-34", width: "6", height: "24", fill: "#c68642" });
      addShape(g, "rect", { x: "-7", y: "-42", width: "14", height: "10", rx: "2", fill: id === "brush" ? "#7eb6ff" : "#ef5b4c" });
      return g;
    }
    if (id === "dish") {
      addShape(g, "ellipse", { cx: "0", cy: "-12", rx: "18", ry: "8", fill: "#fff", stroke: "#8aa4b5", "stroke-width": "3" });
      addShape(g, "ellipse", { cx: "0", cy: "-14", rx: "10", ry: "4", fill: "#d7f4ff" });
      return g;
    }
    if (id === "bird") {
      addShape(g, "ellipse", { cx: "2", cy: "-18", rx: "16", ry: "12", fill: "#7eb6ff", stroke: "#4c9be8", "stroke-width": "2" });
      addShape(g, "circle", { cx: "12", cy: "-24", r: "7", fill: "#7eb6ff", stroke: "#4c9be8", "stroke-width": "2" });
      addShape(g, "path", { d: "M16 -24 L24 -22 L16 -18 Z", fill: "#e07d18" });
      addShape(g, "path", { d: "M-2 -16 Q-16 -28 -8 -10", fill: "#4c9be8" });
      addShape(g, "circle", { cx: "14", cy: "-26", r: "1.4", fill: "#5c4638" });
      return g;
    }
    if (id === "robot") {
      addShape(g, "rect", { x: "-14", y: "-50", width: "28", height: "22", rx: "4", fill: "#d5e2ea", stroke: "#8aa4b5", "stroke-width": "2" });
      addShape(g, "rect", { x: "-12", y: "-24", width: "24", height: "16", rx: "3", fill: "#b7c9d6", stroke: "#8aa4b5", "stroke-width": "2" });
      addShape(g, "circle", { cx: "-6", cy: "-40", r: "2", fill: "#5c4638" });
      addShape(g, "circle", { cx: "6", cy: "-40", r: "2", fill: "#5c4638" });
      addShape(g, "rect", { x: "-1", y: "-58", width: "2", height: "8", fill: "#8aa4b5" });
      return g;
    }
    if (id === "owl") {
      addShape(g, "ellipse", { cx: "0", cy: "-22", rx: "16", ry: "18", fill: "#c68642", stroke: "#a86d32", "stroke-width": "2" });
      addShape(g, "circle", { cx: "-6", cy: "-24", r: "5", fill: "#fff" });
      addShape(g, "circle", { cx: "6", cy: "-24", r: "5", fill: "#fff" });
      addShape(g, "circle", { cx: "-6", cy: "-24", r: "2", fill: "#5c4638" });
      addShape(g, "circle", { cx: "6", cy: "-24", r: "2", fill: "#5c4638" });
      addShape(g, "path", { d: "M-3 -18 L0 -14 L3 -18 Z", fill: "#e07d18" });
      return g;
    }
    if (id === "lamp") {
      addShape(g, "path", { d: "M-14 -18 L-8 -36 L8 -36 L14 -18 Z", fill: "#ffe08a", stroke: "#e6c15a", "stroke-width": "2" });
      addShape(g, "rect", { x: "-6", y: "-10", width: "12", height: "10", fill: "#c68642" });
      return g;
    }
    if (id === "cup") {
      addShape(g, "path", { d: "M-12 -28 L-8 -4 L8 -4 L12 -28 Z", fill: "#7eb6ff", stroke: "#4c9be8", "stroke-width": "2" });
      addShape(g, "path", { d: "M12 -22 Q20 -16 12 -10", fill: "none", stroke: "#4c9be8", "stroke-width": "2" });
      return g;
    }
    if (id === "bench") {
      addShape(g, "rect", { x: "-20", y: "-14", width: "40", height: "6", rx: "2", fill: "#c68642" });
      addShape(g, "rect", { x: "-16", y: "-8", width: "4", height: "8", fill: "#a86d32" });
      addShape(g, "rect", { x: "12", y: "-8", width: "4", height: "8", fill: "#a86d32" });
      return g;
    }
    if (id === "gorilla") return petIcon("#6e645c", "round");
    if (id === "kite") {
      addShape(g, "polygon", { points: "0,-40 16,-20 0,0 -16,-20", fill: "#ff8fab", stroke: "#e56b93", "stroke-width": "2" });
      addShape(g, "path", { d: "M0 0 Q6 8 0 14", fill: "none", stroke: "#e56b93", "stroke-width": "2" });
      return g;
    }
    if (id === "cloud") {
      addShape(g, "ellipse", { cx: "0", cy: "-16", rx: "16", ry: "10", fill: "#fff", stroke: "#d5e2ea", "stroke-width": "2" });
      addShape(g, "ellipse", { cx: "-10", cy: "-12", rx: "8", ry: "6", fill: "#fff" });
      addShape(g, "ellipse", { cx: "10", cy: "-12", rx: "8", ry: "6", fill: "#fff" });
      return g;
    }
    if (id === "crayon") {
      addShape(g, "rect", { x: "-5", y: "-36", width: "10", height: "28", rx: "2", fill: "#ef5b4c" });
      addShape(g, "path", { d: "M-5 -8 L0 0 L5 -8 Z", fill: "#f6c6b0" });
      return g;
    }
    if (id === "shoe" || id === "boot") {
      var h = id === "boot" ? 24 : 12;
      addShape(g, "path", { d: "M-14 " + (-h) + " L-14 -6 L16 -6 L16 -2 L-18 -2 L-18 " + (-h) + " Z", fill: "#7eb6ff", stroke: "#4c9be8", "stroke-width": "2" });
      return g;
    }
    if (id === "airplane") {
      addShape(g, "path", { d: "M-20 -16 H14 L22 -10 L14 -10 H-20 Z", fill: "#d5e2ea", stroke: "#8aa4b5", "stroke-width": "2" });
      addShape(g, "path", { d: "M-4 -16 L-14 -28 L2 -16", fill: "#b7c9d6" });
      return g;
    }
    if (id === "balloon") {
      addShape(g, "ellipse", { cx: "0", cy: "-28", rx: "12", ry: "16", fill: "#ff8fab", stroke: "#e56b93", "stroke-width": "2" });
      addShape(g, "path", { d: "M0 -12 Q4 0 0 0", fill: "none", stroke: "#e56b93", "stroke-width": "2" });
      return g;
    }
    if (id === "sock") {
      addShape(g, "path", { d: "M-8 -36 H6 V-10 L16 -2 V6 H-8 Z", fill: "#ff8fab", stroke: "#e56b93", "stroke-width": "2", "stroke-linejoin": "round" });
      return g;
    }
    if (id === "ufo") {
      addShape(g, "ellipse", { cx: "0", cy: "-16", rx: "22", ry: "8", fill: "#b7c9d6", stroke: "#8aa4b5", "stroke-width": "2" });
      addShape(g, "ellipse", { cx: "0", cy: "-24", rx: "10", ry: "8", fill: "#d7f4ff", stroke: "#8aa4b5", "stroke-width": "2" });
      addShape(g, "circle", { cx: "-8", cy: "-16", r: "2", fill: "#ffe08a" });
      addShape(g, "circle", { cx: "0", cy: "-16", r: "2", fill: "#ffe08a" });
      addShape(g, "circle", { cx: "8", cy: "-16", r: "2", fill: "#ffe08a" });
      return g;
    }
    if (id === "frog") {
      addShape(g, "ellipse", { cx: "0", cy: "-16", rx: "18", ry: "12", fill: "#8fd4a4", stroke: "#5aaa72", "stroke-width": "2" });
      addShape(g, "circle", { cx: "-8", cy: "-26", r: "6", fill: "#8fd4a4", stroke: "#5aaa72", "stroke-width": "2" });
      addShape(g, "circle", { cx: "8", cy: "-26", r: "6", fill: "#8fd4a4", stroke: "#5aaa72", "stroke-width": "2" });
      addShape(g, "circle", { cx: "-8", cy: "-26", r: "2", fill: "#5c4638" });
      addShape(g, "circle", { cx: "8", cy: "-26", r: "2", fill: "#5c4638" });
      return g;
    }
    if (id === "lion") {
      addShape(g, "circle", { cx: "0", cy: "-22", r: "20", fill: "#e6c15a", stroke: "#c68642", "stroke-width": "2" });
      addShape(g, "circle", { cx: "0", cy: "-22", r: "12", fill: "#e07d18" });
      addShape(g, "circle", { cx: "-4", cy: "-24", r: "1.6", fill: "#5c4638" });
      addShape(g, "circle", { cx: "4", cy: "-24", r: "1.6", fill: "#5c4638" });
      return g;
    }
    if (id === "chair") {
      addShape(g, "rect", { x: "-14", y: "-16", width: "28", height: "6", rx: "2", fill: "#c68642" });
      addShape(g, "rect", { x: "-14", y: "-34", width: "6", height: "22", rx: "2", fill: "#e0a15a" });
      addShape(g, "rect", { x: "-12", y: "-10", width: "4", height: "10", fill: "#a86d32" });
      addShape(g, "rect", { x: "8", y: "-10", width: "4", height: "10", fill: "#a86d32" });
      return g;
    }
    if (id === "monkey") {
      addShape(g, "circle", { cx: "0", cy: "-28", r: "14", fill: "#c68642", stroke: "#a86d32", "stroke-width": "2" });
      addShape(g, "circle", { cx: "-16", cy: "-30", r: "6", fill: "#c68642", stroke: "#a86d32", "stroke-width": "2" });
      addShape(g, "circle", { cx: "16", cy: "-30", r: "6", fill: "#c68642", stroke: "#a86d32", "stroke-width": "2" });
      addShape(g, "ellipse", { cx: "0", cy: "-24", rx: "8", ry: "6", fill: "#f6c6b0" });
      addShape(g, "circle", { cx: "-4", cy: "-30", r: "1.6", fill: "#5c4638" });
      addShape(g, "circle", { cx: "4", cy: "-30", r: "1.6", fill: "#5c4638" });
      return g;
    }
    if (id === "car") return null;
    return null;
  }

  function propShape(id) {
    var drawn = icon(id);
    if (drawn) return drawn;
    var g = S("g");
    if (id === "apple") return appleShape("#ef5b4c", "#d64545");
    if (id === "yapple") return appleShape("#ffe14a", "#e6c34a");
    if (id === "orange") {
      g.appendChild(S("circle", { cx: "0", cy: "-22", r: "22", fill: "#ff9a2e", stroke: "#e07d18", "stroke-width": "3" }));
      g.appendChild(S("circle", { cx: "0", cy: "-42", r: "4.5", fill: "#6db86a" }));
      g.appendChild(S("circle", { cx: "-8", cy: "-24", r: "2", fill: "#ffd19a" }));
      g.appendChild(S("circle", { cx: "6", cy: "-16", r: "2", fill: "#ffd19a" }));
      g.appendChild(S("circle", { cx: "3", cy: "-30", r: "2", fill: "#ffd19a" }));
      return g;
    }
    if (id === "egg") {
      g.appendChild(S("ellipse", { cx: "0", cy: "-22", rx: "16", ry: "22", fill: "#fffefb", stroke: "#f0dcc4", "stroke-width": "3" }));
      g.appendChild(S("ellipse", { cx: "0", cy: "-12", rx: "13", ry: "9", fill: "#fff4e2" }));
      return g;
    }
    if (id === "umbrella") {
      g.appendChild(S("path", { d: "M-30 -36 Q0 -72 30 -36 Z", fill: "#ff8fab", stroke: "#e56b93", "stroke-width": "3", "stroke-linejoin": "round" }));
      g.appendChild(S("path", { d: "M0 -36 V-2", stroke: "#8d5e3c", "stroke-width": "3", "stroke-linecap": "round" }));
      g.appendChild(S("path", { d: "M0 -2 Q-12 -2 -10 -12", fill: "none", stroke: "#8d5e3c", "stroke-width": "3", "stroke-linecap": "round" }));
      return g;
    }
    if (id === "book") {
      g.appendChild(S("rect", { x: "-22", y: "-40", width: "44", height: "38", rx: "4", fill: "#7eb6ff", stroke: "#4c9be8", "stroke-width": "3" }));
      g.appendChild(S("path", { d: "M0 -40 V-2", stroke: "#fff", "stroke-width": "3" }));
      return g;
    }
    if (id === "cake") {
      g.appendChild(S("rect", { x: "-24", y: "-28", width: "48", height: "28", rx: "6", fill: "#f0b56a" }));
      g.appendChild(S("rect", { x: "-24", y: "-40", width: "48", height: "16", rx: "8", fill: "#ffb7d0" }));
      g.appendChild(S("circle", { cx: "0", cy: "-44", r: "6", fill: "#ef5b4c" }));
      g.appendChild(S("circle", { cx: "-2", cy: "-46", r: "2", fill: "#fff", opacity: "0.8" }));
      return g;
    }
    if (id === "icecream") {
      g.appendChild(S("path", { d: "M-14 -22 L0 0 L14 -22 Z", fill: "#e8c07a", stroke: "#c68642", "stroke-width": "2", "stroke-linejoin": "round" }));
      g.appendChild(S("circle", { cx: "0", cy: "-34", r: "16", fill: "#ff8fab", stroke: "#e56b93", "stroke-width": "3" }));
      g.appendChild(S("circle", { cx: "-5", cy: "-40", r: "3", fill: "#fff", opacity: "0.8" }));
      return g;
    }
    if (id === "fish") {
      g.appendChild(S("ellipse", { cx: "-2", cy: "-16", rx: "20", ry: "12", fill: "#5ec4e0", stroke: "#3aa8c8", "stroke-width": "3" }));
      g.appendChild(S("path", { d: "M14 -26 L30 -16 L14 -6 Z", fill: "#3aa8c8" }));
      g.appendChild(S("circle", { cx: "-12", cy: "-18", r: "2.2", fill: "#5c4638" }));
      g.appendChild(S("circle", { cx: "-11", cy: "-19", r: "0.8", fill: "#fff" }));
      return g;
    }
    if (id === "box") {
      g.appendChild(S("rect", { x: "-22", y: "-36", width: "44", height: "36", rx: "4", fill: "#e0a15a", stroke: "#c68642", "stroke-width": "3" }));
      g.appendChild(S("path", { d: "M-22 -22 H22", stroke: "#c68642", "stroke-width": "3" }));
      g.appendChild(S("circle", { cx: "0", cy: "-28", r: "3", fill: "#ff8fab" }));
      return g;
    }
    if (id === "candy") {
      g.appendChild(S("path", { d: "M-26 -14 L-14 -24 L14 -24 L26 -14 L14 -4 L-14 -4 Z", fill: "#ff8fab", stroke: "#e56b93", "stroke-width": "2", "stroke-linejoin": "round" }));
      g.appendChild(S("path", { d: "M-8 -18 Q0 -10 8 -18", fill: "none", stroke: "#fff", "stroke-width": "2", "stroke-linecap": "round" }));
      return g;
    }
    if (id === "star") {
      g.appendChild(S("polygon", { points: starPoints(0, -20, 22, 9), fill: "#ffe08a", stroke: "#e6c15a", "stroke-width": "3", "stroke-linejoin": "round" }));
      return g;
    }
    if (id === "mouse") {
      g.appendChild(S("path", { d: "M16 -12 Q34 -2 18 -2", fill: "none", stroke: "#b7b0aa", "stroke-width": "3", "stroke-linecap": "round" }));
      g.appendChild(S("ellipse", { cx: "4", cy: "-14", rx: "20", ry: "14", fill: "#d9d3ce", stroke: "#b7b0aa", "stroke-width": "3" }));
      g.appendChild(S("circle", { cx: "-14", cy: "-24", r: "11", fill: "#d9d3ce", stroke: "#b7b0aa", "stroke-width": "3" }));
      g.appendChild(S("circle", { cx: "-20", cy: "-34", r: "6", fill: "#d9d3ce", stroke: "#b7b0aa", "stroke-width": "2" }));
      g.appendChild(S("circle", { cx: "-8", cy: "-34", r: "6", fill: "#d9d3ce", stroke: "#b7b0aa", "stroke-width": "2" }));
      g.appendChild(S("circle", { cx: "-20", cy: "-34", r: "3", fill: "#f2a3b5" }));
      g.appendChild(S("circle", { cx: "-8", cy: "-34", r: "3", fill: "#f2a3b5" }));
      g.appendChild(S("circle", { cx: "-18", cy: "-24", r: "2", fill: "#5c4638" }));
      g.appendChild(S("circle", { cx: "-12", cy: "-24", r: "2", fill: "#5c4638" }));
      g.appendChild(S("path", { d: "M-17 -18 Q-15 -15 -13 -18", fill: "none", stroke: "#5c4638", "stroke-width": "1.6", "stroke-linecap": "round" }));
      return g;
    }
    if (id === "cat") {
      g.appendChild(S("path", { d: "M-14 -30 L-24 -54 L-2 -34 Z", fill: "#fff", stroke: "#ead9bf", "stroke-width": "2", "stroke-linejoin": "round" }));
      g.appendChild(S("path", { d: "M14 -30 L24 -54 L2 -34 Z", fill: "#fff", stroke: "#ead9bf", "stroke-width": "2", "stroke-linejoin": "round" }));
      g.appendChild(S("circle", { cx: "0", cy: "-24", r: "18", fill: "#fff", stroke: "#ead9bf", "stroke-width": "3" }));
      g.appendChild(S("circle", { cx: "-6", cy: "-26", r: "2.4", fill: "#5c4638" }));
      g.appendChild(S("circle", { cx: "6", cy: "-26", r: "2.4", fill: "#5c4638" }));
      g.appendChild(S("path", { d: "M-3 -20 Q0 -16 3 -20", fill: "#f2a3b5" }));
      g.appendChild(S("ellipse", { cx: "-12", cy: "-6", rx: "7", ry: "4", fill: "#fff", stroke: "#ead9bf", "stroke-width": "2" }));
      g.appendChild(S("ellipse", { cx: "12", cy: "-6", rx: "7", ry: "4", fill: "#fff", stroke: "#ead9bf", "stroke-width": "2" }));
      return g;
    }
    if (id === "flower") {
      g.appendChild(S("path", { d: "M0 -18 V0", stroke: "#6db86a", "stroke-width": "4", "stroke-linecap": "round" }));
      g.appendChild(S("ellipse", { cx: "-8", cy: "-8", rx: "8", ry: "4", fill: "#8ed4ae", transform: "rotate(-40 -8 -8)" }));
      petals(g, 0, -40, 12, "#ff8fab");
      return g;
    }
    if (id === "ball") {
      g.appendChild(S("circle", { cx: "0", cy: "-18", r: "18", fill: "#ef5b4c", stroke: "#d64545", "stroke-width": "3" }));
      g.appendChild(S("path", { d: "M-18 -18 H18 M0 -36 V0", stroke: "#fff", "stroke-width": "2" }));
      return g;
    }
    if (id === "block") {
      g.appendChild(S("rect", { x: "-16", y: "-32", width: "32", height: "32", rx: "5", fill: "#7eb6ff", stroke: "#4c9be8", "stroke-width": "3" }));
      return g;
    }
    if (id === "toys") {
      [["ball", -42, 0.8], ["block", 0, 0.82], ["star", 42, 0.72]].forEach(function (part) {
        var wrap = S("g", { transform: "translate(" + part[1] + ",0) scale(" + part[2] + ")" });
        wrap.appendChild(propShape(part[0]));
        g.appendChild(wrap);
      });
      return g;
    }
    return g;
  }

  function propGroup(id, count) {
    var n = count || 1;
    var g = S("g");
    var gap = n >= 8 ? 26 : n >= 5 ? 34 : n >= 4 ? 40 : 52;
    if (id === "mouse") gap = 72;
    var i;
    for (i = 0; i < n; i++) {
      var one = S("g", { transform: "translate(" + round((i - (n - 1) / 2) * gap) + ",0)" });
      one.appendChild(propShape(id));
      g.appendChild(one);
    }
    return g;
  }

  function character(who, mood, item) {
    var g = S("g");
    g.appendChild(S("ellipse", { cx: "0", cy: "-3", rx: "26", ry: "5", fill: "rgba(90,60,50,0.12)" }));
    if (mood === "run") {
      g.appendChild(S("path", { d: "M-50 -34 H-66 M-48 -48 H-62 M-50 -62 H-60", fill: "none", stroke: "#f2a0b4", "stroke-width": "3", "stroke-linecap": "round" }));
    }
    g.appendChild(drawWho(who, mood));
    if (item) {
      var ig = S("g", { transform: "translate(42,-34) scale(0.58)" });
      ig.appendChild(propShape(item));
      g.appendChild(ig);
    }
    if (mood === "ask") {
      g.appendChild(T("?", { x: "36", y: "-102", "font-size": "28", "font-weight": "800", fill: "#e56b93", "font-family": FONT }));
    }
    return g;
  }

  function cloud(x, y, s) {
    var g = S("g", { transform: "translate(" + x + "," + y + ") scale(" + s + ")" });
    g.appendChild(S("ellipse", { cx: "0", cy: "0", rx: "28", ry: "14", fill: "#fff" }));
    g.appendChild(S("ellipse", { cx: "-18", cy: "4", rx: "16", ry: "10", fill: "#fff" }));
    g.appendChild(S("ellipse", { cx: "18", cy: "5", rx: "18", ry: "11", fill: "#fff" }));
    return g;
  }

  function background(kind) {
    var sky = kind === "dusk" ? "#ebe8ff" : kind === "sea" ? "#d7f6ff" : "#d7f4ff";
    var far = kind === "dusk" ? "#ddd6f7" : kind === "sea" ? "#c5ecf8" : "#c6edc8";
    var near = kind === "dusk" ? "#cfc4f2" : kind === "sea" ? "#f6e2b8" : "#8fd4a4";
    var g = S("g");
    g.appendChild(S("rect", { width: "320", height: "230", fill: sky }));
    if (kind !== "dusk") {
      g.appendChild(S("circle", { cx: "286", cy: "36", r: "16", fill: "#ffe08a" }));
      g.appendChild(cloud(70, 42, 0.8));
      g.appendChild(cloud(200, 28, 0.6));
    }
    g.appendChild(S("ellipse", { cx: "160", cy: "170", rx: "170", ry: "36", fill: far }));
    g.appendChild(S("rect", { y: "178", width: "320", height: "52", fill: near }));
    return g;
  }

  function badge(label) {
    var g = S("g");
    g.appendChild(S("rect", { x: "12", y: "10", width: "54", height: "34", rx: "17", fill: "#fff", stroke: "#f2a9c4", "stroke-width": "3" }));
    g.appendChild(T(label, { x: "39", y: "33", "text-anchor": "middle", "font-size": "20", "font-weight": "800", fill: "#d4537e", "font-family": FONT }));
    return g;
  }

  function slotX(i, n) {
    if (n <= 1) return 160;
    var margin = n >= 3 ? 68 : 104;
    return margin + ((320 - margin * 2) * i) / (n - 1);
  }

  function actorScale(c, spec, n) {
    var sc = c.scale || 1;
    if (!c.who && n === 1) {
      var cnt = c.count || 1;
      if (cnt >= 8) sc *= 0.95;
      else if (cnt >= 5) sc *= 0.9;
      else if (cnt >= 4) sc *= 1;
      else sc *= 1.28;
    }
    if (spec.far) sc *= 0.68;
    if (c.who && n >= 3) sc *= 0.9;
    return sc;
  }

  var PHOTOS = {
    "airplane-2": "images/ai/two-airplanes.webp",
    "ant-1": "images/ant-1.webp",
    "apple-1": "images/apple-1.webp",
    "artist-1": "images/artist-1.webp",
    "balloon-3": "images/balloon-3.webp",
    "baker-2": "images/ai/two-bakers.webp",
    "bear-2": "images/ai/two-bears.webp",
    "bench-2": "images/bench-2.webp",
    "bird-1": "images/bird-1.webp",
    "book-1": "images/ai/one-book.webp",
    "book-4": "images/book-4.webp",
    "box-3": "images/box-3.webp",
    "boy-1": "images/boy-1.webp",
    "boy-2": "images/boy-2.webp",
    "boy-girl": "images/boy-girl.webp",
    "brush-3": "images/brush-3.webp",
    "bus-1": "images/bus-1.webp",
    "bus-2": "images/bus-2.webp",
    "cat-2": "images/ai/two-cats.webp",
    "cat-3": "images/ai/three-cats.webp",
    "clown-2": "images/clown-2.webp",
    "cook-1": "images/cook-1.webp",
    "cook-2": "images/cook-2.webp",
    "crayon-3": "images/crayon-3.webp",
    "cup-2": "images/cup-2.webp",
    "dancer-1": "images/dancer-1.webp",
    "desk-1": "images/desk-1.webp",
    "dish-9": "images/ai/nine-dishes.webp",
    "doctor-2": "images/ai/two-doctors.webp",
    "doctor-1": "images/doctor-1.webp",
    "dog-1": "images/dog-1.webp",
    "egg-3": "images/egg-3.webp",
    "elephant-1": "images/elephant-1.webp",
    "eraser-1": "images/eraser-1.webp",
    "firefighter-1": "images/firefighter-1.webp",
    "flower-3": "images/flower-3.webp",
    "fox-1": "images/fox-1.webp",
    "fox-2": "images/fox-2.webp",
    "girl-1": "images/girl-1.webp",
    "girl-2": "images/girl-2.webp",
    "hamster-1": "images/hamster-1.webp",
    "hat-1": "images/hat-1.webp",
    "house-1": "images/house-1.webp",
    "insect-1": "images/insect-1.webp",
    "lamp-1": "images/ai/lamp.webp",
    "lamp-3": "images/ai/three-lamps.webp",
    "mouse-1": "images/mouse-1.webp",
    "nurse-1": "images/nurse-1.webp",
    "orange-5": "images/orange-5.webp",
    "owl-1": "images/owl-1.webp",
    "paintbrush-1": "images/paintbrush-1.webp",
    "panda-2": "images/ai/two-pandas.webp",
    "prince-1": "images/ai/prince.webp",
    "queen-1": "images/ai/queen.webp",
    "pencil-1": "images/pencil-1.webp",
    "princess-1": "images/ai/princess.webp",
    "rabbit-2": "images/rabbit-2.webp",
    "reporter-2": "images/ai/two-reporters.webp",
    "robot-1": "images/ai/robot.webp",
    "school-1": "images/school-1.webp",
    "shoe-2": "images/shoe-2.webp",
    "singer-1": "images/singer-1.webp",
    "singer-2": "images/ai/two-singers.webp",
    "star-3": "images/star-3.webp",
    "teacher-1": "images/teacher-1.webp",
    "tree-1": "images/tree-1.webp",
    "umbrella-1": "images/umbrella-1.webp",
    "umbrella-2": "images/ai/two-umbrellas.webp",
    "watch-2": "images/ai/two-watches.webp"
  };

  function scenePhotoKey(spec) {
    var cast = spec.cast || [];
    var i;
    for (i = 0; i < cast.length; i++) if (cast[i].who) return "";
    if (cast.length === 2 && cast[0].prop === "boy" && cast[1].prop === "girl") return "boy-girl";
    if (cast.length === 1 && cast[0].prop) return cast[0].prop + "-" + (cast[0].count || 1);
    return "";
  }

  function drawScene(spec, alt) {
    var photoKey = scenePhotoKey(spec);
    if (photoKey && PHOTOS[photoKey]) {
      var wrap = el("div", {
        class: "photo-scene" + (spec.far ? " far" : "") + (spec.badge === "近" ? " near" : "")
      });
      wrap.appendChild(el("img", {
        src: PHOTOS[photoKey],
        alt: alt || "",
        loading: "lazy",
        decoding: "async"
      }));
      if (spec.badge === "近" || spec.badge === "遠") {
        wrap.appendChild(el("span", { class: "photo-badge", text: spec.badge }));
        wrap.appendChild(el("span", { class: "photo-cue", "aria-hidden": "true", text: spec.badge === "近" ? "👉 close" : "👉 far" }));
      }
      return wrap;
    }
    var svg = S("svg", { viewBox: "0 0 320 230", class: "scene", preserveAspectRatio: "xMidYMid meet" });
    if (alt) {
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", alt);
    } else svg.setAttribute("aria-hidden", "true");
    svg.appendChild(background(spec.bg || "meadow"));
    if (spec.badge) svg.appendChild(badge(spec.badge));
    if (spec.badge === "近" || spec.badge === "遠") {
      var hand = S("g", { "font-family": "Noto Color Emoji, Segoe UI Emoji, sans-serif" });
      if (spec.badge === "近") {
        hand.appendChild(T("👉", { x: "8", y: "150", "font-size": "32" }));
        hand.appendChild(T("close", { x: "44", y: "166", "font-size": "13", "font-weight": "800", fill: "#d4537e", "font-family": FONT }));
      } else {
        hand.appendChild(T("👉", { x: "8", y: "64", "font-size": "18" }));
        hand.appendChild(T("far", { x: "30", y: "72", "font-size": "13", "font-weight": "800", fill: "#7a5ea0", "font-family": FONT }));
      }
      svg.appendChild(hand);
    }
    var cast = spec.cast || [];
    var feetLine = spec.far ? FEET_FAR : FEET_NEAR;
    cast.forEach(function (c, i) {
      var sc = actorScale(c, spec, cast.length);
      var x = slotX(i, cast.length);
      var t = "translate(" + round(x) + "," + feetLine + ")";
      if (c.who && c.mood === "run") t += " rotate(-8)";
      t += " scale(" + round(sc) + ")";
      var g = S("g", { transform: t });
      if (c.who) g.appendChild(character(c.who, c.mood || "happy", c.item || ""));
      else g.appendChild(propGroup(c.prop, c.count || 1));
      svg.appendChild(g);
    });
    return svg;
  }

  var FACE_STORE = "chiikawa-grammar-faces";
  var FACE_PICKS = [
    { id: "chiikawa", zh: "吉伊卡哇" },
    { id: "hachiware", zh: "小八" },
    { id: "usagi", zh: "烏薩奇" }
  ];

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
    if (custom) {
      return el("img", { class: "portrait-photo", src: custom, alt: "" });
    }
    var svg = S("svg", { viewBox: "-70 -148 140 162", "aria-hidden": "true", preserveAspectRatio: "xMidYMid meet" });
    svg.appendChild(character(who, mood || "happy", ""));
    return svg;
  }

  function C(who, mood, item, scale) {
    return { who: who, mood: mood || "happy", item: item || "", scale: scale || 1 };
  }
  function P(id, count, scale) {
    return { prop: id, count: count || 1, scale: scale || 1 };
  }
  function pic(bg, cast, opt) {
    var o = opt || {};
    return { bg: bg || "meadow", cast: cast, far: !!o.far, badge: o.badge || "" };
  }
  function word(scene, alt, prompt, zh, choices, answer, hint) {
    return { type: "word", scene: scene, alt: alt, promptEn: prompt, promptZh: zh, choices: choices, answer: answer, sentence: prompt.split("___").join(answer), meaning: zh, hint: hint };
  }
  function sentenceQ(scene, alt, promptEn, promptZh, choices, answer, meaning, hint) {
    return { type: "sentence", scene: scene, alt: alt, promptEn: promptEn, promptZh: promptZh, choices: choices, answer: answer, sentence: answer, meaning: meaning, hint: hint };
  }
  function orderQ(scene, alt, tiles, choices, answer, meaning, hint) {
    var q = sentenceQ(scene, alt, "Put the words in order.", "把這些字排成一句。", choices, answer, meaning, hint);
    q.tiles = tiles;
    return q;
  }
  function askQ(scene, alt, source, choices, answer, meaning, hint) {
    return sentenceQ(scene, alt, "Change it to a question.", "把這句改成問句：" + source, choices, answer, meaning, hint);
  }
  function pictureQ(promptEn, promptZh, choices, answerId, sentence, meaning, hint) {
    return { type: "picture", alt: promptZh, promptEn: promptEn, promptZh: promptZh, choices: choices, answer: answerId, sentence: sentence, meaning: meaning, hint: hint };
  }
  function opt(id, alt, scene) { return { id: id, alt: alt, scene: scene }; }
  function challenge(q) { q.challenge = true; return q; }
  function unit(id, title, sub, ruleEn, ruleZh, hear, questions) {
    return { id: id, title: title, sub: sub, ruleEn: ruleEn, ruleZh: ruleZh, hear: hear || [], questions: questions };
  }

  var FRIENDS = [
    { id: "chiikawa", en: "Chiikawa", zh: "吉伊卡哇" },
    { id: "hachiware", en: "Hachiware", zh: "小八" },
    { id: "usagi", en: "Usagi", zh: "兔兔" },
    { id: "momonga", en: "Momonga", zh: "飛鼠" },
    { id: "kurimanju", en: "Kurimanju", zh: "栗子饅頭" },
    { id: "rakko", en: "Rakko", zh: "海獺" }
  ];

  var HEAR = ["Chiikawa", "Hachiware", "Usagi", "Momonga", "Kurimanju", "Rakko", "a", "an", "I", "you", "he", "she", "it", "we", "they", "I'm", "You're", "He's", "She's", "It's", "We're", "They're", "I'm not", "isn't", "aren't", "this", "that", "these", "those", "who", "what", "Yes", "No"];

  var near = function (cast, bg) { return pic(bg || "meadow", cast, { badge: "近" }); };
  var far = function (cast, bg) { return pic(bg || "meadow", cast, { far: true, badge: "遠" }); };

  var UNITS = [
    unit(1, "a / an + 名詞", "a boy · an apple",
      "Use a before a consonant sound. Use an before a vowel sound.",
      "人、地方、東西、動物都可以。子音開頭用 a，母音開頭用 an。最後 2 題是挑戰題。",
      [{ say: "a", zh: "子音前面" }, { say: "an", zh: "母音前面" }],
      [
        word(pic("meadow", [P("boy")]), "一個男孩", "It is ___ boy.", "這是一個男孩。", ["an", "a", "boys"], "a", "boy 是子音開頭，用 a。"),
        word(pic("meadow", [P("insect")]), "一隻昆蟲", "It is ___ insect.", "這是一隻昆蟲。", ["a", "insects", "an"], "an", "insect 是母音開頭，用 an。"),
        word(pic("meadow", [P("apple")]), "一顆蘋果", "It is ___ apple.", "這是一顆蘋果。", ["a", "an", "apples"], "an", "apple 是母音開頭，用 an。"),
        word(pic("meadow", [P("eraser")]), "一塊橡皮擦", "It is ___ eraser.", "這是一塊橡皮擦。", ["a", "erasers", "an"], "an", "eraser 是母音開頭，用 an。"),
        word(pic("meadow", [P("desk")]), "一張書桌", "It is ___ desk.", "這是一張書桌。", ["an", "desks", "a"], "a", "desk 是子音開頭，用 a。"),
        word(pic("meadow", [P("ant")]), "一隻螞蟻", "It is ___ ant.", "這是一隻螞蟻。", ["a", "ants", "an"], "an", "ant 是母音開頭，用 an。"),
        word(pic("meadow", [P("hat")]), "一頂帽子", "It is ___ hat.", "這是一頂帽子。", ["an", "hats", "a"], "a", "hat 是子音開頭，用 a。"),
        sentenceQ(pic("meadow", [P("elephant")]), "一隻大象", "Which sentence is right?", "這是一隻大象。哪一句對？", ["It is a elephant.", "It is an elephants.", "It is an elephant."], "It is an elephant.", "這是一隻大象。", "elephant 是母音開頭，用 an，而且只有一隻。"),
        sentenceQ(pic("meadow", [P("umbrella")]), "一把雨傘", "Which sentence is right?", "這是一把雨傘。哪一句對？", ["It is a umbrella.", "It is an umbrellas.", "It is an umbrella."], "It is an umbrella.", "這是一把雨傘。", "umbrella 是母音開頭，用 an。"),
        sentenceQ(pic("meadow", [P("pencil")]), "一枝鉛筆", "Which sentence is right?", "這是一枝鉛筆。哪一句對？", ["It is an pencil.", "It is a pencils.", "It is a pencil."], "It is a pencil.", "這是一枝鉛筆。", "pencil 是子音開頭，用 a。"),
        word(pic("meadow", [P("girl")]), "一個女孩", "It is ___ girl.", "這是一個女孩。", ["an", "a", "girls"], "a", "girl 是子音開頭，用 a。"),
        word(pic("meadow", [P("teacher")]), "一位老師", "It is ___ teacher.", "這是一位老師。", ["an", "teachers", "a"], "a", "teacher 是子音開頭，用 a。"),
        word(pic("meadow", [P("cat")]), "一隻貓", "It is ___ cat.", "這是一隻貓。", ["an", "cats", "a"], "a", "cat 是子音開頭，用 a。"),
        word(pic("meadow", [P("house")]), "一棟房子", "It is ___ house.", "這是一棟房子。", ["an", "houses", "a"], "a", "house 是子音開頭，用 a。"),
        word(pic("meadow", [P("school")]), "一所學校", "It is ___ school.", "這是一所學校。", ["an", "schools", "a"], "a", "school 是子音開頭，用 a。"),
        word(pic("meadow", [P("orange")]), "一顆柳橙", "It is ___ orange.", "這是一顆柳橙。", ["a", "oranges", "an"], "an", "orange 是母音開頭，用 an。"),
        word(pic("meadow", [P("igloo")]), "一間冰屋", "It is ___ igloo.", "這是一間冰屋。", ["a", "igloos", "an"], "an", "igloo 是母音開頭，用 an。"),
        orderQ(pic("meadow", [P("park")]), "一座公園", ["is", "It", "park", "a"], ["It is an park.", "It is a parks.", "It is a park."], "It is a park.", "這是一座公園。", "park 是子音開頭，用 a。"),
        challenge(word(pic("meadow", [P("robot")]), "一個機器人", "It is ___ robot.", "這是一個機器人。", ["an", "robots", "a"], "a", "robot 是子音開頭，用 a。")),
        challenge(sentenceQ(pic("dusk", [P("owl")]), "一隻貓頭鷹", "Which sentence is right?", "這是一隻貓頭鷹。哪一句對？", ["It is a owl.", "It is an owls.", "It is an owl."], "It is an owl.", "這是一隻貓頭鷹。", "owl 是母音開頭，用 an。"))
      ]),
    unit(2, "複數名詞", "cats · boxes · watches",
      "Add s. After s, x, sh, ch, or o, add es.",
      "一般加 s，例如 girls、apples、cats、books。s、x、sh、ch、o 結尾加 es，例如 boxes、buses、brushes、peaches、watches、dishes、foxes、octopuses。一枝還是 a pencil。最後 2 題是挑戰題。",
      [],
      [
        sentenceQ(pic("meadow", [P("pencil")]), "一枝鉛筆", "Which sentence is right?", "只有一枝鉛筆。哪一句對？", ["It is pencils.", "It is a pencils.", "It is a pencil."], "It is a pencil.", "這是一枝鉛筆。", "只有一個時，不要加 s，用 a pencil。"),
        word(pic("meadow", [P("cat", 3)]), "三隻貓", "I see three ___.", "我看到三隻貓。", ["cat", "cates", "cats"], "cats", "兩個以上，cat 加 s：cats。"),
        word(pic("meadow", [P("book", 4)]), "四本書", "I see four ___.", "我看到四本書。", ["book", "bookes", "books"], "books", "book 加 s：books。"),
        word(pic("meadow", [P("orange", 5)]), "五顆柳橙", "I see five ___.", "我看到五顆柳橙。", ["orange", "oranges", "orangees"], "oranges", "orange 加 s：oranges。"),
        word(pic("meadow", [P("watch", 2)]), "兩只手錶", "I have two ___.", "我有兩只手錶。", ["watch", "watchs", "watches"], "watches", "watch 結尾是 ch，複數加 es：watches。"),
        word(pic("meadow", [P("dish", 9)]), "九個盤子", "I see nine ___.", "我看到九個盤子。", ["dish", "dishs", "dishes"], "dishes", "dish 結尾是 sh，複數加 es：dishes。"),
        sentenceQ(pic("meadow", [P("umbrella", 2)]), "兩把雨傘", "Which sentence is right?", "它們是雨傘。哪一句對？", ["They are umbrella.", "They are umbrellaes.", "They are umbrellas."], "They are umbrellas.", "它們是雨傘。", "兩個以上要加 s：umbrellas。"),
        sentenceQ(pic("meadow", [P("bus", 2)]), "兩輛公車", "Which sentence is right?", "它們是公車。哪一句對？", ["They are bus.", "They are buss.", "They are buses."], "They are buses.", "它們是公車。", "bus 結尾是 s，複數加 es：buses。"),
        sentenceQ(pic("meadow", [P("fox", 2)]), "兩隻狐狸", "Which sentence is right?", "它們是狐狸。哪一句對？", ["They are foxs.", "They are fox.", "They are foxes."], "They are foxes.", "它們是狐狸。", "fox 結尾是 x，複數加 es：foxes。"),
        sentenceQ(pic("meadow", [P("egg", 3)]), "三顆蛋", "Which sentence is right?", "它們是蛋。哪一句對？", ["They are egges.", "They are egg.", "They are eggs."], "They are eggs.", "它們是蛋。", "egg 只要加 s：eggs，不是 egges。"),
        word(pic("meadow", [P("apple", 2)]), "兩顆蘋果", "I see two ___.", "我看到兩顆蘋果。", ["apple", "applees", "apples"], "apples", "apple 加 s：apples。"),
        word(pic("meadow", [P("girl", 2)]), "兩個女孩", "I see two ___.", "我看到兩個女孩。", ["girl", "girles", "girls"], "girls", "girl 加 s：girls。"),
        word(pic("meadow", [P("hat", 2)]), "兩頂帽子", "I see two ___.", "我看到兩頂帽子。", ["hat", "hates", "hats"], "hats", "hat 加 s：hats。"),
        word(pic("meadow", [P("octopus", 2)]), "兩隻章魚", "I see two ___.", "我看到兩隻章魚。", ["octopus", "octopuss", "octopuses"], "octopuses", "octopus 結尾是 s，複數加 es。"),
        sentenceQ(pic("meadow", [P("peach", 3)]), "三顆桃子", "Which sentence is right?", "它們是桃子。哪一句對？", ["They are peach.", "They are peachs.", "They are peaches."], "They are peaches.", "它們是桃子。", "peach 結尾是 ch，複數加 es：peaches。"),
        sentenceQ(pic("meadow", [P("boy", 2)]), "兩個學生", "Which sentence is right?", "他們是學生。哪一句對？", ["They are student.", "They are studentes.", "They are students."], "They are students.", "他們是學生。", "student 加 s：students。"),
        orderQ(pic("meadow", [P("sock", 2)]), "兩隻襪子", ["socks", "are", "They"], ["They are sock.", "They are sockes.", "They are socks."], "They are socks.", "它們是襪子。", "sock 加 s：socks。"),
        orderQ(pic("meadow", [P("pencil", 3)]), "三枝鉛筆", ["pencils", "are", "They"], ["They are pencil.", "They are penciles.", "They are pencils."], "They are pencils.", "它們是鉛筆。", "pencil 加 s：pencils。"),
        challenge(word(pic("meadow", [P("cup", 2)]), "兩個杯子", "I see two ___.", "我看到兩個杯子。", ["cup", "cupes", "cups"], "cups", "cup 加 s：cups。")),
        challenge(sentenceQ(pic("meadow", [P("bench", 2)]), "兩張長椅", "Which sentence is right?", "它們是長椅。哪一句對？", ["They are bench.", "They are benchs.", "They are benches."], "They are benches.", "它們是長椅。", "bench 結尾是 ch，複數加 es：benches。"))
      ]),
    unit(3, "單數代名詞 + be", "I am · He is · It's",
      "I am. You are. He is. She is. It is.",
      "I 用 am，you 用 are，he、she、it 用 is。縮寫：I'm、You're、He's、She's、It's。最後 2 題是挑戰題。",
      [{ say: "I", zh: "我", who: "chiikawa" }, { say: "I'm", zh: "I am" }, { say: "you", zh: "你" }, { say: "You're", zh: "you are" }, { say: "he", zh: "他", who: "hachiware" }, { say: "He's", zh: "he is" }, { say: "she", zh: "她", who: "usagi" }, { say: "She's", zh: "she is" }, { say: "it", zh: "它" }, { say: "It's", zh: "it is" }],
      [
        word(pic("meadow", [P("doctor")]), "一位醫生", "___ am a doctor.", "我是醫生。", ["He", "You", "I"], "I", "說自己用 I，後面用 am。"),
        word(pic("meadow", [P("teacher")]), "一位老師", "He ___ a teacher.", "他是老師。", ["am", "are", "is"], "is", "he 後面用 is。"),
        word(pic("meadow", [P("dog")]), "一隻狗", "It ___ a dog.", "它是一隻狗。", ["am", "are", "is"], "is", "it 後面用 is。"),
        word(pic("meadow", [P("dancer")]), "一位舞者", "You ___ a dancer.", "你是舞者。", ["am", "is", "are"], "are", "you 後面用 are。"),
        sentenceQ(pic("meadow", [P("queen")]), "一位女王", "Which sentence is right?", "她是女王。哪一句對？", ["She am a queen.", "She are a queen.", "She is a queen."], "She is a queen.", "她是女王。", "she 後面用 is。"),
        sentenceQ(pic("meadow", [P("teacher")]), "一位老師", "Which short form is right?", "他是老師。選縮寫。", ["He are a teacher.", "He am a teacher.", "He's a teacher."], "He's a teacher.", "他是老師。", "He is 可以縮成 He's。"),
        sentenceQ(pic("meadow", [P("singer")]), "一位歌手", "Which short form is right?", "你是歌手。選縮寫。", ["You is a singer.", "You am a singer.", "You're a singer."], "You're a singer.", "你是歌手。", "You are 可以縮成 You're。"),
        sentenceQ(pic("meadow", [P("tree")]), "一棵樹", "Which short form is right?", "它是一棵樹。選縮寫。", ["It are a tree.", "It am a tree.", "It's a tree."], "It's a tree.", "它是一棵樹。", "It is 可以縮成 It's。"),
        sentenceQ(pic("meadow", [P("dancer")]), "一位舞者", "Which short form is right?", "我是舞者。選縮寫。", ["I is a dancer.", "I are a dancer.", "I'm a dancer."], "I'm a dancer.", "我是舞者。", "I am 可以縮成 I'm。"),
        sentenceQ(pic("meadow", [P("elephant")]), "一隻大象", "Which sentence is right?", "它是一隻大象。哪一句對？", ["It are an elephant.", "It am an elephant.", "It is an elephant."], "It is an elephant.", "它是一隻大象。", "it 後面用 is，elephant 前面用 an。"),
        sentenceQ(pic("meadow", [P("doctor")]), "一位醫生", "Which sentence is right?", "她是醫生。哪一句對？", ["She am a doctor.", "She are a doctor.", "She is a doctor."], "She is a doctor.", "她是醫生。", "she 後面用 is。"),
        sentenceQ(pic("meadow", [P("king")]), "一位國王", "Which sentence is right?", "他是國王。哪一句對？", ["He are a king.", "He am a king.", "He is a king."], "He is a king.", "他是國王。", "he 後面用 is。"),
        sentenceQ(pic("meadow", [P("book")]), "一本書", "Which sentence is right?", "它是一本書。哪一句對？", ["It are a book.", "It am a book.", "It is a book."], "It is a book.", "它是一本書。", "it 後面用 is。"),
        sentenceQ(pic("meadow", [P("octopus")]), "一隻章魚", "Which sentence is right?", "它是一隻章魚。哪一句對？", ["It are an octopus.", "It is a octopus.", "It is an octopus."], "It is an octopus.", "它是一隻章魚。", "it 後面用 is，octopus 前面用 an。"),
        sentenceQ(pic("meadow", [P("singer")]), "一位歌手", "Which short form is right?", "我是歌手。選縮寫。", ["I is a singer.", "I are a singer.", "I'm a singer."], "I'm a singer.", "我是歌手。", "I am 可以縮成 I'm。"),
        sentenceQ(pic("meadow", [P("student")]), "一位學生", "Which sentence is right?", "你是學生。哪一句對？", ["You is a student.", "You am a student.", "You are a student."], "You are a student.", "你是學生。", "you 後面用 are。"),
        sentenceQ(pic("meadow", [P("cook")]), "一位廚師", "Which sentence is right?", "他是廚師。哪一句對？", ["He are a cook.", "He am a cook.", "He is a cook."], "He is a cook.", "他是廚師。", "he 後面用 is。"),
        orderQ(pic("meadow", [P("watch")]), "一隻手錶", ["watch", "a", "is", "It"], ["It are a watch.", "It is an watch.", "It is a watch."], "It is a watch.", "它是一隻手錶。", "一個用 It is，watch 前面用 a。"),
        challenge(sentenceQ(pic("meadow", [P("nurse")]), "一位護理師", "Which sentence is right?", "她是護理師。哪一句對？", ["She am a nurse.", "She are a nurse.", "She is a nurse."], "She is a nurse.", "她是護理師。", "she 後面用 is。")),
        challenge(sentenceQ(pic("meadow", [P("lamp")]), "一盞燈", "Which short form is right?", "它是一盞燈。選縮寫。", ["It are a lamp.", "It am a lamp.", "It's a lamp."], "It's a lamp.", "它是一盞燈。", "It is 縮成 It's。"))
      ]),
    unit(4, "複數代名詞 + be", "We are · They are",
      "We are. You are. They are.",
      "we、you、they 後面用 are。縮寫：We're、You're、They're。最後 2 題是挑戰題。",
      [{ say: "we", zh: "我們" }, { say: "We're", zh: "we are" }, { say: "you", zh: "你們" }, { say: "You're", zh: "you are" }, { say: "they", zh: "他們" }, { say: "They're", zh: "they are" }],
      [
        word(pic("meadow", [P("bear", 2)]), "兩隻熊", "___ are bears.", "他們是熊。", ["He", "It", "They"], "They", "很多個用 They，後面用 are。"),
        word(pic("meadow", [P("cat", 3)]), "三隻貓", "They ___ cats.", "他們是貓。", ["am", "is", "are"], "are", "they 後面用 are。"),
        word(pic("meadow", [P("brush", 3)]), "三支刷子", "___ are brushes.", "它們是刷子。", ["It", "She", "They"], "They", "很多個用 They。"),
        word(pic("meadow", [P("boy", 2)]), "兩個男孩", "You ___ boys.", "你們是男孩。", ["am", "is", "are"], "are", "you 後面用 are。"),
        word(pic("meadow", [P("girl", 2)]), "兩個女孩", "___ are girls.", "我們是女孩。", ["I", "She", "We"], "We", "包括自己的一群人用 We。"),
        sentenceQ(pic("meadow", [P("girl", 2)]), "Kate 和 Jane", "Which short form is right?", "我們是 Kate 和 Jane。選縮寫。", ["We is Kate and Jane.", "We am Kate and Jane.", "We're Kate and Jane."], "We're Kate and Jane.", "我們是 Kate 和 Jane。", "We are 縮成 We're。"),
        sentenceQ(pic("meadow", [P("doctor", 2)]), "兩位醫生", "Which short form is right?", "你們是醫生。選縮寫。", ["You is doctors.", "You am doctors.", "You're doctors."], "You're doctors.", "你們是醫生。", "You are 縮成 You're。"),
        sentenceQ(pic("meadow", [P("box", 3)]), "三個盒子", "Which short form is right?", "它們是盒子。選縮寫。", ["They is boxes.", "They am boxes.", "They're boxes."], "They're boxes.", "它們是盒子。", "They are 縮成 They're。"),
        sentenceQ(pic("meadow", [P("singer", 2)]), "兩位歌手", "Which sentence is right?", "他們是歌手。哪一句對？", ["They is singers.", "They am singers.", "They are singers."], "They are singers.", "他們是歌手。", "they 後面用 are。"),
        sentenceQ(pic("meadow", [P("artist")]), "一位藝術家", "Which sentence is right?", "我是藝術家。哪一句對？", ["I are an artist.", "I is an artist.", "I am an artist."], "I am an artist.", "我是一位藝術家。", "I 後面用 am，artist 前面用 an。"),
        sentenceQ(pic("meadow", [P("boy", 2)]), "兩個學生", "Which short form is right?", "我們是學生。選縮寫。", ["We is students.", "We am students.", "We're students."], "We're students.", "我們是學生。", "We are 縮成 We're。"),
        sentenceQ(pic("meadow", [P("book", 4)]), "四本書", "Which sentence is right?", "它們是書。哪一句對？", ["They is books.", "They am books.", "They are books."], "They are books.", "它們是書。", "they 後面用 are。"),
        sentenceQ(pic("meadow", [P("police", 2)]), "兩位警察", "Which short form is right?", "我們是警察。選縮寫。", ["We is police officers.", "We am police officers.", "We're police officers."], "We're police officers.", "我們是警察。", "We are 縮成 We're。"),
        sentenceQ(pic("meadow", [P("dentist")]), "一位牙醫", "Which short form is right?", "他是牙醫。選縮寫。", ["He are a dentist.", "He am a dentist.", "He's a dentist."], "He's a dentist.", "他是牙醫。", "He is 縮成 He's。"),
        sentenceQ(pic("meadow", [P("rabbit", 2)]), "兩隻兔子", "Which short form is right?", "它們是兔子。選縮寫。", ["They is rabbits.", "They am rabbits.", "They're rabbits."], "They're rabbits.", "它們是兔子。", "They are 縮成 They're。"),
        sentenceQ(pic("meadow", [P("firefighter", 2)]), "兩位消防員", "Which sentence is right?", "他們是消防員。哪一句對？", ["They is firefighters.", "They am firefighters.", "They are firefighters."], "They are firefighters.", "他們是消防員。", "they 後面用 are。"),
        sentenceQ(pic("meadow", [P("dancer", 2)]), "兩位舞者", "Which sentence is right?", "他們是舞者。哪一句對？", ["They is dancers.", "They am dancers.", "They are dancers."], "They are dancers.", "他們是舞者。", "they 後面用 are。"),
        orderQ(pic("meadow", [P("watch", 2)]), "兩隻手錶", ["watches", "are", "They"], ["They is watches.", "They am watches.", "They are watches."], "They are watches.", "它們是手錶。", "很多個用 They are。"),
        challenge(word(pic("meadow", [P("panda", 2)]), "兩隻貓熊", "They ___ pandas.", "他們是貓熊。", ["am", "is", "are"], "are", "they 後面用 are。")),
        challenge(sentenceQ(pic("meadow", [P("clown", 2)]), "兩位小丑", "Which sentence is right?", "你們是小丑。哪一句對？", ["You is clowns.", "You am clowns.", "You are clowns."], "You are clowns.", "你們是小丑。", "you 後面用 are。"))
      ]),
    unit(5, "代名詞 + be + not", "is not · I'm not",
      "Put not after am, is, or are. I'm not. isn't. aren't.",
      "在 am、is、are 後面加 not，不要寫 not is。縮寫：I'm not、isn't、aren't。沒有 amn't。最後 2 題是挑戰題。",
      [{ say: "I'm not", zh: "我不是" }, { say: "isn't", zh: "is not" }, { say: "aren't", zh: "are not" }],
      [
        word(pic("meadow", [P("queen")]), "一位女王，不是廚師", "She ___ a cook.", "她不是廚師。", ["not is", "are not", "is not"], "is not", "順序是 is not，不是 not is。"),
        word(pic("meadow", [P("book")]), "一本書，不是蘋果", "It ___ an apple.", "它不是蘋果。", ["not is", "are not", "is not"], "is not", "it 的否定是 is not。"),
        word(pic("meadow", [P("boy")]), "一個男孩，不是牙醫", "I ___ a dentist.", "我不是牙醫。", ["not am", "is not", "am not"], "am not", "I 的否定是 am not，不是 not am。"),
        word(pic("meadow", [P("cook", 2)]), "兩位廚師，不是老師", "We ___ teachers.", "我們不是老師。", ["not are", "is not", "are not"], "are not", "we 的否定是 are not。"),
        word(pic("meadow", [P("girl")]), "一個女孩，不是 Tom", "You ___ Tom.", "你不是 Tom。", ["not are", "is not", "are not"], "are not", "you 的否定是 are not。"),
        word(pic("meadow", [P("cat", 2)]), "兩隻貓，不是熊", "They ___ bears.", "他們不是熊。", ["not are", "is not", "are not"], "are not", "they 的否定是 are not。"),
        sentenceQ(pic("meadow", [P("cat", 3)]), "三隻貓，不是樹", "Which sentence is right?", "它們不是樹。哪一句對？", ["They isn't trees.", "They aren't tree.", "They aren't trees."], "They aren't trees.", "它們不是樹。", "they 的否定縮寫是 aren't，不是 isn't。"),
        sentenceQ(pic("meadow", [P("cook")]), "一位廚師，不是醫生", "Which sentence is right?", "她不是醫生。哪一句對？", ["She not is a doctor.", "She are not a doctor.", "She is not a doctor."], "She is not a doctor.", "她不是醫生。", "順序是 is not，不是 not is。"),
        sentenceQ(pic("meadow", [P("boy", 2)]), "兩個男孩，不是消防員", "Which sentence is right?", "你們不是消防員。哪一句對？", ["You isn't firefighters.", "You isn't firefighter.", "You aren't firefighters."], "You aren't firefighters.", "你們不是消防員。", "you 的否定縮寫是 aren't。"),
        sentenceQ(pic("meadow", [P("doctor")]), "一位醫生，不是藝術家", "Which sentence is right?", "我不是藝術家。哪一句對？", ["I amn't an artist.", "I aren't an artist.", "I'm not an artist."], "I'm not an artist.", "我不是藝術家。", "I 的否定縮寫是 I'm not，沒有 amn't。"),
        sentenceQ(pic("meadow", [P("reporter")]), "一位記者，不是歌手", "Which short form is right?", "我不是歌手。選縮寫。", ["I isn't a singer.", "I aren't a singer.", "I'm not a singer."], "I'm not a singer.", "我不是歌手。", "I 的否定縮寫是 I'm not。"),
        sentenceQ(pic("meadow", [P("reporter", 2)]), "兩位記者，不是歌手", "Which sentence is right?", "我們不是歌手。哪一句對？", ["We isn't singers.", "We amn't singers.", "We aren't singers."], "We aren't singers.", "我們不是歌手。", "we 的否定縮寫是 aren't。"),
        sentenceQ(pic("meadow", [P("pilot")]), "一位飛行員，不是警察", "Which sentence is right?", "你不是警察。哪一句對？", ["You isn't a police officer.", "You isn't police officer.", "You aren't a police officer."], "You aren't a police officer.", "你不是警察。", "you 的否定縮寫是 aren't。"),
        sentenceQ(pic("meadow", [P("vet")]), "一位獸醫，不是牙醫", "Which sentence is right?", "他不是牙醫。哪一句對？", ["He aren't a dentist.", "He not is a dentist.", "He isn't a dentist."], "He isn't a dentist.", "他不是牙醫。", "he 的否定縮寫是 isn't。"),
        sentenceQ(pic("meadow", [P("crayon")]), "一枝蠟筆，不是鉛筆", "Which sentence is right?", "它不是鉛筆。哪一句對？", ["It not is a pencil.", "It are not a pencil.", "It is not a pencil."], "It is not a pencil.", "它不是鉛筆。", "順序是 is not。"),
        sentenceQ(pic("meadow", [P("crayon", 3)]), "三枝蠟筆，不是鉛筆", "Which sentence is right?", "它們不是鉛筆。哪一句對？", ["They isn't pencils.", "They aren't pencil.", "They aren't pencils."], "They aren't pencils.", "它們不是鉛筆。", "they 的否定縮寫是 aren't。"),
        sentenceQ(pic("meadow", [P("tiger")]), "一隻老虎，不是貓", "Which sentence is right?", "它不是貓。哪一句對？", ["It aren't a cat.", "It not is a cat.", "It isn't a cat."], "It isn't a cat.", "它不是貓。", "it 的否定縮寫是 isn't。"),
        orderQ(pic("meadow", [P("flower", 3)]), "三朵花，不是樹", ["trees", "not", "are", "They"], ["They isn't trees.", "They is not tree.", "They are not trees."], "They are not trees.", "它們不是樹。", "they 的否定是 are not。"),
        challenge(word(pic("meadow", [P("lamp")]), "一盞燈，不是機器人", "It ___ a robot.", "它不是機器人。", ["not is", "are not", "is not"], "is not", "it 的否定是 is not。")),
        challenge(sentenceQ(pic("meadow", [P("panda", 2)]), "兩隻貓熊，不是小丑", "Which sentence is right?", "我們不是小丑。哪一句對？", ["We isn't clowns.", "We amn't clowns.", "We aren't clowns."], "We aren't clowns.", "我們不是小丑。", "we 的否定縮寫是 aren't。"))
      ]),
    unit(6, "be 問句和簡答", "Is she ...? Yes, she is.",
      "Put am, is, or are first. Yes, I am. No, it isn't.",
      "問句把 Is 或 Are 放最前面。肯定簡答不縮寫：Yes, he is. 否定可以縮寫：No, it isn't. 最後 2 題是挑戰題。",
      [{ say: "Yes", zh: "是的" }, { say: "No", zh: "不是" }],
      [
        word(pic("meadow", [P("princess")]), "一位公主", "___ she a princess?", "她是公主嗎？", ["Are", "Am", "Is"], "Is", "she 的問句用 Is 開頭。"),
        word(pic("meadow", [P("reporter", 2)]), "兩位記者", "___ they reporters?", "他們是記者嗎？", ["Is", "Am", "Are"], "Are", "they 的問句用 Are 開頭。"),
        word(pic("meadow", [P("firefighter")]), "一位消防員", "___ you a firefighter?", "你是消防員嗎？", ["Is", "Am", "Are"], "Are", "you 的問句用 Are 開頭。"),
        sentenceQ(pic("meadow", [P("prince")]), "一位王子", "Is he a prince?", "他是王子嗎？選簡答。", ["Yes, he's.", "Yes, he are.", "Yes, he is."], "Yes, he is.", "是的，他是。", "肯定簡答不縮寫：Yes, he is."),
        sentenceQ(pic("meadow", [P("apple")]), "一顆蘋果，不是柳橙", "Is it an orange?", "它是柳橙嗎？選簡答。", ["No, it is.", "Yes, it isn't.", "No, it isn't."], "No, it isn't.", "不，它不是。", "否定簡答是 No, it isn't. 不能說 No, it is."),
        sentenceQ(pic("meadow", [P("rabbit", 2)]), "兩隻兔子", "Are they rabbits?", "他們是兔子嗎？選簡答。", ["Yes, it is.", "Yes, they is.", "Yes, they are."], "Yes, they are.", "是的，他們是。", "they 的肯定簡答是 Yes, they are. 不是 Yes, it is."),
        sentenceQ(pic("meadow", [P("doctor", 2)]), "兩位醫生，不是歌手", "Are you singers?", "你們是歌手嗎？選簡答。", ["No, we isn't.", "Yes, we aren't.", "No, we aren't."], "No, we aren't.", "不，我們不是。", "回答 Are you...? 用 we：No, we aren't."),
        sentenceQ(pic("meadow", [P("cook")]), "一位廚師", "Are you a cook?", "你是廚師嗎？選簡答。", ["Yes, I'm.", "Yes, I is.", "Yes, I am."], "Yes, I am.", "是的，我是。", "肯定簡答不縮寫：Yes, I am."),
        sentenceQ(pic("meadow", [P("bus")]), "一位公車司機", "Which question is right?", "她是公車司機嗎？哪一句對？", ["Are she a bus driver?", "Is she a bus drivers?", "Is she a bus driver?"], "Is she a bus driver?", "她是公車司機嗎？", "she 的問句用 Is，不是 Are。"),
        sentenceQ(pic("meadow", [P("baker", 2)]), "兩位麵包師", "Are you bakers?", "你們是麵包師嗎？選簡答。", ["Yes, you are.", "Yes, they are.", "Yes, we are."], "Yes, we are.", "是的，我們是。", "別人問 Are you...? 要回答 Yes, we are."),
        askQ(pic("meadow", [P("cook", 2)]), "兩位廚師", "They are cooks.", ["Is they cooks?", "Are they cook?", "Are they cooks?"], "Are they cooks?", "他們是廚師嗎？", "they 的問句用 Are 開頭。"),
        askQ(pic("meadow", [P("school")]), "一所學校", "It is a school.", ["Are it a school?", "Is it a schools?", "Is it a school?"], "Is it a school?", "它是學校嗎？", "it 的問句用 Is 開頭。"),
        askQ(pic("meadow", [P("farmer")]), "一位農夫", "You are a farmer.", ["Is you a farmer?", "Are you a farmers?", "Are you a farmer?"], "Are you a farmer?", "你是農夫嗎？", "you 的問句用 Are 開頭。"),
        askQ(pic("meadow", [P("artist")]), "一位藝術家", "She is an artist.", ["Are she an artist?", "Is she a artist?", "Is she an artist?"], "Is she an artist?", "她是藝術家嗎？", "she 的問句用 Is，artist 前面用 an。"),
        askQ(pic("meadow", [P("monkey", 2)]), "兩隻猴子", "They are monkeys.", ["Is they monkeys?", "Are they monkey?", "Are they monkeys?"], "Are they monkeys?", "他們是猴子嗎？", "they 的問句用 Are 開頭。"),
        sentenceQ(pic("meadow", [P("apple")]), "一顆蘋果", "Is it an apple?", "它是蘋果嗎？選簡答。", ["No, it isn't.", "Yes, it isn't.", "Yes, it is."], "Yes, it is.", "是的，它是。", "照片是蘋果，肯定簡答是 Yes, it is."),
        sentenceQ(pic("meadow", [P("cat", 3)]), "三隻貓，不是老虎", "Are they tigers?", "他們是老虎嗎？選簡答。", ["Yes, they are.", "No, they isn't.", "No, they aren't."], "No, they aren't.", "不，他們不是。", "照片是貓，不是老虎。"),
        sentenceQ(pic("meadow", [P("king")]), "一位國王，不是廚師", "Is he a cook?", "他是廚師嗎？選簡答。", ["Yes, he is.", "No, he aren't.", "No, he isn't."], "No, he isn't.", "不，他不是。", "照片是國王，不是廚師。"),
        challenge(sentenceQ(pic("meadow", [P("lamp")]), "一盞燈", "Is it a lamp?", "它是燈嗎？選簡答。", ["Yes, it's.", "Yes, it are.", "Yes, it is."], "Yes, it is.", "是的，它是。", "肯定簡答不縮寫：Yes, it is.")),
        challenge(sentenceQ(pic("meadow", [P("bear", 2)]), "兩隻熊，不是貓熊", "Are they pandas?", "他們是貓熊嗎？選簡答。", ["No, they isn't.", "Yes, they aren't.", "No, they aren't."], "No, they aren't.", "不，他們不是。", "they 的否定簡答是 No, they aren't."))
      ]),
    unit(7, "This / That / These / Those", "this · that · these · those",
      "This and these are near. That and those are far.",
      "近的用 this、these，圖上是大的 👉 close。遠的用 that、those，圖上是小的 👉 far。一個用 is，很多用 are。最後 2 題是挑戰題。",
      [{ say: "this", zh: "這・近" }, { say: "that", zh: "那・遠" }, { say: "these", zh: "這些・近" }, { say: "those", zh: "那些・遠" }],
      [
        word(near([P("hamster")]), "近處一隻倉鼠", "___ is a hamster.", "這是一隻倉鼠。（近）", ["That", "Those", "This"], "This", "一個、在近處，用 This。"),
        word(near([P("flower", 3)]), "近處三朵花", "___ are flowers.", "這些是花。（近）", ["This", "That", "These"], "These", "很多、在近處，用 These。"),
        word(far([P("bird")]), "遠處一隻鳥", "___ is a bird.", "那是一隻鳥。（遠）", ["This", "These", "That"], "That", "一個、在遠處，用 That。"),
        word(far([P("star", 3)], "dusk"), "遠處三顆星星", "___ are stars.", "那些是星星。（遠）", ["These", "This", "Those"], "Those", "很多、在遠處，用 Those。"),
        word(near([P("crayon", 3)]), "近處三枝蠟筆", "These ___ crayons.", "這些是蠟筆。", ["is", "am", "are"], "are", "These 指很多，後面用 are。"),
        sentenceQ(near([P("shoe", 2)]), "近處兩隻鞋子，不是靴子", "Which sentence is right?", "這些不是靴子。哪一句對？", ["These isn't boots.", "These aren't boot.", "These aren't boots."], "These aren't boots.", "這些不是靴子。", "these 的否定是 aren't，不是 isn't。"),
        sentenceQ(near([P("apple")]), "近處一顆蘋果", "Which sentence is right?", "這是一顆蘋果。（近）哪一句對？", ["These are an apple.", "This are an apple.", "This is an apple."], "This is an apple.", "這是一顆蘋果。", "一個用 This is，apple 前面用 an。"),
        sentenceQ(far([P("airplane", 2)]), "遠處兩架飛機", "Which sentence is right?", "那些是飛機。（遠）哪一句對？", ["These are airplanes.", "Those is airplanes.", "Those are airplanes."], "Those are airplanes.", "那些是飛機。", "在遠處的很多個用 Those are。"),
        sentenceQ(far([P("paintbrush")]), "遠處一枝畫筆", "Which sentence is right?", "那是一枝畫筆。（遠）哪一句對？", ["This is a paintbrush.", "That are a paintbrush.", "That is a paintbrush."], "That is a paintbrush.", "那是一枝畫筆。", "在遠處的一個用 That is。"),
        sentenceQ(far([P("school")]), "遠處一所學校，不是醫院", "Which sentence is right?", "那不是醫院。哪一句對？", ["That aren't a hospital.", "That isn't hospitals.", "That isn't a hospital."], "That isn't a hospital.", "那不是醫院。", "that 指一個，否定用 isn't。"),
        sentenceQ(near([P("mouse")]), "近處一隻老鼠，不是倉鼠", "Which sentence is right?", "這是一隻老鼠。（近）哪一句對？", ["That is a mouse.", "These is a mouse.", "This is a mouse."], "This is a mouse.", "這是一隻老鼠。", "一個、在近處，用 This is。"),
        sentenceQ(far([P("kite")]), "遠處一隻風箏", "Which sentence is right?", "那是一隻風箏。（遠）哪一句對？", ["This is a kite.", "That are a kite.", "That is a kite."], "That is a kite.", "那是一隻風箏。", "在遠處的一個用 That is。"),
        sentenceQ(near([P("tiger", 2)]), "近處兩隻老虎", "Which sentence is right?", "這些是老虎。（近）哪一句對？", ["This are tigers.", "Those are tigers.", "These are tigers."], "These are tigers.", "這些是老虎。", "很多、在近處，用 These are。"),
        sentenceQ(far([P("ufo", 2)], "dusk"), "遠處兩個飛碟", "Which sentence is right?", "那些是飛碟。（遠）哪一句對？", ["These are UFOs.", "Those is UFOs.", "Those are UFOs."], "Those are UFOs.", "那些是飛碟。", "在遠處的很多個用 Those are。"),
        sentenceQ(near([P("boot", 2)]), "近處兩雙靴子", "Which sentence is right?", "這些是靴子。（近）哪一句對？", ["This are boots.", "Those are boots.", "These are boots."], "These are boots.", "這些是靴子。", "很多、在近處，用 These are。"),
        sentenceQ(far([P("coach")]), "遠處一輛公車", "Which sentence is right?", "那是一輛公車。（遠）哪一句對？", ["This is a bus.", "That are a bus.", "That is a bus."], "That is a bus.", "那是一輛公車。", "在遠處的一個用 That is。"),
        orderQ(near([P("sock", 2)]), "近處兩隻襪子", ["socks", "are", "These"], ["These is socks.", "Those are socks.", "These are socks."], "These are socks.", "這些是襪子。", "很多、在近處，用 These are。"),
        sentenceQ(far([P("star", 3)], "dusk"), "遠處星星，不是飛碟", "Which sentence is right?", "那些不是飛碟。哪一句對？", ["Those isn't UFOs.", "Those aren't UFO.", "Those aren't UFOs."], "Those aren't UFOs.", "那些不是飛碟。", "those 指很多，否定用 aren't。"),
        challenge(word(near([P("robot")]), "近處一個機器人", "___ is a robot.", "這是一個機器人。（近）", ["That", "Those", "This"], "This", "一個、在近處，用 This。")),
        challenge(word(far([P("lamp", 3)]), "遠處三盞燈", "___ are lamps.", "那些是燈。（遠）", ["These", "This", "Those"], "Those", "很多、在遠處，用 Those。"))
      ]),
    unit(8, "Who / What 問句", "Who is she? · What is it?",
      "Who asks about people. What asks about things.",
      "問人用 Who，問東西用 What。一個人用 is，很多人用 are。最後 2 題是挑戰題。",
      [{ say: "who", zh: "誰・人" }, { say: "what", zh: "什麼・東西" }],
      [
        sentenceQ(pic("meadow", [P("girl", 2)]), "Sam 和 Kate", "Who are they?", "他們是誰？選回答。", ["They is Sam and Kate.", "They am Sam and Kate.", "They're Sam and Kate."], "They're Sam and Kate.", "他們是 Sam 和 Kate。", "they 的縮寫回答是 They're。"),
        sentenceQ(pic("meadow", [P("girl")]), "Kate", "Who is she?", "她是誰？選回答。", ["She are Kate.", "She am Kate.", "She's Kate."], "She's Kate.", "她是 Kate。", "she 的縮寫回答是 She's。"),
        sentenceQ(pic("meadow", [P("hat")]), "一頂帽子", "What is it?", "它是什麼？選回答。", ["It are a hat.", "It's an hat.", "It's a hat."], "It's a hat.", "它是一頂帽子。", "東西用 What，it 的縮寫是 It's。"),
        sentenceQ(pic("meadow", [P("boy")]), "Tom", "Who are you?", "你是誰？選回答。", ["I are Tom.", "I is Tom.", "I'm Tom."], "I'm Tom.", "我是 Tom。", "回答 Who are you? 用 I'm。"),
        sentenceQ(near([P("mouse")]), "近處一隻老鼠", "What is this?", "這是什麼？選回答。", ["It are a mouse.", "It's an mouse.", "It's a mouse."], "It's a mouse.", "這是一隻老鼠。", "近處的東西問 What is this?"),
        sentenceQ(pic("meadow", [P("boy")]), "他是 Ron", "He is Ron.", "他是 Ron。選問句和回答。", ["What is he? He is Ron.", "Who are he? He is Ron.", "Who is he? He is Ron."], "Who is he? He is Ron.", "他是誰？他是 Ron。", "問人用 Who is he?"),
        sentenceQ(pic("meadow", [P("boy"), P("girl")]), "Ron 和 Ann", "They are Ron and Ann.", "他們是 Ron 和 Ann。選問句和回答。", ["What are they? They are Ron and Ann.", "Who is they? They are Ron and Ann.", "Who are they? They are Ron and Ann."], "Who are they? They are Ron and Ann.", "他們是誰？他們是 Ron 和 Ann。", "很多人用 Who are they?"),
        sentenceQ(far([P("balloon", 3)]), "遠處三顆氣球", "Those are balloons.", "那些是氣球。選問句和回答。", ["Who are those? They are balloons.", "What is those? They are balloons.", "What are those? They are balloons."], "What are those? They are balloons.", "那些是什麼？它們是氣球。", "問遠處的很多東西用 What are those?"),
        sentenceQ(pic("meadow", [P("girl")]), "她是 Ann", "She is Ann.", "她是 Ann。選問句和回答。", ["What is she? She is Ann.", "Who are she? She is Ann.", "Who is she? She is Ann."], "Who is she? She is Ann.", "她是誰？她是 Ann。", "問人用 Who is she?"),
        sentenceQ(near([P("house")]), "近處一棟房子", "This is a house.", "這是一棟房子。選問句和回答。", ["Who is this? It is a house.", "What are this? It is a house.", "What is this? It is a house."], "What is this? It is a house.", "這是什麼？它是一棟房子。", "問近處的東西用 What is this?"),
        sentenceQ(pic("meadow", [P("boy")]), "他是 Jack", "Who is he?", "他是誰？選回答。", ["He are Jack.", "He am Jack.", "He's Jack."], "He's Jack.", "他是 Jack。", "問人用 Who，he 的縮寫是 He's。"),
        sentenceQ(pic("meadow", [P("boy"), P("girl")]), "Jack 和 Stella", "Who are they?", "他們是誰？選回答。", ["They is Jack and Stella.", "They am Jack and Stella.", "They're Jack and Stella."], "They're Jack and Stella.", "他們是 Jack 和 Stella。", "很多人用 They're。"),
        sentenceQ(pic("meadow", [P("house")]), "一棟房子", "What is it?", "它是什麼？選回答。", ["It are a house.", "It's an house.", "It's a house."], "It's a house.", "它是一棟房子。", "東西用 What，It's a house。"),
        sentenceQ(near([P("balloon", 3)]), "近處氣球", "What are they?", "它們是什麼？選回答。", ["They is balloons.", "They're balloon.", "They're balloons."], "They're balloons.", "它們是氣球。", "很多東西用 They're。"),
        orderQ(near([P("hat", 2)]), "近處兩頂帽子", ["What", "are", "these", "They", "are", "hats"], ["What is these? They are hats.", "Who are these? They are hats.", "What are these? They are hats."], "What are these? They are hats.", "這些是什麼？它們是帽子。", "問近處的很多東西用 What are these?"),
        sentenceQ(pic("meadow", [P("girl")]), "她是 Kim", "Who is she?", "她是誰？選回答。", ["She are Kim.", "She am Kim.", "She is Kim."], "She is Kim.", "她是 Kim。", "問人用 Who is she?"),
        orderQ(pic("meadow", [P("ball", 3)]), "三顆球", ["What", "are", "they", "They", "are", "balls"], ["Who are they? They are balls.", "What is they? They are balls.", "What are they? They are balls."], "What are they? They are balls.", "它們是什麼？它們是球。", "問東西用 What are they?"),
        sentenceQ(pic("meadow", [P("frog")]), "一隻青蛙", "What is it?", "它是什麼？選回答。", ["It are a frog.", "It's an frog.", "It's a frog."], "It's a frog.", "它是一隻青蛙。", "東西用 What，It's a frog。"),
        challenge(sentenceQ(pic("meadow", [P("boy")]), "他是 Ben", "He is Ben.", "他是 Ben。選問句和回答。", ["What is he? He is Ben.", "Who are he? He is Ben.", "Who is he? He is Ben."], "Who is he? He is Ben.", "他是誰？他是 Ben。", "問人用 Who is he?")),
        challenge(sentenceQ(pic("meadow", [P("lamp")]), "一盞燈", "What is it?", "它是什麼？選回答。", ["It are a lamp.", "It's an lamp.", "It's a lamp."], "It's a lamp.", "它是一盞燈。", "東西用 What，It's a lamp."))
      ]),
    unit("1-2", "Unit 1–2 複習", "a / an · plurals",
      "Choose a or an. One thing stays singular. More than one adds s or es.",
      "複習 a/an 和規則複數。一個不加 s，很多個加 s 或 es。",
      [{ say: "a", zh: "子音前面" }, { say: "an", zh: "母音前面" }, { say: "they", zh: "他們" }],
      [
        word(pic("meadow", [P("girl")]), "一個女孩", "It is ___ girl.", "這是一個女孩。", ["an", "a", "girls"], "a", "girl 是子音開頭，用 a。"),
        word(pic("meadow", [P("eraser")]), "一塊橡皮擦", "It is ___ eraser.", "這是一塊橡皮擦。", ["a", "erasers", "an"], "an", "eraser 是母音開頭，用 an。"),
        sentenceQ(pic("meadow", [P("tree", 2)]), "兩棵樹", "Which sentence is right?", "它們是樹。哪一句對？", ["They are tree.", "They are treeses.", "They are trees."], "They are trees.", "它們是樹。", "tree 加 s：trees。"),
        sentenceQ(pic("meadow", [P("book", 4)]), "四本書", "Which sentence is right?", "它們是書。哪一句對？", ["They are book.", "They are bookes.", "They are books."], "They are books.", "它們是書。", "book 加 s：books。"),
        sentenceQ(pic("meadow", [P("peach", 3)]), "三顆桃子", "Which sentence is right?", "它們是桃子。哪一句對？", ["They are peach.", "They are peachs.", "They are peaches."], "They are peaches.", "它們是桃子。", "peach 結尾是 ch，加 es。"),
        word(pic("meadow", [P("student")]), "一位學生", "It is ___ student.", "這是一位學生。", ["an", "students", "a"], "a", "只有一個，用 a student。"),
        sentenceQ(pic("meadow", [P("bus", 2)]), "兩輛公車", "Which sentence is right?", "它們是公車。哪一句對？", ["They are bus.", "They are buss.", "They are buses."], "They are buses.", "它們是公車。", "bus 結尾是 s，加 es。"),
        sentenceQ(pic("meadow", [P("hat")]), "一頂帽子", "Which sentence is right?", "只有一頂帽子。哪一句對？", ["It is hats.", "It is an hat.", "It is a hat."], "It is a hat.", "這是一頂帽子。", "只有一個，用 a hat。"),
        sentenceQ(pic("meadow", [P("dish", 9)]), "很多盤子", "Which sentence is right?", "它們是盤子。哪一句對？", ["They are dish.", "They are dishs.", "They are dishes."], "They are dishes.", "它們是盤子。", "dish 結尾是 sh，加 es。"),
        sentenceQ(pic("meadow", [P("dog")]), "一隻狗", "Which sentence is right?", "只有一隻狗。哪一句對？", ["It is dogs.", "It is an dog.", "It is a dog."], "It is a dog.", "這是一隻狗。", "只有一個，用 a dog。"),
        sentenceQ(pic("meadow", [P("bear", 2)]), "兩隻熊", "Which sentence is right?", "它們是熊。哪一句對？", ["They are bear.", "They are beares.", "They are bears."], "They are bears.", "它們是熊。", "bear 加 s：bears。"),
        sentenceQ(pic("meadow", [P("ant")]), "一隻螞蟻", "Which sentence is right?", "這是一隻螞蟻。哪一句對？", ["It is a ant.", "It is ants.", "It is an ant."], "It is an ant.", "這是一隻螞蟻。", "ant 是母音開頭，用 an。"),
        sentenceQ(pic("meadow", [P("octopus", 2)]), "兩隻章魚", "Which sentence is right?", "它們是章魚。哪一句對？", ["They are octopus.", "They are octopuss.", "They are octopuses."], "They are octopuses.", "它們是章魚。", "octopus 結尾是 s，加 es。"),
        sentenceQ(pic("meadow", [P("desk")]), "一張書桌", "Which sentence is right?", "只有一張書桌。哪一句對？", ["It is desks.", "It is an desk.", "It is a desk."], "It is a desk.", "這是一張書桌。", "只有一個，用 a desk。"),
        sentenceQ(pic("meadow", [P("fox", 2)]), "兩隻狐狸", "Which sentence is right?", "它們是狐狸。哪一句對？", ["They are fox.", "They are foxs.", "They are foxes."], "They are foxes.", "它們是狐狸。", "fox 結尾是 x，加 es。"),
        sentenceQ(pic("meadow", [P("watch", 2)]), "兩隻手錶", "Which sentence is right?", "它們是手錶。哪一句對？", ["They are watch.", "They are watchs.", "They are watches."], "They are watches.", "它們是手錶。", "watch 結尾是 ch，加 es。")
      ]),
    unit("3-6", "Unit 3–6 複習", "pronouns · be · questions",
      "I am. He is. They are. I'm. isn't. aren't.",
      "複習代名詞、be、縮寫、否定和問句簡答。",
      [{ say: "I'm", zh: "I am" }, { say: "He's", zh: "he is" }, { say: "They're", zh: "they are" }, { say: "isn't", zh: "is not" }],
      [
        sentenceQ(pic("meadow", [P("teacher")]), "一位老師", "Which sentence is right?", "你是老師。哪一句對？", ["You is a teacher.", "You am a teacher.", "You are a teacher."], "You are a teacher.", "你是老師。", "you 後面用 are。"),
        sentenceQ(pic("meadow", [P("doctor")]), "一位醫生", "Which sentence is right?", "他是醫生。哪一句對？", ["He are a doctor.", "He am a doctor.", "He is a doctor."], "He is a doctor.", "他是醫生。", "he 後面用 is。"),
        sentenceQ(pic("meadow", [P("student", 2)]), "兩個學生", "Which sentence is right?", "我們是學生。哪一句對？", ["We is students.", "We am students.", "We are students."], "We are students.", "我們是學生。", "we 後面用 are。"),
        sentenceQ(pic("meadow", [P("book")]), "一本書", "Which sentence is right?", "它是一本書。哪一句對？", ["It are a book.", "It am a book.", "It is a book."], "It is a book.", "它是一本書。", "it 後面用 is。"),
        sentenceQ(pic("meadow", [P("hat", 2)]), "兩頂帽子", "Which sentence is right?", "它們是帽子。哪一句對？", ["They is hats.", "They am hats.", "They are hats."], "They are hats.", "它們是帽子。", "they 後面用 are。"),
        sentenceQ(pic("meadow", [P("boy")]), "Tom", "Which sentence is right?", "我是 Tom。哪一句對？", ["I are Tom.", "I is Tom.", "I am Tom."], "I am Tom.", "我是 Tom。", "說自己用 I am。"),
        sentenceQ(pic("meadow", [P("baker", 2)]), "兩位麵包師", "Which sentence is right?", "你們是麵包師。哪一句對？", ["You is bakers.", "You am bakers.", "You are bakers."], "You are bakers.", "你們是麵包師。", "you 後面用 are。"),
        sentenceQ(pic("meadow", [P("girl")]), "Kate", "Which sentence is right?", "她是 Kate。哪一句對？", ["She are Kate.", "She am Kate.", "She is Kate."], "She is Kate.", "她是 Kate。", "she 後面用 is。"),
        sentenceQ(pic("meadow", [P("pencil")]), "一枝鉛筆", "Which short form is right?", "它是鉛筆。選縮寫。", ["It are a pencil.", "It am a pencil.", "It's a pencil."], "It's a pencil.", "它是一枝鉛筆。", "It is 縮成 It's。"),
        sentenceQ(pic("meadow", [P("police", 2)]), "兩位警察", "Which short form is right?", "我們是警察。選縮寫。", ["We is police officers.", "We am police officers.", "We're police officers."], "We're police officers.", "我們是警察。", "We are 縮成 We're。"),
        sentenceQ(pic("meadow", [P("singer", 2)]), "兩位歌手", "Which short form is right?", "他們是歌手。選縮寫。", ["They is singers.", "They am singers.", "They're singers."], "They're singers.", "他們是歌手。", "They are 縮成 They're。"),
        sentenceQ(pic("meadow", [P("student")]), "一位學生", "Which short form is right?", "你是學生。選縮寫。", ["You is a student.", "You am a student.", "You're a student."], "You're a student.", "你是學生。", "You are 縮成 You're。"),
        sentenceQ(pic("meadow", [P("dancer")]), "一位舞者", "Which short form is right?", "我是舞者。選縮寫。", ["I is a dancer.", "I are a dancer.", "I'm a dancer."], "I'm a dancer.", "我是舞者。", "I am 縮成 I'm。"),
        sentenceQ(pic("meadow", [P("firefighter")]), "一位消防員", "Which short form is right?", "他是消防員。選縮寫。", ["He are a firefighter.", "He am a firefighter.", "He's a firefighter."], "He's a firefighter.", "他是消防員。", "He is 縮成 He's。"),
        sentenceQ(pic("meadow", [P("king")]), "一位國王，不是女王", "Which short form is right?", "他是國王。選縮寫。", ["He are a king.", "He am a king.", "He's a king."], "He's a king.", "他是國王。", "He is 縮成 He's。"),
        sentenceQ(pic("meadow", [P("bus")]), "一位公車司機", "Which short form is right?", "她是公車司機。選縮寫。", ["She are a bus driver.", "She am a bus driver.", "She's a bus driver."], "She's a bus driver.", "她是公車司機。", "She is 縮成 She's。")
      ]),
    unit("7-8", "Unit 7–8 複習", "this / that · who / what",
      "This and these are near. That and those are far. Who is for people. What is for things.",
      "近的用 this、these，遠的用 that、those。問人用 Who，問東西用 What。",
      [{ say: "this", zh: "這・近" }, { say: "that", zh: "那・遠" }, { say: "these", zh: "這些・近" }, { say: "those", zh: "那些・遠" }, { say: "who", zh: "誰" }, { say: "what", zh: "什麼" }],
      [
        sentenceQ(far([P("bird")]), "遠處一隻鳥", "Which sentence is right?", "那是一隻鳥。（遠）哪一句對？", ["This is a bird.", "That are a bird.", "That is a bird."], "That is a bird.", "那是一隻鳥。", "遠處的一個用 That is。"),
        sentenceQ(near([P("cat", 3)]), "近處三隻貓", "Which sentence is right?", "這些是貓。（近）哪一句對？", ["This are cats.", "Those are cats.", "These are cats."], "These are cats.", "這些是貓。", "近處的很多個用 These are。"),
        sentenceQ(far([P("balloon", 3)]), "遠處氣球", "Which sentence is right?", "那些是氣球。（遠）哪一句對？", ["These are balloons.", "Those is balloons.", "Those are balloons."], "Those are balloons.", "那些是氣球。", "遠處的很多個用 Those are。"),
        sentenceQ(near([P("mouse")]), "近處一隻老鼠", "Which sentence is right?", "這是一隻老鼠。（近）哪一句對？", ["That is a mouse.", "These is a mouse.", "This is a mouse."], "This is a mouse.", "這是一隻老鼠。", "近處的一個用 This is。"),
        sentenceQ(near([P("hamster")]), "近處一隻倉鼠", "What is this?", "這是什麼？選回答。", ["It are a hamster.", "It's an hamster.", "It's a hamster."], "It's a hamster.", "這是一隻倉鼠。", "問近處的東西用 What is this?"),
        sentenceQ(far([P("house")]), "遠處一棟房子", "What is that?", "那是什麼？選問句和回答。", ["Who is that? It is a house.", "What are that? It is a house.", "What is that? It is a house."], "What is that? It is a house.", "那是什麼？它是一棟房子。", "問遠處的東西用 What is that?"),
        sentenceQ(pic("meadow", [P("girl")]), "她是 Ann", "Who is she?", "她是誰？選問句和回答。", ["What is she? She's Ann.", "Who are she? She's Ann.", "Who is she? She's Ann."], "Who is she? She's Ann.", "她是誰？她是 Ann。", "問人用 Who is she?"),
        sentenceQ(near([P("balloon", 3)]), "近處氣球", "What are they?", "它們是什麼？選問句和回答。", ["Who are they? They're balloons.", "What is they? They're balloons.", "What are they? They're balloons."], "What are they? They're balloons.", "它們是什麼？它們是氣球。", "問東西用 What are they?"),
        sentenceQ(near([P("apple", 3)]), "近處三顆蘋果", "Which sentence is right?", "這些是蘋果。（近）哪一句對？", ["This are apples.", "Those are apples.", "These are apples."], "These are apples.", "這些是蘋果。", "近處的很多個用 These are。"),
        sentenceQ(far([P("hamster")]), "遠處一隻倉鼠", "Which sentence is right?", "那是一隻倉鼠。（遠）哪一句對？", ["This is a hamster.", "That are a hamster.", "That is a hamster."], "That is a hamster.", "那是一隻倉鼠。", "遠處的一個用 That is。"),
        sentenceQ(far([P("bird")]), "遠處一隻鳥，不是狗", "Which sentence is right?", "那不是狗。哪一句對？", ["That aren't a dog.", "That isn't dogs.", "That isn't a dog."], "That isn't a dog.", "那不是狗。", "that 指一個，否定用 isn't。"),
        sentenceQ(near([P("crayon", 3)]), "近處蠟筆，不是鉛筆", "Which sentence is right?", "這些不是鉛筆。哪一句對？", ["These isn't pencils.", "These aren't pencil.", "These aren't pencils."], "These aren't pencils.", "這些不是鉛筆。", "these 的否定是 aren't。"),
        sentenceQ(pic("meadow", [P("desk")]), "一張書桌", "What is it?", "它是什麼？選問句和回答。", ["Who is it? It's a desk.", "What are it? It's a desk.", "What is it? It's a desk."], "What is it? It's a desk.", "它是什麼？它是一張書桌。", "問東西用 What is it?"),
        sentenceQ(pic("meadow", [P("boy"), P("girl")]), "Kate 和 John", "Who are they?", "他們是誰？選問句和回答。", ["What are they? They're Kate and John.", "Who is they? They're Kate and John.", "Who are they? They're Kate and John."], "Who are they? They're Kate and John.", "他們是誰？他們是 Kate 和 John。", "問人用 Who are they?"),
        sentenceQ(near([P("apple")]), "近處一顆蘋果", "Which sentence is right?", "這是一顆蘋果。（近）哪一句對？", ["These are an apple.", "This are an apple.", "This is an apple."], "This is an apple.", "這是一顆蘋果。", "近處的一個用 This is，apple 前面用 an。"),
        sentenceQ(far([P("apple", 3)]), "遠處三顆蘋果", "Which sentence is right?", "那些是蘋果。（遠）哪一句對？", ["These are apples.", "Those is apples.", "Those are apples."], "Those are apples.", "那些是蘋果。", "遠處的很多個用 Those are。")
      ])
  ];

  /* AUDIO_MAP_START */
var AUDIO = {
  "Chiikawa": "audio/s-001.mp3",
  "Hachiware": "audio/s-002.mp3",
  "Usagi": "audio/s-003.mp3",
  "Momonga": "audio/s-004.mp3",
  "Kurimanju": "audio/s-005.mp3",
  "Rakko": "audio/s-006.mp3",
  "a": "audio/s-007.mp3",
  "an": "audio/s-008.mp3",
  "I": "audio/s-009.mp3",
  "you": "audio/s-010.mp3",
  "he": "audio/s-011.mp3",
  "she": "audio/s-012.mp3",
  "it": "audio/s-013.mp3",
  "we": "audio/s-014.mp3",
  "they": "audio/s-015.mp3",
  "I'm": "audio/s-016.mp3",
  "You're": "audio/s-017.mp3",
  "He's": "audio/s-018.mp3",
  "She's": "audio/s-019.mp3",
  "It's": "audio/s-020.mp3",
  "We're": "audio/s-021.mp3",
  "They're": "audio/s-022.mp3",
  "I'm not": "audio/s-023.mp3",
  "isn't": "audio/s-024.mp3",
  "aren't": "audio/s-025.mp3",
  "this": "audio/s-026.mp3",
  "that": "audio/s-027.mp3",
  "these": "audio/s-028.mp3",
  "those": "audio/s-029.mp3",
  "who": "audio/s-030.mp3",
  "what": "audio/s-031.mp3",
  "Yes": "audio/s-032.mp3",
  "No": "audio/s-033.mp3",
  "It is a boy.": "audio/s-034.mp3",
  "It is an insect.": "audio/s-035.mp3",
  "It is an apple.": "audio/s-036.mp3",
  "It is an eraser.": "audio/s-037.mp3",
  "It is a desk.": "audio/s-038.mp3",
  "It is an ant.": "audio/s-039.mp3",
  "It is a hat.": "audio/s-040.mp3",
  "It is an elephant.": "audio/s-041.mp3",
  "It is an umbrella.": "audio/s-042.mp3",
  "It is a pencil.": "audio/s-043.mp3",
  "It is a robot.": "audio/s-044.mp3",
  "It is an owl.": "audio/s-045.mp3",
  "I see three cats.": "audio/s-046.mp3",
  "I see four books.": "audio/s-047.mp3",
  "I see five oranges.": "audio/s-048.mp3",
  "I have two watches.": "audio/s-049.mp3",
  "I see nine dishes.": "audio/s-050.mp3",
  "They are umbrellas.": "audio/s-051.mp3",
  "They are buses.": "audio/s-052.mp3",
  "They are foxes.": "audio/s-053.mp3",
  "They are eggs.": "audio/s-054.mp3",
  "I see two cups.": "audio/s-055.mp3",
  "They are benches.": "audio/s-056.mp3",
  "I am a doctor.": "audio/s-057.mp3",
  "He is a teacher.": "audio/s-058.mp3",
  "It is a dog.": "audio/s-059.mp3",
  "You are a dancer.": "audio/s-060.mp3",
  "She is a queen.": "audio/s-061.mp3",
  "He's a teacher.": "audio/s-062.mp3",
  "You're a singer.": "audio/s-063.mp3",
  "It's a tree.": "audio/s-064.mp3",
  "I'm a dancer.": "audio/s-065.mp3",
  "She is a nurse.": "audio/s-066.mp3",
  "It's a lamp.": "audio/s-067.mp3",
  "They are bears.": "audio/s-068.mp3",
  "They are cats.": "audio/s-069.mp3",
  "They are brushes.": "audio/s-070.mp3",
  "You are boys.": "audio/s-071.mp3",
  "We are girls.": "audio/s-072.mp3",
  "We're Kate and Jane.": "audio/s-073.mp3",
  "You're doctors.": "audio/s-074.mp3",
  "They're boxes.": "audio/s-075.mp3",
  "They are singers.": "audio/s-076.mp3",
  "I am an artist.": "audio/s-077.mp3",
  "They are pandas.": "audio/s-078.mp3",
  "You are clowns.": "audio/s-079.mp3",
  "She is not a cook.": "audio/s-080.mp3",
  "It is not an apple.": "audio/s-081.mp3",
  "I am not a dentist.": "audio/s-082.mp3",
  "We are not teachers.": "audio/s-083.mp3",
  "You are not Tom.": "audio/s-084.mp3",
  "They are not bears.": "audio/s-085.mp3",
  "They aren't trees.": "audio/s-086.mp3",
  "She is not a doctor.": "audio/s-087.mp3",
  "You aren't firefighters.": "audio/s-088.mp3",
  "I'm not an artist.": "audio/s-089.mp3",
  "It is not a robot.": "audio/s-090.mp3",
  "We aren't clowns.": "audio/s-091.mp3",
  "Is she a princess?": "audio/s-092.mp3",
  "Are they reporters?": "audio/s-093.mp3",
  "Are you a firefighter?": "audio/s-094.mp3",
  "Yes, he is.": "audio/s-095.mp3",
  "No, it isn't.": "audio/s-096.mp3",
  "Yes, they are.": "audio/s-097.mp3",
  "No, we aren't.": "audio/s-098.mp3",
  "Yes, I am.": "audio/s-099.mp3",
  "Is she a bus driver?": "audio/s-100.mp3",
  "Yes, we are.": "audio/s-101.mp3",
  "Yes, it is.": "audio/s-102.mp3",
  "No, they aren't.": "audio/s-103.mp3",
  "This is a hamster.": "audio/s-104.mp3",
  "These are flowers.": "audio/s-105.mp3",
  "That is a bird.": "audio/s-106.mp3",
  "Those are stars.": "audio/s-107.mp3",
  "These are crayons.": "audio/s-108.mp3",
  "These aren't boots.": "audio/s-109.mp3",
  "This is an apple.": "audio/s-110.mp3",
  "Those are airplanes.": "audio/s-111.mp3",
  "That is a paintbrush.": "audio/s-112.mp3",
  "That isn't a hospital.": "audio/s-113.mp3",
  "This is a robot.": "audio/s-114.mp3",
  "Those are lamps.": "audio/s-115.mp3",
  "They're Sam and Kate.": "audio/s-116.mp3",
  "She's Kate.": "audio/s-117.mp3",
  "It's a hat.": "audio/s-118.mp3",
  "I'm Tom.": "audio/s-119.mp3",
  "It's a mouse.": "audio/s-120.mp3",
  "Who is he? He is Ron.": "audio/s-121.mp3",
  "Who are they? They are Ron and Ann.": "audio/s-122.mp3",
  "What are those? They are balloons.": "audio/s-123.mp3",
  "Who is she? She is Ann.": "audio/s-124.mp3",
  "What is this? It is a house.": "audio/s-125.mp3",
  "Who is he? He is Ben.": "audio/s-126.mp3",
  "It is a girl.": "audio/s-127.mp3",
  "It is a teacher.": "audio/s-128.mp3",
  "It is a cat.": "audio/s-129.mp3",
  "It is a house.": "audio/s-130.mp3",
  "It is a school.": "audio/s-131.mp3",
  "It is an orange.": "audio/s-132.mp3",
  "It is an igloo.": "audio/s-133.mp3",
  "It is a park.": "audio/s-134.mp3",
  "I see two apples.": "audio/s-135.mp3",
  "I see two girls.": "audio/s-136.mp3",
  "I see two hats.": "audio/s-137.mp3",
  "I see two octopuses.": "audio/s-138.mp3",
  "They are peaches.": "audio/s-139.mp3",
  "They are students.": "audio/s-140.mp3",
  "They are socks.": "audio/s-141.mp3",
  "They are pencils.": "audio/s-142.mp3",
  "She is a doctor.": "audio/s-143.mp3",
  "He is a king.": "audio/s-144.mp3",
  "It is a book.": "audio/s-145.mp3",
  "It is an octopus.": "audio/s-146.mp3",
  "I'm a singer.": "audio/s-147.mp3",
  "You are a student.": "audio/s-148.mp3",
  "He is a cook.": "audio/s-149.mp3",
  "It is a watch.": "audio/s-150.mp3",
  "We're students.": "audio/s-151.mp3",
  "They are books.": "audio/s-152.mp3",
  "We're police officers.": "audio/s-153.mp3",
  "He's a dentist.": "audio/s-154.mp3",
  "They're rabbits.": "audio/s-155.mp3",
  "They are firefighters.": "audio/s-156.mp3",
  "They are dancers.": "audio/s-157.mp3",
  "They are watches.": "audio/s-158.mp3",
  "I'm not a singer.": "audio/s-159.mp3",
  "We aren't singers.": "audio/s-160.mp3",
  "You aren't a police officer.": "audio/s-161.mp3",
  "He isn't a dentist.": "audio/s-162.mp3",
  "It is not a pencil.": "audio/s-163.mp3",
  "They aren't pencils.": "audio/s-164.mp3",
  "It isn't a cat.": "audio/s-165.mp3",
  "They are not trees.": "audio/s-166.mp3",
  "Are they cooks?": "audio/s-167.mp3",
  "Is it a school?": "audio/s-168.mp3",
  "Are you a farmer?": "audio/s-169.mp3",
  "Is she an artist?": "audio/s-170.mp3",
  "Are they monkeys?": "audio/s-171.mp3",
  "No, he isn't.": "audio/s-172.mp3",
  "This is a mouse.": "audio/s-173.mp3",
  "That is a kite.": "audio/s-174.mp3",
  "These are tigers.": "audio/s-175.mp3",
  "Those are UFOs.": "audio/s-176.mp3",
  "These are boots.": "audio/s-177.mp3",
  "That is a bus.": "audio/s-178.mp3",
  "These are socks.": "audio/s-179.mp3",
  "Those aren't UFOs.": "audio/s-180.mp3",
  "He's Jack.": "audio/s-181.mp3",
  "They're Jack and Stella.": "audio/s-182.mp3",
  "It's a house.": "audio/s-183.mp3",
  "They're balloons.": "audio/s-184.mp3",
  "What are these? They are hats.": "audio/s-185.mp3",
  "She is Kim.": "audio/s-186.mp3",
  "What are they? They are balls.": "audio/s-187.mp3",
  "It's a frog.": "audio/s-188.mp3",
  "They are trees.": "audio/s-189.mp3",
  "It is a student.": "audio/s-190.mp3",
  "They are dishes.": "audio/s-191.mp3",
  "They are octopuses.": "audio/s-192.mp3",
  "You are a teacher.": "audio/s-193.mp3",
  "He is a doctor.": "audio/s-194.mp3",
  "We are students.": "audio/s-195.mp3",
  "They are hats.": "audio/s-196.mp3",
  "I am Tom.": "audio/s-197.mp3",
  "You are bakers.": "audio/s-198.mp3",
  "She is Kate.": "audio/s-199.mp3",
  "It's a pencil.": "audio/s-200.mp3",
  "They're singers.": "audio/s-201.mp3",
  "You're a student.": "audio/s-202.mp3",
  "He's a firefighter.": "audio/s-203.mp3",
  "He's a king.": "audio/s-204.mp3",
  "She's a bus driver.": "audio/s-205.mp3",
  "These are cats.": "audio/s-206.mp3",
  "Those are balloons.": "audio/s-207.mp3",
  "It's a hamster.": "audio/s-208.mp3",
  "What is that? It is a house.": "audio/s-209.mp3",
  "Who is she? She's Ann.": "audio/s-210.mp3",
  "What are they? They're balloons.": "audio/s-211.mp3",
  "These are apples.": "audio/s-212.mp3",
  "That is a hamster.": "audio/s-213.mp3",
  "That isn't a dog.": "audio/s-214.mp3",
  "These aren't pencils.": "audio/s-215.mp3",
  "What is it? It's a desk.": "audio/s-216.mp3",
  "Who are they? They're Kate and John.": "audio/s-217.mp3",
  "Those are apples.": "audio/s-218.mp3"
};
  /* AUDIO_MAP_END */

  function allLines() {
    var out = [];
    var seen = {};
    function add(s) {
      if (!s || seen[s]) return;
      seen[s] = 1;
      out.push(s);
    }
    HEAR.forEach(add);
    UNITS.forEach(function (u) { u.questions.forEach(function (q) { add(q.sentence); }); });
    return out;
  }

  function validate(units) {
    var errors = [];
    var banned = ["amn't", "childs", "childrens", "foots", "mouses", "applees", "toies", "candys", "boxs", "fishes", "yes, i'm.", "yes, he's.", "yes, she's.", "yes, it's.", "yes, we're.", "yes, they're.", "yes, you're.", "i isn't", "i aren't", "he aren't", "she aren't", "it aren't", "they isn't", "we isn't", "he are", "she are", "it are", "they is", "we is", "i is", "i are", "you is", "you am"];
    function hasPhrase(sentence, phrase) {
      var re = new RegExp("(^|[^a-z'])" + phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z']|$)", "i");
      return re.test(sentence.toLowerCase());
    }
    function checkArticles(sentence, where) {
      var re = /\b(a|an)\s+([A-Za-z]+)/g;
      var m;
      while ((m = re.exec(sentence))) {
        var art = m[1].toLowerCase();
        var w = m[2].toLowerCase();
        var vowel = "aeiou".indexOf(w.charAt(0)) >= 0;
        if (w === "hour" || w === "honest" || w === "honor") vowel = true;
        if (vowel && art !== "an") errors.push(where + " expected an before " + w);
        if (!vowel && art !== "a") errors.push(where + " expected a before " + w);
      }
    }
    function checkSentence(sentence, where) {
      if (!sentence) { errors.push("empty sentence " + where); return; }
      banned.forEach(function (phrase) { if (hasPhrase(sentence, phrase)) errors.push(where + " banned " + phrase + " in " + sentence); });
      checkArticles(sentence, where);
      if (/^Yes,/.test(sentence) && !/^Yes, (I am|you are|he is|she is|it is|we are|they are)\.$/.test(sentence)) errors.push("bad yes: " + sentence);
      if (/^No,/.test(sentence) && !/^No, (I'm not|you aren't|he isn't|she isn't|it isn't|we aren't|they aren't)\.$/.test(sentence)) errors.push("bad no: " + sentence);
      if (/^Am /.test(sentence) && !/^Am I\b/.test(sentence)) errors.push("bad Am: " + sentence);
      if (/^Is /.test(sentence) && !/^Is (he|she|it|this|that|Hachiware|Chiikawa|Usagi)\b/.test(sentence)) errors.push("bad Is: " + sentence);
      if (/^Are /.test(sentence) && !/^Are (you|we|they|these|those)\b/.test(sentence)) errors.push("bad Are: " + sentence);
    }
    function checkScene(scene, where) {
      if (!scene || !scene.cast || !scene.cast.length) { errors.push("empty scene " + where); return; }
      if (scene.bg && !BGS[scene.bg]) errors.push("bad bg " + scene.bg + " " + where);
      if (scene.far && scene.badge && scene.badge !== "遠") errors.push("far badge " + where);
      if (!scene.far && scene.badge === "遠") errors.push("near badge far " + where);
      scene.cast.forEach(function (c) {
        if (!c.who && !c.prop) errors.push("empty actor " + where);
        if (c.who && !WHOS[c.who]) errors.push("bad who " + c.who);
        if (c.prop && !PROPS[c.prop]) errors.push("bad prop " + c.prop);
        if (c.item && !PROPS[c.item]) errors.push("bad item " + c.item);
        if (c.mood && !MOODS[c.mood]) errors.push("bad mood " + c.mood);
      });
    }
    var irregular = ["mice", "children", "men", "women", "feet", "teeth", "fish", "sheep", "geese", "oxen", "people", "leaves", "knives", "babies", "cities", "candies", "parties", "stories", "puppies", "berries", "ladies", "fishes", "foots", "childs", "mouses", "toies", "octopi"];
    function scanPlural(text, where) {
      if (!text) return;
      irregular.forEach(function (w) { if (hasPhrase(text, w)) errors.push(where + " irregular " + w + " in " + text); });
      var ies = String(text).match(/\b[A-Za-z]+ies\b/g);
      if (ies) errors.push(where + " ies " + ies.join(",") + " in " + text);
    }
    if (!units || units.length !== 11) errors.push("need 11 rounds");
    units.forEach(function (u) {
      var n = u.questions ? u.questions.length : 0;
      var review = typeof u.id === "string";
      if (review) {
        if (n < 14) errors.push("review " + u.id + " count " + n);
        if ((u.questions || []).some(function (q) { return q.challenge; })) errors.push("review challenge " + u.id);
      } else {
        if (n < 16 || n > 22) errors.push("unit " + u.id + " count " + n);
        if (!u.questions || !u.questions[n - 1] || !u.questions[n - 1].challenge || !u.questions[n - 2] || !u.questions[n - 2].challenge) errors.push("unit " + u.id + " challenges must be last");
        if (u.questions && u.questions.slice(0, n - 2).some(function (q) { return q.challenge; })) errors.push("unit " + u.id + " early challenge");
      }
      (u.hear || []).forEach(function (h) { if (HEAR.indexOf(h.say) < 0) errors.push("hear missing " + h.say); });
      u.questions.forEach(function (q, qi) {
        var where = "U" + u.id + "Q" + (qi + 1);
        if (!q.hint || !q.meaning || !q.promptEn || !q.promptZh) errors.push("missing text " + where);
        checkSentence(q.sentence, where);
        if (u.id === 2) {
          scanPlural(q.sentence, where);
          scanPlural(q.promptEn, where + " prompt");
          scanPlural(q.promptZh, where + " zh");
          scanPlural(q.hint, where + " hint");
        }
        if (q.promptEn.indexOf("___") < 0) checkSentence(q.promptEn, where + " prompt");
        var seen = {};
        q.choices.forEach(function (c) {
          var v = typeof c === "string" ? c : c.id;
          if (seen[v]) errors.push("dup " + v + " " + where);
          seen[v] = 1;
          if (typeof c === "string" && u.id === 2) scanPlural(c, where + " choice");
        });
        if (q.type === "word") {
          if (q.promptEn.split("___").length !== 2) errors.push("blank " + where);
          if (q.choices.indexOf(q.answer) < 0) errors.push("answer missing " + where);
          if (q.sentence !== q.promptEn.split("___").join(q.answer)) errors.push("sentence mismatch " + where);
        } else if (q.type === "sentence") {
          if (q.choices.indexOf(q.answer) < 0) errors.push("answer missing " + where);
          if (q.sentence !== q.answer) errors.push("sentence mismatch " + where);
          checkScene(q.scene, where);
        } else if (q.type === "picture") {
          var found = false;
          q.choices.forEach(function (c) {
            if (!c || !c.id || !c.alt) errors.push("bad pic choice " + where);
            checkScene(c.scene, where + " " + (c && c.id));
            if (c && c.id === q.answer) found = true;
          });
          if (!found) errors.push("picture answer missing " + where);
        } else errors.push("bad type " + where);
        if (q.type !== "picture") checkScene(q.scene, where);
      });
    });
    if (AUDIO && Object.keys(AUDIO).length) {
      var lines = allLines();
      lines.forEach(function (line) { if (!AUDIO[line]) errors.push("missing audio: " + line); });
      Object.keys(AUDIO).forEach(function (key) {
        if (lines.indexOf(key) < 0) errors.push("extra audio: " + key);
        if (!/^audio\/.+\.mp3$/.test(AUDIO[key])) errors.push("bad path " + AUDIO[key]);
      });
    }
    return errors;
  }

  var PAGE = (typeof document !== "undefined" && document.body && document.body.getAttribute("data-page")) || "play";
  var MODE = (typeof document !== "undefined" && document.body && document.body.getAttribute("data-mode")) || "choice";

  function normalize(raw) {
    var s = String(raw == null ? "" : raw).toLowerCase();
    s = s.replace(/[\u2018\u2019\u201B\u2032`]/g, "'");
    s = s.replace(/[,，.。!！?？]/g, " ");
    s = s.replace(/\s+/g, " ").trim();
    var reps = [
      [/\bi'm\b/g, "i am"],
      [/\byou're\b/g, "you are"],
      [/\bhe's\b/g, "he is"],
      [/\bshe's\b/g, "she is"],
      [/\bit's\b/g, "it is"],
      [/\bwe're\b/g, "we are"],
      [/\bthey're\b/g, "they are"],
      [/\bthat's\b/g, "that is"],
      [/\bwhat's\b/g, "what is"],
      [/\bwho's\b/g, "who is"],
      [/\bisn't\b/g, "is not"],
      [/\bisnt\b/g, "is not"],
      [/\baren't\b/g, "are not"],
      [/\barent\b/g, "are not"],
      [/\bdon't\b/g, "do not"],
      [/\bdont\b/g, "do not"]
    ];
    var i;
    for (i = 0; i < reps.length; i++) s = s.replace(reps[i][0], reps[i][1]);
    return s.replace(/\s+/g, " ").trim();
  }

  function acceptedAnswers(q) {
    var list = [q.answer, q.sentence];
    if (q.also) list = list.concat(q.also);
    return list;
  }

  function sameAnswer(input, q) {
    var got = normalize(input);
    if (!got) return false;
    var list = acceptedAnswers(q);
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

  function gradeTarget(input, q) {
    var child = normTokens(input);
    var options = acceptedAnswers(q);
    var best = q.sentence;
    var bestDiff = 999;
    var i;
    for (i = 0; i < options.length; i++) {
      var diff = Math.abs(normTokens(options[i]).length - child.length);
      if (diff < bestDiff) { bestDiff = diff; best = options[i]; }
    }
    return best;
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

  var RETRY_CHEER = "改對了！";
  var RETRY_CHALLENGE = "挑戰題改對了！你好用心。";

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
    } catch (err) { /* speech is optional */ }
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

  function resetWrite() {
    state.attempts = 0;
    state.draft = "";
    state.showHint = false;
    state.pendingWrong = "";
  }

  var BOOK_KEY = "chiikawa-grammar-mistakes";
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
    if (!q || q.type === "picture" || !q.scene) return null;
    return el("div", { class: "pic-frame mistake-photo" }, drawScene(q.scene, q.alt || ""));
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
    if (MODE === "write" && item.wrong) you.appendChild(markedLine(diffMarks(item.wrong, gradeTarget(item.wrong, q)).childMarks, "diff-line"));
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
    card.appendChild(el("p", { class: "sublead", text: "Unit " + u.id + " " + u.title + " · " + items.length + " 題" }));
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
      el("p", { class: "sublead", text: "Yaha! Unit " + u.id + " 的錯題練習完成了。" }),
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
    if (state.results.length > state.qIndex) return;
    var q = quizQuestions()[state.qIndex];
    state.picked = value;
    state.results = state.results.concat([{ ok: value === q.answer, retry: false, wrong: value === q.answer ? "" : value }]);
    speak(q.sentence);
    render();
  }

  function finishWrite(ok, retry) {
    var q = quizQuestions()[state.qIndex];
    var wrong = retry ? (state.pendingWrong || state.draft || "") : (!ok ? (state.draft || state.pendingWrong || "") : "");
    state.picked = state.draft || " ";
    state.results = state.results.concat([{ ok: ok, retry: !!retry, wrong: wrong }]);
    state.pendingWrong = "";
    speak(q.sentence);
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

  function renderGate(app) {
    var friends = el("div", { class: "friend-row" });
    FRIENDS.forEach(function (f) {
      var b = el("button", { type: "button", class: "friend" });
      b.appendChild(portrait(f.id, "happy"));
      b.appendChild(el("span", { class: "en", lang: "en", text: f.en }));
      b.appendChild(el("span", { class: "zh", text: f.zh }));
      b.addEventListener("click", function () { speak(f.en); });
      friends.appendChild(b);
    });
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
      el("p", { class: "kicker", lang: "en", text: "Units 1–8" }),
      el("p", { class: "lead", text: "吉伊卡哇英文文法大冒險" }),
      el("p", { class: "sublead", text: "a/an、複數、be 動詞、問句。每單元課本題加 2 題挑戰，還有三回複習。選一種玩法。" }),
      el("p", { class: "caption", text: "點朋友，聽名字。 Tap a friend." }),
      friends,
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
        el("a", { href: "../chiikawa-grammar-u9-16/index.html" }, "Unit 9–16 文法"),
        " · ",
        el("a", { href: "../pronoun-adventure/index.html" }, "代名詞第一回")
      )
    ));
  }

  function renderHome(app) {
    var friends = el("div", { class: "friend-row" });
    FRIENDS.forEach(function (f) {
      var b = el("button", { type: "button", class: "friend" });
      b.appendChild(portrait(f.id, "happy"));
      b.appendChild(el("span", { class: "en", lang: "en", text: f.en }));
      b.appendChild(el("span", { class: "zh", text: f.zh }));
      b.addEventListener("click", function () { speak(f.en); });
      friends.appendChild(b);
    });
    var list = el("div", { class: "unit-list" });
    UNITS.forEach(function (u, i) {
      var tone = UNIT_TONES[i % UNIT_TONES.length];
      var edge = UNIT_EDGES[i % UNIT_EDGES.length];
      var card = el("button", { type: "button", class: "unit-card", "data-unit": String(u.id), style: "--tone:" + tone + ";--edge:" + edge + ";--e:" + edge });
      card.appendChild(el("span", { class: "unit-no", text: String(u.id) }));
      var copy = el("span", { class: "unit-copy" });
      copy.appendChild(el("span", { class: "unit-title", text: u.title }));
      copy.appendChild(el("span", { class: "unit-sub", lang: "en", text: u.sub }));
      card.appendChild(copy);
      card.appendChild(el("span", { class: "unit-count", text: u.questions.length + " 題" }));
      card.addEventListener("click", function () { startUnit(i); });
      list.appendChild(card);
    });
    var lead = MODE === "write" ? "看圖、自己寫、聽句子！" : "看圖、點答案、聽句子！";
    var sub = MODE === "write" ? "Write the answer. Units 1–8." : "Look, tap, and listen! Units 1–8.";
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
      friends,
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
        el("a", { href: "../chiikawa-grammar-u9-16/index.html" }, "Unit 9–16 文法")
      )
    ));
  }

  function renderRule(app) {
    var u = UNITS[state.unitIndex];
    var hearRow = el("div", { class: "hear-row" });
    (u.hear || []).forEach(function (h) {
      var b = el("button", { type: "button", class: "hear" });
      if (h.who) b.appendChild(portrait(h.who, "happy"));
      b.appendChild(el("span", { lang: "en", text: h.say }));
      b.appendChild(el("small", { text: h.zh }));
      b.addEventListener("click", function () { speak(h.say); });
      hearRow.appendChild(b);
    });
    var card = el("div", { class: "card" },
      el("p", { class: "kicker", text: "Unit " + u.id }),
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

  function markedLine(marks, cls) {
    var line = el("p", { class: cls, lang: "en" });
    marks.forEach(function (m, i) {
      if (i) line.appendChild(document.createTextNode(" "));
      line.appendChild(el("span", { class: m.bad ? "mark-bad" : "mark-good", text: m.text }));
    });
    return line;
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
      el("p", { class: "unit-label", text: (state.practice ? "錯題練習 · " : "Unit " + u.id + " · ") + u.title }),
      el("p", { class: "q-count", text: "第 " + (state.qIndex + 1) + " 題 / 共 " + round.length + " 題" }),
      el("div", { class: "bar", "aria-hidden": "true" }, el("span", { style: "width:" + pct + "%" })),
      stars
    );
    var layout = el("div", { class: "quiz-layout" });
    if (q.type !== "picture") layout.appendChild(el("div", { class: "pic-frame" }, drawScene(q.scene, q.alt)));
    var copy = el("div", { class: "quiz-copy" });
    var prompt = el("p", { class: "prompt-en", lang: "en" });
    if (q.type === "word") {
      var parts = q.promptEn.split("___");
      prompt.appendChild(document.createTextNode(parts[0]));
      prompt.appendChild(el("span", { class: "blank" + (finished ? " show" : ""), text: finished ? q.answer : "？" }));
      prompt.appendChild(document.createTextNode(parts[1] || ""));
    } else prompt.textContent = q.promptEn;
    if (q.challenge) copy.appendChild(el("p", { class: "challenge-badge", text: "⭐ 挑戰題" }));
    copy.appendChild(prompt);
    copy.appendChild(el("p", { class: "prompt-zh", text: q.promptZh }));
    if (q.tiles) {
      var tiles = el("div", { class: "tiles" });
      q.tiles.forEach(function (tile) { tiles.appendChild(el("span", { class: "tile", lang: "en", text: tile })); });
      copy.appendChild(tiles);
    }
    if (MODE === "choice") {
      var kind = q.type === "picture" ? "pics" : q.type === "sentence" ? "sentences" : "words";
      var choices = el("div", { class: "choices " + kind });
      var opts = shuffle(q.choices, state.seed * 1000 + state.unitIndex * 50 + state.qIndex + 7);
      opts.forEach(function (choice, i) {
        var value = typeof choice === "string" ? choice : choice.id;
        var cls = "choice" + (q.type === "picture" ? " pic" : "");
        if (finished) {
          if (value === q.answer) cls += " right";
          else if (value === state.picked) cls += " wrong";
          else cls += " dim";
        }
        var tone = TONES[i % TONES.length];
        var button = el("button", { type: "button", class: cls, style: "--c:" + tone.c + ";--e:" + tone.e, "data-value": value });
        if (finished) button.disabled = true;
        if (q.type === "picture") {
          button.setAttribute("aria-label", choice.alt);
          button.appendChild(drawScene(choice.scene, ""));
        } else {
          button.textContent = choice;
          button.lang = "en";
        }
        button.addEventListener("click", function () { choose(value); });
        choices.appendChild(button);
      });
      copy.appendChild(choices);
    } else if (!finished) {
      var box = el("div", { class: "write-box" });
      var input = el("textarea", {
        class: "write-input",
        lang: "en",
        rows: "3",
        placeholder: q.type === "word" ? "寫出空格的字" : "寫出整句",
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
      row.appendChild(btn("💡 提示", function () { state.showHint = true; render(); }, "ghost", "hint"));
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
      var marks = diffMarks(state.draft, gradeTarget(state.draft, q));
      var retryBox = el("div", { class: "feedback bad", role: "status" });
      retryBox.appendChild(el("div", { class: "face" }, portrait("chiikawa", "sad")));
      var retryText = el("div");
      retryText.appendChild(el("p", { class: "cheer", text: "再試一次。看哪一個字不一樣。" }));
      retryText.appendChild(el("p", { class: "meaning", text: "你寫的：" }));
      retryText.appendChild(markedLine(marks.childMarks, "diff-line"));
      retryText.appendChild(el("p", { class: "meaning", text: "正解：" }));
      retryText.appendChild(markedLine(marks.answerMarks, "diff-line"));
      retryText.appendChild(el("p", { class: "hint-line", text: q.hint }));
      retryBox.appendChild(retryText);
      card.appendChild(retryBox);
    }
    if (finished) {
      var rec = state.results[state.qIndex];
      var ok = !!(rec && (rec.ok || rec.retry));
      var cheerList = q.challenge ? CHALLENGE_CHEERS : CHEERS;
      var cheer = SOFT[(state.qIndex + state.seed) % SOFT.length];
      if (rec && rec.ok) cheer = cheerList[(state.qIndex + state.seed) % cheerList.length];
      else if (rec && rec.retry) cheer = q.challenge ? RETRY_CHALLENGE : RETRY_CHEER;
      var text = el("div");
      text.appendChild(el("p", { class: "cheer", text: cheer }));
      text.appendChild(el("p", { class: "spoken", lang: "en", text: q.sentence }));
      text.appendChild(el("p", { class: "meaning", text: q.meaning }));
      if (!(rec && (rec.ok || rec.retry))) text.appendChild(el("p", { class: "hint-line", text: q.hint }));
      var last = state.qIndex + 1 >= round.length;
      var actions = el("div", { class: "actions" });
      actions.appendChild(btn(last ? (state.practice ? "看結果" : "完成") : "下一題 Next", next, "primary", "next"));
      actions.appendChild(btn("再聽一次 Listen", function () { speak(q.sentence); }, "ghost", "listen"));
      text.appendChild(actions);
      var fb = el("div", { class: "feedback " + (ok ? "ok" : "bad") + (q.challenge && ok ? " challenge" : ""), role: "status" },
        el("div", { class: "face" }, portrait(ok ? (q.challenge ? "chiikawa" : "usagi") : "chiikawa", ok ? "excited" : "sad")),
        text
      );
      card.appendChild(fb);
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
      el("p", { class: "score-count", text: "Unit " + u.id + " 答對 " + correct + " / " + total })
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
        el("span", { class: "name", text: "Unit " + u.id + " " + u.title }),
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
    app.setAttribute("data-screen", PAGE === "gate" ? "gate" : state.screen);
    app.setAttribute("data-mode", MODE);
    app.replaceChildren();
    if (PAGE === "gate") { renderGate(app); return; }
    if (state.screen === "home") renderHome(app);
    else if (state.screen === "rule") renderRule(app);
    else if (state.screen === "quiz") renderQuiz(app);
    else if (state.screen === "score") renderScore(app);
    else if (state.screen === "mistakes") renderMistakes(app);
    else if (state.screen === "book") renderBook(app);
    else if (state.screen === "cleared") renderCleared(app);
    else renderFinal(app);
    if (PAGE !== "gate" && state.screen === "quiz" && (state.results.length > state.qIndex || state.attempts === 1)) {
      var fb = app.querySelector(".feedback");
      if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: "nearest" });
    } else if (typeof window !== "undefined" && window.scrollTo) window.scrollTo(0, 0);
    if (PAGE !== "gate" && state.screen === "quiz" && MODE === "write" && state.results.length <= state.qIndex) {
      var field = app.querySelector(".write-input");
      if (field && document.activeElement !== field) field.focus();
    }
  }

  var rootObj = typeof globalThis === "undefined" ? window : globalThis;
  rootObj.__chiikawa = {
    units: UNITS,
    validate: function () { return validate(UNITS); },
    lines: allLines,
    sameAnswer: sameAnswer,
    normalize: normalize
  };

  function boot() {
    if (typeof document === "undefined") return;
    function start() {
      var brand = document.getElementById("brand");
      if (brand) brand.addEventListener("click", goHome);
      if (PAGE !== "gate" && typeof location !== "undefined" && String(location.search || "").indexOf("book=open") >= 0) state.screen = "book";
      render();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  }
  boot();
})();

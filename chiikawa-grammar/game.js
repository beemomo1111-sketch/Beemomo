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
  var SOFT = ["沒關係，再看一次。", "差一點點，看答案喔。", "沒關係，下一題加油。"];
  var WHOS = { chiikawa: 1, hachiware: 1, usagi: 1, momonga: 1, kurimanju: 1, rakko: 1 };
  var PROPS = { apple: 1, yapple: 1, orange: 1, egg: 1, umbrella: 1, book: 1, cake: 1, icecream: 1, fish: 1, box: 1, candy: 1, star: 1, mouse: 1, cat: 1, flower: 1, ball: 1, block: 1, toys: 1 };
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

  function propShape(id) {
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
    var gap = 52;
    if (id === "cat" || id === "box") gap = 58;
    if (id === "mouse") gap = 72;
    if (id === "candy") gap = 42;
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
    if (!c.who && n === 1) sc *= 1.28;
    if (spec.far) sc *= 0.68;
    if (c.who && n >= 3) sc *= 0.9;
    return sc;
  }

  function drawScene(spec, alt) {
    var svg = S("svg", { viewBox: "0 0 320 230", class: "scene", preserveAspectRatio: "xMidYMid meet" });
    if (alt) {
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", alt);
    } else svg.setAttribute("aria-hidden", "true");
    svg.appendChild(background(spec.bg || "meadow"));
    if (spec.badge) svg.appendChild(badge(spec.badge));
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

  function portrait(who, mood) {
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
  function pictureQ(promptEn, promptZh, choices, answerId, sentence, meaning, hint) {
    return { type: "picture", alt: promptZh, promptEn: promptEn, promptZh: promptZh, choices: choices, answer: answerId, sentence: sentence, meaning: meaning, hint: hint };
  }
  function opt(id, alt, scene) { return { id: id, alt: alt, scene: scene }; }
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

  var HEAR = ["Chiikawa", "Hachiware", "Usagi", "Momonga", "Kurimanju", "Rakko", "a", "an", "I", "you", "he", "she", "it", "we", "they", "I'm not", "isn't", "aren't", "this", "that", "these", "those", "who", "what", "Yes", "No"];

  var smallHe = pic("meadow", [C("hachiware", "happy", "", 0.58), P("flower", 1, 1.45)]);
  var smallPair = pic("meadow", [C("momonga", "happy", "", 0.72), C("kurimanju", "happy", "", 0.72)]);

  var UNITS = [
    unit(1, "a / an + 名詞", "a cat · an apple",
      "Use a before a consonant sound. Use an before a vowel sound.",
      "子音開頭用 a，例如 a cat。母音開頭用 an，例如 an apple。看空格後面第一個字的音。",
      [{ say: "a", zh: "子音前面" }, { say: "an", zh: "母音前面" }],
      [
        word(pic("meadow", [C("chiikawa", "happy", "apple")]), "吉伊卡哇捧著一顆紅蘋果", "Chiikawa has ___ apple.", "吉伊卡哇有一顆蘋果。", ["a", "an", "apples"], "an", "apple 是母音開頭，前面要用 an。"),
        word(pic("meadow", [C("hachiware")]), "小八是一隻白貓", "Hachiware is ___ cat.", "小八是一隻貓。", ["an", "a", "cats"], "a", "cat 是子音開頭，前面要用 a。"),
        sentenceQ(pic("meadow", [C("usagi", "happy", "egg")]), "兔兔捧著一顆蛋", "Which sentence is right?", "兔兔有一顆蛋。哪一句對？", ["Usagi has a egg.", "Usagi has an egg.", "Usagi has an eggs."], "Usagi has an egg.", "兔兔有一顆蛋。", "egg 是母音開頭，用 an，而且只有一顆，不加 s。"),
        word(pic("meadow", [C("usagi", "happy", "umbrella")]), "兔兔拿著一把粉紅雨傘", "Usagi has ___ umbrella.", "兔兔有一把雨傘。", ["a", "umbrellas", "an"], "an", "umbrella 是母音開頭，要用 an。"),
        pictureQ("Momonga has an orange.", "點選符合句子的圖。", [
          opt("orange", "飛鼠抱著一顆柳橙", pic("meadow", [C("momonga", "happy", "orange")])),
          opt("book", "吉伊卡哇抱著一本書", pic("meadow", [C("chiikawa", "happy", "book")])),
          opt("cake", "兔兔捧著一個蛋糕", pic("meadow", [C("usagi", "happy", "cake")]))
        ], "orange", "Momonga has an orange.", "飛鼠有一顆柳橙。", "柳橙是 orange，母音開頭要用 an。"),
        word(pic("sea", [C("rakko", "happy", "fish")]), "海獺抱著一條魚", "Rakko has ___ fish.", "海獺有一條魚。", ["an", "a", "fishes"], "a", "fish 是子音開頭，用 a。一條魚不要加 es。"),
        sentenceQ(pic("meadow", [C("chiikawa", "happy", "icecream")]), "吉伊卡哇拿著一份冰淇淋", "Which sentence is right?", "吉伊卡哇有一份冰淇淋。哪一句對？", ["Chiikawa has a ice cream.", "Chiikawa has an ice creams.", "Chiikawa has an ice cream."], "Chiikawa has an ice cream.", "吉伊卡哇有一份冰淇淋。", "ice 是母音開頭，要用 an，一份就好，不加 s。"),
        word(pic("meadow", [P("book")]), "一本書", "This is ___ book.", "這是一本書。", ["an", "books", "a"], "a", "book 是子音開頭，要用 a。"),
        word(pic("meadow", [C("chiikawa", "happy", "yapple")]), "吉伊卡哇捧著一顆黃蘋果", "Chiikawa has ___ yellow apple.", "吉伊卡哇有一顆黃蘋果。", ["an", "apples", "a"], "a", "空格後面是 yellow，y 是子音，所以用 a。")
      ]),
    unit(2, "複數名詞", "cats · children · fish",
      "More than one? Usually add s. Some words change.",
      "兩個以上通常加 s。x 結尾加 es，例如 boxes。子音加 y 要改 ies，例如 candies。特別的字：children、mice、feet。fish 通常不加 s。",
      [],
      [
        word(pic("meadow", [C("chiikawa"), P("apple", 2)]), "吉伊卡哇旁邊有兩顆蘋果", "Chiikawa has two ___.", "吉伊卡哇有兩顆蘋果。", ["apple", "applees", "apples"], "apples", "兩個以上，apple 加 s，變成 apples。"),
        word(pic("meadow", [P("cat", 3)]), "三隻白貓", "I see three ___.", "我看到三隻貓。", ["cat", "cates", "cats"], "cats", "三隻貓要加 s：cats。"),
        word(pic("meadow", [C("usagi"), P("box", 2)]), "兔兔旁邊有兩個盒子", "Usagi has two ___.", "兔兔有兩個盒子。", ["box", "boxs", "boxes"], "boxes", "box 結尾是 x，複數加 es：boxes。"),
        word(pic("meadow", [C("momonga"), P("candy", 3)]), "飛鼠旁邊有三顆糖", "Momonga has three ___.", "飛鼠有三顆糖。", ["candy", "candys", "candies"], "candies", "candy 的 y 前面是子音，要改成 ies：candies。"),
        sentenceQ(pic("meadow", [C("chiikawa"), C("hachiware"), C("usagi")]), "吉伊卡哇、小八和兔兔", "Which sentence is right?", "他們是孩子。哪一句對？", ["They are childs.", "They are childrens.", "They are children."], "They are children.", "他們是孩子。", "child 的複數是 children，不是 childs。"),
        word(pic("meadow", [P("mouse", 2)]), "兩隻小老鼠", "The little ___ are cute.", "小老鼠們很可愛。", ["mouse", "mouses", "mice"], "mice", "一隻是 mouse，很多隻是 mice，後面用 are。"),
        word(pic("meadow", [C("chiikawa")]), "吉伊卡哇站著，看得到兩隻腳", "Chiikawa has two ___.", "吉伊卡哇有兩隻腳。", ["foot", "foots", "feet"], "feet", "foot 的複數是 feet，不是 foots。"),
        sentenceQ(pic("sea", [C("rakko"), P("fish", 2)]), "海獺旁邊有兩條魚", "Which sentence is right?", "海獺有兩條魚。哪一句對？", ["Rakko has two fishes.", "Rakko has two fishs.", "Rakko has two fish."], "Rakko has two fish.", "海獺有兩條魚。", "兩條魚通常還是 fish，不加 es。"),
        pictureQ("Usagi has three toys.", "點選符合句子的圖。", [
          opt("toys", "兔兔旁邊有球、積木和星星", pic("meadow", [C("usagi"), P("toys")])),
          opt("ball", "一顆球", pic("meadow", [P("ball")])),
          opt("apples", "三顆蘋果", pic("meadow", [P("apple", 3)]))
        ], "toys", "Usagi has three toys.", "兔兔有三個玩具。", "toy 的 y 前面是母音，只要加 s：toys。圖上要有三個玩具。")
      ]),
    unit(3, "單數代名詞 + be", "I am · He is · It is",
      "I am. You are. He is. She is. It is.",
      "I 用 am，you 用 are，he、she、it 用 is。小八是 he，兔兔是 she，東西用 it。吉伊卡哇說自己用 I。",
      [{ say: "I", zh: "我", who: "chiikawa" }, { say: "you", zh: "你" }, { say: "he", zh: "他・小八", who: "hachiware" }, { say: "she", zh: "她・兔兔", who: "usagi" }, { say: "it", zh: "它・東西" }],
      [
        word(pic("meadow", [C("chiikawa", "shy")]), "吉伊卡哇看著自己", "___ am Chiikawa.", "我是吉伊卡哇。", ["He", "You", "I"], "I", "說自己用 I，後面用 am，I 要大寫。"),
        word(pic("meadow", [C("chiikawa", "excited")]), "吉伊卡哇開心地向你揮手", "You ___ my friend.", "你是我的朋友。", ["am", "is", "are"], "are", "you 後面要用 are。"),
        word(pic("meadow", [C("hachiware")]), "小八戴著藍色領結", "___ is Hachiware.", "他是小八。", ["She", "They", "He"], "He", "小八用 He，後面用 is。"),
        word(pic("meadow", [C("usagi")]), "兔兔耳朵上有一朵花", "She ___ Usagi.", "她是兔兔。", ["am", "are", "is"], "is", "she 是一個人，後面用 is。"),
        word(pic("meadow", [P("apple")]), "一顆紅蘋果", "___ is an apple.", "它是一顆蘋果。", ["He", "They", "It"], "It", "東西用 It，後面用 is。"),
        sentenceQ(pic("meadow", [C("chiikawa", "excited")]), "吉伊卡哇笑得好開心", "Which sentence is right?", "我很開心。哪一句對？", ["I is happy.", "I are happy.", "I am happy."], "I am happy.", "我很開心。", "I 後面一定用 am。"),
        word(smallHe, "小小的小八站在大花旁邊", "He ___ small.", "他很小。", ["am", "are", "is"], "is", "he 是單數，後面用 is。"),
        sentenceQ(pic("meadow", [C("usagi", "run")]), "兔兔正在跑", "Which sentence is right?", "她很快。哪一句對？", ["She am fast.", "She are fast.", "She is fast."], "She is fast.", "她很快。", "she 後面要用 is。"),
        pictureQ("It is a star.", "點選符合句子的圖。", [
          opt("star", "一顆星星", pic("dusk", [P("star")])),
          opt("he", "小八", pic("meadow", [C("hachiware")])),
          opt("she", "兔兔", pic("meadow", [C("usagi")]))
        ], "star", "It is a star.", "它是一顆星星。", "星星是東西，用 It is。")
      ]),
    unit(4, "複數代名詞 + be", "We are · They are",
      "We are. You are. They are.",
      "we、you、they 後面都用 are。我們是 we，他們是 they。you 不管幾個人，後面都用 are。",
      [{ say: "we", zh: "我們" }, { say: "you", zh: "你們" }, { say: "they", zh: "他們" }],
      [
        word(pic("meadow", [C("chiikawa"), C("hachiware")]), "吉伊卡哇和小八在一起", "___ are friends.", "我們是朋友。", ["He", "It", "We"], "We", "包括自己的一群人用 We，後面用 are。"),
        word(pic("meadow", [C("usagi"), C("momonga")]), "兔兔和飛鼠在一起", "You ___ friends.", "你們是朋友。", ["am", "is", "are"], "are", "you 不管幾個人，後面都用 are。"),
        word(smallPair, "小小的飛鼠和栗子饅頭", "___ are small.", "他們很小。", ["He", "She", "They"], "They", "不包括自己的很多人用 They，後面用 are。"),
        word(pic("meadow", [C("chiikawa", "excited"), C("usagi", "excited")]), "吉伊卡哇和兔兔都很開心", "We ___ happy.", "我們很開心。", ["am", "is", "are"], "are", "we 是複數，後面用 are。"),
        sentenceQ(pic("meadow", [C("momonga"), C("kurimanju"), C("rakko")]), "飛鼠、栗子饅頭和海獺", "Which sentence is right?", "他們很可愛。哪一句對？", ["They is cute.", "They am cute.", "They are cute."], "They are cute.", "他們很可愛。", "they 後面要用 are。"),
        word(pic("meadow", [C("chiikawa", "happy", "book"), C("hachiware", "happy", "book")]), "吉伊卡哇和小八各拿一本書", "We are ___.", "我們是學生。", ["student", "a students", "students"], "students", "we 是很多人，要用複數 students。"),
        pictureQ("They are cats.", "點選符合句子的圖。", [
          opt("cats", "三隻貓", pic("meadow", [P("cat", 3)])),
          opt("cat", "一隻貓", pic("meadow", [P("cat")])),
          opt("apple", "一顆蘋果", pic("meadow", [P("apple")]))
        ], "cats", "They are cats.", "他們是貓。", "兩隻以上才用 They are。"),
        word(pic("meadow", [C("usagi"), C("rakko")]), "兔兔和海獺在一起", "They ___ kind.", "他們很友善。", ["am", "is", "are"], "are", "they 後面要用 are。"),
        sentenceQ(pic("meadow", [C("chiikawa"), C("hachiware"), C("usagi")]), "吉伊卡哇、小八和兔兔靠在一起", "Which sentence is right?", "我們是一家人。哪一句對？", ["We is a family.", "We am a family.", "We are a family."], "We are a family.", "我們是一家人。", "we 後面要用 are。")
      ]),
    unit(5, "代名詞 + be + not", "is not · isn't",
      "Add not after am, is, or are. I'm not. isn't. aren't.",
      "在 am、is、are 後面加 not。縮寫是 I'm not、isn't、aren't。沒有 amn't。",
      [{ say: "I'm not", zh: "我不是" }, { say: "isn't", zh: "is not" }, { say: "aren't", zh: "are not" }],
      [
        word(pic("meadow", [C("chiikawa", "shy")]), "吉伊卡哇，不是貓", "I ___ not a cat.", "我不是貓。", ["is", "are", "am"], "am", "I 的否定是 I am not。"),
        sentenceQ(pic("meadow", [C("chiikawa", "excited")]), "吉伊卡哇在笑", "Which sentence is right?", "我不難過。哪一句對？", ["I amn't sad.", "I isn't sad.", "I'm not sad."], "I'm not sad.", "我不難過。", "I 的縮寫否定是 I'm not，沒有 amn't。"),
        word(smallHe, "小小的小八站在大花旁邊", "He is ___ big.", "他不大。", ["no", "isn't", "not"], "not", "在 is 後面加 not：He is not big."),
        sentenceQ(pic("meadow", [C("usagi")]), "兔兔，不是貓", "Which sentence is right?", "她不是貓。哪一句對？", ["She aren't a cat.", "She am not a cat.", "She isn't a cat."], "She isn't a cat.", "她不是貓。", "she 的否定縮寫是 isn't。"),
        word(pic("meadow", [P("orange")]), "一顆柳橙，不是蘋果", "It ___ not an apple.", "它不是蘋果。", ["are", "am", "is"], "is", "it 後面用 is：It is not an apple."),
        word(pic("meadow", [C("chiikawa", "excited"), C("hachiware", "happy")]), "吉伊卡哇和小八都在笑", "We are not ___.", "我們不難過。", ["a sad", "sads", "sad"], "sad", "sad 是形容詞，前面不用 a。"),
        sentenceQ(smallPair, "小小的飛鼠和栗子饅頭", "Which sentence is right?", "他們不大。哪一句對？", ["They isn't big.", "They am not big.", "They aren't big."], "They aren't big.", "他們不大。", "they 的否定縮寫是 aren't。"),
        word(pic("meadow", [C("usagi")]), "兔兔，不是老鼠", "You ___ not a mouse.", "你不是老鼠。", ["is", "am", "are"], "are", "you 的否定是 You are not。"),
        pictureQ("They are not big.", "點選符合句子的圖。", [
          opt("pair", "兩個小小的朋友", smallPair),
          opt("big", "比較大的小八", pic("meadow", [C("hachiware", "happy", "", 1.15)])),
          opt("star", "一顆大星星", pic("dusk", [P("star")]))
        ], "pair", "They are not big.", "他們不大。", "兩個小小的朋友，用 They are not big。")
      ]),
    unit(6, "be 問句和簡答", "Yes, I am. · No, I'm not.",
      "Put am, is, or are first. Yes, I am. No, I'm not.",
      "問句把 am、is、are 放到最前面。肯定簡答不縮寫：Yes, I am. 否定可以縮寫：No, I'm not.",
      [{ say: "Yes", zh: "是的" }, { say: "No", zh: "不是" }],
      [
        word(pic("meadow", [C("hachiware", "ask")]), "小八好像在問問題", "___ he Hachiware?", "他是小八嗎？", ["Are", "Am", "Is"], "Is", "he 的問句把 Is 放最前面。"),
        sentenceQ(pic("meadow", [C("usagi", "excited")]), "兔兔笑得很開心", "Is she happy?", "她開心嗎？選簡答。", ["Yes, she's.", "Yes, she are.", "Yes, she is."], "Yes, she is.", "是的，她是。", "肯定簡答不縮寫：Yes, she is."),
        sentenceQ(smallHe, "小小的小八站在大花旁邊", "Is he big?", "他很大嗎？選簡答。", ["Yes, he is.", "No, he are.", "No, he isn't."], "No, he isn't.", "不，他不是。", "他小小的，所以說 No, he isn't."),
        word(pic("meadow", [C("usagi", "ask")]), "兔兔在問你", "___ you happy?", "你開心嗎？", ["Is", "Am", "Are"], "Are", "you 的問句用 Are 開頭。"),
        sentenceQ(pic("meadow", [C("chiikawa", "excited")]), "吉伊卡哇在笑", "Are you happy?", "你開心嗎？吉伊卡哇在笑。選簡答。", ["Yes, I'm.", "Yes, I is.", "Yes, I am."], "Yes, I am.", "是的，我是。", "肯定簡答不縮寫：Yes, I am. 不能說 Yes, I'm."),
        word(pic("meadow", [C("hachiware"), C("usagi")]), "小八和兔兔在一起", "___ they friends?", "他們是朋友嗎？", ["Is", "Am", "Are"], "Are", "they 的問句用 Are 開頭。"),
        pictureQ("Is it an apple?", "它是蘋果嗎？點選要回答 Yes, it is. 的圖。", [
          opt("apple", "一顆紅蘋果", pic("meadow", [P("apple")])),
          opt("book", "一本書", pic("meadow", [P("book")])),
          opt("star", "一顆星星", pic("dusk", [P("star")]))
        ], "apple", "Yes, it is.", "是的，它是。", "是蘋果才說 Yes, it is. 肯定簡答不縮寫。"),
        sentenceQ(pic("dusk", [P("star")]), "一顆星星，不是書", "Is it a book?", "它是書嗎？選簡答。", ["No, it aren't.", "Yes, it isn't.", "No, it isn't."], "No, it isn't.", "不，它不是。", "這不是書。否定簡答說 No, it isn't."),
        word(pic("meadow", [C("chiikawa", "ask", "", 0.72)]), "小小的吉伊卡哇在問", "___ I small?", "我很小嗎？", ["Is", "Are", "Am"], "Am", "I 的問句用 Am 開頭：Am I ...?"),
        sentenceQ(pic("meadow", [C("chiikawa", "shy")]), "吉伊卡哇，不是貓", "Are you a cat?", "你是貓嗎？吉伊卡哇這樣回答。", ["No, I amn't.", "Yes, I'm not.", "No, I'm not."], "No, I'm not.", "不，我不是。", "I 的否定簡答是 No, I'm not. 沒有 amn't。")
      ]),
    unit(7, "This / That / These / Those", "this · that · these · those",
      "This and these are near. That and those are far.",
      "近的用 this、these。遠的用 that、those。一個用 is，很多用 are。",
      [{ say: "this", zh: "這・近" }, { say: "that", zh: "那・遠" }, { say: "these", zh: "這些・近" }, { say: "those", zh: "那些・遠" }],
      [
        word(pic("meadow", [P("apple")], { badge: "近" }), "近處有一顆大蘋果", "___ is an apple.", "這是一顆蘋果。（近）", ["These", "Those", "This"], "This", "一個、在近處，用 This is。"),
        word(pic("meadow", [C("usagi")], { far: true, badge: "遠" }), "遠處小小的兔兔", "___ is Usagi.", "那是兔兔。（遠）", ["Those", "These", "That"], "That", "一個、在遠處，用 That is。"),
        word(pic("meadow", [P("apple", 2)], { badge: "近" }), "近處有兩顆蘋果", "___ are apples.", "這些是蘋果。（近）", ["This", "That", "These"], "These", "很多、在近處，用 These are。"),
        word(pic("dusk", [P("star", 3)], { far: true, badge: "遠" }), "遠處有三顆星星", "___ are stars.", "那些是星星。（遠）", ["These", "This", "Those"], "Those", "很多、在遠處，用 Those，不是 These。"),
        sentenceQ(pic("meadow", [P("cat")], { badge: "近" }), "近處有一隻貓", "Which sentence is right?", "這是一隻貓。（近）哪一句對？", ["These are a cat.", "This are a cat.", "This is a cat."], "This is a cat.", "這是一隻貓。", "一個用 This is，不能用 are。"),
        sentenceQ(pic("meadow", [P("box", 2)], { far: true, badge: "遠" }), "遠處有兩個盒子", "Which sentence is right?", "那些是盒子。（遠）哪一句對？", ["Those is boxes.", "That are boxes.", "Those are boxes."], "Those are boxes.", "那些是盒子。", "很多個在遠處，用 Those are。"),
        word(pic("meadow", [P("book")], { far: true, badge: "遠" }), "遠處有一本書", "That ___ a book.", "那是一本書。", ["are", "am", "is"], "is", "That 指一個，後面用 is。"),
        word(pic("meadow", [P("candy", 3)], { badge: "近" }), "近處有三顆糖", "These ___ candies.", "這些是糖果。", ["is", "am", "are"], "are", "These 指很多，後面用 are。"),
        pictureQ("Those are fish.", "點選符合句子的圖。看近、遠和數量。", [
          opt("many", "遠處有很多條魚", pic("sea", [P("fish", 3)], { far: true, badge: "遠" })),
          opt("near", "近處有一條魚", pic("sea", [P("fish")], { badge: "近" })),
          opt("oneFar", "遠處有一條魚", pic("sea", [P("fish")], { far: true, badge: "遠" }))
        ], "many", "Those are fish.", "那些是魚。", "很多條、在遠處，才說 Those are fish。")
      ]),
    unit(8, "Who / What 問句", "Who is she? · What is it?",
      "Who asks about people. What asks about things.",
      "問人用 who，問東西用 what。一個人用 is，很多人用 are。",
      [{ say: "who", zh: "誰・人" }, { say: "what", zh: "什麼・東西" }],
      [
        word(pic("meadow", [C("hachiware", "ask")]), "小八", "___ is he?", "他是誰？", ["What", "Where", "Who"], "Who", "問人是誰，用 Who。"),
        word(pic("meadow", [P("apple")]), "一顆蘋果", "___ is it?", "它是什麼？", ["Who", "How", "What"], "What", "問東西用 What。"),
        sentenceQ(pic("meadow", [C("usagi")]), "兔兔", "Which question means「她是誰？」", "她是兔兔。選「她是誰？」", ["What is she?", "Who are she?", "Who is she?"], "Who is she?", "她是誰？", "問她是誰，用 Who is she? 不能用 are。"),
        word(pic("meadow", [C("momonga"), C("kurimanju")]), "飛鼠和栗子饅頭", "Who ___ they?", "他們是誰？", ["is", "am", "are"], "are", "they 是複數，用 Who are they?"),
        sentenceQ(pic("meadow", [P("cake")], { badge: "近" }), "近處有一個蛋糕", "Which question means「這是什麼？」", "這是蛋糕。（近）選「這是什麼？」", ["Who is this?", "What are this?", "What is this?"], "What is this?", "這是什麼？", "問近處的東西，用 What is this?"),
        word(pic("meadow", [P("book")], { far: true, badge: "遠" }), "遠處有一本書", "What ___ that?", "那是什麼？", ["are", "am", "is"], "is", "that 指一個，用 What is that?"),
        sentenceQ(pic("meadow", [C("chiikawa")]), "吉伊卡哇", "Who are you?", "你是誰？選吉伊卡哇的回答。", ["I is Chiikawa.", "I are Chiikawa.", "I am Chiikawa."], "I am Chiikawa.", "我是吉伊卡哇。", "回答 Who are you? 用 I am ..."),
        pictureQ("It is a cake.", "點選符合句子的圖。", [
          opt("cake", "一個蛋糕", pic("meadow", [P("cake")])),
          opt("she", "兔兔", pic("meadow", [C("usagi")])),
          opt("he", "小八", pic("meadow", [C("hachiware")]))
        ], "cake", "It is a cake.", "它是一個蛋糕。", "蛋糕是東西，用 It is a cake."),
        sentenceQ(pic("sea", [P("fish", 3)], { far: true, badge: "遠" }), "遠處有很多條魚", "What are those?", "那些是什麼？選回答。", ["Those is fish.", "That are fish.", "Those are fish."], "Those are fish.", "那些是魚。", "很多個在遠處，用 Those are fish.")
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
  "I'm not": "audio/s-016.mp3",
  "isn't": "audio/s-017.mp3",
  "aren't": "audio/s-018.mp3",
  "this": "audio/s-019.mp3",
  "that": "audio/s-020.mp3",
  "these": "audio/s-021.mp3",
  "those": "audio/s-022.mp3",
  "who": "audio/s-023.mp3",
  "what": "audio/s-024.mp3",
  "Yes": "audio/s-025.mp3",
  "No": "audio/s-026.mp3",
  "Chiikawa has an apple.": "audio/s-027.mp3",
  "Hachiware is a cat.": "audio/s-028.mp3",
  "Usagi has an egg.": "audio/s-029.mp3",
  "Usagi has an umbrella.": "audio/s-030.mp3",
  "Momonga has an orange.": "audio/s-031.mp3",
  "Rakko has a fish.": "audio/s-032.mp3",
  "Chiikawa has an ice cream.": "audio/s-033.mp3",
  "This is a book.": "audio/s-034.mp3",
  "Chiikawa has a yellow apple.": "audio/s-035.mp3",
  "Chiikawa has two apples.": "audio/s-036.mp3",
  "I see three cats.": "audio/s-037.mp3",
  "Usagi has two boxes.": "audio/s-038.mp3",
  "Momonga has three candies.": "audio/s-039.mp3",
  "They are children.": "audio/s-040.mp3",
  "The little mice are cute.": "audio/s-041.mp3",
  "Chiikawa has two feet.": "audio/s-042.mp3",
  "Rakko has two fish.": "audio/s-043.mp3",
  "Usagi has three toys.": "audio/s-044.mp3",
  "I am Chiikawa.": "audio/s-045.mp3",
  "You are my friend.": "audio/s-046.mp3",
  "He is Hachiware.": "audio/s-047.mp3",
  "She is Usagi.": "audio/s-048.mp3",
  "It is an apple.": "audio/s-049.mp3",
  "I am happy.": "audio/s-050.mp3",
  "He is small.": "audio/s-051.mp3",
  "She is fast.": "audio/s-052.mp3",
  "It is a star.": "audio/s-053.mp3",
  "We are friends.": "audio/s-054.mp3",
  "You are friends.": "audio/s-055.mp3",
  "They are small.": "audio/s-056.mp3",
  "We are happy.": "audio/s-057.mp3",
  "They are cute.": "audio/s-058.mp3",
  "We are students.": "audio/s-059.mp3",
  "They are cats.": "audio/s-060.mp3",
  "They are kind.": "audio/s-061.mp3",
  "We are a family.": "audio/s-062.mp3",
  "I am not a cat.": "audio/s-063.mp3",
  "I'm not sad.": "audio/s-064.mp3",
  "He is not big.": "audio/s-065.mp3",
  "She isn't a cat.": "audio/s-066.mp3",
  "It is not an apple.": "audio/s-067.mp3",
  "We are not sad.": "audio/s-068.mp3",
  "They aren't big.": "audio/s-069.mp3",
  "You are not a mouse.": "audio/s-070.mp3",
  "They are not big.": "audio/s-071.mp3",
  "Is he Hachiware?": "audio/s-072.mp3",
  "Yes, she is.": "audio/s-073.mp3",
  "No, he isn't.": "audio/s-074.mp3",
  "Are you happy?": "audio/s-075.mp3",
  "Yes, I am.": "audio/s-076.mp3",
  "Are they friends?": "audio/s-077.mp3",
  "Yes, it is.": "audio/s-078.mp3",
  "No, it isn't.": "audio/s-079.mp3",
  "Am I small?": "audio/s-080.mp3",
  "No, I'm not.": "audio/s-081.mp3",
  "This is an apple.": "audio/s-082.mp3",
  "That is Usagi.": "audio/s-083.mp3",
  "These are apples.": "audio/s-084.mp3",
  "Those are stars.": "audio/s-085.mp3",
  "This is a cat.": "audio/s-086.mp3",
  "Those are boxes.": "audio/s-087.mp3",
  "That is a book.": "audio/s-088.mp3",
  "These are candies.": "audio/s-089.mp3",
  "Those are fish.": "audio/s-090.mp3",
  "Who is he?": "audio/s-091.mp3",
  "What is it?": "audio/s-092.mp3",
  "Who is she?": "audio/s-093.mp3",
  "Who are they?": "audio/s-094.mp3",
  "What is this?": "audio/s-095.mp3",
  "What is that?": "audio/s-096.mp3",
  "It is a cake.": "audio/s-097.mp3"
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
    if (!units || units.length !== 8) errors.push("need 8 units");
    units.forEach(function (u) {
      if (!u.questions || u.questions.length < 8 || u.questions.length > 10) errors.push("unit " + u.id + " count " + (u.questions ? u.questions.length : 0));
      (u.hear || []).forEach(function (h) { if (HEAR.indexOf(h.say) < 0) errors.push("hear missing " + h.say); });
      u.questions.forEach(function (q, qi) {
        var where = "U" + u.id + "Q" + (qi + 1);
        if (!q.hint || !q.meaning || !q.promptEn || !q.promptZh) errors.push("missing text " + where);
        checkSentence(q.sentence, where);
        if (q.promptEn.indexOf("___") < 0) checkSentence(q.promptEn, where + " prompt");
        var seen = {};
        q.choices.forEach(function (c) {
          var v = typeof c === "string" ? c : c.id;
          if (seen[v]) errors.push("dup " + v + " " + where);
          seen[v] = 1;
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

  var state = { screen: "home", mode: "one", unitIndex: 0, qIndex: 0, picked: "", results: [], scores: {}, seed: 3 };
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

  function goHome() { stopSpeak(); state.screen = "home"; state.picked = ""; render(); }

  function startUnit(i) {
    stopSpeak();
    state.mode = "one";
    state.unitIndex = i;
    state.scores = {};
    state.qIndex = 0;
    state.results = [];
    state.picked = "";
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
    state.screen = "rule";
    render();
  }

  function begin() {
    state.qIndex = 0;
    state.results = [];
    state.picked = "";
    state.screen = "quiz";
    render();
  }

  function choose(value) {
    if (state.picked) return;
    var q = UNITS[state.unitIndex].questions[state.qIndex];
    state.picked = value;
    state.results = state.results.concat([{ ok: value === q.answer }]);
    speak(q.sentence);
    render();
  }

  function next() {
    var unit = UNITS[state.unitIndex];
    state.picked = "";
    if (state.qIndex + 1 < unit.questions.length) { state.qIndex += 1; render(); return; }
    state.scores[unit.id] = { correct: correctCount(state.results), total: unit.questions.length };
    state.screen = "score";
    render();
  }

  function retryUnit() {
    state.qIndex = 0;
    state.results = [];
    state.picked = "";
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
    state.screen = "rule";
    render();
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
      var tone = UNIT_TONES[i];
      var edge = UNIT_EDGES[i];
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
    app.appendChild(el("section", {},
      el("p", { class: "kicker", lang: "en", text: "Chiikawa Grammar Adventure" }),
      el("p", { class: "lead", text: "看圖、點答案、聽句子！" }),
      el("p", { class: "sublead", lang: "en", text: "Look, tap, and listen! Units 1–8." }),
      el("ol", { class: "steps" },
        el("li", { class: "step" }, el("b", { lang: "en", text: "1. Pick a unit." }), el("span", { text: "選一個單元。" })),
        el("li", { class: "step" }, el("b", { lang: "en", text: "2. Look." }), el("span", { text: "先看圖。" })),
        el("li", { class: "step" }, el("b", { lang: "en", text: "3. Tap." }), el("span", { text: "點正確答案。" })),
        el("li", { class: "step" }, el("b", { lang: "en", text: "4. Listen!" }), el("span", { text: "聽句子。" }))
      ),
      el("p", { class: "caption", text: "點朋友，聽名字。 Tap a friend." }),
      friends,
      btn("全部挑戰 Play all · " + totalQuestions() + " 題", startAll, "sun play-all", "all"),
      list,
      el("p", { class: "links" },
        el("a", { href: "../pronoun-adventure/index.html" }, "代名詞第一回"),
        " · ",
        el("a", { href: "../pronoun-adventure-2/index.html" }, "代名詞第二回")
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

  function renderQuiz(app) {
    var u = UNITS[state.unitIndex];
    var q = u.questions[state.qIndex];
    var stars = el("ol", { class: "mini-stars" });
    u.questions.forEach(function (_, i) {
      var mark = "☆";
      var cls = "";
      if (i < state.results.length) {
        if (state.results[i].ok) { mark = "⭐"; cls = "on"; }
        else { mark = "💧"; cls = "miss"; }
      }
      stars.appendChild(el("li", { class: cls, text: mark }));
    });
    var pct = Math.round((state.results.length / u.questions.length) * 100);
    var top = el("div", { class: "quiz-top" },
      el("p", { class: "unit-label", text: "Unit " + u.id + " · " + u.title }),
      el("p", { class: "q-count", text: "第 " + (state.qIndex + 1) + " 題 / 共 " + u.questions.length + " 題" }),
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
      prompt.appendChild(el("span", { class: "blank" + (state.picked ? " show" : ""), text: state.picked ? q.answer : "？" }));
      prompt.appendChild(document.createTextNode(parts[1] || ""));
    } else prompt.textContent = q.promptEn;
    copy.appendChild(prompt);
    copy.appendChild(el("p", { class: "prompt-zh", text: q.promptZh }));
    var kind = q.type === "picture" ? "pics" : q.type === "sentence" ? "sentences" : "words";
    var choices = el("div", { class: "choices " + kind });
    var opts = shuffle(q.choices, state.seed * 1000 + state.unitIndex * 50 + state.qIndex + 7);
    opts.forEach(function (choice, i) {
      var value = typeof choice === "string" ? choice : choice.id;
      var cls = "choice" + (q.type === "picture" ? " pic" : "");
      if (state.picked) {
        if (value === q.answer) cls += " right";
        else if (value === state.picked) cls += " wrong";
        else cls += " dim";
      }
      var tone = TONES[i % TONES.length];
      var button = el("button", { type: "button", class: cls, style: "--c:" + tone.c + ";--e:" + tone.e, "data-value": value });
      if (state.picked) button.disabled = true;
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
    layout.appendChild(copy);
    var card = el("div", { class: "card", "data-unit": String(u.id), "data-index": String(state.qIndex) });
    card.appendChild(layout);
    if (state.picked) {
      var ok = state.picked === q.answer;
      var cheer = ok ? CHEERS[(state.qIndex + state.seed) % CHEERS.length] : SOFT[(state.qIndex + state.seed) % SOFT.length];
      var text = el("div");
      text.appendChild(el("p", { class: "cheer", text: ok ? cheer : cheer }));
      text.appendChild(el("p", { class: "spoken", lang: "en", text: q.sentence }));
      text.appendChild(el("p", { class: "meaning", text: q.meaning }));
      if (!ok) text.appendChild(el("p", { class: "hint-line", text: q.hint }));
      var last = state.qIndex + 1 >= u.questions.length;
      var actions = el("div", { class: "actions" });
      actions.appendChild(btn(last ? "看成績 Score" : "下一題 Next", next, "primary", "next"));
      actions.appendChild(btn("再聽一次 Listen", function () { speak(q.sentence); }, "ghost", "listen"));
      text.appendChild(actions);
      var fb = el("div", { class: "feedback " + (ok ? "ok" : "bad"), role: "status" },
        el("div", { class: "face" }, portrait(ok ? "usagi" : "chiikawa", ok ? "excited" : "sad")),
        text
      );
      card.appendChild(fb);
    }
    var homeRow = el("div", { class: "stack" });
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
      var ok = state.results[i] && state.results[i].ok;
      mini.appendChild(el("li", { class: ok ? "on" : "miss", text: ok ? "⭐" : "💧" }));
    });
    card.appendChild(mini);
    if (correct < total) {
      var missed = el("div", { class: "stack" });
      u.questions.forEach(function (q, i) {
        if (state.results[i] && state.results[i].ok) return;
        var row = el("div", { class: "unit-score" });
        row.appendChild(el("span", { class: "name", lang: "en", text: q.sentence }));
        var listen = el("button", { type: "button", class: "btn tiny", text: "聽" });
        listen.addEventListener("click", function () { speak(q.sentence); });
        row.appendChild(listen);
        missed.appendChild(row);
      });
      card.appendChild(missed);
    }
    var actions = el("div", { class: "actions" });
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
    app.setAttribute("data-screen", state.screen);
    app.replaceChildren();
    if (state.screen === "home") renderHome(app);
    else if (state.screen === "rule") renderRule(app);
    else if (state.screen === "quiz") renderQuiz(app);
    else if (state.screen === "score") renderScore(app);
    else renderFinal(app);
    if (state.screen === "quiz" && state.picked) {
      var fb = app.querySelector(".feedback");
      if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: "nearest" });
    } else if (typeof window !== "undefined" && window.scrollTo) window.scrollTo(0, 0);
  }

  var rootObj = typeof globalThis === "undefined" ? window : globalThis;
  rootObj.__chiikawa = {
    units: UNITS,
    validate: function () { return validate(UNITS); },
    lines: allLines
  };

  function boot() {
    if (typeof document === "undefined") return;
    function start() {
      var brand = document.getElementById("brand");
      if (brand) brand.addEventListener("click", goHome);
      render();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  }
  boot();
})();

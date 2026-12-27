(function (root) {
  function normalize(raw) {
    var s = String(raw == null ? "" : raw).toLowerCase();
    s = s.replace(/[\u2018\u2019\u201B\u2032`]/g, "'");
    s = s.replace(/[\-‐‑–—_/]/g, " ");
    s = s.replace(/[,，.。!！?？;；:：'"“”]+/g, " ");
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
      [/\bdont\b/g, "do not"],
      [/\bdoesn't\b/g, "does not"],
      [/\bdoesnt\b/g, "does not"],
      [/\bcan't\b/g, "cannot"],
      [/\bcant\b/g, "cannot"],
      [/\bcan not\b/g, "cannot"],
      [/\bt shirt\b/g, "tshirt"],
      [/\btshirt\b/g, "tshirt"],
      [/\btee shirt\b/g, "tshirt"],
      [/\bice cream cone\b/g, "ice cream cone"],
      [/\bicecream cone\b/g, "ice cream cone"],
      [/\bpaint brush\b/g, "paintbrush"],
      [/\bkick board\b/g, "kickboard"],
      [/\bzoo keeper\b/g, "zookeeper"],
      [/\bsun glasses\b/g, "sunglasses"],
      [/\bback pack\b/g, "backpack"],
      [/\bclass room\b/g, "classroom"]
    ];
    var i;
    for (i = 0; i < reps.length; i++) s = s.replace(reps[i][0], reps[i][1]);
    return s.replace(/\s+/g, " ").trim();
  }

  function accepted(q) {
    var list = [];
    function add(v) {
      if (v && list.indexOf(v) < 0) list.push(v);
    }
    add(q.answer);
    add(q.sentence);
    add(q.en);
    (q.also || []).forEach(add);
    (q.alts || []).forEach(add);
    return list;
  }

  function sameAnswer(input, q) {
    var got = normalize(input);
    if (!got || !q) return false;
    var list = accepted(q);
    var i;
    for (i = 0; i < list.length; i++) {
      if (got === normalize(list[i])) return true;
    }
    return false;
  }

  function sameWord(input, word) {
    var got = normalize(input);
    if (!got || !word) return false;
    var list = [word.en].concat(word.alts || []);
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
    var options = accepted(q);
    var best = q.sentence || q.answer || q.en || "";
    var bestDiff = 999;
    var i;
    for (i = 0; i < options.length; i++) {
      var diff = Math.abs(normTokens(options[i]).length - child.length);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = options[i];
      }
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

  function edits(a, b) {
    a = String(a || "");
    b = String(b || "");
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

  function letterMarks(child, correct) {
    var a = String(child || "").split("");
    var b = String(correct || "").split("");
    var al = a.map(function (c) { return c.toLowerCase(); });
    var bl = b.map(function (c) { return c.toLowerCase(); });
    var n = al.length;
    var m = bl.length;
    var dp = [];
    var i, j;
    for (i = 0; i <= n; i++) {
      dp[i] = [];
      for (j = 0; j <= m; j++) dp[i][j] = 0;
    }
    for (i = n - 1; i >= 0; i--) {
      for (j = m - 1; j >= 0; j--) {
        dp[i][j] = al[i] === bl[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    var marks = [];
    i = 0;
    j = 0;
    while (i < n && j < m) {
      if (al[i] === bl[j]) {
        marks.push({ t: a[i], bad: false });
        i += 1;
        j += 1;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        marks.push({ t: a[i], bad: true });
        i += 1;
      } else {
        j += 1;
      }
    }
    while (i < n) {
      marks.push({ t: a[i], bad: true });
      i += 1;
    }
    return marks;
  }

  function isSpelling(wrong, q) {
    if (!wrong || !q) return false;
    var target = q.kind === "vocab" ? (q.en || q.answer) : (q.sentence || q.answer);
    var g = normalize(wrong);
    var w = normalize(target);
    if (!g || !w || g === w) return false;
    if (q.kind === "vocab") {
      var d = edits(g, w);
      if (d <= 2) return true;
      if (w.length >= 8 && d <= 3) return true;
      return false;
    }
    var a = g.split(" ");
    var b = w.split(" ");
    if (a.length !== b.length) return false;
    var i, close = 0;
    for (i = 0; i < a.length; i++) {
      if (a[i] === b[i]) continue;
      if (edits(a[i], b[i]) <= 2) close += 1;
      else return false;
    }
    return close > 0;
  }

  function hintText(en, level) {
    en = String(en || "");
    if (!level) return "";
    if (level >= 3) return en;
    var shown = 0;
    var out = "";
    var i;
    for (i = 0; i < en.length; i++) {
      var ch = en.charAt(i);
      if (/[A-Za-z]/.test(ch)) {
        var token = shown < level ? ch : "_";
        shown += 1;
        if (out && !/[\s-]$/.test(out)) out += " ";
        out += token;
      } else if (ch === " ") {
        out += "   ";
      } else if (ch === "-") {
        out += " - ";
      } else {
        out += ch;
      }
    }
    return out;
  }

  function starsFor(hints, retried, revealed) {
    if (revealed) return 0;
    var s = hints <= 0 ? 3 : hints === 1 ? 2 : 1;
    if (retried) s = Math.max(0, s - 1);
    return s;
  }

  function sameZh(input, q) {
    var got = String(input == null ? "" : input).replace(/\s+/g, "").replace(/[，。！？、,.!?]/g, "");
    if (!got || !q) return false;
    var list = [q.zh, q.answer].concat(q.alsoZh || []).concat(q.also || []);
    var i;
    for (i = 0; i < list.length; i++) {
      var want = String(list[i] || "").replace(/\s+/g, "").replace(/[，。！？、,.!?]/g, "");
      if (want && got === want) return true;
    }
    return false;
  }

  root.ExamLogic = {
    normalize: normalize,
    accepted: accepted,
    sameAnswer: sameAnswer,
    sameWord: sameWord,
    normTokens: normTokens,
    gradeTarget: gradeTarget,
    diffMarks: diffMarks,
    letterMarks: letterMarks,
    isSpelling: isSpelling,
    hintText: hintText,
    starsFor: starsFor,
    edits: edits,
    sameZh: sameZh
  };
})(typeof window !== "undefined" ? window : globalThis);

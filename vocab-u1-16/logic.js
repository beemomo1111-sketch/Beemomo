(function (root) {
  function normalize(raw) {
    var s = String(raw == null ? "" : raw).toLowerCase();
    s = s.replace(/[\u2018\u2019\u201B\u2032`]/g, "'");
    s = s.replace(/[\-‐‑–—_/]/g, " ");
    s = s.replace(/[.,!?。，！？;；:：'"“”]+/g, " ");
    s = s.replace(/\s+/g, " ").trim();
    return s;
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

  function isSpelling(wrong, en) {
    var g = normalize(wrong);
    var w = normalize(en);
    if (!g || !w || g === w) return false;
    var d = edits(g, w);
    if (d <= 2) return true;
    if (w.length >= 8 && d <= 3) return true;
    return false;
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

  function starsFor(hints, retried, revealed) {
    if (revealed) return 0;
    var s = hints <= 0 ? 3 : hints === 1 ? 2 : 1;
    if (retried) s = Math.max(0, s - 1);
    return s;
  }

  function letterCount(en) {
    return String(en || "").replace(/[^A-Za-z]/g, "").length;
  }

  root.VocabLogic = {
    normalize: normalize,
    sameWord: sameWord,
    edits: edits,
    isSpelling: isSpelling,
    hintText: hintText,
    letterMarks: letterMarks,
    starsFor: starsFor,
    letterCount: letterCount
  };
})(typeof window !== "undefined" ? window : globalThis);

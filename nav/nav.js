/* Shared practice menu for every activity page.
   Links are relative to this file so they work on GitHub Pages.
   This file does not read or write localStorage and does not change game rules. */
(function () {
  var scriptEl = document.currentScript;
  if (!scriptEl) {
    var scripts = document.getElementsByTagName("script");
    var s;
    for (s = scripts.length - 1; s >= 0; s--) {
      if ((scripts[s].getAttribute("src") || "").indexOf("nav/nav.js") >= 0) {
        scriptEl = scripts[s];
        break;
      }
    }
  }
  var srcAttr = (scriptEl && scriptEl.getAttribute("src")) || "nav/nav.js";
  var prefix = srcAttr.replace(/nav\/nav\.js(?:[?#].*)?$/, "");

  if (document.getElementById("bm-panel")) return;

  var VOCAB_MODES = [
    { key: "list", short: "表", title: "單字表", href: "vocab-u1-16/list.html?unit=" },
    { key: "choice", short: "選", title: "選擇", href: "vocab-u1-16/choice.html?unit=" },
    { key: "write", short: "寫", title: "手寫", href: "vocab-u1-16/write.html?unit=" }
  ];

  function vocabUnits() {
    var rows = [];
    var n, links, m;
    for (n = 1; n <= 16; n++) {
      links = [];
      for (m = 0; m < VOCAB_MODES.length; m++) {
        links.push({
          href: VOCAB_MODES[m].href + n,
          title: VOCAB_MODES[m].short,
          hubTitle: VOCAB_MODES[m].title,
          aria: "Unit " + n + " " + VOCAB_MODES[m].title,
          mini: true
        });
      }
      rows.push({ id: n, links: links });
    }
    return rows;
  }

  var GROUPS = [
    {
      id: "grammar",
      title: "文法",
      emoji: "✏️",
      tint: "grammar",
      blurb: "Unit 1–8 裡面有 1–2、3–6、7–8 複習。Unit 9–16 裡面有期末總複習。打開選擇題或手寫後，再點那一課。",
      items: [
        { href: "chiikawa-grammar/index.html", title: "Unit 1–8 選玩法", note: "先選選擇題或手寫" },
        { href: "chiikawa-grammar/choice.html", title: "Unit 1–8 選擇題", note: "含 1–2、3–6、7–8 複習" },
        { href: "chiikawa-grammar/write.html", title: "Unit 1–8 手寫", note: "含 1–2、3–6、7–8 複習" },
        { href: "chiikawa-grammar-u9-16/index.html", title: "Unit 9–16 選玩法", note: "先選選擇題或手寫" },
        { href: "chiikawa-grammar-u9-16/choice.html", title: "Unit 9–16 選擇題", note: "含期末總複習" },
        { href: "chiikawa-grammar-u9-16/write.html", title: "Unit 9–16 手寫", note: "含期末總複習" }
      ]
    },
    {
      id: "vocab",
      title: "單字",
      emoji: "📗",
      tint: "vocab",
      blurb: "可以看全部單字，或從某一課直接開始。",
      items: [
        { href: "vocab-u1-16/index.html", title: "單字首頁", note: "看圖、聽發音、選練習" },
        { href: "vocab-u1-16/list.html", title: "單字表", note: "Unit 1–16 看圖聽發音" },
        { href: "vocab-u1-16/choice.html", title: "選擇題", note: "再選要練的課" },
        { href: "vocab-u1-16/write.html", title: "手寫拼字", note: "再選要練的課" },
        { href: "vocab-u1-16/choice.html?review=1", title: "總複習選擇", note: "Unit 1–16 混在一起" },
        { href: "vocab-u1-16/write.html?review=1", title: "總複習手寫", note: "Unit 1–16 混在一起" }
      ],
      units: vocabUnits()
    },
    {
      id: "mixed",
      title: "綜合",
      emoji: "🍯",
      tint: "mixed",
      blurb: "文法、單字、中翻英混在一起。可以選 U1–4、U5–8、U9–12、U13–16，或全範圍大挑戰。",
      items: [
        { href: "mixed-review/index.html", title: "綜合選玩法", note: "先選選擇版或手寫輸入版" },
        { href: "mixed-review/choice.html", title: "綜合選擇版", note: "文法＋單字＋中翻英" },
        { href: "mixed-review/write.html", title: "綜合手寫版", note: "自己寫英文，縮寫也可以" }
      ]
    },
    {
      id: "exam",
      title: "考卷",
      emoji: "📝",
      tint: "exam",
      blurb: "U1–16 與 Reading 1.2 考卷題型。單字英翻中會先蓋住中文。每單元最後 2 題是挑戰題。",
      items: [
        { href: "exam-review/index.html", title: "考卷選玩法", note: "先選選擇版或手寫輸入版" },
        { href: "exam-review/choice.html", title: "考卷選擇版", note: "中文先蓋住，再選答案" },
        { href: "exam-review/write.html", title: "考卷手寫版", note: "自己寫中文或英文" }
      ]
    },
    {
      id: "pronoun",
      title: "代名詞",
      emoji: "⭐",
      tint: "pronoun",
      blurb: "兩回都有看圖選擇和填表格。",
      items: [
        { href: "pronoun-adventure/index.html#quiz", title: "第一回 · 看圖選擇", note: "I / my / mine" },
        { href: "pronoun-adventure/index.html#table", title: "第一回 · 填表格", note: "主詞、所有格、所有格代名詞" },
        { href: "pronoun-adventure-2/index.html#quiz", title: "第二回 · 看圖選擇", note: "新的句子" },
        { href: "pronoun-adventure-2/index.html#table", title: "第二回 · 填表格", note: "新的句子" }
      ]
    }
  ];

  function el(tag, attrs) {
    var node = document.createElement(tag);
    var key, val, i, child;
    attrs = attrs || {};
    for (key in attrs) {
      if (!Object.prototype.hasOwnProperty.call(attrs, key)) continue;
      val = attrs[key];
      if (val == null || val === false) continue;
      if (key === "text") node.textContent = String(val);
      else node.setAttribute(key, val === true ? "" : String(val));
    }
    for (i = 2; i < arguments.length; i++) {
      child = arguments[i];
      if (child == null || child === false) continue;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  }

  function join(href) {
    return prefix + href;
  }

  function normPath(pathname) {
    var p = pathname || "/";
    try { p = decodeURIComponent(p); } catch (err) {}
    p = p.replace(/\/index\.html$/i, "/");
    if (p.length > 1 && p.charAt(p.length - 1) === "/") p = p.slice(0, -1);
    return p;
  }

  function cleanUnit(value) {
    if (value == null || value === "" || value === "all") return "";
    return String(value);
  }

  function partsFrom(href) {
    var url = new URL(href, location.href);
    return {
      path: normPath(url.pathname),
      unit: cleanUnit(url.searchParams.get("unit")),
      review: url.searchParams.get("review") ? "1" : "",
      hash: (url.hash || "").toLowerCase()
    };
  }

  function isCurrent(href) {
    var link, here;
    try {
      link = partsFrom(href);
      here = partsFrom(location.href);
    } catch (err) {
      return false;
    }
    if (link.path !== here.path) return false;
    if (link.unit !== here.unit) return false;
    if (link.review !== here.review) return false;
    if (!link.hash) return true;
    if (link.hash === "#quiz") return here.hash === "" || here.hash === "#quiz";
    return link.hash === here.hash;
  }

  function makeLink(item, className) {
    var href = join(item.href);
    var a = el("a", {
      class: className + (item.mini ? " bm-mini" : ""),
      href: href
    });
    if (item.aria) a.setAttribute("aria-label", item.aria);
    a.appendChild(el("span", { class: "bm-label", text: item.title }));
    if (item.note) a.appendChild(el("span", { class: "bm-sub", text: item.note }));
    return a;
  }

  function makeCard(item) {
    var shown = {
      href: item.href,
      title: item.hubTitle || item.title,
      note: item.note,
      aria: item.aria,
      mini: item.mini
    };
    return makeLink(shown, "bm-card");
  }

  function unitList(units, compact) {
    var list = el("div", { class: "bm-unit-list" });
    var u, row, links, i, item, link;
    for (u = 0; u < units.length; u++) {
      row = el("div", { class: "bm-unit" });
      row.appendChild(el("span", { class: "bm-unit-no", text: String(units[u].id) }));
      links = units[u].links;
      for (i = 0; i < links.length; i++) {
        item = {
          href: links[i].href,
          title: compact ? links[i].title : (links[i].hubTitle || links[i].title),
          aria: links[i].aria,
          mini: true
        };
        link = makeLink(item, "");
        row.appendChild(link);
      }
      list.appendChild(row);
    }
    return list;
  }

  function fillGroup(parent, group) {
    var box = el("section", { class: "bm-group bm-tint-" + group.tint, id: "bm-sec-" + group.id });
    box.appendChild(el("h2", {}, el("span", { class: "bm-emoji", "aria-hidden": "true", text: group.emoji }), group.title));
    if (group.blurb) box.appendChild(el("p", { class: "bm-blurb", text: group.blurb }));
    var i;
    for (i = 0; i < group.items.length; i++) box.appendChild(makeLink(group.items[i], "bm-link"));
    if (group.units) {
      var details = el("details", { class: "bm-units" });
      details.appendChild(el("summary", { text: "每一課直接開始（Unit 1–16）" }));
      details.appendChild(el("p", { class: "bm-blurb", text: "表是單字表，選是選擇題，寫是手寫。" }));
      details.appendChild(unitList(group.units, true));
      box.appendChild(details);
    }
    parent.appendChild(box);
    return box;
  }

  var toggle = el("button", {
    type: "button",
    class: "bm-toggle no-print",
    id: "bm-toggle",
    "aria-expanded": "false",
    "aria-controls": "bm-panel",
    text: "☰ 選單"
  });

  var backdrop = el("div", { class: "bm-backdrop no-print", hidden: true });
  var panel = el("nav", {
    class: "bm-panel no-print",
    id: "bm-panel",
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "bm-panel-title",
    hidden: true
  });
  var head = el("div", { class: "bm-panel-head" },
    el("p", { class: "bm-panel-title", id: "bm-panel-title", text: "練習選單" }),
    el("button", { type: "button", class: "bm-close", text: "關閉" })
  );
  var body = el("div", { class: "bm-panel-body" });
  var jumps = el("div", { class: "bm-jumps" });
  var g;
  for (g = 0; g < GROUPS.length; g++) {
    (function (group) {
      var b = el("button", { type: "button", class: "bm-jump", text: group.title });
      b.addEventListener("click", function () {
        var target = document.getElementById("bm-sec-" + group.id);
        scrollToNode(target);
      });
      jumps.appendChild(b);
    })(GROUPS[g]);
  }
  body.appendChild(jumps);
  body.appendChild(makeLink({ href: "index.html", title: "練習總覽", note: "全部練習放在一起" }, "bm-home"));
  for (g = 0; g < GROUPS.length; g++) fillGroup(body, GROUPS[g], true);
  panel.appendChild(head);
  panel.appendChild(body);

  var scrollLock = "";
  var open = false;

  function lockScroll() {
    scrollLock = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }

  function unlockScroll() {
    document.body.style.overflow = scrollLock;
  }

  function focusNode(node) {
    if (!node) return;
    try { node.focus({ preventScroll: true }); }
    catch (err) { node.focus(); }
  }

  function scrollToNode(node) {
    if (!node) return;
    var scroller = body;
    var c = node.getBoundingClientRect();
    var s = scroller.getBoundingClientRect();
    if (!s.height) return;
    scroller.scrollTop += c.top - s.top - 64;
  }

  function revealCurrent() {
    scrollToNode(panel.querySelector(".is-current"));
  }

  function setOpen(next, focusToggle) {
    open = next;
    if (next) {
      backdrop.removeAttribute("hidden");
      panel.removeAttribute("hidden");
      toggle.setAttribute("aria-expanded", "true");
      lockScroll();
      revealCurrent();
      focusNode(panel.querySelector(".bm-close"));
    } else {
      var was = !panel.hasAttribute("hidden");
      backdrop.setAttribute("hidden", "");
      panel.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", "false");
      unlockScroll();
      if (was && focusToggle) focusNode(toggle);
    }
  }

  function markCurrent() {
    var nodes = document.querySelectorAll(".bm-home, .bm-link, .bm-card, .bm-unit a");
    var i, node, on, badge;
    for (i = 0; i < nodes.length; i++) {
      node = nodes[i];
      on = isCurrent(node.getAttribute("href"));
      if (on) {
        node.setAttribute("aria-current", "page");
        node.classList.add("is-current");
      } else {
        node.removeAttribute("aria-current");
        node.classList.remove("is-current");
      }
      badge = node.querySelector(".bm-here");
      if (on && !badge && !node.classList.contains("bm-mini")) {
        node.appendChild(el("span", { class: "bm-here", text: "現在這裡" }));
      } else if (!on && badge) {
        badge.parentNode.removeChild(badge);
      }
    }
    var details = document.querySelectorAll("details.bm-units");
    for (i = 0; i < details.length; i++) {
      if (details[i].querySelector(".is-current")) details[i].setAttribute("open", "");
    }
  }

  function isShown(node) {
    var parent = node.parentNode;
    while (parent && parent !== panel) {
      if (parent.tagName === "DETAILS" && !parent.hasAttribute("open")) {
        if (!(node.tagName === "SUMMARY" && node.parentNode === parent)) return false;
      }
      parent = parent.parentNode;
    }
    return true;
  }

  function focusable() {
    var all = panel.querySelectorAll("a[href], button, summary");
    var out = [];
    var i, node;
    for (i = 0; i < all.length; i++) {
      node = all[i];
      if (node.hasAttribute("disabled") || !isShown(node)) continue;
      out.push(node);
    }
    return out;
  }

  toggle.addEventListener("click", function () { setOpen(!open, false); });
  backdrop.addEventListener("click", function () { setOpen(false, true); });
  panel.querySelector(".bm-close").addEventListener("click", function () { setOpen(false, true); });

  panel.addEventListener("click", function (e) {
    var node = e.target;
    while (node && node !== panel) {
      if (node.tagName === "A") {
        var href = node.getAttribute("href") || "";
        if (href.charAt(0) !== "#") setOpen(false, false);
        return;
      }
      node = node.parentNode;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (!open) return;
    if (e.key === "Escape" || e.key === "Esc") {
      e.preventDefault();
      setOpen(false, true);
      return;
    }
    if (e.key !== "Tab") return;
    var items = focusable();
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  document.body.classList.add("bm-has-nav");
  document.body.appendChild(toggle);
  document.body.appendChild(backdrop);
  document.body.appendChild(panel);

  var hub = document.getElementById("bm-hub");
  if (hub) {
    hub.textContent = "";
    var headBlock = el("header", { class: "bm-hub-head" },
      el("p", { class: "bm-kicker", text: "Beemomo" }),
      el("h1", { text: "練習總覽" }),
      el("p", { class: "bm-lead", text: "文法、單字、綜合、考卷、代名詞都在這裡。點一張卡片就開始。" }),
      el("p", { class: "bm-lead", text: "玩到一半，按右上角的「☰ 選單」，就可以跳去別的練習。" })
    );
    hub.appendChild(headBlock);
    for (g = 0; g < GROUPS.length; g++) {
      (function (group) {
        var section = el("section", { class: "bm-section bm-tint-" + group.tint });
        section.appendChild(el("h2", {}, el("span", { class: "bm-emoji", "aria-hidden": "true", text: group.emoji }), group.title));
        if (group.blurb) section.appendChild(el("p", { class: "bm-blurb", text: group.blurb }));
        var cards = el("div", { class: "bm-cards" });
        var i;
        for (i = 0; i < group.items.length; i++) cards.appendChild(makeCard(group.items[i]));
        section.appendChild(cards);
        if (group.units) {
          section.appendChild(el("h3", { class: "bm-subhead", text: "每一課直接開始" }));
          section.appendChild(el("p", { class: "bm-blurb", text: "點單字表、選擇或手寫，就從那一課開始。" }));
          section.appendChild(unitList(group.units, false));
        }
        hub.appendChild(section);
      })(GROUPS[g]);
    }
  }

  markCurrent();

  function applyPronounHash(tries) {
    var hash = (location.hash || "").toLowerCase();
    if (hash !== "#quiz" && hash !== "#table") return;
    var id = hash === "#table" ? "tab-table" : "tab-quiz";
    var btn = document.getElementById(id);
    if (!btn) {
      if ((tries || 0) < 8) window.setTimeout(function () { applyPronounHash((tries || 0) + 1); }, 40);
      return;
    }
    if (btn.getAttribute("aria-selected") === "true") return;
    btn.click();
  }

  document.addEventListener("click", function (e) {
    var node = e.target;
    while (node && node !== document) {
      if (node.id === "tab-quiz" || node.id === "tab-table") {
        var next = node.id === "tab-table" ? "#table" : "#quiz";
        if (location.hash !== next) {
          try { history.replaceState(null, "", next); } catch (err) {}
        }
        markCurrent();
        return;
      }
      node = node.parentNode;
    }
  });

  window.addEventListener("hashchange", function () {
    applyPronounHash(0);
    markCurrent();
  });

  function whenReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  whenReady(function () { applyPronounHash(0); });
})();

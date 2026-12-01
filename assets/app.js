/* 臻影 · 帮助中心 —— 路由、左侧目录、搜索、主题
 * 站点名 / 外链 / 首页等统一从 content.js 的 WIKI.site 读取
 * 设计：墨黑 + 香槟金；左侧常驻目录，窄屏为抽屉；默认深色 */
(function () {
  "use strict";

  var W = window.WIKI;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return ("0" + n).slice(-2); }
  function isNarrow() { return window.innerWidth <= 980; }

  var HOME = (W.site && W.site.home && W.pages[W.site.home])
    ? W.site.home
    : (W.pages.intro ? "intro" : Object.keys(W.pages)[0]);

  var flat = [];
  W.nav.forEach(function (g) {
    g.items.forEach(function (it) {
      flat.push({ id: it.id, title: it.title, group: g.group });
    });
  });
  var pageMap = {};
  flat.forEach(function (it) { pageMap[it.id] = it; });

  /* ── 外壳：品牌、外链、页脚 ────────────────────────── */
  function fillChrome() {
    var s = W.site || {};
    var bt = $("#brandText");
    if (bt && s.name) bt.textContent = s.name;
    var bs = $("#brandSub");
    if (bs && s.title) bs.textContent = s.title;
    var brand = $("#brand");
    if (brand) {
      brand.setAttribute("href", "#/" + HOME);
      brand.setAttribute("aria-label", (s.name || "站点") + "首页");
    }

    var act = $("#topAction");
    if (act) {
      if (s.primaryLink && s.primaryLink.url) {
        act.href = s.primaryLink.url;
        act.textContent = s.primaryLink.label || "访问站点";
      } else {
        act.parentNode.removeChild(act);
      }
    }

    var links = s.links || [];
    var sf = $("#sidebarFoot");
    if (sf) {
      sf.innerHTML = links.map(function (l) {
        return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
      }).join("");
    }

    var sv = $("#sideVersion");
    if (sv) sv.textContent = "DOCUMENTATION · " + (s.version || "");

    var foot = $("#siteFooter");
    if (foot) {
      foot.innerHTML =
        '<div class="foot-brand"><img src="assets/mark.jpg" alt="" width="30" height="30">' +
        "<div><b>" + esc(s.name || "") + " · " + esc(s.title || "") + "</b>" +
        "<span>DOCUMENTATION / " + esc(s.version || "") + "</span></div></div>" +
        '<div class="foot-links">' + links.map(function (l) {
          return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
        }).join("") + "</div>" +
        '<div class="foot-note">使用规则与最新说明以 Telegram 群公告为准</div>';
    }
  }

  /* ── 主题（默认墨黑） ──────────────────────────────── */
  var root = document.documentElement;
  var storageKey = "zhenying-wiki-theme";

  function currentTheme() {
    return localStorage.getItem(storageKey) === "light" ? "light" : "dark";
  }
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0b0c0d" : "#f4f2ed");
  }
  function updateThemeIcon(t) {
    var btn = $("#themeBtn");
    if (!btn) return;
    btn.innerHTML = t === "light"
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>';
    btn.setAttribute("aria-label", t === "light" ? "切换到深色" : "切换到浅色");
  }
  var themeBtn = $("#themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "light" ? "dark" : "light";
      localStorage.setItem(storageKey, next);
      applyTheme(next);
      updateThemeIcon(next);
    });
  }

  /* ── 左侧目录 ─────────────────────────────────────── */
  function renderNav() {
    var nav = $("#nav");
    if (!nav) return;
    nav.innerHTML = W.nav.map(function (g, i) {
      return '<section class="nav-group">' +
        '<div class="nav-group-title" data-num="' + pad(i + 1) + '">' + esc(g.group) + "</div>" +
        g.items.map(function (it) {
          return '<a class="nav-link" data-id="' + it.id + '" href="#/' + it.id + '">' + esc(it.title) + "</a>";
        }).join("") + "</section>";
    }).join("");
  }

  function setActiveNav(id) {
    $$(".nav-link").forEach(function (a) {
      var on = a.getAttribute("data-id") === id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  var dirPanel = $("#dirPanel");
  var overlay = $("#overlay");

  function openDir() {
    if (!dirPanel || !isNarrow()) return;
    dirPanel.classList.add("open");
    dirPanel.setAttribute("aria-hidden", "false");
    if (overlay) overlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function closeDir() {
    if (!dirPanel) return;
    dirPanel.classList.remove("open");
    dirPanel.setAttribute("aria-hidden", isNarrow() ? "true" : "false");
    if (overlay) overlay.classList.remove("show");
    document.body.style.overflow = "";
  }
  var dirBtn = $("#dirBtn");
  if (dirBtn) dirBtn.addEventListener("click", openDir);
  var dirClose = $("#dirClose");
  if (dirClose) dirClose.addEventListener("click", closeDir);
  if (overlay) overlay.addEventListener("click", closeDir);
  var navEl = $("#nav");
  if (navEl) navEl.addEventListener("click", function (e) {
    if (e.target.closest(".nav-link")) closeDir();
  });
  window.addEventListener("resize", function () {
    if (!isNarrow()) closeDir();
  });

  /* ── 首页「按主题浏览」索引 ────────────────────────── */
  function buildIndexGrid() {
    return '<section class="index-grid">' +
      '<div class="index-head"><h2>按主题浏览</h2><span>' + flat.length + " 篇文档 / " + W.nav.length + " 个章节</span></div>" +
      '<div class="index-grid-cards">' +
      W.nav.map(function (g, i) {
        return '<div class="index-card">' +
          '<div class="index-num">' + pad(i + 1) + " — CHAPTER</div>" +
          "<h3>" + esc(g.group) + "</h3>" +
          '<div class="index-links">' + g.items.map(function (it) {
            return '<a href="#/' + it.id + '">' + esc(it.title) + "</a>";
          }).join("") + "</div></div>";
      }).join("") + "</div></section>";
  }

  /* ── 渲染页面 ─────────────────────────────────────── */
  function render(id) {
    var page = W.pages[id];
    if (!page) { location.hash = "#/" + HOME; return; }

    var meta = pageMap[id] || { title: page.title, group: "" };
    var siteName = (W.site.name || "") + " · " + (W.site.title || "");
    document.title = id === HOME ? siteName : page.title + " · " + (W.site.name || "");
    document.body.setAttribute("data-page", id === HOME ? "home" : "doc");

    var crumb = $("#topCrumb");
    if (crumb) {
      crumb.innerHTML = '<b>' + esc(meta.group || "文档") + '</b><span class="crumb-sep">/</span>' + esc(page.title);
    }

    var idx = flat.findIndex(function (x) { return x.id === id; });
    var prev = idx > 0 ? flat[idx - 1] : null;
    var next = idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;

    var pager = '<div class="pager">' +
      (prev
        ? '<a class="pager-card prev" href="#/' + prev.id + '"><div class="pager-dir">← 上一篇</div><div class="pager-title">' + esc(prev.title) + "</div></a>"
        : "<span></span>") +
      (next
        ? '<a class="pager-card next" href="#/' + next.id + '"><div class="pager-dir">下一篇 →</div><div class="pager-title">' + esc(next.title) + "</div></a>"
        : "<span></span>") +
      "</div>";

    var head;
    if (id === HOME) {
      head = '<div class="issue-line">' +
        "<span>" + esc(W.site.name || "") + " · 使用手册</span>" +
        "<span>VOL. " + esc(W.site.version || "") + " &nbsp;/&nbsp; " + pad(flat.length) + " 篇</span></div>";
    } else {
      head = '<div class="page-head">' +
        '<div class="crumb"><b>' + esc(meta.group) + "</b> &nbsp;—&nbsp; " + pad(idx + 1) + " / " + pad(flat.length) + "</div>" +
        '<h1 class="page-title">' + esc(page.title) + "</h1>" +
        (page.desc ? '<p class="page-desc">' + esc(page.desc) + "</p>" : "") +
        '</div><div class="chapter-bar" id="chapterBar"></div>';
    }

    $("#content").innerHTML = head +
      '<article class="doc">' + page.body + "</article>" +
      (id === HOME ? buildIndexGrid() : "") +
      pager;

    // 表格统一包一层横向滚动容器，窄屏不挤压列宽
    $$(".doc table").forEach(function (t) {
      if (t.parentElement && t.parentElement.classList.contains("table-wrap")) return;
      var wrap = document.createElement("div");
      wrap.className = "table-wrap";
      t.parentNode.insertBefore(wrap, t);
      wrap.appendChild(t);
    });

    setActiveNav(id);
    if (id !== HOME) buildChapters(id);

    var de = document.documentElement;
    de.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    de.style.scrollBehavior = "";
    closeDir();
  }

  /* ── 本页章节（横排胶囊） ─────────────────────────── */
  var spy = null;
  function buildChapters(id) {
    var bar = $("#chapterBar");
    if (!bar) return;
    var heads = $$(".doc h2, .doc h3");
    if (heads.length < 2) { bar.innerHTML = ""; return; }

    bar.innerHTML = '<span class="ch-label">本页章节</span>' + heads.map(function (h, i) {
      if (!h.id) h.id = "sec-" + i;
      return '<a href="javascript:void(0)" data-target="' + h.id + '">' + esc(h.textContent) + "</a>";
    }).join("");

    $$("#chapterBar a").forEach(function (a) {
      a.addEventListener("click", function () {
        var el = document.getElementById(a.getAttribute("data-target"));
        if (!el) return;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
        history.replaceState(null, "", "#/" + id + "~" + a.getAttribute("data-target"));
        $$("#chapterBar a").forEach(function (x) { x.classList.remove("active"); });
        a.classList.add("active");
      });
    });

    if (spy) spy.disconnect();
    var links = {};
    $$("#chapterBar a").forEach(function (a) { links[a.getAttribute("data-target")] = a; });
    spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        $$("#chapterBar a.active").forEach(function (a) { a.classList.remove("active"); });
        var a = links[en.target.id];
        if (a) a.classList.add("active");
      });
    }, { rootMargin: "-80px 0px -70% 0px", threshold: 0 });
    heads.forEach(function (h) { spy.observe(h); });
    if ($$("#chapterBar a").length) $$("#chapterBar a")[0].classList.add("active");
  }

  /* ── 路由 ─────────────────────────────────────────── */
  function currentId() {
    var raw = location.hash.replace(/^#\/?/, "");
    var id = raw.split("~")[0];
    return W.pages[id] ? id : HOME;
  }
  function route() {
    var id = currentId();
    var anchor = location.hash.split("~")[1];
    render(id);
    if (anchor) {
      var el = document.getElementById(anchor);
      if (el) {
        setTimeout(function () {
          window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
        }, 60);
      }
    }
  }
  window.addEventListener("hashchange", route);

  /* ── 搜索 ─────────────────────────────────────────── */
  function plain(html) {
    var d = document.createElement("div");
    d.innerHTML = html;
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  }
  var index = flat.map(function (it) {
    var p = W.pages[it.id] || {};
    return {
      id: it.id,
      title: p.title || it.title,
      group: it.group,
      text: plain((p.desc || "") + " " + (p.body || "")),
    };
  });
  function score(item, terms) {
    var t = item.title.toLowerCase();
    var body = item.text.toLowerCase();
    var s = 0;
    for (var i = 0; i < terms.length; i++) {
      var q = terms[i];
      if (!q) continue;
      if (t.indexOf(q) > -1) s += 8;
      else if (body.indexOf(q) > -1) s += 3;
      else return 0;
      s += Math.min(body.split(q).length - 1, 6) * 0.4;
    }
    return s;
  }
  function snippet(item, q) {
    var i = item.text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return item.text.slice(0, 56) + "…";
    var start = Math.max(0, i - 24);
    return (start > 0 ? "…" : "") + item.text.slice(start, start + 72) + "…";
  }
  function initSearch(input, box) {
    if (!input || !box) return;
    var items = [];
    var cursor = -1;
    function close() { box.classList.remove("open"); items = []; cursor = -1; }

    function paint(q) {
      if (!q) { close(); return; }
      var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      var res = index.map(function (it) { return { it: it, s: score(it, terms) }; })
        .filter(function (r) { return r.s > 0; })
        .sort(function (a, b) { return b.s - a.s; })
        .slice(0, 8);
      if (!res.length) {
        box.innerHTML = '<div class="sr-empty">没有找到「' + esc(q) + "」，换个关键词试试。</div>";
      } else {
        var rx = new RegExp("(" + terms.map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")", "gi");
        box.innerHTML = res.map(function (r) {
          var sn = snippet(r.it, terms[0]).replace(rx, "<mark>$1</mark>");
          return '<a class="sr-item" href="#/' + r.it.id + '"><div class="sr-title">' +
            esc(r.it.title).replace(rx, "<mark>$1</mark>") +
            '</div><div class="sr-meta">' + esc(r.it.group) + " · " + sn + "</div></a>";
        }).join("");
      }
      items = $$(".sr-item", box);
      cursor = -1;
      box.classList.add("open");
    }

    var timer = null;
    input.addEventListener("input", function () {
      clearTimeout(timer);
      var v = input.value.trim();
      timer = setTimeout(function () { paint(v); }, 90);
    });
    input.addEventListener("focus", function () { if (input.value.trim()) paint(input.value.trim()); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { close(); input.blur(); closeDir(); return; }
      if (!items.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        cursor = (cursor + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        items.forEach(function (el, i) { el.classList.toggle("active", i === cursor); });
        items[cursor].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && cursor >= 0) {
        items[cursor].click();
        input.value = "";
        close();
      }
    });
    document.addEventListener("click", function (e) {
      if (!box.contains(e.target) && e.target !== input) close();
    });
    box.addEventListener("click", function (e) {
      if (e.target.closest(".sr-item")) { input.value = ""; close(); closeDir(); }
    });
  }
  initSearch($("#searchInput"), $("#searchResults"));

  document.addEventListener("keydown", function (e) {
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    var typing = tag === "INPUT" || tag === "TEXTAREA";
    var narrow = isNarrow();
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      var input = $("#searchInput");
      if (narrow) openDir();
      if (input) setTimeout(function () { input.focus(); input.select(); }, narrow ? 260 : 0);
    } else if (e.key === "/" && !typing) {
      e.preventDefault();
      var i2 = $("#searchInput");
      if (narrow) openDir();
      if (i2) setTimeout(function () { i2.focus(); }, narrow ? 260 : 0);
    } else if (e.key === "Escape") {
      closeDir();
    }
  });

  /* ── 复制按钮 ─────────────────────────────────────── */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy]");
    if (!btn) return;
    var el = $(btn.getAttribute("data-copy"));
    if (!el) return;
    var text = el.textContent.trim();
    var done = function () {
      var old = btn.textContent;
      btn.textContent = "已复制";
      setTimeout(function () { btn.textContent = old; }, 1400);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  });
  function fallbackCopy(text, cb) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); cb(); } catch (err) { /* ignore */ }
    document.body.removeChild(ta);
  }

  /* ── 启动 ─────────────────────────────────────────── */
  fillChrome();
  renderNav();
  applyTheme(currentTheme());
  updateThemeIcon(currentTheme());
  closeDir();
  route();
})();

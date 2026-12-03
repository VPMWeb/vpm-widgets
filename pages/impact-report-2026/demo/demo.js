/* VPM 2026 Impact Report — demo renderer. Demo only, not pasted into the CMS.
   Builds the page from the content file. CMS blocks are rendered with the theme's own
   markup (measured on the live 2025 page); Code Blocks are the real files in ../sections/,
   filled by cloning their own placeholder rows. */
(function () {
  "use strict";

  var main = document.getElementById("demo-main");
  var badge = document.getElementById("demo-source");

  function h(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }
  function getJSON(url) {
    return fetch(url, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error(url + ": HTTP " + r.status);
      return r.json();
    });
  }
  function getText(url) {
    return fetch(url, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error(url + ": HTTP " + r.status);
      return r.text();
    });
  }
  function photo(el, src, label) {
    if (src) {
      if (el.tagName === "IMG") { el.src = src; el.alt = label || ""; }
      else el.style.backgroundImage = "url('" + src + "')";
    } else if (el.tagName === "IMG") {
      el.replaceWith(h("div", el.className + " demo-photo-missing", "Photo: " + (label || "to come")));
    } else {
      el.classList.add("demo-photo-missing");
      el.textContent = "Photo: " + (label || "to come");
    }
  }

  /* ---------- CMS blocks (theme markup) ---------- */

  function sectionHeader(s) {
    var sec = h("section", "page-section page-section-header");
    sec.id = s.id;
    var c = h("div", "container");
    var inner = h("div", "ListH-header page-header-inner");
    inner.appendChild(h("div", "square " + (s.square || "yellow")));
    inner.appendChild(h("h2", null, s.title));
    c.appendChild(inner);
    if (s.subtitle) c.appendChild(h("div", "page-header-subtitle", s.subtitle));
    sec.appendChild(c);
    return sec;
  }

  function richText(b) {
    var sec = h("section", "page-section page-rich-text width-wide align-" + (b.align || "left") + " bg-" + (b.bg || "white"));
    var inner = h("div", "page-rich-text-inner");
    inner.innerHTML = b.html || ""; // trusted: the author's own content file
    sec.appendChild(inner);
    return sec;
  }

  function cards(b) {
    var cols = b.cols || 3;
    var sec = h("section", "page-section page-card-grid cols-" + cols + " fit-cover");
    var c = h("div", "container");
    var grid = h("div", "page-card-grid-inner");
    (b.items || []).forEach(function (it) {
      var card = h("div", "page-card" + (it.link ? " has-link" : ""));
      if (it.link) {
        var a = h("a", "page-card-link");
        a.href = it.link; a.setAttribute("aria-label", it.title);
        card.appendChild(a);
      }
      var media = h("div", "page-card-media");
      photo(media, it.image, it.title);
      card.appendChild(media);
      var body = h("div", "page-card-body");
      body.appendChild(h("h3", "page-card-title", it.title));
      if (it.eyebrow) body.insertBefore(h("p", "page-card-eyebrow", it.eyebrow), body.firstChild);
      var desc = h("div", "page-card-desc");
      desc.appendChild(h("p", null, it.body));
      body.appendChild(desc);
      if (it.link) body.appendChild(h("span", "page-card-cta", it.cta || "Learn More"));
      card.appendChild(body);
      grid.appendChild(card);
    });
    c.appendChild(grid); sec.appendChild(c);
    return sec;
  }

  function stats(b) {
    var n = Math.min((b.items || []).length, 4) || 3;
    var sec = h("section", "page-section page-stats cols-" + n + " bg-navy");
    var c = h("div", "container");
    c.appendChild(h("h3", "page-stats-title", b.title));
    var grid = h("div", "page-stats-grid");
    (b.items || []).forEach(function (it) {
      var item = h("div", "page-stats-item");
      item.appendChild(h("span", "page-stats-number", it.num));
      item.appendChild(h("span", "page-stats-label", it.label));
      grid.appendChild(item);
    });
    c.appendChild(grid); sec.appendChild(c);
    return sec;
  }

  function letters(b) {
    var wrap = h("div", "demo-letters");
    (b.items || []).forEach(function (it) {
      var art = h("article", "demo-letter");
      var img = h("img", "demo-letter__photo");
      art.appendChild(img);
      photo(img, it.image, it.name);
      art.appendChild(h("h3", null, it.headline));
      (it.paragraphs || []).forEach(function (p) { art.appendChild(h("p", null, p)); });
      art.appendChild(h("p", "demo-letter__sig", it.name));
      art.appendChild(h("p", "demo-letter__role", it.role));
      wrap.appendChild(art);
    });
    var sec = richText({ bg: b.bg, html: "" });
    sec.firstChild.appendChild(wrap);
    return sec;
  }

  function quotes(b) {
    var wrap = h("div", "demo-quotes");
    (b.items || []).forEach(function (it) {
      var q = h("blockquote", "demo-quote");
      q.appendChild(h("p", null, "“" + it.quote + "”"));
      var f = h("footer", null, it.name);
      if (it.context) f.appendChild(h("span", null, it.context));
      q.appendChild(f);
      wrap.appendChild(q);
    });
    var sec = richText({ bg: b.bg || "gray", html: b.intro || "" });
    sec.firstChild.appendChild(wrap);
    return sec;
  }

  /* ---------- Code Blocks (real section files, filled) ---------- */

  function codeBlock(html, fullWidth) {
    var sec = h("section", "page-section page-code-block" + (fullWidth ? " is-full-width" : ""));
    var c = h("div", "container");
    var inner = h("div", "page-code-block-html");
    inner.innerHTML = html;
    c.appendChild(inner); sec.appendChild(c);
    return sec;
  }
  function setText(root, sel, text) {
    var el = root.querySelector(sel);
    if (el && text != null) el.textContent = text;
  }
  function fillList(list, data, fill) {
    var tpl = list.firstElementChild;
    if (!tpl) return;
    var template = tpl.cloneNode(true);
    while (list.firstChild) list.removeChild(list.firstChild);
    (data || []).forEach(function (d) {
      var node = template.cloneNode(true);
      fill(node, d);
      list.appendChild(node);
    });
  }

  var fillers = {
    "01-hero-nav.html": function (root, d) {
      setText(root, ".vpm-imp26-hero__eyebrow", d.eyebrow);
      setText(root, ".vpm-imp26-hero__title", d.title);
      setText(root, ".vpm-imp26-hero__tagline", d.tagline);
      setText(root, ".vpm-imp26-hero__dek", d.dek);
    },
    "02-impact-timeline.html": function (root, d) {
      setText(root, ".vpm-imp26-section__dek", d.intro);
      fillList(root.querySelector(".vpm-imp26-timeline"), d.events, function (li, e) {
        setText(li, ".vpm-imp26-timeline__month", e.month);
        setText(li, ".vpm-imp26-timeline__title", e.title);
        setText(li, ".vpm-imp26-timeline__body", e.body);
        var a = li.querySelector(".vpm-imp26-timeline__link");
        if (!a) {
          a = h("a", "vpm-imp26-timeline__link");
          li.appendChild(a);
        }
        if (e.link) {
          a.href = e.link; a.textContent = "Read more about " + e.title;
          a.classList.remove("vpm-imp26-placeholder");
        } else {
          a.remove(); // no story to link to: no link
        }
      });
    },
    "03-financials.html": function (root, d) {
      setText(root, ".vpm-imp26-section__dek", d.intro);
      var figs = root.querySelectorAll("figure");
      [d.revenues, d.expenses].forEach(function (set, i) {
        if (!set || !figs[i]) return;
        setText(figs[i], ".vpm-imp26-fin__chart-title", set.title);
        setText(figs[i], ".vpm-imp26-fin__total", set.total);
        fillList(figs[i].querySelector(".vpm-imp26-fin__rows"), set.rows, function (li, r) {
          setText(li, ".vpm-imp26-fin__row-label", r.label);
          setText(li, ".vpm-imp26-fin__row-value", r.amount + " · " + r.percent + "%");
          li.querySelector(".vpm-imp26-fin__bar-fill").style.setProperty("--w", r.percent + "%");
        });
      });
    },
    "04-awards.html": function (root, d) {
      fillList(root.querySelector(".vpm-imp26-awards__grid"), d.items, function (li, a) {
        setText(li, ".vpm-imp26-awards__num", a.count);
        setText(li, ".vpm-imp26-awards__name", a.name);
      });
      setText(root, ".vpm-imp26-awards__total-num", d.total);
    }
  };

  /* ---------- Build ---------- */

  function render(content, files) {
    var scripts = [];
    function addCode(block) {
      var sec = codeBlock(files[block.file], block.fullWidth);
      if (block.data && fillers[block.file]) fillers[block.file](sec, block.data);
      sec.querySelectorAll("script").forEach(function (s) { scripts.push(s.textContent); s.remove(); });
      main.appendChild(sec);
    }
    var builders = { richtext: richText, cards: cards, stats: stats, letters: letters, quotes: quotes };

    if (content.hero) addCode({ file: "01-hero-nav.html", fullWidth: true, data: content.hero });
    (content.sections || []).forEach(function (s) {
      main.appendChild(sectionHeader(s));
      (s.blocks || []).forEach(function (b) {
        if (b.type === "code") addCode(b);
        else if (builders[b.type]) main.appendChild(builders[b.type](b));
      });
    });
    (content.after || []).forEach(function (b) {
      if (builders[b.type]) main.appendChild(builders[b.type](b));
    });
    // Run the page script last, as on the live page, once every section header exists.
    scripts.forEach(function (code) {
      var s = document.createElement("script"); s.textContent = code; document.body.appendChild(s);
    });
  }

  function load() {
    return getJSON("content.local.json")
      .then(function (c) { badge.textContent = "content.local.json (real copy, local only)"; return c; })
      .catch(function () {
        badge.textContent = "content.example.json (placeholders)";
        badge.parentElement.classList.add("is-example");
        return getJSON("content.example.json");
      });
  }

  load().then(function (content) {
    var names = ["01-hero-nav.html"];
    (content.sections || []).forEach(function (s) {
      (s.blocks || []).forEach(function (b) { if (b.type === "code" && names.indexOf(b.file) < 0) names.push(b.file); });
    });
    return Promise.all(names.map(function (n) { return getText("../sections/" + n); })).then(function (texts) {
      var files = {};
      names.forEach(function (n, i) { files[n] = texts[i]; });
      render(content, files);
    });
  }).catch(function (err) {
    var p = h("p", "demo-error", "The demo couldn't load (" + err.message + "). Serve the repo over HTTP; file:// won't work.");
    p.style.cssText = "max-width:1100px;margin:24px auto;padding:16px 20px;background:#FBD0D4";
    main.appendChild(p);
  });
})();

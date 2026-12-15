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
  /* Photos come ONLY from local-images/ (gitignored). Anything else, a missing file, or an
     empty value shows a striped placeholder naming the file to add. The placeholder shows
     first; the photo replaces it once the local file actually loads. */
  function photo(el, src, label, alt) {
    var isLocal = typeof src === "string" && /^local-images\/[^\/]+$/.test(src);
    var ph = el.tagName === "IMG" ? h("div", el.className) : el;
    ph.classList.add("demo-photo-missing");
    ph.textContent = "";
    ph.appendChild(h("span", "demo-photo-missing__label", "Photo: " + (label || "to come")));
    if (isLocal) ph.appendChild(h("span", "demo-photo-missing__file", "add " + src));
    if (ph !== el) el.replaceWith(ph);
    if (!isLocal) return;
    var probe = new Image();
    probe.onload = function () {
      if (el.tagName === "IMG") {
        el.src = src; el.alt = alt || "";
        ph.replaceWith(el);
      } else {
        ph.classList.remove("demo-photo-missing");
        ph.textContent = "";
        ph.style.backgroundImage = "url('" + src + "')";
      }
    };
    probe.src = src;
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
      photo(img, it.image, it.name, it.alt || it.name);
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

  /* ---------- Ads (stand-ins for the theme's ad builder rows) ----------
     On vpm.org an ad is its own builder row or the narrow column of a 2-column row; a Code
     Block can't hold the ad shortcode. These boxes only show where the slots fall. */

  function adBox(size) {
    var wh = String(size || "970x90").split("x");
    var box = h("div", "demo-ad", "Ad " + wh[0] + "\u00D7" + wh[1]);
    box.style.setProperty("--ad-w", wh[0] + "px");
    box.style.setProperty("--ad-h", wh[1] + "px");
    box.setAttribute("aria-label", "Advertisement placeholder, " + wh[0] + " by " + wh[1]);
    return box;
  }
  function adRow(b) {
    var sec = h("section", "page-section demo-ad-row");
    var c = h("div", "container");
    c.appendChild(h("p", "demo-ad-label", "Advertisement"));
    c.appendChild(adBox(b.size));
    sec.appendChild(c);
    return sec;
  }
  function withAside(codeSection, aside) {
    var row = h("section", "page-section demo-row-2col");
    var c = h("div", "container");
    var grid = h("div", "demo-row-2col__grid");
    var wide = h("div", "demo-row-2col__wide");
    wide.appendChild(codeSection.querySelector(".page-code-block-html"));
    var narrow = h("aside", "demo-row-2col__narrow");
    narrow.appendChild(h("p", "demo-ad-label", "Advertisement"));
    narrow.appendChild(adBox(aside.size || "300x600"));
    grid.appendChild(wide); grid.appendChild(narrow);
    c.appendChild(grid); row.appendChild(c);
    return row;
  }

  /* ---------- Code Blocks (real section files, filled) ---------- */

  function codeBlock(html, fullWidth) {
    var sec = h("section", "page-section page-code-block" + (fullWidth ? " is-full-width" : ""));
    var c = h("div", "container");
    var inner = h("div", "page-code-block-html");
    // Templates ship with src="[photo-url]"; drop it before parsing so the browser doesn't request it.
    inner.innerHTML = html.replace(/ src="\[(photo|embed)-url\]"/g, "");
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
        var text = li.querySelector(".vpm-imp26-timeline__text") || li;
        var a = li.querySelector(".vpm-imp26-timeline__link");
        if (!a) {
          a = h("a", "vpm-imp26-timeline__link");
          text.appendChild(a);
        }
        if (e.link) {
          a.href = e.link; a.textContent = "Read more about " + e.title;
          a.classList.remove("vpm-imp26-placeholder");
        } else {
          a.remove(); // no story to link to: no link
        }
        var img = li.querySelector(".vpm-imp26-timeline__img");
        if (!img && "image" in e) { img = h("img", "vpm-imp26-timeline__img"); li.appendChild(img); }
        if (img) {
          if ("image" in e) photo(img, e.image, e.title, e.alt);
          else img.remove(); // no image key: text-only event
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
    "05-chapter-opener.html": function (root, d) {
      setText(root, ".vpm-imp26-opener__eyebrow", d.eyebrow);
      setText(root, ".vpm-imp26-opener__title", d.title);
      setText(root, ".vpm-imp26-opener__dek", d.dek);
      var img = root.querySelector(".vpm-imp26-opener__img");
      img.loading = "eager";
      photo(img, d.image, "chapter opener", d.alt);
    },
    "06-lead-story.html": function (root, d) {
      var body = root.querySelector(".vpm-imp26-story__body");
      var stats = body.querySelector(".vpm-imp26-story__stats");
      var tpl = {
        p: body.querySelector(".vpm-imp26-story__p").cloneNode(true),
        callout: stats.querySelector(".vpm-imp26-callout").cloneNode(true),
        figure: body.querySelector(".vpm-imp26-story__figure").cloneNode(true),
        quote: body.querySelector(".vpm-imp26-story__quote").cloneNode(true)
      };
      setText(body, ".vpm-imp26-story__title", d.title);
      setText(body, ".vpm-imp26-story__lede", d.lede);
      var keep = [body.querySelector(".vpm-imp26-story__title"), body.querySelector(".vpm-imp26-story__lede"), stats];
      Array.prototype.slice.call(body.children).forEach(function (c) { if (keep.indexOf(c) < 0) c.remove(); });
      stats.textContent = "";
      (d.flow || []).forEach(function (it) {
        var n = tpl[it.type].cloneNode(true);
        if (it.type === "p") n.textContent = it.text;
        if (it.type === "callout") {
          setText(n, ".vpm-imp26-callout__num", it.num); setText(n, ".vpm-imp26-callout__label", it.label);
          stats.appendChild(n); // every number goes in the row under the lede
          return;
        }
        if (it.type === "quote") {
          setText(n, ".vpm-imp26-story__quote-text", it.text);
          var cite = n.querySelector(".vpm-imp26-story__quote-cite");
          cite.textContent = ""; cite.appendChild(h("strong", null, it.name)); cite.appendChild(document.createTextNode(", " + it.role));
        }
        if (it.type === "figure") {
          setText(n, ".vpm-imp26-story__caption", it.caption);
          photo(n.querySelector("img"), it.image, it.caption || "story photo", it.alt);
        }
        body.appendChild(n);
      });
      if (!stats.children.length) stats.remove();
    },
    "07-when-then.html": function (root, d) {
      setText(root, ".vpm-imp26-whenthen__title", d.title);
      setText(root, ".vpm-imp26-whenthen__dek", d.dek);
      fillList(root.querySelector(".vpm-imp26-whenthen__grid"), d.cards, function (li, c) {
        setText(li, ".vpm-imp26-whenthen__when", c.when);
        setText(li, ".vpm-imp26-whenthen__then-text", c.then);
      });
    },
    "08-also-this-year.html": function (root, d) {
      if (d.title) setText(root, ".vpm-imp26-also__title", d.title);
      fillList(root.querySelector(".vpm-imp26-also__list"), d.items, function (li, it) {
        setText(li, ".vpm-imp26-also__item-title", it.title);
        setText(li, ".vpm-imp26-also__item-body", it.body);
      });
    },
    "11-read-more.html": function (root, d) {
      if (d.title) setText(root, ".vpm-imp26-more__title", d.title);
      fillList(root.querySelector(".vpm-imp26-more__list"), d.links, function (li, it) {
        li.querySelector(".vpm-imp26-more__link").href = it.url;
        setText(li, ".vpm-imp26-more__kind", it.kind);
        setText(li, ".vpm-imp26-more__text", it.text);
      });
    },
    "09-beats.html": function (root, d) {
      setText(root, ".vpm-imp26-beats__title", d.title);
      setText(root, ".vpm-imp26-beats__dek", d.dek);
      fillList(root.querySelector(".vpm-imp26-beats__panels"), d.reporters, function (panel, r) {
        setText(panel, ".vpm-imp26-beats__area", r.beat);
        setText(panel, ".vpm-imp26-beats__quote-text", r.quote);
        setText(panel, ".vpm-imp26-beats__name", r.name);
        setText(panel, ".vpm-imp26-beats__role", r.role);
        photo(panel.querySelector(".vpm-imp26-beats__photo"), r.image, r.name, r.name);
      });
    },
    "10-film-feature.html": function (root, d) {
      setText(root, ".vpm-imp26-film__eyebrow", d.eyebrow);
      setText(root, ".vpm-imp26-film__title", d.title);
      setText(root, ".vpm-imp26-film__strip-title", d.stripTitle);
      var strip = root.querySelector(".vpm-imp26-film__strip");
      strip.setAttribute("aria-label", (d.stripTitle || "Photos") + ", photos");
      var video = root.querySelector(".vpm-imp26-film__video");
      var iframe = video.querySelector("iframe");
      if (d.video) { iframe.src = d.video; iframe.title = d.videoTitle || "Trailer"; }
      else {
        iframe.remove();
        video.classList.add("demo-photo-missing");
        video.appendChild(h("span", "demo-photo-missing__label", "Trailer"));
        video.appendChild(h("span", "demo-photo-missing__file", "set \"video\" to the embed URL"));
      }
      fillList(strip, d.photos, function (li, ph) {
        setText(li, ".vpm-imp26-film__caption", ph.caption);
        photo(li.querySelector(".vpm-imp26-film__img"), ph.image, ph.caption, ph.alt);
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

  /* ---------- Variants ----------
     A section may offer {"variants": {"current": {...}, "chapter": {...}}, "default": "..."}.
     ?v=<name> picks one for every section that has it; the badge offers a switch. */

  var params = new URLSearchParams(location.search);
  var variantNames = [];
  function resolveSections(content) {
    return (content.sections || []).map(function (s) {
      if (!s.variants) return s;
      Object.keys(s.variants).forEach(function (k) { if (variantNames.indexOf(k) < 0) variantNames.push(k); });
      var pick = params.get("v");
      return s.variants[pick] || s.variants[s["default"]] || s.variants[Object.keys(s.variants)[0]];
    });
  }
  function variantSwitch(content) {
    resolveSections(content);
    if (variantNames.length < 2) return;
    var current = params.get("v") || (content.sections.filter(function (s) { return s.variants; })[0] || {})["default"];
    var wrap = h("span", "demo-variants");
    wrap.appendChild(document.createTextNode(" · version: "));
    variantNames.forEach(function (name) {
      var a = h("a", null, name);
      a.href = "?v=" + encodeURIComponent(name) + location.hash;
      if (name === current) a.setAttribute("aria-current", "true");
      wrap.appendChild(a);
    });
    badge.parentElement.appendChild(wrap);
  }

  /* ---------- Review banner ----------
     Optional "review" object in the content file, for sharing the demo with people who
     won't know what a mockup is: {"title", "body", "contact", "variantPrompt",
     "variantLabels": {"chapter": "...", "current": "..."}}. When present, it replaces the
     corner badge with a plain-language banner above the page and a clearly labeled layout
     switch. Keep the review text in content.local.json, not the example file. */

  function reviewBanner(content) {
    var r = content.review;
    if (!r) return;
    document.body.classList.add("demo-review");
    var bar = h("section", "demo-review-banner");
    bar.setAttribute("aria-label", "About this draft");
    var inner = h("div", "demo-review-banner__inner");
    inner.appendChild(h("p", "demo-review-banner__title", r.title || "Draft for review"));
    if (r.body) inner.appendChild(h("p", "demo-review-banner__body", r.body));
    if (r.contact) inner.appendChild(h("p", "demo-review-banner__contact", r.contact));
    resolveSections(content);
    if (variantNames.length > 1) {
      var current = params.get("v") || (content.sections.filter(function (s) { return s.variants; })[0] || {})["default"];
      var group = h("div", "demo-review-banner__layouts");
      group.setAttribute("role", "group");
      var prompt = h("p", "demo-review-banner__prompt", r.variantPrompt || "Compare the layouts:");
      prompt.id = "demo-review-prompt";
      group.setAttribute("aria-labelledby", prompt.id);
      group.appendChild(prompt);
      var opts = h("div", "demo-review-banner__options");
      variantNames.forEach(function (name) {
        var label = (r.variantLabels && r.variantLabels[name]) || name;
        var a = h("a", "demo-review-banner__option", label);
        a.href = "?v=" + encodeURIComponent(name) + "#news";
        if (name === current) a.setAttribute("aria-current", "true");
        opts.appendChild(a);
      });
      group.appendChild(opts);
      inner.appendChild(group);
    }
    bar.appendChild(inner);
    main.parentNode.insertBefore(bar, main);
  }

  /* ---------- Build ---------- */

  function render(content, files) {
    var scripts = [];
    function addCode(block) {
      var html = files[block.file];
      // Chapter templates ship as Education; retarget pillar, ids and anchor per use.
      if (block.pillar && block.pillar !== "education") {
        html = html.replace(/--education/g, "--" + block.pillar).replace(/-education-/g, "-" + block.pillar + "-");
      }
      if (block.anchor) html = html.replace(/ id="education"/, ' id="' + block.anchor + '"');
      var sec = codeBlock(html, block.fullWidth);
      if (block.data && fillers[block.file]) fillers[block.file](sec, block.data);
      if (block.centered) {
        var story = sec.querySelector(".vpm-imp26-story");
        if (story) story.classList.add("vpm-imp26-story--centered");
      }
      sec.querySelectorAll("script").forEach(function (s) { scripts.push(s.textContent); s.remove(); });
      main.appendChild(block.aside ? withAside(sec, block.aside) : sec);
    }
    var builders = { richtext: richText, cards: cards, stats: stats, letters: letters, quotes: quotes, ad: adRow };

    if (content.hero) addCode({ file: "01-hero-nav.html", fullWidth: true, data: content.hero });
    resolveSections(content).forEach(function (s) {
      if (s.header !== false) main.appendChild(sectionHeader(s));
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
        badge.textContent = "sample content (no real report copy)";
        badge.parentElement.classList.add("is-example");
        return getJSON("content.example.json");
      });
  }

  load().then(function (content) {
    var names = ["01-hero-nav.html"];
    (content.sections || []).forEach(function (s) {
      var all = s.variants ? Object.keys(s.variants).map(function (k) { return s.variants[k]; }) : [s];
      all.forEach(function (v) {
        (v.blocks || []).forEach(function (b) { if (b.type === "code" && names.indexOf(b.file) < 0) names.push(b.file); });
      });
    });
    variantSwitch(content);
    reviewBanner(content);
    return Promise.all(names.map(function (n) { return getText("../sections/" + n); })).then(function (texts) {
      var files = {};
      names.forEach(function (n, i) { files[n] = texts[i]; });
      render(content, files);
      // Sections load after the browser's own #hash jump, so redo it once they exist.
      var target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) requestAnimationFrame(function () { target.scrollIntoView(); });
    });
  }).catch(function (err) {
    var p = h("p", "demo-error", "The demo couldn't load (" + err.message + "). Serve the repo over HTTP; file:// won't work.");
    p.style.cssText = "max-width:1100px;margin:24px auto;padding:16px 20px;background:#FBD0D4";
    main.appendChild(p);
  });
})();

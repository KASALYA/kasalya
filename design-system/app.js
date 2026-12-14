(function () {
  "use strict";

  var GROUP_ORDER = [
    "Marque", "Actions", "Données", "Formulaires", "Navigation", "Retours",
    "Authentification", "Landing", "Métriques", "Logement", "Réservation", "Paiement"
  ];

  var state = {
    components: [],
    byName: {},
    byGroup: {},
    collapsed: {},
  };

  // ---------------------------------------------------------------------
  // Tiny markdown renderer (covers the constrained subset used by this DS:
  // headings, paragraphs, **bold**, _italic_, `code`, fenced code blocks,
  // pipe tables with \| escapes, and "- " bullet lists).
  // ---------------------------------------------------------------------
  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderInline(text) {
    var html = escapeHtml(text);
    // code spans first, so markup inside them is not re-processed
    html = html.replace(/`([^`]+)`/g, function (_, code) {
      return "<code>" + code + "</code>";
    });
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/(^|[^_])_([^_]+)_(?!_)/g, "$1<em>$2</em>");
    return html;
  }

  function splitTableRow(line) {
    var trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
    var cells = [];
    var cur = "";
    for (var i = 0; i < trimmed.length; i++) {
      var ch = trimmed[i];
      if (ch === "\\" && trimmed[i + 1] === "|") {
        cur += "|";
        i++;
      } else if (ch === "|") {
        cells.push(cur);
        cur = "";
      } else {
        cur += ch;
      }
    }
    cells.push(cur);
    return cells.map(function (c) { return c.trim(); });
  }

  function isTableSep(line) {
    return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line);
  }

  function renderMarkdown(src, opts) {
    opts = opts || {};
    var lines = (src || "").replace(/\r\n/g, "\n").split("\n");
    var out = [];
    var i = 0;
    while (i < lines.length) {
      var line = lines[i];

      if (!line.trim()) { i++; continue; }

      // fenced code block
      var fence = /^```(\w*)\s*$/.exec(line);
      if (fence) {
        var lang = fence[1] || "";
        var body = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) { body.push(lines[i]); i++; }
        i++; // closing fence
        out.push(renderCodeBlock(body.join("\n"), lang, opts));
        continue;
      }

      // table
      if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        var header = splitTableRow(line);
        i += 2;
        var rows = [];
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) { rows.push(splitTableRow(lines[i])); i++; }
        out.push(renderTable(header, rows, opts));
        continue;
      }

      // heading
      var h = /^(#{1,6})\s+(.*)$/.exec(line);
      if (h) {
        var level = Math.min(h[1].length + (opts.headingOffset || 0), 6);
        out.push("<h" + level + ">" + renderInline(h[2]) + "</h" + level + ">");
        i++;
        continue;
      }

      // bullet list
      if (/^\s*[-*]\s+/.test(line)) {
        var items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push(renderInline(lines[i].replace(/^\s*[-*]\s+/, "")));
          i++;
        }
        out.push("<ul>" + items.map(function (it) { return "<li>" + it + "</li>"; }).join("") + "</ul>");
        continue;
      }

      // paragraph: gather consecutive non-blank, non-special lines
      var para = [];
      while (i < lines.length && lines[i].trim() && !/^```/.test(lines[i]) && !/^#{1,6}\s/.test(lines[i]) && !/^\s*[-*]\s+/.test(lines[i])) {
        para.push(lines[i]);
        i++;
      }
      out.push("<p>" + renderInline(para.join(" ").trim()) + "</p>");
    }
    return out.join("\n");
  }

  function highlightCode(code, lang) {
    if (lang !== "jsx" && lang !== "html" && lang !== "tsx") return escapeHtml(code);
    // single-pass tokenizer over the *raw* source: each match is classified
    // and escaped on the way out, so inserted <span> markup can never be
    // re-matched by a later pass (the bug a multi-pass regex would hit).
    var re = /(<\/?)([A-Za-z][\w.-]*)|([A-Za-z-][\w-]*)(=)|("[^"]*")/g;
    var out = "";
    var last = 0;
    var m;
    while ((m = re.exec(code))) {
      out += escapeHtml(code.slice(last, m.index));
      if (m[1] !== undefined) {
        out += escapeHtml(m[1]) + '<span class="tok-tag">' + escapeHtml(m[2]) + "</span>";
      } else if (m[3] !== undefined) {
        out += '<span class="tok-attr">' + escapeHtml(m[3]) + "</span>" + escapeHtml(m[4]);
      } else if (m[5] !== undefined) {
        out += '<span class="tok-str">' + escapeHtml(m[5]) + "</span>";
      }
      last = re.lastIndex;
    }
    out += escapeHtml(code.slice(last));
    return out;
  }

  var codeBlockCounter = 0;
  function renderCodeBlock(code, lang) {
    codeBlockCounter++;
    var id = "dsx-code-" + codeBlockCounter;
    var label = lang === "html" ? "HTML" : (lang === "jsx" || lang === "tsx") ? "JS" : "";
    return (
      '<div class="dsx-code-block">' +
      (label ? '<div class="dsx-code-block__label">' + label + "</div>" : "") +
      '<button class="dsx-copy-btn" type="button" data-copy-target="' + id + '">Copier</button>' +
      '<pre><code id="' + id + '" data-raw="' + encodeURIComponent(code) + '">' + highlightCode(code, lang) + "</code></pre>" +
      "</div>"
    );
  }

  function verdictBadge(cell) {
    var plain = cell.replace(/\*\*/g, "").trim();
    if (/^AAA$/.test(plain)) return '<span class="dsx-badge dsx-badge--aaa">AAA</span>';
    if (/^AA$/.test(plain)) return '<span class="dsx-badge dsx-badge--aa">AA</span>';
    if (/^échec/i.test(plain)) return '<span class="dsx-badge dsx-badge--fail">' + renderInline(plain) + "</span>";
    return null;
  }

  function renderTable(header, rows) {
    var thead = "<thead><tr>" + header.map(function (h) { return "<th>" + renderInline(h) + "</th>"; }).join("") + "</tr></thead>";
    var tbody = "<tbody>" + rows.map(function (r) {
      return "<tr>" + r.map(function (cell) {
        var badge = verdictBadge(cell);
        var html = badge || renderInline(cell);
        var m = /#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/.exec(cell);
        if (m) html = '<span class="dsx-swatch" style="background:' + m[0] + '"></span>' + html;
        return "<td>" + html + "</td>";
      }).join("") + "</tr>";
    }).join("") + "</tbody>";
    return '<div class="dsx-table-wrap"><table class="dsx-table">' + thead + tbody + "</table></div>";
  }

  // ---------------------------------------------------------------------
  // Data: bundled inline by data/data.js (window.__DSX_DATA__), not fetched,
  // so the site opens straight from disk (file://) with no server needed.
  // ---------------------------------------------------------------------
  var DATA = window.__DSX_DATA__ || { components: [], dsReadme: "", tokensMd: "", tokensJson: {} };

  // ---------------------------------------------------------------------
  // Sidebar
  // ---------------------------------------------------------------------
  function buildSidebar(filter) {
    var el = document.getElementById("dsx-sidebar");
    var q = (filter || "").trim().toLowerCase();
    var html = "";

    html += '<div class="dsx-nav-section">';
    html += navLink("#/", "Démarrage", false, true);
    html += navLink("#/tokens", "Tokens", false, true);
    html += "</div>";

    html += '<div class="dsx-nav-section"><div class="dsx-nav-section__title">Composants</div>';
    GROUP_ORDER.forEach(function (group) {
      var items = state.byGroup[group] || [];
      if (!items.length) return;
      var matches = items.filter(function (c) {
        return !q || c.name.toLowerCase().indexOf(q) !== -1 || c.summary.toLowerCase().indexOf(q) !== -1;
      });
      var collapsed = !!state.collapsed[group] && !q;
      var isEmpty = q && !matches.length;
      html += '<div class="dsx-nav-group' + (collapsed ? " is-collapsed" : "") + (isEmpty ? " is-empty" : "") + '" data-group="' + group + '">';
      html += '<div class="dsx-nav-group__head" data-toggle-group="' + group + '">';
      html += '<svg class="dsx-nav-group__chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
      html += "<span>" + group + "</span>";
      html += '<span class="dsx-nav-group__count">' + items.length + "</span>";
      html += "</div>";
      html += '<div class="dsx-nav-group__list">';
      matches.forEach(function (c) {
        html += navLink("#/c/" + encodeURIComponent(c.name), c.name, false);
      });
      html += "</div></div>";
    });
    html += "</div>";

    el.innerHTML = html;

    el.querySelectorAll("[data-toggle-group]").forEach(function (node) {
      node.addEventListener("click", function () {
        var g = node.getAttribute("data-toggle-group");
        state.collapsed[g] = !state.collapsed[g];
        buildSidebar(document.getElementById("dsx-search").value);
        markActive();
      });
    });
  }

  function navLink(href, label, _unused, top) {
    return '<a class="dsx-nav-link' + (top ? " is-top" : "") + '" href="' + href + '">' + escapeHtml(label) + "</a>";
  }

  function markActive() {
    var hash = location.hash || "#/";
    document.querySelectorAll(".dsx-nav-link").forEach(function (a) {
      var active = a.getAttribute("href") === hash || (hash.indexOf("#/c/") === 0 && a.getAttribute("href") === hash.split("/").slice(0, 3).join("/"));
      a.classList.toggle("is-active", active);
    });
  }

  // ---------------------------------------------------------------------
  // Page renderers
  // ---------------------------------------------------------------------
  function setMain(html) {
    var main = document.getElementById("dsx-main");
    main.innerHTML = html;
    main.scrollTop = 0;
    main.focus({ preventScroll: true });
  }

  function wireCopyButtons(root) {
    root.querySelectorAll(".dsx-copy-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var code = document.getElementById(btn.getAttribute("data-copy-target"));
        var raw = decodeURIComponent(code.getAttribute("data-raw"));
        navigator.clipboard && navigator.clipboard.writeText(raw).then(function () {
          var old = btn.textContent;
          btn.textContent = "Copié";
          setTimeout(function () { btn.textContent = old; }, 1200);
        });
      });
    });
  }

  var BRAND_COLORS = [
    ["Jelly Bean", "#007F9D"], ["Sky Blue", "#53CEEA"], ["Vivid Tangerine", "#FD937B"],
    ["Pattens Blue", "#DDF1F6"], ["Blue Dianne", "#024251"], ["Fair Pink", "#FFEFEC"], ["Cruise", "#BFEFDB"]
  ];

  function heroSwatchStrip() {
    return (
      '<div class="dsx-hero-swatches">' +
      BRAND_COLORS.map(function (c) {
        return (
          '<div class="dsx-hero-swatch">' +
          '<span class="dsx-hero-swatch__color" style="background:' + c[1] + '"></span>' +
          "<span>" + c[0] + "<small>" + c[1] + "</small></span>" +
          "</div>"
        );
      }).join("") +
      "</div>"
    );
  }

  // Wraps each top-level "## heading" section of a rendered doc in its own
  // card, so a long markdown file reads as a page of sections, not a wall
  // of running text.
  function wrapProseSections(html) {
    var parts = html.split(/(?=<h2>)/);
    var out = parts[0] || "";
    for (var i = 1; i < parts.length; i++) {
      var chunk = parts[i];
      var h = /^<h2>([^<]*)<\/h2>/.exec(chunk);
      if (h && h[1].trim() === "Typographie") {
        chunk = chunk.replace(/^<h2>[^<]*<\/h2>/, "$&" + typographySpecimen());
      }
      out += '<section class="dsx-prose-section">' + chunk + "</section>";
    }
    return out;
  }

  function typographySpecimen() {
    var rows = [
      ["display-32", "Titre de landing"],
      ["heading-28", "Titre de page"],
      ["heading-18", "Titre de carte"],
      ["body-16", "Phrase d'appui ou description de bouton."],
      ["text-14", "Libellé d'interface, cellule de tableau."],
      ["text-12-bold", "AIDE OU BADGE"],
    ];
    return (
      '<div class="dsx-type-specimen">' +
      rows.map(function (r) {
        return (
          '<div class="dsx-type-row">' +
          '<code class="dsx-type-row__token">.' + r[0] + "</code>" +
          '<div class="' + r[0] + '">' + escapeHtml(r[1]) + "</div>" +
          "</div>"
        );
      }).join("") +
      "</div>"
    );
  }

  // Prepends a small color dot before a known brand color name wherever it
  // appears bolded in the running text (the README names seven colors by
  // hand; showing them beats making the reader hold seven hex codes in mind).
  function chipBrandColors(html) {
    BRAND_COLORS.forEach(function (c) {
      var re = new RegExp("<strong>(" + c[0] + ")</strong>", "g");
      html = html.replace(re, '<strong><span class="dsx-swatch" style="background:' + c[1] + '"></span>$1</strong>');
    });
    return html;
  }

  function renderOverview() {
    var body = chipBrandColors(renderMarkdown(DATA.dsReadme));
    var html =
      '<div class="dsx-page dsx-prose">' +
      '<div class="dsx-crumb">Design system</div>' +
      '<h1 class="dsx-h1">Démarrage</h1>' +
      heroSwatchStrip() +
      wrapProseSections(body) +
      "</div>";
    setMain(html);
  }

  function downloadIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 19h16"/></svg>';
  }

  function renderTokensPage() {
    var html =
      '<div class="dsx-page">' +
      '<div class="dsx-crumb">Design system</div>' +
      '<h1 class="dsx-h1">Tokens</h1>' +
      '<p class="dsx-summary">Toutes les valeurs de couleur, typographie, espacement, rayon et ombre du design system, en variables CSS. Utilisez le nom du token, jamais sa valeur en dur.</p>' +
      '<div class="dsx-downloads">' +
      '<a class="dsx-download" href="assets/tokens.css" download>' + downloadIcon() + "<span>tokens.css<small>variables CSS, classes de texte, @font-face</small></span></a>" +
      '<a class="dsx-download" href="assets/tokens.json" download>' + downloadIcon() + "<span>tokens.json<small>source unique, pour un autre outil de style</small></span></a>" +
      "</div>" +
      renderMarkdown(DATA.tokensMd, { headingOffset: 1 }) +
      "</div>";
    setMain(html);
    wireCopyButtons(document.getElementById("dsx-main"));
  }

  function renderComponentPage(name, tab) {
    var c = state.byName[name];
    if (!c) {
      setMain('<div class="dsx-page"><p>Composant introuvable : ' + escapeHtml(name) + "</p></div>");
      return;
    }
    tab = tab === "code" ? "code" : "preview";

    var previewHtml;
    if (c.hasPreview) {
      var h = Math.max(80, Math.min(c.previewHeight || 240, 900));
      previewHtml =
        '<div class="dsx-preview-card">' +
        (c.previewSubtitle ? '<div class="dsx-preview-subtitle">' + escapeHtml(c.previewSubtitle) + "</div>" : "") +
        '<iframe src="previews/' + encodeURIComponent(name) + '.html" style="height:' + h + 'px" title="Aperçu de ' + escapeHtml(name) + '" loading="lazy"></iframe>' +
        "</div>";
    } else {
      previewHtml = '<div class="dsx-preview-card"><div class="dsx-no-preview">Aperçu non disponible pour ce composant — voir l’onglet Code.</div></div>';
    }

    var guideHtml = '<div class="dsx-guide">' + renderMarkdown(c.readme, { headingOffset: 1 }) + "</div>";
    var apiHtml = '<div class="dsx-api">' + renderMarkdown(c.api, { headingOffset: 1 }) + "</div>";

    var html =
      '<div class="dsx-page">' +
      '<div class="dsx-crumb">' + escapeHtml(c.group) + "</div>" +
      '<h1 class="dsx-h1">' + escapeHtml(c.name) + "</h1>" +
      (c.summary ? '<p class="dsx-summary">' + renderInline(c.summary) + "</p>" : "") +
      '<div class="dsx-tabs">' +
      '<button class="dsx-tab' + (tab === "preview" ? " is-active" : "") + '" data-tab="preview">Aperçu</button>' +
      '<button class="dsx-tab' + (tab === "code" ? " is-active" : "") + '" data-tab="code">Code</button>' +
      "</div>" +
      '<div class="dsx-tabpanel" data-tabpanel="preview" style="display:' + (tab === "preview" ? "block" : "none") + '">' +
      previewHtml + guideHtml +
      "</div>" +
      '<div class="dsx-tabpanel" data-tabpanel="code" style="display:' + (tab === "code" ? "block" : "none") + '">' +
      apiHtml +
      "</div>" +
      "</div>";

    setMain(html);
    wireCopyButtons(document.getElementById("dsx-main"));

    document.querySelectorAll(".dsx-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        location.hash = "#/c/" + encodeURIComponent(name) + "/" + btn.getAttribute("data-tab");
      });
    });
  }

  // ---------------------------------------------------------------------
  // Router
  // ---------------------------------------------------------------------
  function route() {
    var hash = location.hash || "#/";
    markActive();
    if (hash === "#/" || hash === "") { renderOverview(); return; }
    if (hash === "#/tokens") { renderTokensPage(); return; }
    var m = /^#\/c\/([^/]+)(?:\/(preview|code))?$/.exec(hash);
    if (m) { renderComponentPage(decodeURIComponent(m[1]), m[2]); return; }
    renderOverview();
  }

  // ---------------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------------
  (function boot() {
    var data = DATA.components;
    state.components = data;
    data.forEach(function (c) {
      state.byName[c.name] = c;
      (state.byGroup[c.group] = state.byGroup[c.group] || []).push(c);
    });
    Object.keys(state.byGroup).forEach(function (g) {
      state.byGroup[g].sort(function (a, b) { return a.name.localeCompare(b.name); });
    });
    var link = document.getElementById("dsx-meta-link");
    link.textContent = data.length + " composants";
    link.style.visibility = "visible";
    link.removeAttribute("href");
    link.style.cursor = "default";

    buildSidebar("");
    route();
    window.addEventListener("hashchange", route);

    document.getElementById("dsx-search").addEventListener("input", function (e) {
      buildSidebar(e.target.value);
      markActive();
    });

    // Previews report their real rendered height (their width here differs
    // from the design tool's canvas, so a fixed height clips wrapped rows).
    window.addEventListener("message", function (e) {
      if (!e.data || !e.data.__dsx) return;
      var frames = document.querySelectorAll(".dsx-preview-card iframe");
      for (var i = 0; i < frames.length; i++) {
        if (frames[i].contentWindow === e.source) {
          frames[i].style.height = Math.max(60, e.data.height) + "px";
          break;
        }
      }
    });
  })();
})();

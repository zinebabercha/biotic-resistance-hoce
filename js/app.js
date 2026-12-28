/* Biotic resistance explorer: static, no dependencies.
   Loads data/studies.json and renders: study cards, an H/O/C/E grid,
   a measurement-vs-meaning table and a source panel.
   Deep links: #claim=<id> opens a claim, #diff=<id> highlights a difference. */
(function () {
  "use strict";

  var FACETS = {
    H: { name: "Hypothesis", q: "What does the study claim?" },
    O: { name: "Operationalization", q: "How is it tested? Which variables?" },
    C: { name: "Context", q: "Which conditions matter?" },
    E: { name: "Evidence", q: "Supports, contradicts or neutral?" }
  };
  var TYPE_LABEL = { measurement: "Measurement only", borderline: "Borderline", meaning: "Changes the meaning" };

  var state = { facets: new Set(Object.keys(FACETS)), kind: "all", query: "", diffType: "all", activeDiff: null };
  var data = null;
  var claimIndex = {};  // id -> {claim, study}
  var usedIn = {};      // claim id -> [difference ids]
  var lastFocus = null;

  /* Small DOM helper: h("div", {class: "x"}, child, "text") */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (attrs[k] === null || attrs[k] === undefined) return;
      if (k === "class") el.className = attrs[k];
      else if (k === "text") el.textContent = attrs[k];
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c === null || c === undefined || c === false) continue;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return el;
  }
  function $(id) { return document.getElementById(id); }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); }

  function locText(loc) {
    var parts = ["p. " + loc.page];
    if (loc.pdf_page) parts.push("PDF p. " + loc.pdf_page);
    return parts.join(" · ");
  }
  function pdfLink(study, loc) {
    return loc && loc.pdf_page ? study.pdf_url + "#page=" + loc.pdf_page : study.pdf_url;
  }

  /* ---------- Rendering ---------- */

  function renderHeader() {
    var hyp = data.hypothesis;
    var def = $("hyp-def");
    def.appendChild(h("b", { text: hyp.name + ": " }));
    def.appendChild(document.createTextNode(hyp.definition_hik));
    $("hyp-plain").textContent = "In plain words: " + hyp.plain_language;
  }

  function renderCards() {
    var box = $("cards");
    data.studies.forEach(function (s) {
      var a = s.expert_annotation;
      var match = data.hypothesis.expert_sheet.mapping_to_E[a.verdict] === s.evidence_label;
      box.appendChild(h("article", { class: "card " + s.evidence_label },
        h("span", { class: "scale-tag", text: "Scale: " + s.scale }),
        h("h3", { text: s.short }),
        h("p", { class: "title", text: s.citation.replace(/^.*?\(\d{4}\)\s*/, "").split(". ")[0] }),
        h("div", { class: "verdicts" },
          h("span", { class: "badge " + s.evidence_label, text: "E: " + s.evidence_label }),
          h("span", { class: "expert" }, "Expert sheet: " + a.verdict + " (row " + a.sheet_row + ") ",
            h("span", { class: match ? "ok" : "", text: match ? "✓ agrees" : "≠ differs" }))),
        h("dl", null,
          h("dt", { text: "Taxon" }), h("dd", { text: s.taxon }),
          h("dt", { text: "Design" }), h("dd", { text: s.design }),
          h("dt", { text: "Diversity" }), h("dd", { text: a.biodiversity_measure }),
          h("dt", { text: "Resistance" }), h("dd", { text: a.resistance_measure })),
        h("div", { class: "links" },
          h("a", { href: s.url, target: "_blank", rel: "noopener", text: "DOI " + s.doi }),
          h("a", { href: s.pdf_url, target: "_blank", rel: "noopener", text: "Free PDF ↗" }))
      ));
    });
  }

  function renderFacetButtons() {
    var box = $("facet-buttons");
    Object.keys(FACETS).forEach(function (f) {
      box.appendChild(h("button", {
        class: "chip", "aria-pressed": "true", "data-facet": f, title: FACETS[f].q,
        onclick: function (e) {
          if (state.facets.has(f) && state.facets.size === 1) return; // keep at least one
          state.facets.has(f) ? state.facets.delete(f) : state.facets.add(f);
          e.currentTarget.setAttribute("aria-pressed", state.facets.has(f));
          renderGrid();
        }
      }, f + " · " + FACETS[f].name));
    });
  }

  function claimVisible(c) {
    if (state.kind !== "all" && c.kind !== state.kind) return false;
    if (state.query) {
      var hay = (c.text + " " + (c.quote || "") + " " + c.id + " " + (c.measure_category || "")).toLowerCase();
      if (hay.indexOf(state.query) === -1) return false;
    }
    return true;
  }

  function renderGrid() {
    var grid = $("grid");
    clear(grid);
    var hl = state.activeDiff ? new Set(diffById(state.activeDiff).refs) : null;
    grid.classList.toggle("dim", !!hl);

    grid.appendChild(h("div", { class: "gh" }, h("small", { text: "Facet" }), "H / O / C / E"));
    data.studies.forEach(function (s) {
      grid.appendChild(h("div", { class: "gh" }, h("small", { text: s.scale }), s.short + " ",
        h("span", { class: "badge " + s.evidence_label, text: s.evidence_label })));
    });

    Object.keys(FACETS).forEach(function (f) {
      if (!state.facets.has(f)) return;
      grid.appendChild(h("div", { class: "facet" }, h("b", { text: f }), h("span", { text: FACETS[f].name + ". " + FACETS[f].q })));
      data.studies.forEach(function (s) {
        var cell = h("div", { class: "cell" });
        var shown = s.claims.filter(function (c) { return c.facet === f && claimVisible(c); });
        if (!shown.length) cell.appendChild(h("div", { class: "empty", text: "No matching claims" }));
        shown.forEach(function (c) {
          var cls = "claim " + c.kind + (hl && hl.has(c.id) ? " hl" : "");
          cell.appendChild(h("button", {
            class: cls, "data-id": c.id,
            "aria-label": (c.kind === "paper" ? "Paper claim: " : "Interpretation: ") + c.text + ". Open source.",
            onclick: function (e) { openClaim(c.id, e.currentTarget); }
          }, c.text,
            c.confidence === "uncertain" ? h("span", { class: "warn", title: "Uncertain", text: "⚠" }) : null,
            h("span", { class: "cid", text: c.id + " · " + locText(c.loc) })));
        });
        grid.appendChild(cell);
      });
    });
  }

  function diffById(id) { return data.comparison.filter(function (d) { return d.id === id; })[0]; }

  function renderDiffs() {
    var t = $("diff-table");
    clear(t);
    var head = h("tr", null, h("th", { text: "Difference" }));
    data.studies.forEach(function (s) { head.appendChild(h("th", { text: s.short })); });
    t.appendChild(h("thead", null, head));
    var body = h("tbody");
    data.comparison.forEach(function (d) {
      if (state.diffType !== "all" && d.type !== state.diffType) return;
      var tr = h("tr", {
        tabindex: "0", "data-id": d.id, class: state.activeDiff === d.id ? "active" : "",
        "aria-label": d.id + " " + d.dimension + ", " + TYPE_LABEL[d.type] + ". Press Enter to highlight supporting claims.",
        onclick: function () { toggleDiff(d.id); },
        onkeydown: function (e) {
          if (e.target !== e.currentTarget) return; // let inner buttons handle their own keys
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleDiff(d.id); }
        }
      }, h("td", null,
        h("span", { class: "type " + d.type, text: TYPE_LABEL[d.type] }),
        h("div", { class: "dim-name", text: d.id + ". " + d.dimension }),
        h("div", { class: "why", text: d.why }),
        d.caveat ? h("div", { class: "why" }, h("b", { text: "Caveat: " }), d.caveat) : null,
        state.activeDiff === d.id ? h("button", { class: "btn jump", text: "Show the " + d.refs.length + " highlighted claims ↑",
          onclick: function (e) { e.stopPropagation(); showHighlighted(); } }) : null,
        (d.quotes || []).map(function (q) {
          return h("div", { class: "why" }, "“" + q.quote + "” (" + claimStudy(q.study).short + ", p. " + q.loc.page + ")");
        }).reduce(function (frag, n) { frag.appendChild(n); return frag; }, document.createDocumentFragment())));
      data.studies.forEach(function (s) { tr.appendChild(h("td", { text: d.studies[s.id] || "—" })); });
      body.appendChild(tr);
    });
    t.appendChild(body);
    $("takeaway").textContent = data.comparison_summary ? data.comparison_summary.takeaway : "";
  }

  function claimStudy(id) { return data.studies.filter(function (s) { return s.id === id; })[0]; }

  function toggleDiff(id) {
    state.activeDiff = state.activeDiff === id ? null : id;
    history.replaceState(null, "", state.activeDiff ? "#diff=" + id : location.pathname + location.search);
    renderDiffs();
    renderGrid();
  }

  function showHighlighted() {
    var first = document.querySelector(".claim.hl");
    if (first) { first.scrollIntoView({ block: "center", behavior: "smooth" }); first.focus({ preventScroll: true }); }
  }

  /* ---------- Source drawer ---------- */

  function openClaim(id, trigger) {
    var rec = claimIndex[id];
    if (!rec) return;
    lastFocus = trigger || document.activeElement;
    var c = rec.claim, s = rec.study, L = c.loc;
    var body = $("drawer-body");
    clear(body);
    body.appendChild(h("p", { class: "scale-tag", text: s.short + " · " + c.facet + " · " + FACETS[c.facet].name }));
    body.appendChild(h("h3", { id: "drawer-title", text: c.text }));
    body.appendChild(h("div", { class: "verdicts" },
      h("span", { class: "badge " + (c.kind === "paper" ? "neutral" : "contradicts"), text: c.kind === "paper" ? "Paper says" : "My interpretation" }),
      c.confidence === "uncertain" ? h("span", { class: "badge contradicts", text: "⚠ uncertain" }) : null));
    if (c.quote) body.appendChild(h("blockquote", { text: "“" + c.quote + "”" }));
    if (c.kind === "interpretation") body.appendChild(h("p", { class: "note", text: "This is my reading of the paper, not a statement the authors make." + (c.quote ? " The quote shows the passage it is based on." : "") }));
    var dl = h("dl", { class: "loc" },
      h("dt", { text: "Page" }), h("dd", { text: String(L.page) }),
      L.pdf_page ? h("dt", { text: "PDF page" }) : null, L.pdf_page ? h("dd", { text: String(L.pdf_page) }) : null,
      h("dt", { text: "Section" }), h("dd", { text: L.section }),
      L.figure ? h("dt", { text: "Figure" }) : null, L.figure ? h("dd", { text: L.figure }) : null,
      L.table ? h("dt", { text: "Table" }) : null, L.table ? h("dd", { text: L.table }) : null,
      c.measure_category ? h("dt", { text: "Measure (Hi-K panel)" }) : null, c.measure_category ? h("dd", { text: c.measure_category }) : null,
      h("dt", { text: "Source" }), h("dd", { text: s.citation }));
    body.appendChild(dl);
    var actions = h("div", { class: "actions" });
    if (L.pdf_page) actions.appendChild(h("a", { class: "btn primary", href: pdfLink(s, L), target: "_blank", rel: "noopener", text: "Open PDF at page " + L.pdf_page + " ↗" }));
    actions.appendChild(h("a", { class: "btn", href: s.url, target: "_blank", rel: "noopener", text: "DOI" }));
    actions.appendChild(h("button", { class: "btn", text: "Copy link to this claim", onclick: function (e) {
      var url = location.href.split("#")[0] + "#claim=" + c.id;
      var btn = e.currentTarget;
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(
        function () { btn.textContent = "Link copied"; }, function () { btn.textContent = url; });
    } }));
    body.appendChild(actions);
    var used = usedIn[c.id] || [];
    if (used.length) {
      var u = h("div", { class: "used" }, h("b", { text: "Used in differences: " }));
      used.forEach(function (d) {
        u.appendChild(h("button", { class: "chip", text: d + " " + diffById(d).dimension, onclick: function () {
          closeDrawer(); if (state.activeDiff !== d) toggleDiff(d); document.getElementById("diff-h").scrollIntoView({ behavior: "smooth" });
        } }));
      });
      body.appendChild(u);
    }
    history.replaceState(null, "", "#claim=" + c.id);
    var dr = $("drawer");
    dr.classList.add("open");
    dr.setAttribute("aria-hidden", "false");
    $("scrim").hidden = false;
    $("drawer-close").focus();
  }

  function closeDrawer() {
    var dr = $("drawer");
    if (!dr.classList.contains("open")) return;
    dr.classList.remove("open");
    dr.setAttribute("aria-hidden", "true");
    $("scrim").hidden = true;
    if (location.hash.indexOf("#claim=") === 0) history.replaceState(null, "", state.activeDiff ? "#diff=" + state.activeDiff : location.pathname + location.search);
    if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus();
  }

  /* ---------- Wiring ---------- */

  function wire() {
    document.querySelectorAll("#kind-buttons .chip").forEach(function (b) {
      b.addEventListener("click", function () {
        state.kind = b.getAttribute("data-kind");
        document.querySelectorAll("#kind-buttons .chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        renderGrid();
      });
    });
    document.querySelectorAll("#diff-filter .chip").forEach(function (b) {
      b.addEventListener("click", function () {
        state.diffType = b.getAttribute("data-type");
        document.querySelectorAll("#diff-filter .chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        renderDiffs();
      });
    });
    $("search").addEventListener("input", function (e) { state.query = e.target.value.trim().toLowerCase(); renderGrid(); });
    $("drawer-close").addEventListener("click", closeDrawer);
    $("scrim").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawer(); });
  }

  function applyHash() {
    var m = location.hash.match(/^#(claim|diff)=([\w-]+)$/);
    if (!m) return;
    if (m[1] === "claim" && claimIndex[m[2]]) openClaim(m[2]);
    if (m[1] === "diff" && diffById(m[2])) { toggleDiff(m[2]); document.getElementById("diff-h").scrollIntoView(); }
  }

  function init(json) {
    data = json;
    data.studies.forEach(function (s) { s.claims.forEach(function (c) { claimIndex[c.id] = { claim: c, study: s }; }); });
    data.comparison.forEach(function (d) { d.refs.forEach(function (r) { (usedIn[r] = usedIn[r] || []).push(d.id); }); });
    renderHeader(); renderCards(); renderFacetButtons(); renderGrid(); renderDiffs(); wire(); applyHash();
  }

  fetch("data/studies.json")
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(init)
    .catch(function (err) {
      document.querySelector("main").prepend(h("p", { class: "note", text:
        "Could not load data/studies.json (" + err.message + "). If you opened index.html directly from disk, serve the folder instead: python -m http.server" }));
    });
})();

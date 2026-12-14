/* Renders the Articles section from the ARTICLES list in articles.js */
(function () {
  if (typeof ARTICLES === "undefined") return;

  var PAGE = 6;
  var state = { topic: "all", source: "all", q: "", shown: PAGE };

  var TOPIC = {
    "system-design": { label: "System Design", icon: "fa-project-diagram" },
    "ai": { label: "AI", icon: "fa-brain" }
  };
  var SOURCE = {
    linkedin: { label: "LinkedIn", icon: "fab fa-linkedin", cta: "Read on LinkedIn" },
    github: { label: "GitHub", icon: "fab fa-github", cta: "View on GitHub" },
    pdf: { label: "PDF", icon: "fas fa-file-pdf", cta: "Preview PDF" }
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDate(d) {
    var dt = new Date(d + "T00:00:00");
    return isNaN(dt) ? "" : dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  var items = ARTICLES.slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });

  function card(a, featured) {
    var t = TOPIC[a.topic] || { label: a.topic, icon: "fa-pen" };
    var s = SOURCE[a.source] || { label: a.source, icon: "fas fa-link", cta: "Read" };
    var actions;
    if (a.source === "pdf") {
      actions =
        '<button type="button" class="article-btn solid js-pdf" data-url="' + esc(a.url) + '" data-title="' + esc(a.title) + '"><i class="fas fa-eye"></i> Preview</button>' +
        '<a class="article-btn" href="' + esc(a.url) + '" download><i class="fas fa-download"></i> Download</a>';
    } else {
      actions = '<a class="article-btn solid" href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer">' + s.cta + ' <i class="fas fa-arrow-right"></i></a>';
      (a.links || []).forEach(function (l) {
        var icon = /github\.com/i.test(l.url) ? "fab fa-github" : "fas fa-external-link-alt";
        actions += '<a class="article-btn" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer"><i class="' + icon + '"></i> ' + esc(l.label) + '</a>';
      });
      if (a.pdf) {
        actions +=
          '<button type="button" class="article-btn js-pdf" data-url="' + esc(a.pdf) + '" data-title="' + esc(a.title) + '"><i class="fas fa-file-pdf"></i> Preview PDF</button>' +
          '<a class="article-btn" href="' + esc(a.pdf) + '" download><i class="fas fa-download"></i> Download</a>';
      }
    }
    return (
      '<div class="article-card' + (featured ? " article-featured" : "") + '">' +
        '<div class="article-cover t-' + esc(a.topic) + '">' +
          '<span class="article-topic">' + esc(t.label) + '</span>' +
          '<i class="fas ' + t.icon + '"></i>' +
        '</div>' +
        '<div class="article-body">' +
          (featured ? '<div class="featured-flag"><i class="fas fa-star"></i> Featured</div>' : "") +
          '<div class="article-meta">' +
            '<span class="article-source src-' + esc(a.source) + '"><i class="' + s.icon + '"></i> ' + s.label + '</span>' +
            '<span>' + fmtDate(a.date) + '</span>' +
            (a.readTime ? '<span>&middot; ' + esc(a.readTime) + ' min read</span>' : "") +
          '</div>' +
          '<h3 class="article-title">' + esc(a.title) + '</h3>' +
          '<p class="article-summary">' + esc(a.summary) + '</p>' +
          (a.tags && a.tags.length ? '<div class="article-tags">' + a.tags.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + '</div>' : "") +
          '<div class="article-actions">' + actions + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function matches(a) {
    if (state.topic !== "all" && a.topic !== state.topic) return false;
    if (state.source !== "all" && a.source !== state.source && !(state.source === "pdf" && a.pdf)) return false;
    if (state.q) {
      var hay = (a.title + " " + a.summary + " " + (a.tags || []).join(" ")).toLowerCase();
      if (hay.indexOf(state.q) === -1) return false;
    }
    return true;
  }

  var $featured = document.getElementById("articles-featured");
  var $grid = document.getElementById("articles-grid");
  var $more = document.getElementById("articles-more");

  function render() {
    var list = items.filter(matches);
    var unfiltered = state.topic === "all" && state.source === "all" && !state.q;
    var feat = unfiltered ? items.filter(function (a) { return a.featured; })[0] : null;
    if (feat) list = list.filter(function (a) { return a !== feat; });

    $featured.innerHTML = feat ? card(feat, true) : "";
    $featured.style.display = feat ? "" : "none";

    if (!list.length && !feat) {
      $grid.innerHTML = '<div class="col-12 articles-empty"><i class="far fa-folder-open text-9 d-block mb-2"></i>No articles match your filter.</div>';
    } else {
      $grid.innerHTML = list.slice(0, state.shown).map(function (a) {
        return '<div class="col-md-6 col-lg-4 mb-4">' + card(a, false) + "</div>";
      }).join("");
    }
    $more.style.display = list.length > state.shown ? "" : "none";
  }

  function stats() {
    var c = function (k, v) { return items.filter(function (a) { return a[k] === v; }).length; };
    document.getElementById("articles-stats").innerHTML = [
      [items.length, "Articles"],
      [c("topic", "system-design"), "System Design"],
      [c("topic", "ai"), "AI"],
      [items.filter(function (a) { return a.source === "pdf" || a.pdf; }).length, "PDF Guides"]
    ].map(function (x) { return '<div class="articles-stat"><b>' + x[0] + "</b><span>" + x[1] + "</span></div>"; }).join("");
  }

  function bindPills(groupId, key) {
    var group = document.getElementById(groupId);
    group.addEventListener("click", function (e) {
      var btn = e.target.closest(".articles-pill");
      if (!btn) return;
      Array.prototype.forEach.call(group.querySelectorAll(".articles-pill"), function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      state[key] = btn.getAttribute("data-value");
      state.shown = PAGE;
      render();
    });
  }

  bindPills("articles-topic", "topic");
  bindPills("articles-source", "source");

  document.getElementById("articles-q").addEventListener("input", function (e) {
    state.q = e.target.value.trim().toLowerCase();
    state.shown = PAGE;
    render();
  });

  $more.addEventListener("click", function () { state.shown += PAGE; render(); });

  // PDF preview in a modal
  document.getElementById("articles").addEventListener("click", function (e) {
    var btn = e.target.closest(".js-pdf");
    if (!btn) return;
    var url = btn.getAttribute("data-url");
    document.getElementById("pdfModalTitle").textContent = btn.getAttribute("data-title");
    document.getElementById("pdfModalFrame").src = url;
    document.getElementById("pdfModalOpen").href = url;
    window.jQuery && jQuery("#pdfModal").modal("show");
  });
  window.jQuery && jQuery("#pdfModal").on("hidden.bs.modal", function () {
    document.getElementById("pdfModalFrame").src = "about:blank";
  });

  stats();
  render();
})();

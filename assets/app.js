(function () {
  var app = document.getElementById("app");

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function paragraphs(list) {
    return (list || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  }

  function render(stories) {
    var sorted = stories.slice().sort(function (a, b) {
      return a.date < b.date ? 1 : -1;
    });
    var hash = window.location.hash.replace(/^#\/?/, "");
    var idx = sorted.findIndex(function (s) { return s.date === hash; });
    if (idx < 0) idx = 0;
    var story = sorted[idx];
    var newer = idx > 0 ? sorted[idx - 1] : null;
    var older = idx < sorted.length - 1 ? sorted[idx + 1] : null;

    document.title = "《" + story.title + "》 — Fable";

    var mapping = (story.reveal.mapping || []).map(function (m) {
      return "<li><span class=\"from\">" + esc(m.from) + "</span>" +
        "<span class=\"arrow\">→</span>" + esc(m.to) + "</li>";
    }).join("");

    var sources = (story.reveal.sources || []).map(function (s) {
      return "<a href=\"" + esc(s.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(s.label) + "</a>";
    }).join(" · ");

    var archive = sorted.map(function (s) {
      return "<li><a href=\"#/" + esc(s.date) + "\">" +
        "<span>《" + esc(s.title) + "》<span class=\"concept-tag\">" + esc(s.reveal.concept) + "</span></span>" +
        "<span class=\"date\">" + esc(s.date) + "</span></a></li>";
    }).join("");

    app.innerHTML =
      "<article>" +
        "<div class=\"issue-meta\"><span>第 " + esc(story.issue) + " 則</span>" +
        "<span class=\"dot\">◆</span><span>" + esc(story.date) + "</span></div>" +
        "<h1 class=\"story-title\">《" + esc(story.title) + "》</h1>" +
        (story.subtitle ? "<p class=\"story-subtitle\">" + esc(story.subtitle) + "</p>" : "") +
        "<div class=\"story-body\">" + paragraphs(story.story) + "</div>" +
        "<p class=\"story-end\">◆ ◆ ◆</p>" +
        "<section class=\"reveal-box\" id=\"reveal-box\">" +
          "<p class=\"reveal-prompt\">故事講完了。你猜到它在講什麼了嗎？</p>" +
          "<button class=\"reveal-button\" id=\"reveal-btn\" type=\"button\">揭曉答案</button>" +
          "<div id=\"reveal-content\" hidden>" +
            "<h2 class=\"concept-name\">" + esc(story.reveal.concept) + "</h2>" +
            "<p class=\"concept-field\">" + esc(story.reveal.field) + "</p>" +
            "<div class=\"reveal-body\">" + paragraphs(story.reveal.explanation) +
              "<h3>隱喻對照</h3><ul class=\"mapping\">" + mapping + "</ul>" +
              (story.reveal.limits ? "<h3>隱喻的邊界</h3>" + paragraphs(story.reveal.limits) : "") +
            "</div>" +
            (story.reveal.takeaway ? "<div class=\"takeaway\">" + esc(story.reveal.takeaway) + "</div>" : "") +
            (sources ? "<p class=\"sources\">延伸閱讀：" + sources + "</p>" : "") +
          "</div>" +
        "</section>" +
        "<nav class=\"pager\">" +
          (older ? "<a href=\"#/" + esc(older.date) + "\">← 《" + esc(older.title) + "》</a>" : "<span></span>") +
          "<span class=\"spacer\"></span>" +
          (newer ? "<a href=\"#/" + esc(newer.date) + "\">《" + esc(newer.title) + "》 →</a>" : "<span></span>") +
        "</nav>" +
      "</article>" +
      "<section class=\"archive\"><h2>往日寓言</h2><ul>" + archive + "</ul></section>";

    var btn = document.getElementById("reveal-btn");
    var content = document.getElementById("reveal-content");
    btn.addEventListener("click", function () {
      content.hidden = false;
      btn.remove();
      document.querySelector(".reveal-prompt").remove();
      content.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    window.scrollTo(0, 0);
  }

  fetch("data/stories.json", { cache: "no-cache" })
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (data) {
      var stories = Array.isArray(data) ? data : data.stories;
      if (!stories || !stories.length) throw new Error("empty");
      render(stories);
      window.addEventListener("hashchange", function () { render(stories); });
    })
    .catch(function () {
      app.innerHTML = "<p class=\"error\">故事暫時翻不開，請稍後再來。</p>";
    });
})();

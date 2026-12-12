(function () {
  var app = document.getElementById("app");
  var SUPPORTED = ["zh", "en", "ja"];

  var UI = {
    zh: {
      htmlLang: "zh-Hant",
      tagline: "每日一則寓言，一個概念",
      footer: "先讀故事，最後才知道它在講什麼。",
      loading: "正在翻開今天的故事……",
      error: "故事暫時翻不開，請稍後再來。",
      issue: function (n) { return "第 " + n + " 則"; },
      revealPrompt: "故事講完了。你猜到它在講什麼了嗎？",
      revealButton: "揭曉答案",
      mapping: "隱喻對照",
      limits: "隱喻的邊界",
      sources: "延伸閱讀：",
      archive: "往日寓言",
      titleSuffix: " — Fable",
      quote: function (t) { return "《" + t + "》"; },
      meta: "每天一則寓言故事，間接講清一個研究生水平的概念。故事結束後才揭曉答案，並對照每一個隱喻。"
    },
    en: {
      htmlLang: "en",
      tagline: "A fable a day, a concept a day",
      footer: "Read the story first. Learn what it was about last.",
      loading: "Opening today's story…",
      error: "The story won't open just now. Please come back later.",
      issue: function (n) { return "No. " + n; },
      revealPrompt: "The story is over. Did you guess what it was really about?",
      revealButton: "Reveal the answer",
      mapping: "How the metaphor maps",
      limits: "Where the metaphor breaks",
      sources: "Further reading: ",
      archive: "Past fables",
      titleSuffix: " — Fable",
      quote: function (t) { return "“" + t + "”"; },
      meta: "One fable a day that quietly explains a postgraduate-level concept. The answer is revealed only at the end, with every metaphor mapped."
    },
    ja: {
      htmlLang: "ja",
      tagline: "毎日ひとつの寓話、ひとつの概念",
      footer: "まず物語を読み、答えは最後に知る。",
      loading: "今日の物語を開いています……",
      error: "物語をいま開けません。少し待ってからもう一度どうぞ。",
      issue: function (n) { return "第" + n + "話"; },
      revealPrompt: "物語は終わりました。何についての話か、分かりましたか？",
      revealButton: "答えを見る",
      mapping: "比喩の対応",
      limits: "比喩の限界",
      sources: "参考文献：",
      archive: "これまでの寓話",
      titleSuffix: " — Fable",
      quote: function (t) { return "『" + t + "』"; },
      meta: "毎日ひとつの寓話で、大学院レベルの概念を静かに解き明かします。答えは最後に明かされ、比喩の対応も示されます。"
    }
  };

  function detectLang() {
    var params = new URLSearchParams(window.location.search);
    var q = (params.get("lang") || "").toLowerCase().slice(0, 2);
    if (SUPPORTED.indexOf(q) >= 0) return q;
    try {
      var saved = window.localStorage.getItem("fable-lang");
      if (SUPPORTED.indexOf(saved) >= 0) return saved;
    } catch (e) { /* ignore */ }
    var langs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) {
      var code = String(langs[i]).toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(code) >= 0) return code;
    }
    return "en";
  }

  var lang = detectLang();
  var ui = UI[lang];

  function applyChrome() {
    document.documentElement.lang = ui.htmlLang;
    var tagline = document.querySelector(".tagline");
    if (tagline) tagline.textContent = ui.tagline;
    var footer = document.querySelector(".site-footer p");
    if (footer) footer.textContent = ui.footer;
    var loading = document.querySelector(".loading");
    if (loading) loading.textContent = ui.loading;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", ui.meta);
    var buttons = document.querySelectorAll(".lang-switch button");
    buttons.forEach(function (b) {
      var active = b.getAttribute("data-lang") === lang;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setLang(next) {
    if (SUPPORTED.indexOf(next) < 0 || next === lang) return;
    lang = next;
    ui = UI[lang];
    try { window.localStorage.setItem("fable-lang", lang); } catch (e) { /* ignore */ }
    var url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url.toString());
    applyChrome();
    if (storiesCache) render(storiesCache, true);
  }

  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  applyChrome();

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

  function localize(story) {
    if (story.i18n) {
      return story.i18n[lang] || story.i18n.en || story.i18n.zh || story;
    }
    return story;
  }

  var storiesCache = null;

  function render(stories, keepScroll) {
    var sorted = stories.slice().sort(function (a, b) {
      return a.date < b.date ? 1 : -1;
    });
    var hash = window.location.hash.replace(/^#\/?/, "");
    var idx = sorted.findIndex(function (s) { return s.date === hash; });
    if (idx < 0) idx = 0;
    var raw = sorted[idx];
    var story = localize(raw);
    var newer = idx > 0 ? sorted[idx - 1] : null;
    var older = idx < sorted.length - 1 ? sorted[idx + 1] : null;

    document.title = ui.quote(story.title) + ui.titleSuffix;

    var mapping = (story.reveal.mapping || []).map(function (m) {
      return "<li><span class=\"from\">" + esc(m.from) + "</span>" +
        "<span class=\"arrow\">→</span>" + esc(m.to) + "</li>";
    }).join("");

    var sources = (story.reveal.sources || []).map(function (s) {
      return "<a href=\"" + esc(s.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(s.label) + "</a>";
    }).join(" · ");

    var archive = sorted.map(function (s) {
      var loc = localize(s);
      return "<li><a href=\"#/" + esc(s.date) + "\">" +
        "<span>" + esc(ui.quote(loc.title)) + "<span class=\"concept-tag\">" + esc(loc.reveal.concept) + "</span></span>" +
        "<span class=\"date\">" + esc(s.date) + "</span></a></li>";
    }).join("");

    app.innerHTML =
      "<article>" +
        "<div class=\"issue-meta\"><span>" + esc(ui.issue(raw.issue)) + "</span>" +
        "<span class=\"dot\">◆</span><span>" + esc(raw.date) + "</span></div>" +
        "<h1 class=\"story-title\">" + esc(ui.quote(story.title)) + "</h1>" +
        (story.subtitle ? "<p class=\"story-subtitle\">" + esc(story.subtitle) + "</p>" : "") +
        "<div class=\"story-body\">" + paragraphs(story.story) + "</div>" +
        "<p class=\"story-end\">◆ ◆ ◆</p>" +
        "<section class=\"reveal-box\" id=\"reveal-box\">" +
          "<p class=\"reveal-prompt\">" + esc(ui.revealPrompt) + "</p>" +
          "<button class=\"reveal-button\" id=\"reveal-btn\" type=\"button\">" + esc(ui.revealButton) + "</button>" +
          "<div id=\"reveal-content\" hidden>" +
            "<h2 class=\"concept-name\">" + esc(story.reveal.concept) + "</h2>" +
            "<p class=\"concept-field\">" + esc(story.reveal.field) + "</p>" +
            "<div class=\"reveal-body\">" + paragraphs(story.reveal.explanation) +
              "<h3>" + esc(ui.mapping) + "</h3><ul class=\"mapping\">" + mapping + "</ul>" +
              (story.reveal.limits ? "<h3>" + esc(ui.limits) + "</h3>" + paragraphs(story.reveal.limits) : "") +
            "</div>" +
            (story.reveal.takeaway ? "<div class=\"takeaway\">" + esc(story.reveal.takeaway) + "</div>" : "") +
            (sources ? "<p class=\"sources\">" + esc(ui.sources) + sources + "</p>" : "") +
          "</div>" +
        "</section>" +
        "<nav class=\"pager\">" +
          (older ? "<a href=\"#/" + esc(older.date) + "\">← " + esc(ui.quote(localize(older).title)) + "</a>" : "<span></span>") +
          "<span class=\"spacer\"></span>" +
          (newer ? "<a href=\"#/" + esc(newer.date) + "\">" + esc(ui.quote(localize(newer).title)) + " →</a>" : "<span></span>") +
        "</nav>" +
      "</article>" +
      "<section class=\"archive\"><h2>" + esc(ui.archive) + "</h2><ul>" + archive + "</ul></section>";

    var btn = document.getElementById("reveal-btn");
    var content = document.getElementById("reveal-content");
    btn.addEventListener("click", function () {
      content.hidden = false;
      btn.remove();
      document.querySelector(".reveal-prompt").remove();
      content.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    if (!keepScroll) window.scrollTo(0, 0);
  }

  fetch("data/stories.json", { cache: "no-cache" })
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (data) {
      var stories = Array.isArray(data) ? data : data.stories;
      if (!stories || !stories.length) throw new Error("empty");
      storiesCache = stories;
      render(stories);
      window.addEventListener("hashchange", function () { render(stories); });
    })
    .catch(function () {
      app.innerHTML = "<p class=\"error\">" + esc(ui.error) + "</p>";
    });
})();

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
      difficulty: { intro: "入門", advanced: "進階" },
      revealPrompt: "故事講完了。你猜到它在講什麼了嗎？",
      revealButton: "揭曉答案",
      mapping: "隱喻對照",
      limits: "隱喻的邊界",
      sources: "延伸閱讀：",
      archive: "往日寓言",
      titleSuffix: " — Fable",
      quote: function (t) { return "《" + t + "》"; },
      guessPrompt: "先猜一猜：這個故事講的是哪個概念？",
      guessRight: "猜中了。",
      guessWrong: "沒猜中，答案在下面。",
      quizTitle: "想一想",
      quizRight: "答對了。",
      quizWrong: "再想想，解釋在下面。",
      share: "生成分享卡",
      shareLink: "分享連結",
      linkCopied: "連結已複製",
      revealLocked: "先猜一猜，才能揭曉",
      hiddenConcept: "？？？",
      homeLabel: "Fable 首頁",
      siLabel: "SI 每日簡報",
      langLabel: "語言",
      shareHint: "你猜到它在講什麼嗎？",
      stats: function (total, right) { return "你猜過 " + total + " 則，猜中 " + right + " 則。"; },
      meta: "每天一則寓言故事，間接講清一個研究生水平的概念。故事結束後才揭曉答案，並對照每一個隱喻。"
    },
    en: {
      htmlLang: "en",
      tagline: "A fable a day, a concept a day",
      footer: "Read the story first. Learn what it was about last.",
      loading: "Opening today's story…",
      error: "The story won't open just now. Please come back later.",
      issue: function (n) { return "No. " + n; },
      difficulty: { intro: "Introductory", advanced: "Advanced" },
      revealPrompt: "The story is over. Did you guess what it was really about?",
      revealButton: "Reveal the answer",
      mapping: "How the metaphor maps",
      limits: "Where the metaphor breaks",
      sources: "Further reading: ",
      archive: "Past fables",
      titleSuffix: " — Fable",
      quote: function (t) { return "“" + t + "”"; },
      guessPrompt: "Take a guess first: which concept is this story about?",
      guessRight: "You got it.",
      guessWrong: "Not quite. The answer is below.",
      quizTitle: "Think it over",
      quizRight: "Correct.",
      quizWrong: "Not quite. The explanation is below.",
      share: "Make a share card",
      shareLink: "Share link",
      linkCopied: "Link copied",
      revealLocked: "Guess first to reveal",
      hiddenConcept: "???",
      homeLabel: "Fable home",
      siLabel: "SI Daily Brief",
      langLabel: "Language",
      shareHint: "Can you guess what it is about?",
      stats: function (total, right) { return "You have guessed " + total + " fables and got " + right + " right."; },
      meta: "One fable a day that quietly explains a postgraduate-level concept. The answer is revealed only at the end, with every metaphor mapped."
    },
    ja: {
      htmlLang: "ja",
      tagline: "毎日ひとつの寓話、ひとつの概念",
      footer: "まず物語を読み、答えは最後に知る。",
      loading: "今日の物語を開いています……",
      error: "物語をいま開けません。少し待ってからもう一度どうぞ。",
      issue: function (n) { return "第" + n + "話"; },
      difficulty: { intro: "入門", advanced: "上級" },
      revealPrompt: "物語は終わりました。何についての話か、分かりましたか？",
      revealButton: "答えを見る",
      mapping: "比喩の対応",
      limits: "比喩の限界",
      sources: "参考文献：",
      archive: "これまでの寓話",
      titleSuffix: " — Fable",
      quote: function (t) { return "『" + t + "』"; },
      guessPrompt: "まず当ててみてください。この物語はどの概念の話でしょう？",
      guessRight: "正解です。",
      guessWrong: "残念。答えは下にあります。",
      quizTitle: "考えてみよう",
      quizRight: "正解です。",
      quizWrong: "もう一度。解説は下にあります。",
      share: "シェアカードを作る",
      shareLink: "リンクを共有",
      linkCopied: "リンクをコピーしました",
      revealLocked: "予想すると答えが見られます",
      hiddenConcept: "？？？",
      homeLabel: "Fable ホーム",
      siLabel: "SI デイリーブリーフ",
      langLabel: "言語",
      shareHint: "何についての話か分かりますか？",
      stats: function (total, right) { return "これまで" + total + "話を予想し、" + right + "話正解しました。"; },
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
    var brand = document.querySelector(".brand");
    if (brand) brand.setAttribute("aria-label", ui.homeLabel);
    var langNav = document.querySelector(".lang-switch");
    if (langNav) langNav.setAttribute("aria-label", ui.langLabel);
    var siLink = document.querySelector(".si-link");
    if (siLink) siLink.textContent = ui.siLabel;
    var langCodes = { zh: "繁", en: "EN", ja: "日" };
    var currentBtn = document.querySelector(".lang-current");
    if (currentBtn) {
      currentBtn.textContent = langCodes[lang] || "EN";
      currentBtn.setAttribute("aria-label", ui.langLabel);
    }
    var buttons = document.querySelectorAll(".lang-menu button");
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
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) { /* in-app webviews may reject history writes; language still applies */ }
    applyChrome();
    if (storiesCache) render(storiesCache, true);
  }

  var langMenu = document.querySelector(".lang-menu");
  var langCurrent = document.querySelector(".lang-current");
  function closeLangMenu() {
    if (langMenu) langMenu.hidden = true;
    if (langCurrent) langCurrent.setAttribute("aria-expanded", "false");
  }
  if (langCurrent && langMenu) {
    langCurrent.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var open = langMenu.hidden;
      langMenu.hidden = !open;
      langCurrent.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (ev) {
      if (!langMenu.hidden && !ev.target.closest(".lang-switch")) closeLangMenu();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") closeLangMenu();
    });
  }
  document.querySelectorAll(".lang-menu button").forEach(function (b) {
    b.addEventListener("click", function (ev) {
      ev.preventDefault();
      closeLangMenu();
      setLang(b.getAttribute("data-lang"));
    });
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

  // Difficulty lives at the top level of each story ("intro" | "advanced"),
  // language-neutral so it can be indexed/filtered later; the label is localized.
  // Only difficulty is shown before the reveal — the field would hint at the concept.
  function difficultyChip(raw) {
    if (!raw || !ui.difficulty[raw.difficulty]) return "";
    return "<span class=\"difficulty-tag difficulty-" + esc(raw.difficulty) + "\">" +
      esc(ui.difficulty[raw.difficulty]) + "</span>";
  }

  var storiesCache = null;

  // Per-story interaction state, kept across language switches and re-renders.
  var sessionState = {};
  function stateFor(date) {
    if (!sessionState[date]) sessionState[date] = { guessIdx: null, quizIdx: null, revealed: false };
    return sessionState[date];
  }
  function loadJSON(key, fallback) {
    try {
      var v = JSON.parse(window.localStorage.getItem(key) || "null");
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function saveJSON(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }
  // A story's concept may be shown in the archive only after the reader has
  // guessed or revealed it; otherwise the archive would spoil the answer.
  function isKnown(date) {
    var st = sessionState[date];
    if (st && (st.guessIdx != null || st.revealed)) return true;
    if (date in loadJSON("fable-guesses", {})) return true;
    return loadJSON("fable-revealed", []).indexOf(date) >= 0;
  }
  function guessStats() {
    var seen = loadJSON("fable-guesses", {});
    return {
      total: Object.keys(seen).length,
      hits: Object.values(seen).reduce(function (a, v) { return a + v; }, 0)
    };
  }

  function render(stories, keepScroll) {
    var sorted = stories.slice().sort(function (a, b) {
      return a.date < b.date ? 1 : -1;
    });
    var hash = window.location.hash.replace(/^#\/?/, "");
    var idx = sorted.findIndex(function (s) { return s.date === hash; });
    if (idx < 0) idx = 0;
    var raw = sorted[idx];
    var story = localize(raw);
    var state = stateFor(raw.date);
    var choices = loadJSON("fable-guess-choices", {});
    if (state.guessIdx == null && raw.date in choices) state.guessIdx = choices[raw.date];
    var legacyGuessed = state.guessIdx == null && raw.date in loadJSON("fable-guesses", {});
    var guessed = state.guessIdx != null || legacyGuessed;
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

    var archive = sorted.filter(function (s) { return s.date !== raw.date; }).map(function (s) {
      var loc = localize(s);
      var known = isKnown(s.date);
      var meta = known
        ? "<span class=\"concept-tag\">" + esc(loc.reveal.concept) + "</span>" +
          (loc.reveal.field ? "<span class=\"field-tag\">" + esc(loc.reveal.field) + "</span>" : "")
        : "<span class=\"concept-tag hidden-concept\">" + esc(ui.hiddenConcept) + "</span>";
      return "<li><a href=\"#/" + esc(s.date) + "\">" +
        "<span class=\"archive-main\"><span class=\"archive-title\">" + esc(ui.quote(loc.title)) + "</span>" +
        "<span class=\"archive-meta\">" + meta + difficultyChip(s) + "</span></span>" +
        "<span class=\"date\">" + esc(s.date) + "</span></a></li>";
    }).join("");

    var guessHtml = "";
    if (story.guess && story.guess.options) {
      var guessResult = "";
      if (guessed) {
        var right = state.guessIdx != null
          ? state.guessIdx === story.guess.answer
          : !!loadJSON("fable-guesses", {})[raw.date];
        var stats = guessStats();
        guessResult = (right ? ui.guessRight : ui.guessWrong) +
          (stats.total ? " " + ui.stats(stats.total, stats.hits) : "");
      }
      guessHtml = "<div class=\"guess-box\" id=\"guess-box\"><p class=\"guess-prompt\">" + esc(ui.guessPrompt) + "</p>" +
        story.guess.options.map(function (o, i) {
          var cls = "guess-option";
          if (guessed && i === story.guess.answer) cls += " correct";
          else if (state.guessIdx === i) cls += " wrong";
          return "<button class=\"" + cls + "\" type=\"button\" data-idx=\"" + i + "\"" +
            (guessed ? " disabled" : "") + ">" + esc(o) + "</button>";
        }).join("") +
        "<p class=\"guess-result\" id=\"guess-result\"" + (guessed ? "" : " hidden") + ">" +
        esc(guessResult) + "</p></div>";
    }
    var quizHtml = "";
    if (story.quiz && story.quiz.options) {
      var quizAnswered = state.quizIdx != null;
      quizHtml = "<div class=\"quiz-box\"><h3>" + esc(ui.quizTitle) + "</h3><p>" + esc(story.quiz.question) + "</p>" +
        story.quiz.options.map(function (o, i) {
          var cls = "quiz-option";
          if (quizAnswered && i === story.quiz.answer) cls += " correct";
          else if (state.quizIdx === i) cls += " wrong";
          return "<button class=\"" + cls + "\" type=\"button\" data-idx=\"" + i + "\"" +
            (quizAnswered ? " disabled" : "") + ">" + esc(o) + "</button>";
        }).join("") +
        "<p class=\"quiz-result\" id=\"quiz-result\"" + (quizAnswered ? "" : " hidden") + ">" +
        (quizAnswered
          ? esc((state.quizIdx === story.quiz.answer ? ui.quizRight : ui.quizWrong) +
              " " + (story.quiz.explanation || ""))
          : "") +
        "</p></div>";
    }

    app.innerHTML =
      "<article>" +
        "<div class=\"issue-meta\"><span>" + esc(ui.issue(raw.issue)) + "</span>" +
        "<span class=\"dot\">◆</span><span>" + esc(raw.date) + "</span>" + difficultyChip(raw) + "</div>" +
        "<h1 class=\"story-title\">" + esc(ui.quote(story.title)) + "</h1>" +
        (story.subtitle ? "<p class=\"story-subtitle\">" + esc(story.subtitle) + "</p>" : "") +
        (story.hook ? "<p class=\"story-hook\">" + esc(story.hook) + "</p>" : "") +
        "<div class=\"story-body\">" + paragraphs(story.story) + "</div>" +
        "<p class=\"story-end\">◆ ◆ ◆</p>" +
        "<section class=\"reveal-box\" id=\"reveal-box\">" +
          (state.revealed ? "" : "<p class=\"reveal-prompt\">" + esc(ui.revealPrompt) + "</p>") + guessHtml +
          (state.revealed ? "" :
            "<button class=\"reveal-button\" id=\"reveal-btn\" type=\"button\"" +
            (story.guess && !guessed ? " disabled" : "") + ">" +
            esc(story.guess && !guessed ? ui.revealLocked : ui.revealButton) + "</button>") +
          "<div id=\"reveal-content\"" + (state.revealed ? "" : " hidden") + ">" +
            "<h2 class=\"concept-name\">" + esc(story.reveal.concept) + "</h2>" +
            "<p class=\"concept-field\">" + esc(story.reveal.field) + difficultyChip(raw) + "</p>" +
            "<div class=\"reveal-body\">" + paragraphs(story.reveal.explanation) +
              "<h3>" + esc(ui.mapping) + "</h3><ul class=\"mapping\">" + mapping + "</ul>" +
              (story.reveal.limits ? "<h3>" + esc(ui.limits) + "</h3>" + paragraphs(story.reveal.limits) : "") +
            "</div>" +
            (story.reveal.takeaway ? "<div class=\"takeaway\">" + esc(story.reveal.takeaway) + "</div>" : "") +
            quizHtml +
            (sources ? "<p class=\"sources\">" + esc(ui.sources) + sources + "</p>" : "") +
            "<p class=\"share-row\"><button class=\"share-button\" id=\"share-btn\" type=\"button\">" + esc(ui.share) + "</button>" +
            "<button class=\"share-button\" id=\"share-link-btn\" type=\"button\">" + esc(ui.shareLink) + "</button></p>" +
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
    if (btn) btn.addEventListener("click", function () {
      state.revealed = true;
      var revealed = loadJSON("fable-revealed", []);
      if (revealed.indexOf(raw.date) < 0) { revealed.push(raw.date); saveJSON("fable-revealed", revealed); }
      content.hidden = false;
      btn.remove();
      var prompt = document.querySelector(".reveal-prompt");
      if (prompt) prompt.remove();
      content.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.querySelectorAll(".guess-option").forEach(function (b) {
      b.addEventListener("click", function () {
        var idx = Number(b.getAttribute("data-idx"));
        var right = idx === story.guess.answer;
        document.querySelectorAll(".guess-option").forEach(function (x) {
          x.disabled = true;
          if (Number(x.getAttribute("data-idx")) === story.guess.answer) x.classList.add("correct");
          else if (x === b) x.classList.add("wrong");
        });
        state.guessIdx = idx;
        var seen = loadJSON("fable-guesses", {});
        if (!(raw.date in seen)) {
          seen[raw.date] = right ? 1 : 0;
          saveJSON("fable-guesses", seen);
          var savedChoices = loadJSON("fable-guess-choices", {});
          savedChoices[raw.date] = idx;
          saveJSON("fable-guess-choices", savedChoices);
        }
        var stats = guessStats();
        var res = document.getElementById("guess-result");
        res.hidden = false;
        res.textContent = (right ? ui.guessRight : ui.guessWrong) +
          (stats.total ? " " + ui.stats(stats.total, stats.hits) : "");
        var revealBtn = document.getElementById("reveal-btn");
        if (revealBtn) { revealBtn.disabled = false; revealBtn.textContent = ui.revealButton; }
      });
    });

    document.querySelectorAll(".quiz-option").forEach(function (b) {
      b.addEventListener("click", function () {
        var idx = Number(b.getAttribute("data-idx"));
        state.quizIdx = idx;
        var right = idx === story.quiz.answer;
        document.querySelectorAll(".quiz-option").forEach(function (x) {
          x.disabled = true;
          if (Number(x.getAttribute("data-idx")) === story.quiz.answer) x.classList.add("correct");
          else if (x === b) x.classList.add("wrong");
        });
        var res = document.getElementById("quiz-result");
        res.hidden = false;
        res.textContent = (right ? ui.quizRight : ui.quizWrong) + " " + (story.quiz.explanation || "");
      });
    });

    var shareBtn = document.getElementById("share-btn");
    if (shareBtn) shareBtn.addEventListener("click", function () { makeShareCard(raw, story); });
    var shareLinkBtn = document.getElementById("share-link-btn");
    if (shareLinkBtn) shareLinkBtn.addEventListener("click", function () {
      var url = window.location.origin + window.location.pathname +
        "?lang=" + lang + "#/" + raw.date;
      var title = ui.quote(story.title) + ui.titleSuffix;
      function copied() {
        shareLinkBtn.textContent = ui.linkCopied;
        setTimeout(function () { shareLinkBtn.textContent = ui.shareLink; }, 2000);
      }
      if (navigator.share) {
        navigator.share({ title: title, text: ui.shareHint, url: url }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(copied).catch(function () {});
      }
    });

    if (!keepScroll) window.scrollTo(0, 0);
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    var words = String(text).split(/\s+/);
    if (words.length === 1) words = String(text).split("");
    var line = "";
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + (words[i].length > 1 ? " " : "") + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, y); y += lineHeight; line = words[i];
      } else line = test;
    }
    if (line) { ctx.fillText(line, x, y); y += lineHeight; }
    return y;
  }

  function makeShareCard(raw, story) {
    var canvas = document.createElement("canvas");
    canvas.width = 1080; canvas.height = 1350;
    var ctx = canvas.getContext("2d");
    var dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    ctx.fillStyle = dark ? "#171310" : "#f6f0e2";
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.strokeStyle = dark ? "rgba(236,225,203,0.35)" : "rgba(36,28,20,0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, 984, 1254);
    ctx.textAlign = "center";
    ctx.fillStyle = dark ? "#cfa75e" : "#b08a3e";
    ctx.font = "600 34px 'Noto Sans TC','Noto Sans JP',sans-serif";
    ctx.fillText("F A B L E", 540, 190);
    ctx.fillStyle = dark ? "#b7a88f" : "#5c5041";
    ctx.font = "400 32px 'Noto Sans TC','Noto Sans JP',sans-serif";
    ctx.fillText(ui.issue(raw.issue) + "  ◆  " + raw.date, 540, 260);
    ctx.fillStyle = dark ? "#ece1cb" : "#241c14";
    ctx.font = "900 92px 'Noto Serif TC','Noto Serif JP',serif";
    var y = wrapText(ctx, ui.quote(story.title), 540, 470, 860, 118);
    ctx.fillStyle = dark ? "#b7a88f" : "#5c5041";
    ctx.font = "400 40px 'Noto Serif TC','Noto Serif JP',serif";
    y = wrapText(ctx, story.subtitle || "", 540, y + 50, 820, 58);
    ctx.fillStyle = dark ? "#e07856" : "#a63d2a";
    ctx.font = "700 42px 'Noto Sans TC','Noto Sans JP',sans-serif";
    wrapText(ctx, ui.shareHint, 540, y + 90, 820, 58);
    ctx.fillStyle = dark ? "#b7a88f" : "#5c5041";
    ctx.font = "400 34px 'Noto Sans TC','Noto Sans JP',sans-serif";
    ctx.fillText("fable.lilith.day", 540, 1210);
    canvas.toBlob(function (blob) {
      if (!blob) return;
      var file = new File([blob], "fable-" + raw.date + ".png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: ui.quote(story.title) }).catch(function () {});
      } else {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = file.name;
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }
    }, "image/png");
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

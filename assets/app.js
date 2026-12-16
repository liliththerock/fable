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
      indexTitle: "期數索引與概念目錄",
      indexLink: "索引",
      indexIntro: "全部期數按日期、概念或學科查閱；新的一期發布後自動加入本目錄。",
      indexSearch: "搜尋標題、概念、學科、日期或期數",
      indexByDate: "按日期",
      indexByConcept: "按概念",
      indexByField: "按學科",
      indexAllFields: "全部學科",
      indexAllDifficulty: "全部難度",
      indexShowAll: "顯示全部概念與學科（劇透）",
      indexHideAll: "回到防劇透",
      indexSpoilerNote: "防劇透模式：你尚未猜過或揭曉的概念與學科會遮罩；按上方按鈕可顯示完整目錄。",
      indexUnknownField: "尚未揭曉",
      indexNoResults: "沒有符合的期數。",
      indexCount: function (shown, total) { return "顯示 " + shown + " / 共 " + total + " 則"; },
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
      indexTitle: "Issue & concept index",
      indexLink: "Index",
      indexIntro: "Browse every issue by date, concept, or field. Each new fable joins this index automatically when published.",
      indexSearch: "Search title, concept, field, date, or issue",
      indexByDate: "By date",
      indexByConcept: "By concept",
      indexByField: "By field",
      indexAllFields: "All fields",
      indexAllDifficulty: "All levels",
      indexShowAll: "Show all concepts & fields (spoilers)",
      indexHideAll: "Back to spoiler-safe",
      indexSpoilerNote: "Spoiler-safe mode: concepts and fields you have not guessed or revealed yet stay masked. Use the button above for the full index.",
      indexUnknownField: "Not yet revealed",
      indexNoResults: "No issues match.",
      indexCount: function (shown, total) { return "Showing " + shown + " of " + total; },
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
      indexTitle: "号数・概念目次",
      indexLink: "目次",
      indexIntro: "全号を日付・概念・分野で引けます。新しい寓話は公開と同時に自動でこの目次に加わります。",
      indexSearch: "題名・概念・分野・日付・号数で検索",
      indexByDate: "日付順",
      indexByConcept: "概念順",
      indexByField: "分野順",
      indexAllFields: "すべての分野",
      indexAllDifficulty: "すべての難易度",
      indexShowAll: "すべての概念と分野を表示（ネタバレ）",
      indexHideAll: "ネタバレ防止に戻る",
      indexSpoilerNote: "ネタバレ防止モード：まだ予想も答え合わせもしていない概念と分野は伏せられます。上のボタンで完全な目次を表示できます。",
      indexUnknownField: "未公開",
      indexNoResults: "該当する号がありません。",
      indexCount: function (shown, total) { return total + "話中 " + shown + "話を表示"; },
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
    var indexLink = document.querySelector(".index-link");
    if (indexLink) indexLink.textContent = ui.indexLink;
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

  // ---- Issue & concept index (#/archive) ----
  // The index is derived from data/stories.json at render time, so a new
  // daily issue enters it automatically; there is no separate index file to
  // append to. Grouping key for fields is the first segment of reveal.field
  // ("學科 · 子領域"), so BOT_SPEC requires consistent discipline names.
  // Spoiler rule matches the story-page archive: concept/field stay masked
  // until guessed/revealed, unless the reader explicitly shows all.
  var archiveState = { q: "", field: "", difficulty: "", sort: "date", showAll: false };

  function primaryField(loc) {
    var f = (loc && loc.reveal && loc.reveal.field) || "";
    return f.split("·")[0].trim();
  }
  function indexVisible(raw) {
    return archiveState.showAll || isKnown(raw.date);
  }
  function indexEntry(raw) {
    var loc = localize(raw);
    var visible = indexVisible(raw);
    var meta = visible
      ? "<span class=\"concept-tag\">" + esc(loc.reveal.concept) + "</span>" +
        (loc.reveal.field ? "<span class=\"field-tag\">" + esc(loc.reveal.field) + "</span>" : "")
      : "<span class=\"concept-tag hidden-concept\">" + esc(ui.hiddenConcept) + "</span>";
    return "<li><a href=\"#/" + esc(raw.date) + "\">" +
      "<span class=\"archive-main\"><span class=\"archive-title\">" +
      "<span class=\"index-issue\">" + esc(ui.issue(raw.issue)) + "</span>" +
      esc(ui.quote(loc.title)) + "</span>" +
      "<span class=\"archive-meta\">" + meta + difficultyChip(raw) + "</span></span>" +
      "<span class=\"date\">" + esc(raw.date) + "</span></a></li>";
  }
  function indexMatches(raw) {
    var st = archiveState;
    if (st.difficulty && raw.difficulty !== st.difficulty) return false;
    if (st.field) {
      if (!indexVisible(raw)) return false;
      if (primaryField(localize(raw)) !== st.field) return false;
    }
    var q = st.q.trim().toLowerCase();
    if (!q) return true;
    var parts = [raw.date, String(raw.issue), ui.issue(raw.issue)];
    SUPPORTED.forEach(function (code) {
      var loc = raw.i18n ? raw.i18n[code] : null;
      if (!loc) return;
      parts.push(loc.title || "");
      // Concept/field are searchable only when visible, so search cannot
      // be used to probe a masked answer.
      if (indexVisible(raw) && loc.reveal) {
        parts.push(loc.reveal.concept || "", loc.reveal.field || "");
      }
    });
    return parts.join(" ").toLowerCase().indexOf(q) >= 0;
  }
  function renderArchive(sorted, keepScroll) {
    var st = archiveState;
    document.title = ui.indexTitle + ui.titleSuffix;
    var fields = [];
    sorted.forEach(function (raw) {
      if (!indexVisible(raw)) return;
      var f = primaryField(localize(raw));
      if (f && fields.indexOf(f) < 0) fields.push(f);
    });
    fields.sort(function (a, b) { return a.localeCompare(b, lang); });
    if (st.field && fields.indexOf(st.field) < 0) st.field = "";

    var rows = sorted.filter(indexMatches);
    var groups = [];
    function groupOf(raw) {
      if (st.sort === "field") {
        return indexVisible(raw) ? (primaryField(localize(raw)) || ui.indexUnknownField)
                                 : ui.indexUnknownField;
      }
      if (st.sort === "date") return raw.date.slice(0, 7);
      return "";
    }
    if (st.sort === "concept") {
      rows = rows.slice().sort(function (a, b) {
        var av = indexVisible(a), bv = indexVisible(b);
        if (av !== bv) return av ? -1 : 1;
        if (!av) return a.date < b.date ? 1 : -1;
        return localize(a).reveal.concept.localeCompare(localize(b).reveal.concept, lang);
      });
    } else if (st.sort === "field") {
      rows = rows.slice().sort(function (a, b) {
        var g = groupOf(a).localeCompare(groupOf(b), lang);
        return g !== 0 ? g : (a.date < b.date ? 1 : -1);
      });
    }
    rows.forEach(function (raw) {
      var g = groupOf(raw);
      var last = groups[groups.length - 1];
      if (!last || last.name !== g) { last = { name: g, items: [] }; groups.push(last); }
      last.items.push(raw);
    });
    var listHtml = groups.map(function (g) {
      return (g.name ? "<h3 class=\"index-group\">" + esc(g.name) + "</h3>" : "") +
        "<ul>" + g.items.map(indexEntry).join("") + "</ul>";
    }).join("");

    function chip(attr, value, label, active) {
      return "<button type=\"button\" class=\"index-chip" + (active ? " active" : "") +
        "\" data-" + attr + "=\"" + esc(value) + "\" aria-pressed=\"" + (active ? "true" : "false") +
        "\">" + esc(label) + "</button>";
    }
    app.innerHTML =
      "<section class=\"archive index-page\">" +
        "<h1 class=\"index-title\">" + esc(ui.indexTitle) + "</h1>" +
        "<p class=\"index-intro\">" + esc(ui.indexIntro) + "</p>" +
        "<p class=\"index-count\">" + esc(ui.indexCount(rows.length, sorted.length)) + "</p>" +
        "<div class=\"index-controls\">" +
          "<input class=\"index-search\" id=\"index-search\" type=\"search\" value=\"" + esc(st.q) +
            "\" placeholder=\"" + esc(ui.indexSearch) + "\" aria-label=\"" + esc(ui.indexSearch) + "\">" +
          "<div class=\"index-chip-row\" role=\"group\" aria-label=\"sort\">" +
            chip("sort", "date", ui.indexByDate, st.sort === "date") +
            chip("sort", "concept", ui.indexByConcept, st.sort === "concept") +
            chip("sort", "field", ui.indexByField, st.sort === "field") +
          "</div>" +
          "<div class=\"index-chip-row\" role=\"group\" aria-label=\"field\">" +
            chip("field", "", ui.indexAllFields, !st.field) +
            fields.map(function (f) { return chip("field", f, f, st.field === f); }).join("") +
          "</div>" +
          "<div class=\"index-chip-row\" role=\"group\" aria-label=\"difficulty\">" +
            chip("difficulty", "", ui.indexAllDifficulty, !st.difficulty) +
            chip("difficulty", "intro", ui.difficulty.intro, st.difficulty === "intro") +
            chip("difficulty", "advanced", ui.difficulty.advanced, st.difficulty === "advanced") +
          "</div>" +
          "<p class=\"index-spoiler\"><button type=\"button\" class=\"share-button\" id=\"index-toggle\">" +
            esc(st.showAll ? ui.indexHideAll : ui.indexShowAll) + "</button>" +
            (st.showAll ? "" : "<span class=\"index-note\">" + esc(ui.indexSpoilerNote) + "</span>") +
          "</p>" +
        "</div>" +
        (rows.length ? listHtml : "<p class=\"index-empty\">" + esc(ui.indexNoResults) + "</p>") +
      "</section>";

    var search = document.getElementById("index-search");
    search.addEventListener("input", function () {
      st.q = search.value;
      var pos = search.selectionStart;
      renderArchive(sorted, true);
      var again = document.getElementById("index-search");
      again.focus();
      try { again.setSelectionRange(pos, pos); } catch (e) { /* search inputs may reject */ }
    });
    app.querySelectorAll("[data-sort]").forEach(function (b) {
      b.addEventListener("click", function () { st.sort = b.getAttribute("data-sort"); renderArchive(sorted, true); });
    });
    app.querySelectorAll("[data-field]").forEach(function (b) {
      b.addEventListener("click", function () { st.field = b.getAttribute("data-field"); renderArchive(sorted, true); });
    });
    app.querySelectorAll("[data-difficulty]").forEach(function (b) {
      b.addEventListener("click", function () { st.difficulty = b.getAttribute("data-difficulty"); renderArchive(sorted, true); });
    });
    document.getElementById("index-toggle").addEventListener("click", function () {
      st.showAll = !st.showAll;
      if (!st.showAll) st.field = "";
      renderArchive(sorted, true);
    });
    if (!keepScroll) window.scrollTo(0, 0);
  }

  function render(stories, keepScroll) {
    var sorted = stories.slice().sort(function (a, b) {
      return a.date < b.date ? 1 : -1;
    });
    var hash = window.location.hash.replace(/^#\/?/, "");
    if (hash === "archive") { renderArchive(sorted, keepScroll); return; }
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
      "<section class=\"archive\"><h2>" + esc(ui.archive) +
      " <a class=\"archive-index-link\" href=\"#/archive\">" + esc(ui.indexTitle) + " →</a></h2><ul>" +
      archive + "</ul></section>";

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

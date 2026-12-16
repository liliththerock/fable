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
      reviewTitle: "每週概念複習",
      reviewLink: "每週複習",
      reviewIntro: "每滿七期，自動把這一週的七個概念組成一頁小測。先憑記憶作答，再沿連結回到原寓言，看答案、解釋與隱喻對照。",
      reviewSpoiler: "注意：這一頁會直接顯示概念名稱，適合讀完當週寓言之後複習。",
      reviewWeek: function (n) { return "第 " + n + " 週複習"; },
      reviewRange: function (a, b) { return "第 " + a + "–" + b + " 期"; },
      reviewEmpty: function (done, nextIssue) { return "第一份複習將在第 " + nextIssue + " 期發布後自動生成。目前已累積 " + done + " / 7 期。"; },
      reviewNext: function (done, nextIssue) { return "下一份複習將在第 " + nextIssue + " 期發布後自動生成（已累積 " + done + " / 7 期）。"; },
      reviewProgress: function (done, total, right) { return "已答 " + done + " / " + total + " 題，答對 " + right + " 題。"; },
      reviewComplete: function (right, total) { return "這一週複習完成：" + right + " / " + total + "。答錯的概念，沿連結回去重讀一次，效果最好。"; },
      reviewRetry: "重新作答",
      reviewBack: "回到原寓言看答案 →",
      reviewAll: "← 全部複習",
      reviewStart: "開始複習 →",
      reviewQuestion: function (i, total) { return "第 " + i + " / " + total + " 題"; },
      reviewReady: function (n) { return "這一週滿七期了：第 " + n + " 週概念複習小測已自動生成 →"; },
      reviewNotYet: "這一份複習還未生成：要等這一週滿七期後才會自動出現。",
      titleSuffix: " — Fable",
      quote: function (t) { return "《" + t + "》"; },
      guessPrompt: "先猜一猜：這個故事講的是哪個概念？",
      guessRight: "猜中了。",
      guessWrong: "沒猜中，答案在下面。",
      quizTitle: "想一想",
      quizRight: "答對了。",
      quizWrong: "再想想，解釋在下面。",
      share: "生成分享卡",
      termCardTitle: "三語術語對照",
      termCardHint: "收藏或教學引用時，可下載這張小卡，或複製三語對照文字。",
      termCardDownload: "下載術語小卡（PNG）",
      termCardCopy: "複製三語對照",
      termCardCopied: "已複製三語對照",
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
      reviewTitle: "Weekly concept review",
      reviewLink: "Weekly review",
      reviewIntro: "Every seven issues, that week's seven concepts automatically become a one-page quiz. Answer from memory first, then follow the link back to the fable for the answer, explanation, and metaphor map.",
      reviewSpoiler: "Note: this page names the concepts outright. It is meant for review after reading that week's fables.",
      reviewWeek: function (n) { return "Week " + n + " review"; },
      reviewRange: function (a, b) { return "Issues " + a + "–" + b; },
      reviewEmpty: function (done, nextIssue) { return "The first review will be generated automatically once issue " + nextIssue + " is published. So far: " + done + " of 7 issues."; },
      reviewNext: function (done, nextIssue) { return "The next review will be generated automatically once issue " + nextIssue + " is published (" + done + " of 7 issues so far)."; },
      reviewProgress: function (done, total, right) { return "Answered " + done + " of " + total + ", " + right + " correct."; },
      reviewComplete: function (right, total) { return "Week complete: " + right + " / " + total + ". For any you missed, follow the link and reread that fable — that is where it sticks."; },
      reviewRetry: "Try again",
      reviewBack: "Back to the fable & answer →",
      reviewAll: "← All reviews",
      reviewStart: "Start the review →",
      reviewQuestion: function (i, total) { return "Question " + i + " of " + total; },
      reviewReady: function (n) { return "That completes seven issues: the week " + n + " concept review quiz is ready →"; },
      reviewNotYet: "This review does not exist yet: it appears automatically once its week reaches seven issues.",
      titleSuffix: " — Fable",
      quote: function (t) { return "“" + t + "”"; },
      guessPrompt: "Take a guess first: which concept is this story about?",
      guessRight: "You got it.",
      guessWrong: "Not quite. The answer is below.",
      quizTitle: "Think it over",
      quizRight: "Correct.",
      quizWrong: "Not quite. The explanation is below.",
      share: "Make a share card",
      termCardTitle: "The term in three languages",
      termCardHint: "Download this card (PNG) to keep or cite in teaching, or copy the three-language terms as text.",
      termCardDownload: "Download term card (PNG)",
      termCardCopy: "Copy the three terms",
      termCardCopied: "Terms copied",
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
      reviewTitle: "週間概念レビュー",
      reviewLink: "週間レビュー",
      reviewIntro: "7話ごとに、その週の7つの概念が自動で1ページの小テストになります。まず記憶で答え、それからリンク先の寓話で答え・解説・比喩の対応を確認してください。",
      reviewSpoiler: "注意：このページでは概念名がそのまま表示されます。その週の寓話を読み終えた後の復習用です。",
      reviewWeek: function (n) { return "第" + n + "週レビュー"; },
      reviewRange: function (a, b) { return "第" + a + "–" + b + "話"; },
      reviewEmpty: function (done, nextIssue) { return "最初のレビューは第" + nextIssue + "話の公開後に自動生成されます。現在 " + done + " / 7 話です。"; },
      reviewNext: function (done, nextIssue) { return "次のレビューは第" + nextIssue + "話の公開後に自動生成されます（現在 " + done + " / 7 話）。"; },
      reviewProgress: function (done, total, right) { return total + "問中" + done + "問回答、正解" + right + "問。"; },
      reviewComplete: function (right, total) { return "この週のレビュー完了：" + right + " / " + total + "。間違えた概念はリンク先の寓話を読み直すのが一番効きます。"; },
      reviewRetry: "もう一度解く",
      reviewBack: "寓話と答えに戻る →",
      reviewAll: "← すべてのレビュー",
      reviewStart: "レビューを始める →",
      reviewQuestion: function (i, total) { return total + "問中" + i + "問目"; },
      reviewReady: function (n) { return "7話そろいました：第" + n + "週の概念レビューが自動生成されています →"; },
      reviewNotYet: "このレビューはまだ生成されていません。その週が7話そろった時点で自動で現れます。",
      titleSuffix: " — Fable",
      quote: function (t) { return "『" + t + "』"; },
      guessPrompt: "まず当ててみてください。この物語はどの概念の話でしょう？",
      guessRight: "正解です。",
      guessWrong: "残念。答えは下にあります。",
      quizTitle: "考えてみよう",
      quizRight: "正解です。",
      quizWrong: "もう一度。解説は下にあります。",
      share: "シェアカードを作る",
      termCardTitle: "三言語の用語対照",
      termCardHint: "保存や授業での引用に、このカード（PNG）をダウンロードするか、三言語の用語をテキストでコピーできます。",
      termCardDownload: "用語カードをダウンロード（PNG）",
      termCardCopy: "三言語の用語をコピー",
      termCardCopied: "コピーしました",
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
    var reviewLink = document.querySelector(".review-link");
    if (reviewLink) reviewLink.textContent = ui.reviewLink;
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
        "<p class=\"index-intro\"><a href=\"#/review\">" + esc(ui.reviewTitle) + " →</a></p>" +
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

  // ---- Weekly concept review (#/review, #/review/<n>) ----
  // Derived from data/stories.json at render time, like the index: every
  // complete block of seven issues (1–7, 8–14, …) automatically becomes a
  // one-page review quiz, so the daily bot only adds the new story and the
  // review appears by itself when issue 7, 14, … is published. There is no
  // separate review file to generate or append to (see BOT_SPEC.md).
  // Questions reuse each story's post-reveal `quiz` (already trilingual),
  // with options deterministically reshuffled so the review is not just
  // remembering where the answer sat; each card links back to its fable
  // for the answer, explanation, and metaphor map. Choices persist in
  // localStorage by story date (original option index, language-neutral).
  function reviewData(stories) {
    var asc = stories.slice().sort(function (a, b) {
      return (a.issue - b.issue) || (a.date < b.date ? -1 : 1);
    });
    var weeks = [];
    for (var i = 0; i + 7 <= asc.length; i += 7) {
      weeks.push({ n: weeks.length + 1, stories: asc.slice(i, i + 7) });
    }
    return {
      asc: asc,
      weeks: weeks,
      done: asc.length - weeks.length * 7,
      nextIssue: weeks.length * 7 + 7
    };
  }
  function reviewScore(week, choices) {
    var done = 0, right = 0, total = 0;
    week.stories.forEach(function (raw) {
      var loc = localize(raw);
      if (!loc.quiz || !loc.quiz.options) return;
      total++;
      if (raw.date in choices) {
        done++;
        if (choices[raw.date] === loc.quiz.answer) right++;
      }
    });
    return { done: done, right: right, total: total };
  }
  function shuffledIndices(count, seed) {
    var idx = [];
    for (var i = 0; i < count; i++) idx.push(i);
    var x = seed >>> 0 || 1;
    for (var j = count - 1; j > 0; j--) {
      x = (Math.imul(x, 1103515245) + 12345) >>> 0;
      var k = x % (j + 1);
      var tmp = idx[j]; idx[j] = idx[k]; idx[k] = tmp;
    }
    return idx;
  }
  function reviewProgressBar(done) {
    return "<div class=\"review-bar\" role=\"img\" aria-label=\"" + done + " / 7\">" +
      "<span style=\"width:" + Math.round(done / 7 * 100) + "%\"></span></div>";
  }
  function accumulatingList(data) {
    var current = data.asc.slice(data.weeks.length * 7);
    if (!current.length) return "";
    return "<ul>" + current.map(function (raw) {
      var loc = localize(raw);
      return "<li><a href=\"#/" + esc(raw.date) + "\">" +
        "<span class=\"archive-main\"><span class=\"archive-title\">" +
        "<span class=\"index-issue\">" + esc(ui.issue(raw.issue)) + "</span>" +
        esc(ui.quote(loc.title)) + "</span></span>" +
        "<span class=\"date\">" + esc(raw.date) + "</span></a></li>";
    }).join("") + "</ul>";
  }

  function renderReview(stories, weekNo, keepScroll) {
    var data = reviewData(stories);
    var choices = loadJSON("fable-review-choices", {});

    if (!weekNo) {
      document.title = ui.reviewTitle + ui.titleSuffix;
      var weeksHtml = data.weeks.slice().reverse().map(function (week) {
        var first = week.stories[0], last = week.stories[week.stories.length - 1];
        var concepts = week.stories.map(function (raw) {
          return localize(raw).reveal.concept;
        }).join(" · ");
        var score = reviewScore(week, choices);
        return "<li><a href=\"#/review/" + week.n + "\">" +
          "<span class=\"archive-main\"><span class=\"archive-title\">" +
          esc(ui.reviewWeek(week.n)) + "</span>" +
          "<span class=\"archive-meta\"><span class=\"field-tag\">" +
          esc(ui.reviewRange(first.issue, last.issue)) + " · " +
          esc(first.date) + " – " + esc(last.date) + "</span></span>" +
          "<span class=\"review-concepts\">" + esc(concepts) + "</span>" +
          "<span class=\"review-card-foot\">" +
          esc(score.done ? ui.reviewProgress(score.done, score.total, score.right)
                         : ui.reviewStart) + "</span></span></a></li>";
      }).join("");
      var pendingHtml = "";
      if (!data.weeks.length || data.done > 0) {
        pendingHtml = "<div class=\"review-pending\"><p>" +
          esc(data.weeks.length ? ui.reviewNext(data.done, data.nextIssue)
                                : ui.reviewEmpty(data.done, data.nextIssue)) +
          "</p>" + reviewProgressBar(data.done) + accumulatingList(data) + "</div>";
      }
      app.innerHTML =
        "<section class=\"archive index-page review-page\">" +
          "<h1 class=\"index-title\">" + esc(ui.reviewTitle) + "</h1>" +
          "<p class=\"index-intro\">" + esc(ui.reviewIntro) + "</p>" +
          "<p class=\"index-note review-spoiler\">" + esc(ui.reviewSpoiler) + "</p>" +
          (weeksHtml ? "<ul class=\"review-weeks\">" + weeksHtml + "</ul>" : "") +
          pendingHtml +
        "</section>";
      if (!keepScroll) window.scrollTo(0, 0);
      return;
    }

    var week = data.weeks[weekNo - 1];
    if (!week) {
      document.title = ui.reviewTitle + ui.titleSuffix;
      app.innerHTML =
        "<section class=\"archive index-page review-page\">" +
          "<p><a href=\"#/review\">" + esc(ui.reviewAll) + "</a></p>" +
          "<h1 class=\"index-title\">" + esc(ui.reviewWeek(weekNo)) + "</h1>" +
          "<p class=\"index-intro\">" + esc(ui.reviewNotYet) + "</p>" +
          "<p class=\"index-intro\">" +
            esc(data.weeks.length ? ui.reviewNext(data.done, data.nextIssue)
                                  : ui.reviewEmpty(data.done, data.nextIssue)) + "</p>" +
          reviewProgressBar(data.done) + accumulatingList(data) +
        "</section>";
      if (!keepScroll) window.scrollTo(0, 0);
      return;
    }

    var first = week.stories[0], last = week.stories[week.stories.length - 1];
    var score = reviewScore(week, choices);
    document.title = ui.reviewWeek(week.n) + ui.titleSuffix;

    var cards = week.stories.map(function (raw, i) {
      var loc = localize(raw);
      var answered = raw.date in choices;
      var quizHtml = "";
      if (loc.quiz && loc.quiz.options) {
        var order = shuffledIndices(loc.quiz.options.length,
          week.n * 1000 + raw.issue * 37 + loc.quiz.options.length);
        quizHtml = "<p class=\"review-question\">" + esc(loc.quiz.question) + "</p>" +
          order.map(function (origIdx) {
            var cls = "quiz-option review-option";
            if (answered && origIdx === loc.quiz.answer) cls += " correct";
            else if (answered && choices[raw.date] === origIdx) cls += " wrong";
            return "<button class=\"" + cls + "\" type=\"button\" data-date=\"" +
              esc(raw.date) + "\" data-idx=\"" + origIdx + "\"" +
              (answered ? " disabled" : "") + ">" +
              esc(loc.quiz.options[origIdx]) + "</button>";
          }).join("") +
          (answered
            ? "<p class=\"quiz-result\">" +
              esc((choices[raw.date] === loc.quiz.answer ? ui.quizRight : ui.quizWrong) +
                  " " + (loc.quiz.explanation || "")) + "</p>"
            : "");
      }
      return "<article class=\"review-card\">" +
        "<p class=\"review-card-meta\">" + esc(ui.reviewQuestion(i + 1, week.stories.length)) +
          " · " + esc(ui.issue(raw.issue)) + " · " + esc(raw.date) + "</p>" +
        "<h2 class=\"review-concept\">" + esc(loc.reveal.concept) + difficultyChip(raw) + "</h2>" +
        "<p class=\"concept-field\">" + esc(loc.reveal.field || "") + "</p>" +
        "<p class=\"review-story\">" + esc(ui.quote(loc.title)) + "</p>" +
        quizHtml +
        "<p class=\"review-back\"><a href=\"#/" + esc(raw.date) + "\">" +
          esc(ui.reviewBack) + "</a></p>" +
      "</article>";
    }).join("");

    app.innerHTML =
      "<section class=\"review-page\">" +
        "<p><a href=\"#/review\">" + esc(ui.reviewAll) + "</a></p>" +
        "<h1 class=\"index-title\">" + esc(ui.reviewWeek(week.n)) + "</h1>" +
        "<p class=\"index-count\">" + esc(ui.reviewRange(first.issue, last.issue)) +
          " · " + esc(first.date) + " – " + esc(last.date) + "</p>" +
        "<p class=\"index-intro\">" + esc(ui.reviewIntro) + "</p>" +
        "<p class=\"review-score\" id=\"review-score\">" +
          esc(ui.reviewProgress(score.done, score.total, score.right)) +
          (score.done
            ? " <button type=\"button\" class=\"share-button review-retry\" id=\"review-retry\">" +
              esc(ui.reviewRetry) + "</button>"
            : "") + "</p>" +
        (score.total && score.done === score.total
          ? "<div class=\"takeaway review-complete\">" +
            esc(ui.reviewComplete(score.right, score.total)) + "</div>"
          : "") +
        cards +
      "</section>";

    app.querySelectorAll(".review-option").forEach(function (b) {
      b.addEventListener("click", function () {
        var date = b.getAttribute("data-date");
        var current = loadJSON("fable-review-choices", {});
        if (date in current) return;
        current[date] = Number(b.getAttribute("data-idx"));
        saveJSON("fable-review-choices", current);
        renderReview(stories, weekNo, true);
      });
    });
    var retry = document.getElementById("review-retry");
    if (retry) retry.addEventListener("click", function () {
      var current = loadJSON("fable-review-choices", {});
      week.stories.forEach(function (raw) { delete current[raw.date]; });
      saveJSON("fable-review-choices", current);
      renderReview(stories, weekNo, true);
    });
    if (!keepScroll) window.scrollTo(0, 0);
  }

  function render(stories, keepScroll) {
    var sorted = stories.slice().sort(function (a, b) {
      return a.date < b.date ? 1 : -1;
    });
    var hash = window.location.hash.replace(/^#\/?/, "");
    if (hash === "archive") { renderArchive(sorted, keepScroll); return; }
    if (hash === "review") { renderReview(sorted, 0, keepScroll); return; }
    var reviewMatch = hash.match(/^review\/(\d+)$/);
    if (reviewMatch) { renderReview(sorted, Number(reviewMatch[1]), keepScroll); return; }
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
    var readyWeek = 0;
    reviewData(sorted).weeks.forEach(function (w) {
      if (w.stories[w.stories.length - 1].date === raw.date) readyWeek = w.n;
    });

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

    var termCardHtml = termCardSection(raw);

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
            termCardHtml +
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
      (readyWeek
        ? "<p class=\"review-ready\"><a href=\"#/review/" + readyWeek + "\">" +
          esc(ui.reviewReady(readyWeek)) + "</a></p>"
        : "") +
      "<section class=\"archive\"><h2>" + esc(ui.archive) +
      " <a class=\"archive-index-link\" href=\"#/archive\">" + esc(ui.indexTitle) + " →</a>" +
      " <a class=\"archive-index-link\" href=\"#/review\">" + esc(ui.reviewTitle) + " →</a></h2><ul>" +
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

    var termBtn = document.getElementById("term-card-btn");
    if (termBtn) termBtn.addEventListener("click", function () { makeTermCard(raw); });
    var termCopyBtn = document.getElementById("term-copy-btn");
    if (termCopyBtn) termCopyBtn.addEventListener("click", function () {
      var text = termCardText(raw);
      function copied() {
        termCopyBtn.textContent = ui.termCardCopied;
        setTimeout(function () { termCopyBtn.textContent = ui.termCardCopy; }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied).catch(function () {});
      }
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


  // ---- Trilingual term card ----
  // Derived from each story's i18n reveal.concept / reveal.field, so every
  // issue (past and future) gets a card automatically; the daily bot only
  // keeps the three languages complete, as BOT_SPEC already requires.
  // Shown inside the reveal only, so it never spoils the concept.
  var TERM_LANGS = [
    { code: "zh", label: "繁體中文", htmlLang: "zh-Hant" },
    { code: "en", label: "English", htmlLang: "en" },
    { code: "ja", label: "日本語", htmlLang: "ja" }
  ];
  function termRows(raw) {
    return TERM_LANGS.map(function (l) {
      var loc = raw.i18n ? raw.i18n[l.code] : null;
      var reveal = (loc && loc.reveal) || {};
      return {
        code: l.code, label: l.label, htmlLang: l.htmlLang,
        concept: reveal.concept || "", field: reveal.field || "",
        title: (loc && loc.title) || ""
      };
    }).filter(function (r) { return r.concept; });
  }
  function termCardSection(raw) {
    var rows = termRows(raw);
    if (rows.length < 2) return "";
    return "<section class=\"term-card\" aria-label=\"" + esc(ui.termCardTitle) + "\">" +
      "<h3 class=\"term-card-title\">" + esc(ui.termCardTitle) + "</h3>" +
      "<table class=\"term-table\"><tbody>" +
      rows.map(function (r) {
        return "<tr" + (r.code === lang ? " class=\"term-current\"" : "") +
          " lang=\"" + esc(r.htmlLang) + "\">" +
          "<th scope=\"row\">" + esc(r.label) + "</th>" +
          "<td><span class=\"term-concept\">" + esc(r.concept) + "</span>" +
          (r.field ? "<span class=\"term-field\">" + esc(r.field) + "</span>" : "") +
          "</td></tr>";
      }).join("") +
      "</tbody></table>" +
      "<p class=\"term-card-hint\">" + esc(ui.termCardHint) + "</p>" +
      "<p class=\"share-row term-card-actions\">" +
      "<button class=\"share-button\" id=\"term-card-btn\" type=\"button\">" +
        esc(ui.termCardDownload) + "</button>" +
      "<button class=\"share-button\" id=\"term-copy-btn\" type=\"button\">" +
        esc(ui.termCardCopy) + "</button></p>" +
      "</section>";
  }
  function termCardText(raw) {
    var lines = termRows(raw).map(function (r) {
      return r.label + "：" + r.concept + (r.field ? "（" + r.field + "）" : "");
    });
    lines.push("Fable " + ui.issue(raw.issue) + " · " + raw.date +
      " · https://fable.lilith.day/#/" + raw.date);
    return lines.join("\n");
  }
  function makeTermCard(raw) {
    var rows = termRows(raw);
    var story = localize(raw);
    var canvas = document.createElement("canvas");
    canvas.width = 1080; canvas.height = 1350;
    var ctx = canvas.getContext("2d");
    var dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var paper = dark ? "#171310" : "#f6f0e2";
    var ink = dark ? "#ece1cb" : "#241c14";
    var soft = dark ? "#b7a88f" : "#5c5041";
    var gold = dark ? "#cfa75e" : "#b08a3e";
    var accent = dark ? "#e07856" : "#a63d2a";
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.strokeStyle = dark ? "rgba(236,225,203,0.35)" : "rgba(36,28,20,0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, 984, 1254);
    ctx.textAlign = "center";
    ctx.fillStyle = gold;
    ctx.font = "600 34px 'Noto Sans TC','Noto Sans JP',sans-serif";
    ctx.fillText("F A B L E", 540, 140);
    ctx.fillStyle = soft;
    ctx.font = "400 30px 'Noto Sans TC','Noto Sans JP',sans-serif";
    ctx.fillText(ui.issue(raw.issue) + "  ◆  " + raw.date +
      (ui.difficulty[raw.difficulty] ? "  ◆  " + ui.difficulty[raw.difficulty] : ""), 540, 205);
    ctx.fillStyle = ink;
    ctx.font = "900 50px 'Noto Serif TC','Noto Serif JP',serif";
    var y = wrapText(ctx, ui.termCardTitle, 540, 275, 860, 60);
    ctx.fillStyle = soft;
    ctx.font = "400 34px 'Noto Serif TC','Noto Serif JP',serif";
    y = wrapText(ctx, ui.quote(story.title), 540, y + 4, 860, 44);
    y += 22;
    rows.forEach(function (r, i) {
      if (i > 0) {
        ctx.strokeStyle = dark ? "rgba(236,225,203,0.18)" : "rgba(36,28,20,0.16)";
        ctx.beginPath(); ctx.moveTo(150, y - 28); ctx.lineTo(930, y - 28); ctx.stroke();
      }
      ctx.fillStyle = r.code === lang ? accent : gold;
      ctx.font = "700 28px 'Noto Sans TC','Noto Sans JP',sans-serif";
      ctx.fillText(r.label, 540, y);
      ctx.fillStyle = ink;
      ctx.font = "900 54px 'Noto Serif TC','Noto Serif JP',serif";
      y = wrapText(ctx, r.concept, 540, y + 58, 860, 64);
      if (r.field) {
        ctx.fillStyle = soft;
        ctx.font = "400 30px 'Noto Sans TC','Noto Sans JP',sans-serif";
        y = wrapText(ctx, r.field, 540, y + 2, 860, 38);
      }
      y += 40;
    });
    if (story.reveal && story.reveal.takeaway && y <= 1040) {
      ctx.fillStyle = accent;
      ctx.font = "400 30px 'Noto Serif TC','Noto Serif JP',serif";
      wrapText(ctx, story.reveal.takeaway, 540, y + 14, 840, 42);
    }
    ctx.fillStyle = soft;
    ctx.font = "400 30px 'Noto Sans TC','Noto Sans JP',sans-serif";
    ctx.fillText("fable.lilith.day/#/" + raw.date, 540, 1245);
    canvas.toBlob(function (blob) {
      if (!blob) return;
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "fable-" + raw.date + "-term-card.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    }, "image/png");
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

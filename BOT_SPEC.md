# 每日產出規格

每天新增一則寓言，部署到 fable.lilith.day。

## 選題

- 從一個領域選一個研究生水平的概念。領域輪換：數學、物理、生物、經濟、計算機、哲學、語言學、心理學、工程、醫學等，不要連續多天同一領域。
- 概念必須是真實存在、有學術出處的，不要自創術語，不要把常識包裝成術語。
- 查 `data/stories.json` 去重，同一概念不要重複；相近概念至少間隔三十天。

## 寫作

- 三語同步產出：繁體中文（zh，標準普通話語法，不用粵語白話）、英文（en）、日文（ja）。三個版本內容對等，不是逐字直譯，要各自讀起來像母語寫作；標題、副標題、故事、揭曉區全部翻譯。
- 寓言先行：標題和開頭不得洩露概念名稱，也不要用概念的關鍵詞做標題。
- 故事長度約六百到一千字，有具體人物和情節，隱喻結構要與概念的機制一一對應，而不是只借一個表面比喻。
- 盡量到故事快結束時，才讓讀者意識到講的是什麼；最後一兩段可以出現點題句，但概念名稱留到揭曉區。
- 揭曉區包含：概念名稱、所屬領域、解釋（兩到四段，含必要的數字或公式，用純文字表達）、隱喻對照（逐項）、隱喻的邊界（這個比喻在哪裡不成立或容易誤導）、一句話帶走、延伸閱讀（至少一個權威來源連結，優先原始論文或大學頁面）。
- 每則附互動題（三語同步）：`guess` 是揭曉前三選一，選項包含正確概念和兩個相近、容易混淆的真實概念，正確答案位置不要固定；`quiz` 是揭曉後一道生活情境三選一，附一句解釋。
- 數字必須算對；寫之前自己驗算一遍。

## 資料格式

新故事加到 `data/stories.json` 的 `stories` 陣列最前面，欄位：

```json
{
  "issue": 2,
  "date": "2026-12-14",
  "title": "中文標題（與 i18n.zh.title 相同，供 RSS 與舊版讀取）",
  "subtitle": "中文副標題",
  "story": ["中文段落"],
  "reveal": { "concept": "中文概念名稱" },
  "i18n": {
    "zh": {"title": "…", "subtitle": "…", "story": ["…"], "guess": {"options": ["…", "…", "…"], "answer": 1}, "quiz": {"question": "…", "options": ["…", "…", "…"], "answer": 0, "explanation": "…"}, "reveal": {"concept": "…", "field": "…", "explanation": ["…"], "mapping": [{"from": "…", "to": "…"}], "limits": ["…"], "takeaway": "…", "sources": [{"label": "…", "url": "https://..."}]}},
    "en": {"title": "…", "subtitle": "…", "story": ["…"], "guess": {"options": ["…", "…", "…"], "answer": 1}, "quiz": {"question": "…", "options": ["…", "…", "…"], "answer": 0, "explanation": "…"}, "reveal": {"concept": "…", "field": "…", "explanation": ["…"], "mapping": [{"from": "…", "to": "…"}], "limits": ["…"], "takeaway": "…", "sources": [{"label": "…", "url": "https://..."}]}},
    "ja": {"title": "…", "subtitle": "…", "story": ["…"], "guess": {"options": ["…", "…", "…"], "answer": 1}, "quiz": {"question": "…", "options": ["…", "…", "…"], "answer": 0, "explanation": "…"}, "reveal": {"concept": "…", "field": "…", "explanation": ["…"], "mapping": [{"from": "…", "to": "…"}], "limits": ["…"], "takeaway": "…", "sources": [{"label": "…", "url": "https://..."}]}}
  }
}
```

網站按讀者瀏覽器語言自動選 zh / en / ja（其他語言用 en），讀者也可手動切換；三個語言版本缺一不可。

- `issue` 遞增，`date` 是香港時間的發布日期。
- 同步在 `feed.xml` 最前面加一個 `<item>`（標題用中文故事標題，不要洩露概念）。

## 發布

- 只改 `data/stories.json` 和 `feed.xml`，不要動網站程式碼，除非修 bug。
- 推送到 `main` 後，確認部署完成並讀回 live 站的 `data/stories.json`，核對最新一則的日期和標題，再回報。
- 不要重複推送同一則；推送前先讀遠端確認今天的是否已經存在。

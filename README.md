# Fable — 每日一則寓言，一個概念

[fable.lilith.day](https://fable.lilith.day/)

每天一則寓言故事，間接講清一個研究生水平的概念。不要一開始就說答案，盡量到故事快結束時，才讓讀者意識到原來講的是這個概念。故事結束後，再解釋概念本身，以及故事裡的隱喻分別對應什麼。

三語版：中文 / English / 日本語，網站按讀者瀏覽器語言自動選擇，也可手動切換（`?lang=zh|en|ja`）。

## 結構

- `index.html` — 頁面骨架
- `assets/styles.css` — 樣式（紙感、襯線、深色模式自動跟隨系統）
- `assets/app.js` — 讀取資料、渲染故事、揭曉互動、往日列表、期數索引與概念目錄（`#/archive`：按日期／概念／學科分組，搜尋，學科與難度篩選；預設防劇透遮罩未揭曉的概念與學科，可主動顯示全部）、每週概念複習小測（`#/review`）、揭曉區三語術語對照小卡（中英日概念與學科對照表，可下載 PNG 或複製對照文字供收藏／教學引用）
- 三語術語對照小卡同樣直接由 `data/stories.json` 每期三語的 `reveal.concept`／`reveal.field` 衍生，往期與新期自動都有，只在揭曉區顯示（不劇透），沒有獨立小卡檔
- 索引直接由 `data/stories.json` 衍生，沒有獨立索引檔；每日新一期加入後自動進索引。學科分組鍵是 `reveal.field` 的第一段（「學科 · 子領域」），命名一致性規則見 `BOT_SPEC.md`
- 每週概念複習（`#/review`）：每滿七期（1–7、8–14……）自動生成一頁複習小測，題目重用各期 `quiz` 並重新洗牌選項，每題連回原寓言看答案；同樣直接由 `data/stories.json` 衍生，沒有獨立複習檔，未滿七期時顯示累積進度
- `data/stories.json` — 全部故事資料，新的一則加在陣列最前面
- `feed.xml` — RSS，每日更新時同步加入新條目
- `BOT_SPEC.md` — 每日產出規格
- `wrangler.jsonc` — Cloudflare Workers 靜態資產部署設定（自訂域名 fable.lilith.day）
- `CNAME` — GitHub Pages 自訂域名（備用部署路線）

## 本機預覽

```bash
python3 -m http.server 8000
# 打開 http://localhost:8000
```

## 部署

首選 Cloudflare Workers（靜態資產）：

```bash
npx wrangler deploy
```

`wrangler.jsonc` 已設定自訂域名 `fable.lilith.day`，部署時 Cloudflare 會自動建立 DNS 記錄並簽發證書（前提是 lilith.day 的 DNS 由同一 Cloudflare 帳號管理）。

備用路線是 GitHub Pages：倉庫 Settings → Pages → 從 `main` 分支根目錄發布，自訂域名填 `fable.lilith.day`，並在 DNS 加一條 CNAME 指向 `liliththerock.github.io`。

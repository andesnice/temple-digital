# 個人網站 — 目前狀態

## 2026-12-28 新文章「讓 AI 不忘記做到哪」（✅ 已發布 Cloudflare＋GitHub）

- 發布：使用者 12-28 授權。這台首次 `wrangler login`（OAuth，帳號 Andesnice@gmail.com's Account，與 Worker 既有部署同一帳號；憑證在 `%APPDATA%/xdg.config/.wrangler`，用 `npx -y wrangler@4`，本機沒全域安裝）。發布前線上版本 `930bdc1c-731e-4dfe-b10a-223aef93d18f`（要回復就退這版）；本次 **`d95235a4-6404-482b-a30f-1566f56ba397`**。dry-run 寫「Read 67 files」＝48 檔＋19 子資料夾，dist 與公開清單逐檔一致。Windows 建置因 CRLF 換行，46 個素材 hash 變了重傳（內容相同，無影響）。
- 正式驗證（pangyou.xyz）：首頁／筆記列表／新文章／課程／分享會／styles／sitemap／robots 皆 200；新文章 canonical＝pangyou.xyz、列表 07、首頁有入口、`pre-wrap` 在線上 CSS、sitemap 有新頁；`/api/public-projects` 回公開專案（帶查詢參數回 400 是設計）；STATUS／README／MEMORY／worker.mjs／截圖皆 404；workers.dev 入口 200。線上桌機截圖 `screenshots/2026-12-28-live-article.png` 目視過。
- Git：commit `0e7c108` 已 push main；GitHub Pages run 52301776471 success，舊網址新文章 200。
- 下一步：無。
- 🔴 12-28 21:31 起改成 **GitHub 自動部署**（Cloudflare Workers Builds 連 `main`，玄靈 `5a325e3`／`7d0b92f` 實測兩次成功，Cloudflare 版本 `a8ded140`→`7918e3e0`）：日常＝改、測 → push main → 自動更新 pangyou.xyz；推完確認該 commit 的 `Workers Builds: weiming-personal-site` 檢查成功再看正式站。流程正本在 README「GitHub 自動部署」。手動 `wrangler deploy` 只當故障備援（這台的 wrangler 登入狀態看 `npx -y wrangler@4 whoami`）。

- 來源：合併 5 則 Notion 個人筆記（進度檔只留沒做完的、交接卡寫給 AI、大工程拆小包、閒置自動整理、一件事一個對話），寫成實作教學，文末附一段可以丟給自己 AI 的指令。使用者選主題「讓 AI 不忘記進度」。
- 改了：新增 `notes/ai-remember-progress/index.html`；`notes/index.html` 加卡片、數量 06→07；首頁筆記預覽換成新文章（拿掉最舊的 Muse，維持三張）；`sitemap.xml` 補新頁；`notes/styles.css` 加 `pre.pre-wrap`（只影響有加這個 class 的區塊）。
- 驗證：本機 http.server 拍桌機 1280、手機 390、列表頁，目視過（手機指令區塊已會換行；第一次拍到瀏覽器快取的舊 CSS，清快取重拍）。`git diff --check` 過，站內連結目標都存在。截圖 `screenshots/2026-12-28-*.png`。
- 12-28 晚：使用者說網站已移到 Cloudflare。本機原本落後 origin 9 個 commit（Cloudflare Worker＋`pangyou.xyz`、免費課程、分享會、客戶待辦筆記），已 stash→`pull --ff-only`→pop；首頁筆記區衝突手動合併（新文章＋客戶待辦筆記＋idle-distill，拿掉 Muse；保留上游課程、分享會區塊）；列表新文章排第一、數量 07。改前備份 `%TEMP%/ps-backup-20261228/working.patch`。
- 已加進 `cloudflare/public-files.txt`；`build.py --site-url https://pangyou.xyz` 建出的 dist canonical 為 pangyou.xyz、sitemap 有新頁；`worker.test.mjs` pass 4／fail 0；dist 列表頁截圖目視過。

## 2026-12-22 把 Notion 概念思考筆記拉進實作筆記區（已發佈 3 篇）

- 決策：使用者要把 Notion「個人筆記」裡「概念思考」類型的筆記拉進網站實作筆記區。做法選「靜態·精選改寫」（逐篇讀、篩內部細節、改成對外公開稿），不走勾選自動同步（原文上線會略過隱私篩選關）。使用者拍板「1.可以發 2.按照你的建議做」。
- 來源：Notion 個人筆記 DB `collection://8ad686c4-...`，筆記類型＝概念思考，共 9 篇。「修行」太私人、不收。
- 本輪收 3 篇、已改寫並發佈：
  - `notes/rules-hooks-skills/index.html` — 規則／hook／skill 差在哪（純教學、零客戶細節）。
  - `notes/new-chat-per-task/index.html` — 一件事開一個新對話（token 數字只留概況「九千多萬／八百多萬／十幾萬」，玄門活動名改成「一個功能」）。
  - `notes/tools-means-vs-ends/index.html` — 工具用到本末倒置（459/135/26 條改成「幾百條／二十幾則」，Notion 字樣一般化）。
  - 三篇皆仿 idle-distill 版型：breadcrumb／TOC／callout／takeaway，tag＝概念思考。
  - `notes/index.html`：加 3 張最新卡片、hero 數量 03→06、底部分類加「04 / 概念思考」。
  - `sitemap.xml`：補 3 新頁，並補上原本漏掉的 `notes/idle-distill/`。
- 發佈：commit `78a521b` → push origin main → Pages 部署 run 51063474746 completed/success。線上 4 頁（列表＋3 新頁）HTTP 200、標題正確、3 連結都在、hero 計數 06。
- 驗證：本機 http.server 8912 新頁 200；桌機 1280／手機 390／列表頁截圖目視檢查，單欄無橫向溢出，版面與現有筆記一致。`git diff --check` 通過。截圖在 `screenshots/2026-12-22-*.png`。
- 未做（等使用者點頭）：其餘內部細節較多的候選篇要不要收、怎麼篩改——元件第一次裝比較慢／閒置自動整理設計（與已發佈的 idle-distill 文重複）／報名系統拆元件／n8n 共用一支 vs 各一支。使用者沒要就不自動做。

## 最新交接｜2026-12-16 操作順序與專案簡述已更新

- 授權：本人要求 Muse 串 Discord 除踩坑外補操作順序，補充個人網站的專案簡述，並特別指定玄門待辦；沿用原個人網站、Notion 公開清單與 GitHub Pages。
- 架構正本：[README.md 的網站架構與筆記維護](README.md)。文章 HTML 為唯一公開原稿；專案簡述仍只維護 Notion 的「網站摘要」，沒有第二份靜態專案卡片資料。
- Muse：[原文章的 9 步設定](notes/muse-discord-setup/index.html#setup) 已加入前置準備、建立 Bot、內容存取、伺服器安裝、頻道權限、安全授權、處理清單、定時檢查、管理指令與真人驗收，每步有完成判斷。桌機／手機目錄與首頁／筆記列表預覽同步更新；保留原踩坑，不另造重複文章。Muse 介面能力、自訂指令與真正完成設定分開描述，未替讀者或本人部署 Muse 流程。
- 專案簡述：完整查詢目前 13 個已勾選公開的專案；補齊 6 個空白，依既有紀錄校正祖先超渡、祭祖公桌與 LINE AI 記帳 3 個舊簡述，其餘 4 個保留。9 筆僅更新網站摘要，寫前核對、獨立逐欄讀回；除系統編輯時間外其他屬性一致，發布勾選、網站連結、正文、狀態及任務未修改。公開 API 13 筆摘要均非空。
- 玄門待辦：依該案私有 repo README／STATUS 與 Notion 紀錄，介紹對外名稱「玄門真宗聖凡雙修系統」、派工／回報／檢核、工程、休假、公告、祈願文與活動後台；每日工作填寫／報表／稽核入口的上線及本人使用確認依原案紀錄，不冒稱本輪重新操作其正式後台。未公開私有 repo、操作網址、內部識別或資料。
- 驗證：本機 3 頁 × 320／390／768／1440 px 共 12 情境通過；因本機來源不在既有 API CORS 允許範圍，本機專案排版重播當次唯讀公開回應，不改正式 CORS。正式同 12 情境使用真正 API，確認 13 張專案卡及所有摘要、玄門待辦文案、9 個步驟與新目錄可點；無橫向溢出、重複 ID、壞錨點或 JS 例外。50 個相對連結／錨點檢查、私人 ID／Token 模式掃描、git diff --check 通過。新步驟桌機／手機截圖已目視檢查。
- 發布：內容提交 `277b527acc90b91d1b6703d3f881b48f1fd47938`；[對應 Pages 部署 49708396660](https://github.com/andesnice/temple-digital/actions/runs/49708396660) completed / success。正式首頁、筆記列表、文章及共用 CSS 四檔 HTTP 200、逐位元組相同；首頁原專案載入 JavaScript 未變。首版筆記建立提交為 `e72e184`，已由本次內容接續。
- 界線：只更新公開網站與 9 筆已公開專案的摘要；未更動 n8n 工作流、業務程式、排程、憑證、公開勾選或權限。Windows 原始碼與玄門共享架構未修改，未聲稱同步或重新驗收所有作品。內部備份與操作回執不進公開 repo。
- 下一步：本次要求已完成；後續依本人交辦補公開稿，不自動鏡像私人筆記或擴充網站後端。


## 目前版本

- **2026-10-12 新版已正式發布，GitHub Pages 部署成功，正式網站已回讀及檢查桌機／手機畫面。**
- 正式 GitHub Pages 已更新為十月成果版，內容提交 `aa5cd49`；原 2026-09-28 版已取代。
- 新增「近期專案」六張卡片：收支流水帳、祖先超渡、祭祖公桌、藥師燈、海洋宗教文化活動、LINE AI 一句話記帳。導覽及首頁次要按鈕可直達此區。
- 各卡保留部署與待驗範圍；LINE AI 記帳不宣稱真實手機確認入帳已驗收，信眾關懷仍為準備上線。
- 工具區新增「網路設備設定檔產生器」，僅介紹工作方式，不公開客戶名稱、站點、IP 清單或設定檔。
- 修正舊版「跨活動財務稽核」為現行各活動稽核；舊統一系統已停止開發，不再當主入口。
- 既有主視覺、合作方案與收費沿用；未加入任何私人後台連結、信眾資料或內部部署識別碼。

## 2026-10-11 內容依據與界線

| 內容 | 依據 | 公開文案界線 |
|---|---|---|
| 收支流水帳 | `../玄門/玄門流水帳系統/STATUS.md` 首段及 10/05、10/09 紀錄 | 已有收支與分權實測；最新輕量查詢路徑尚未完整複測 |
| 祖先超渡 | `../玄門/祖先超渡/STATUS.md`、`SPEC.md` | 正式地址選填版已部署；10/09 新視覺仍為本機版本 |
| 祭祖公桌 | `../玄門/祭祖公桌/STATUS.md`、`SPEC.md` | 10/10 更新已部署；最新隨喜送單待實測 |
| 藥師燈 | `../玄門/藥師燈/STATUS.md` | 最新名稱為「藥師燈」、對象用「點燈對象」；新畫面完整送單待驗 |
| 海洋宗教活動 | `../玄門/海洋宗教文化活動/STATUS.md` | 依最新首段個人登入已部署，不採用根目錄過時 @1 摘要；真人登入操作待驗 |
| LINE AI 記帳 | `../記帳機器人/STATUS.md`、`SPEC.md`（10/11） | AI 解析、追問接續已有證據；真實 LINE 卡片與確認寫入待驗 |
| 設定檔產生器 | 內部 Notion「Switch 設定檔產生器」10/06 日誌 | 僅據既有產出比對紀錄，未宣稱現場設備套用通過；本輪未取得 E 槽程式驗證 |
| 稽核更正 | 唯讀 `../玄門/_稽核系統/CLAUDE.md` 首段及 Notion「跨活動稽核系統（停擺）」 | 8/20 已停止開發；舊統一系統未接異動紀錄，不能沿用舊站的「操作可追溯」宣稱 |
| 信眾關懷 | `../玄門/_關懷系統/STATUS.md` | 本機驗收完成，尚待授權及建立對外部署 |

以上為專案既有證據核對，**本輪沒有重新驗收各作品的正式後端或操作私人系統**。網站本身的本機畫面另有本輪實測。

## 下一步

1. LINE 記帳、關懷系統等專案有新的驗收／部署證據時，再更新對應狀態。

## 驗證

- 2026-09-28 HTML 靜態檢查通過：9 個頁內連結均有對應目標，舊三級月租文字已清除，`git diff --check` 無錯誤。
- 2026-09-28 以本機 HTTP 伺服器實測回 HTTP 200，頁面標題載入正確。
- 2026-09-28 已完成 1440×2200 桌機與 500px 窄版（2x 輸出）截圖驗收；窄版導覽、單欄內容與儀表板均完整顯示。
- 驗收截圖：`screenshots/2026-09-28-desktop-final.png`、`screenshots/2026-09-28-mobile-500-2x.png`。
- 2026-09-28 已推送 GitHub `main`，改版提交為 `1f44b67`；GitHub Pages 部署工作 `36374988857` 完成且結果為 `success`。
- 正式網址 `https://andesnice.github.io/temple-digital/` 回 HTTP 200；已回讀確認新版標題、買斷建置、關懷系統「準備上線」及介面示意標示均已生效，並完成正式頁面截圖檢查。

## 🤖 自動整理紀錄（對話閒置 5 分鐘自動寫入，未經人工複核）

> 由 idle-distill skill 的 hook 自動寫入的 AI 摘要；跟上面正文或程式碼現況衝突時，以正文與現況為準。

### 2026-12-24 18:24 自動整理（對話 e4856abf）
- 確認個人網站已在 GitHub（遠端 `andesnice/temple-digital`），本機分支最新提交 `f5de6dd` 與 `origin/main` 一致，沒有未推的提交。
- 主資料夾 `D:/temples/personal-site` 的 main 原本落後 12 個提交（首頁還是 11/29 舊設計），已先 fetch 再 fast-forward 到 `origin/main`（23 個檔案更新，含 AI 課程頁、5 篇實作筆記頁、玄門案例頁、截圖）。更新後本機與遠端差距 0／0。
- 更新前主資料夾 `STATUS.md` 有一段未提交的 idle-distill 自動整理紀錄，遠端沒有。已另存成 `STATUS.local-backup-20261224.md`（未追蹤檔，不會推上 GitHub），再還原 `STATUS.md` 做更新。使用者說「當記錄好了」，所以這個備份檔保留、不刪。
- 使用者回報「實作筆記看不到頁面」。原因是直接雙擊開本機檔案（`file://`），`notes/xxx/` 這種資料夾式網址不會自動找 `index.html`。線上版三個筆記頁實測 HTTP 200，網站沒壞。要在本機預覽得用本機伺服器，使用者還沒要求。
- 這輪沒有推任何東西到 GitHub，線上網站沒有變動。

### 2026-12-28 22:38 自動整理（對話 42500699）
- 新文章 `notes/ai-remember-progress/index.html`（讓 AI 不忘記做到哪：進度交給檔案，不交給對話）已完成：由 5 則筆記合成，含可整段複製丟給自己 AI 的指令；同步改 `notes/index.html`（共 7 篇）、`index.html`（首頁預覽三張）、`sitemap.xml`、`notes/styles.css`（長指令框手機自動換行）、`cloudflare/public-files.txt`（新增公開清單）。
- 網站已搬到 Cloudflare（`pangyou.xyz`，Worker `weiming-personal-site`）；本機先從 GitHub 拉到最新、手動解首頁衝突後再接新文章。用 `npx -y wrangler@4` 登入並手動發布成功（版本 `d95235a4`，發布前版本 `930bdc1c` 可回退），正式站頁面、API、私有頁 404 都檢查過；commit `0e7c108`、`e402ede` 已推 main。
- 使用者另一邊接通 GitHub 自動部署：推 `main` 會自動發布到 `pangyou.xyz`；筆電推的 `51a35bf` 也實測自動建置成功、新文章 200。`STATUS.md`、`MEMORY.md` 已改成「平常推 GitHub 自動部署，手動 wrangler 發布只當備援」，並提醒新頁面一定要加進 `cloudflare/public-files.txt`。
- 使用者決定保留這台筆電的 Cloudflare 登入當備援（已記進 `MEMORY.md`）。
- 還沒做：正式站手機版畫面未重拍（只在本機拍過）。

### 2027-01-01 09:11 自動整理（對話 c300d027）
- 2027-01-01 使用者同意下載（「好，下載」）：總機已在 BAT 開「personal-site」對話，交代從 GitHub 抓個人網站更新（下載結果未驗證）
- 本機有未處理的修改：交代先備份這台的 STATUS 進度檔再比對；內容衝突就停下問使用者留哪一份，不硬蓋、不刪檔、不部署、不推上 GitHub
- 交辦單在 `D:/temples/_AI團隊/總機/tmp/20270101-pull-personal-site.txt`
- 下一步：到「personal-site」工作區確認結果

### 2027-01-01 09:11 自動整理（對話 41adb979）
- 已用 `git pull --ff-only` 把本機更新到跟 GitHub 一致（`d396887`，共 5 筆）：12/30 新文章（筆記增為 8 篇）、12/31 起的首頁預覽版 `design-preview/index.html`（含大頭照）與 01/01 的預覽版介紹文字。正式首頁只換了筆記預覽卡，尚未換成新設計。
- 本機 `STATUS.md` 未提交的內容保留，更新前後逐位元組相同；備份在 `D:/temples/_backup/personal-site-STATUS-20270101.md`，兩個舊備份檔未動。
- 新文章、預覽版、大頭照線上網址回 HTTP 200；畫面排版未逐頁檢查（未驗證）。預覽版網址 `pangyou.xyz/design-preview/` 公開可開，只設定不讓搜尋引擎收錄。
- 沒有 commit、push 或發布。上一筆自動整理的「到 personal-site 工作區確認結果」已完成。

# 韋銘 ｜ 宮廟數位化 ‧ 個人介紹網站

維護工程師 ‧ 宮廟資訊人員 ‧ 兩寶爸。

結合宮廟文化、傳統現場經驗與自動化實作。以模組化系統服務宮廟——報名、財務報表、內部管理、LINE 通知，而且有人固定顧著。

底層技術：n8n（自架）+ Google Apps Script + Notion + LINE Bot。

## 內容

- 跨活動資料集中核對、工作流程與分階段驗證界線
- 由 Notion 控制的公開專案，以及可直接閱讀的玄門真宗工作流程案例
- 玄門真宗完整案例與六段工作路徑
- 每日關帳、各活動財務稽核、報名表產生器、信眾關懷系統
- 系統架構與文件／測試／驗收流程
- 買斷建置＋三個月保固
- 網路設備設定檔產生器、個人 AI 助理「龍蝦」與新手安裝包、其他工具實驗與 Notion 公開作品集
- 常見疑慮與聯絡方式

## 網站

首頁 `index.html` 與 `notes/` 筆記專區，純靜態、RWD。透過 GitHub Pages 發佈：
<https://andesnice.github.io/temple-digital>

目前版本、內容依據與發布狀態見 [STATUS.md](STATUS.md)。

## Notion 專案自動顯示

個人網站的「公開專案」由 n8n 唯讀查詢 Notion「專案」資料庫。每筆專案可填「網站摘要」「網站連結」，再勾選「發布在個人網頁」；重新載入網站後即會顯示。取消勾選後重新載入網站便不再顯示，清單回應不使用瀏覽器快取。公開資料僅包含專案標題、網站摘要、網站連結與專案類型，不讀取內部現況、客戶、任務或日誌。

n8n 流程原始設定見 [workflows/notion-projects-public.json](workflows/notion-projects-public.json)。流程需維持啟用、Notion 憑證需能讀取「專案」資料庫。網站「公開專案」區由勾選的 Notion 專案直接產生；未填網站連結時只顯示標題與摘要。

## 網站架構與筆記維護（架構正本）

- 首頁主線：需求與三類服務 → 本機互動概念示範 → 既有旗艦案例／本人工作方式 → 合作流程／原價方案 → 即時公開專案與筆記。報名、對帳、派工為主軸；信眾關懷仍保留準備上線界線，不作首頁主打。`assets/home.css` 管首頁新版排版，原內嵌樣式維持舊內容相容。
- 首頁動態：`assets/home-motion.js` 以 IntersectionObserver 與原生 Web Animations 提供一次性淡入／上移、示範狀態提示；`assets/home.css` 提供卡片與按鈕回饋。無外部套件、追蹤或資料請求；內容預設可見，停用 JS／不支援動畫仍可閱讀，`prefers-reduced-motion` 停用動態（即時切換亦取消執行中的動畫）。不改示範資料與即時專案載入契約。
- 互動示範：`assets/workflow-demos.js`，僅頁面記憶體中的虛構方案／金額與三項任務；不讀寫正式資料、不發 API、不用 localStorage／cookie，重新整理或重設恢復。報名→標記核對只演示狀態，不代表收款；派工由同一訪客切換處理／檢核階段，不模擬正式授權。無 JS 保留流程說明，控制項停用。
- 首頁：`index.html`，Notion 公開專案仍透過原 API 即時讀取；`assets/public-projects.js` 負責 no-store、8 秒讀取上限與失敗重試。沒有快取／靜態備份清單，載入失敗或空清單不展示舊專案；重新整理後以目前公開勾選為準。
- 靜態案例：`cases/xuanmen-workflow/index.html`，整理首頁原已公開的旗艦工作方法；不是 Notion 專案清單的匯出或逐筆替代。由 HTML 編輯維護與撤回，Notion 取消勾選只控制即時清單，不會自動刪除原首頁案例、工具介紹或文章。新案例另作公開稿審查，不自動複製 Notion 卡片。
- 無 JavaScript：即時清單不執行，顯示 noscript 說明並提供靜態案例、系統成果及筆記入口；不承諾無 JS 可讀完整即時清單。
- 搜尋／分享：五個正式 HTML 路由各有 canonical、Open Graph／Twitter 預覽，共用 `assets/share-card.png`；首頁只標示已公開 Person／WebSite，案例標示 Article。`sitemap.xml` 列出這五個 canonical；新增／撤回靜態頁時一併維護。GitHub Pages 專案子路徑不能代管網域根 robots.txt，因此不在子路徑放無效規則；本案未提交 Search Console，也不承諾收錄或排名。
- 筆記列表：`notes/index.html`；文章各有 `notes/<slug>/index.html`；共用樣式 `notes/styles.css`，沿用森林綠配色。筆記不依賴 JavaScript 或外部資料庫。
- 資料流：整理公開稿 → 編輯文章 HTML（唯一公開原稿）→ 更新列表／首頁入口 → 桌機與手機驗證 → 提交 main → 既有 GitHub Pages 發布。沒有自動匯出內部筆記、Notion 或對話的流程。
- 分類先保留「踩坑紀錄、實作教學、工具心得」；目前包含踩坑筆記與 AI 基礎實作課，不製造空文章或重複分類頁。文章多了再加搜尋與篩選。
- 新文章複用既有文章骨架；更新標題、描述、canonical、日期、正文與目錄。所有站內網址用相對路徑，支援 GitHub Pages 的 `/temple-digital/` 子路徑。
- Muse 文章同頁保留「9 步設定」與踩坑排查，操作順序由 `#setup` 進入，每步有完成判斷；案例自訂指令與平台內建能力分開說明，不另造一份重複教學。
- 公開界線：去除 Token、私人身分／頻道／客戶資料；案例自述、官方規則、編輯建議與實測結果分清楚。公開筆記不是內部 STATUS 或可執行操作規範的替代品。
- AI 基礎課程：`courses/ai-basics/index.html` 為此公開版唯一教材原稿，`ai-basics-handout.md` 為可下載講義；首頁與筆記列表有入口。重點版每步先顯示一句重點、一個操作及完成檢查，範例／觀念按需展開，任務卡與測驗收在可選練習；完整講義仍可下載。六段內容、提示詞與虛構案例另行編寫，僅參考外部公開頁的分段形式，不複製通關碼內容。無服務端、追蹤或資料儲存，進度／任務卡重新整理清除；可離線閱讀，不在頁內呼叫 AI。原附件版保留歷史，不自動雙向同步；後續公開版修改以本 repo 為準。撤回需移除本路由、入口及 sitemap，Notion公開勾選不控制此課程。
- 部署：沿用 `main` 根目錄的 GitHub Pages 分支發布，不增加工作流、網站依賴、後端或憑證。版本與驗證以 [STATUS.md](STATUS.md) 為準。

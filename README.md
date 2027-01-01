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

- 2027-01-01個人介紹方向：依本人提供的新定位，獨立設計預覽以「替吳府千歲服務、在資訊維護公司工作、愛研究數位工具、把個人經歷寫成玄幻小說」四面向介紹韋銘。未補公司名稱、宗教職銜或新履歷；形象圖是原使用者提供素材。`#stories`目前只有創作方向，不含虛構書名／章節或假閱讀入口，收到原稿才做目錄／閱讀頁；`#tools`保留原流程互動。頭像、案例、60分鐘諮詢與既有公開資料邊界保留，另有一般Email交流入口；未替換現行正式首頁。預覽編輯仍回原設計分支再匯出，不能雙向維護。


- 設計預覽形象照：`assets/weiming-avatar.png` 為owner 12/31提供並指定的大頭照原圖（1199×1312，PNG），原位元組與內容憑證保留。以網頁樣式聚焦人物臉部，首頁與導覽重用同一資產；主頭像可另開完整原圖，不把圖片當紀實工作照。未改現行正式首頁。預覽匯出現有外部圖片依賴，不再宣稱單檔可完全離線；沒有複製或快取即時專案資料。


- 2026-12-31 首頁設計審閱：`design-preview/index.html` 是獨立、標明預覽且noindex的暫時審閱頁，未取代正式`index.html`。它是設計分支`design-personal-home-20261231`／`aba06f8`的單檔內嵌匯出版，方便手機直接試用流程切換、需求選擇與原有虛構示範；不複製Notion公開清單、不發資料請求或寫儲存，清單改連回正式首頁。其他文章／課程／聯絡連結回既有正式路由。設計主題為「現場・系統・日常」，無代用肖像、虛構履歷或績效；owner 12/31 後續調整為諮詢優先：設計預覽不展示固定建置價格，以「60分鐘諮詢」為合作入口；Email預填預約主旨與需求欄位，LINE另行聯絡確認時間，不假設免費、固定收費、已有行事曆或已成功訂位。原建置保固說明保留，正式首頁尚未替換。設計編輯回分支的首頁HTML與personal-home CSS／JS，不在預覽頁雙向維護；批准後整合正式首頁並同步撤下預覽及公開清單項目。本頁不加入導覽或sitemap。


- 首頁主線：需求與三類服務 → 本機互動概念示範 → 既有旗艦案例／本人工作方式 → 合作流程／原價方案 → 即時公開專案與筆記。報名、對帳、派工為主軸；信眾關懷仍保留準備上線界線，不作首頁主打。`assets/home.css` 管首頁新版排版，原內嵌樣式維持舊內容相容。
- 首頁動態：`assets/home-motion.js` 以 IntersectionObserver 與原生 Web Animations 提供一次性淡入／上移、示範狀態提示；`assets/home.css` 提供卡片與按鈕回饋。無外部套件、追蹤或資料請求；內容預設可見，停用 JS／不支援動畫仍可閱讀，`prefers-reduced-motion` 停用動態（即時切換亦取消執行中的動畫）。不改示範資料與即時專案載入契約。
- 互動示範：`assets/workflow-demos.js`，僅頁面記憶體中的虛構方案／金額與三項任務；不讀寫正式資料、不發 API、不用 localStorage／cookie，重新整理或重設恢復。報名→標記核對只演示狀態，不代表收款；派工由同一訪客切換處理／檢核階段，不模擬正式授權。無 JS 保留流程說明，控制項停用。
- 首頁：`index.html`，Notion 公開專案仍透過原 API 即時讀取；`assets/public-projects.js` 負責 no-store、8 秒讀取上限與失敗重試。沒有快取／靜態備份清單，載入失敗或空清單不展示舊專案；重新整理後以目前公開勾選為準。
- 靜態案例：`cases/xuanmen-workflow/index.html`，整理首頁原已公開的旗艦工作方法；不是 Notion 專案清單的匯出或逐筆替代。由 HTML 編輯維護與撤回，Notion 取消勾選只控制即時清單，不會自動刪除原首頁案例、工具介紹或文章。新案例另作公開稿審查，不自動複製 Notion 卡片。
- 無 JavaScript：即時清單不執行，顯示 noscript 說明並提供靜態案例、系統成果及筆記入口；不承諾無 JS 可讀完整即時清單。
- 搜尋／分享：各個正式 HTML 路由各有 canonical、Open Graph／Twitter 預覽，共用 `assets/share-card.png`；首頁只標示已公開 Person／WebSite，案例標示 Article。`sitemap.xml` 列出各公開頁的 canonical；新增／撤回靜態頁時一併維護。GitHub Pages 專案子路徑不能代管網域根 robots.txt，因此不在子路徑放無效規則；本案未提交 Search Console，也不承諾收錄或排名。
- 筆記列表：`notes/index.html`；文章各有 `notes/<slug>/index.html`；共用樣式 `notes/styles.css`，沿用森林綠配色。筆記不依賴 JavaScript 或外部資料庫。
- 資料流：整理公開稿 → 編輯文章 HTML（唯一公開原稿）→ 更新列表／首頁入口 → 桌機與手機驗證 → 提交 main → 既有 GitHub Pages 發布。沒有自動匯出內部筆記、Notion 或對話的流程。
- 筆記分類沿用「踩坑紀錄、實作教學、工具心得、概念思考」；列表顯示實際文章與課程入口數，不製造空文章或重複分類頁。文章多了再加搜尋與篩選。
- 客戶／待辦／筆記實作：`notes/customers-tasks-notes/index.html` 是去識別後的公開文章，說明三者分工、雙向關聯與既有提醒的保留界線；首頁、筆記列表與 sitemap 有入口。原私人 Notion 資料和自動化不在本repo，不提供即時存取、工單同步或自動匯出。公開原稿在本HTML維護，修改／撤回時一併維護入口及 sitemap。
- AI Security Scanner 工具閱讀：`notes/ai-security-scanner/index.html` 是本文唯一公開原稿，依來源固定版本的文件與部分原始碼整理，明確區分模擬報告、作者實測示範與本站未執行掃描的界線；不安裝 scanner／skill、不讀私有專案或執行網路掃描。文章圖表是本站原創 HTML/CSS，`article.css` 只作用於這篇。首頁、列表、sitemap及公開清單已加入入口，撤回時同步移除。
- 新文章複用既有文章骨架；更新標題、描述、canonical、日期、正文與目錄。所有站內網址用相對路徑，支援 GitHub Pages 的 `/temple-digital/` 子路徑。
- Muse 文章同頁保留「9 步設定」與踩坑排查，操作順序由 `#setup` 進入，每步有完成判斷；案例自訂指令與平台內建能力分開說明，不另造一份重複教學。
- 公開界線：去除 Token、私人身分／頻道／客戶資料；案例自述、官方規則、編輯建議與實測結果分清楚。公開筆記不是內部 STATUS 或可執行操作規範的替代品。
- 免費課程：`courses/catalog.json`是五堂課的目錄正本，`python3 courses/build.py`產生`courses/index.html`及Notion／OKR／PARA三課的HTML、互動資料和講義。三套新課各以其`course-source.json`為唯一教材正本；Notion45分鐘、OKR40分鐘、PARA35分鐘，均四課，無JS可閱讀。課程集中在首頁「免費課程」入口，筆記列表只保留六篇筆記並指向課程總覽；既有Claude與AI課原網址及正文保留。新增課程共享原Claude課目錄中的固定MIT播放器、樣式、page.js與local-runtime.js，不複製三份vendor；data-course-key為每課獨立的本機儲存鍵，未提供時沿原Claude鍵，page的複製提示依頁面文案設定。重設只清當課，不能清除其他課的進度。正式站只發布公開清單中的HTML／JS／CSS／講義，catalog與各教材source、generator和測試留在repo、不在Cloudflare資產。免費指本站教材，第三方工具／方案另計；Notion練習在學員自己的空白頁完成，OKR／PARA可用紙筆，本站不接任何私人工作空間。方法概念附官方／原作者來源，自製情境與練習不複製外部付費教材。
- OKR 白話圖解：`courses/okr-basics/course-source.json` 仍為唯一教材正文，`article_first` 讓產生器預設展開完整文章，不必進播放器才看得到內容。四課與講義同步包含白話故事與圖片替代文字；三張圖按對應段落配對：桌面文字左／圖片右，手機文字下方立即接圖，不集中到段落末尾。三張本站原創 SVG 圖配合 `guide.css`／`guide.js` 的讀者觸發步驟動畫與人數滑桿，無網路、儲存或追蹤。動畫可暫停、逐步選擇，減少動態時改手動切換；無 JS 仍有完整文字、靜態圖和 12／20 人示例。圖解素材皆在公開清單，不改其他課程或 vendor 播放器。
- Claude 入門課程：`courses/claude-basics/` 以 `course-source.json` 為四課45分鐘教材的唯一編輯正本；執行 `python3 courses/claude-basics/build.py` 同步產生總覽／無JS全文HTML、`course-data.js`、完整講義與虛構TXT練習資料。免費課程總覽與sitemap有入口，不覆蓋原AI基礎課。互動版真正沿用Training-System固定commit中的Scormly MIT播放器三檔，原位元組未改；來源／hash見`upstream.json`，完整公眾授權見`THIRD-PARTY.txt`。`local-runtime.js`只把本課cmi閱讀／練習狀態存至此瀏覽器專用key；封鎖儲存時明示只留本頁，重設只清本課，不清其他網站資料；播放器無障礙偏好沿其原key。這不是會員、可信成績、正式考核或完整SCORM LMS；沒有帳號、後端、模型API、跨裝置同步或代發提示詞。`page.js`提供總覽／課程切換與剪貼簿／手動複製退路。建置／來源／測試檔不在Cloudflare公開清單；實際教材與播放器資產逐檔列入，升級需重新核對來源及互動。撤回需同步移除首頁、列表、sitemap及公開清單。
- AI 基礎課程：`courses/ai-basics/index.html` 為此公開版唯一教材原稿，`ai-basics-handout.md` 為可下載講義；免費課程總覽與sitemap有入口。重點版每步先顯示一句重點、一個操作及完成檢查，範例／觀念按需展開，任務卡與測驗收在可選練習；完整講義仍可下載。六段內容、提示詞與虛構案例另行編寫，僅參考外部公開頁的分段形式，不複製通關碼內容。無服務端、追蹤或資料儲存，進度／任務卡重新整理清除；可離線閱讀，不在頁內呼叫 AI。原附件版保留歷史，不自動雙向同步；後續公開版修改以本 repo 為準。撤回需移除本路由、入口及 sitemap，Notion公開勾選不控制此課程。
- 分享會：`talks/index.html` 集中展示本人已公開的簡報與補充資料，首頁導覽與獨立區塊提供入口；每張卡片連向原簡報網址，不鏡像原稿、不混列入門課程或私人交接紀錄。新增／撤回卡片只改此頁，新增／撤回本路由同時維護首頁與 sitemap；原簡報內容仍在其既有 repo 維護。
- 部署：保留 `main` 根目錄的 GitHub Pages 分支發布；Cloudflare Workers Static Assets 另由同份公開原稿建置，不改原 Pages 設定、不新增 n8n 工作流或資料庫。Cloudflare 使用獨立站名，僅新增公開清單的固定唯讀轉接；版本、網址與驗證以 [STATUS.md](STATUS.md) 為準。


## Cloudflare 公開站（獨立部署）

Cloudflare 正式網域：<https://pangyou.xyz/>；原 <https://weiming-personal-site.temple-cloud-pilot.workers.dev/> 入口保留。原 GitHub Pages 保留，分享會卡片仍連向既有外部簡報，不搬動簡報 repo。正式可用性與版本以 STATUS 最新交接為準。

- `cloudflare/public-files.txt` 是明確公開清單；`build.py` 只複製列出的頁面與素材，產出被 Git 忽略的 `cloudflare/dist/`。原始 HTML 不變，建置時才將站內絕對網址／分享圖／sitemap 轉成 Cloudflare 網址，另生成根目錄 robots.txt。新增文章或素材必須同步更新清單。不要直接部署 repo 根目錄；STATUS、README、workflow、截圖、測試、憑證與部署工具不屬於網站資產。
- `cloudflare/wrangler.jsonc` 指定獨立 Worker `weiming-personal-site`、static assets、正常目錄斜線及 404 行為；以 Custom Domain 綁定 `pangyou.xyz`，由 Cloudflare 管理該站的 DNS 指向與 HTTPS 憑證；保留 workers.dev 入口、郵件與其他服務記錄。不配置資料庫、儲存、定時器或付費產品，原其他 Worker 不變。
- `cloudflare/worker.mjs` 僅在 `/api/public-projects` 轉接原公開 webhook，只有 GET／HEAD，固定上游、不接受查詢參數、不轉送訪客 cookie／Authorization，只輸出公開的 title／summary／category／安全 URL。6 秒逾時、no-store，失敗顯示原重試介面，沒有快取／靜態備份。其他路徑交由明確公開資產處理，私有檔案為 404。
- Cloudflare 建置版前端改讀同源 `/api/public-projects`，原 GitHub Pages 仍直接讀既有公開 API。這是公開清單讀取轉接，不是在 Cloudflare 架設 n8n；不修改原 n8n workflow、CORS、Notion 範圍或公開勾選語意。
- 部署使用 main 已授權的 Cloudflare CLI 身分，認證留在原受限 CLI home，不進 repo、不複製給專案分身。本 repo 不包含 token 或帳戶登入；執行時由操作者的合法 CLI／環境選定帳戶。

### GitHub 自動部署（2026-12-28 已實測）

既有 Worker 已透過 Workers Builds 連接 `andesnice/temple-digital` 的 `main`。日常流程為「修改、測試 → 推送 main → Cloudflare 自動建置、測試與發布 → 核對 pangyou.xyz」；筆電 AI 只需倉庫寫入權限，不必另持 Cloudflare 登入憑證。GitHub Pages 仍獨立保留，Pages 成功不等於 Cloudflare 成功。

- Root directory：`cloudflare`
- Build command：`python3 build.py --site-url https://pangyou.xyz && node --test worker.test.mjs`
- Deploy command：`npx --yes wrangler@4.175.0 deploy --config wrangler.jsonc`
- 先讀取最新 main 並保留本機修改；推送後確認該 commit 的 `Workers Builds: weiming-personal-site` 檢查成功，再核對正式站。建置失敗時先修復該次錯誤，不以舊版或手動部署掩蓋自動流程失敗。
- Git 連線、建置指令與建置憑證由 Cloudflare Workers Builds 管理，不在 Wrangler 設定檔或 repo 中；不必把後台憑證交給筆電 AI。首次驗證提交 `5a325e3` 未改任何檔案，已自然觸發成功發布。

手動建置與驗證（故障排查／已授權備援，使用已安裝的官方 Wrangler；日常不需再手動部署）：

```sh
python3 cloudflare/build.py --site-url https://pangyou.xyz
node --test cloudflare/worker.test.mjs
wrangler deploy --config cloudflare/wrangler.jsonc --dry-run
# 核對帳戶、站名及 public 清單後：
wrangler deploy --config cloudflare/wrangler.jsonc
```

Cloudflare 日常沿上述 Git 自動發布；原 Pages 自動發布保持。每次發布後依改動範圍核對版本、公開檔案、手機／桌機導覽、即時清單及未公開路徑的 404；無內容差異的接線驗證不重跑已驗收的教材互動。回復僅針對此獨立 Worker 的先前部署，不動原 Pages、郵件或其他應用；網域綁定與內容版本分開回復，不以舊版設定移除已授權網域。沒有前一版本時先保留原站，不自動刪資料。

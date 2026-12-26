window.__SCORMLY_COURSE__ = {
  "id": "pangyou-notion-basics-v1",
  "title": "Notion 新手入門",
  "description": "45 分鐘、4 個單元。練習頁面與區塊、建立任務資料庫、切換檢視，最後確認分享權限。",
  "theme": "forest",
  "settings": {
    "completion": "view",
    "scored": false,
    "navigation": "free",
    "playerLanguage": "zh-TW",
    "contentLanguage": "zh-TW",
    "contentWidth": "standard",
    "showProgress": true,
    "blockAnimation": "none",
    "lessonTransition": "none",
    "finishMessage": "你已看過四課。請回到自己的練習頁，確認三筆任務、檢視切換與分享範圍。 閱讀進度不代表實作通過，也不是正式考試或證書。"
  },
  "intro": {
    "enabled": true,
    "layout": "minimal",
    "showOutline": true,
    "eyebrow": "鵬遊 · 免費新手課程"
  },
  "courseWording": {
    "zh-TW": {
      "exitedText": "本次閱讀已結束。",
      "answerSaved": "練習已記錄於本頁。",
      "yourScore": "本題練習：{s}%",
      "passed": "答對了",
      "failed": "再想一下"
    }
  },
  "lessons": [
    {
      "id": "page-block",
      "title": "頁面和區塊，先分清楚",
      "status": "published",
      "blocks": [
        {
          "id": "page-block-point",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "tip",
            "title": "這一課只記一件事",
            "text": "頁面是容器；文字、標題與待辦核取方塊，是放進容器的區塊。"
          }
        },
        {
          "id": "page-block-action-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "現在做"
          }
        },
        {
          "id": "page-block-action",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>在自己的私人區域建立「我的練習工作桌」，先記一則簡單的虛構活動筆記。</p>"
          }
        },
        {
          "id": "page-block-steps",
          "type": "list",
          "settings": {},
          "data": {
            "ordered": true,
            "items": [
              "在側邊欄新增頁面並命名；不同版本的按鈕位置可能不同，先確認你是在自己的私人區域。",
              "輸入 / 開啟區塊選單，加入標題、文字與待辦核取方塊。區塊可用拖曳控制點移動。",
              "把「活動準備」做成子頁面，回到工作桌後再從連結打開它。先能找到，再考慮裝飾。"
            ]
          }
        },
        {
          "id": "page-block-exercise",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<div class=\"prompt-card\"><div class=\"prompt-top\"><strong>動手練習 · 可複製</strong><button type=\"button\" class=\"copy-prompt\">複製練習內容</button></div><pre tabindex=\"0\">頁面名稱：我的練習工作桌\n標題：本週活動\n說明：這是練習，不是真實行程。\n待辦：確認場地\n待辦：準備水杯\n子頁面：活動準備</pre><span class=\"copy-status\" role=\"status\"></span></div>"
          }
        },
        {
          "id": "page-block-example",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<details class=\"course-detail\"><summary>看示意與說明</summary><p>工作桌像桌面，子頁面像抽屜；一段文字和一個勾選項目可以各自移動，不是整頁都只能當一張圖片。</p></details>"
          }
        },
        {
          "id": "page-block-check",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "note",
            "title": "完成檢查",
            "text": "你能打開子頁面再返回，並把一個待辦區塊移到標題下方。"
          }
        },
        {
          "id": "page-block-takeaway",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>先用一個頁面解決一個小需求，不用一開始就買模板或建完整儀表板。</p>"
          }
        },
        {
          "id": "page-block-quiz-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "一題練習 · 可略過"
          }
        },
        {
          "id": "page-block-quiz",
          "type": "quiz",
          "settings": {},
          "data": {
            "showAnswers": true,
            "shuffleOptions": true,
            "passingScore": 100,
            "questions": [
              {
                "id": "page-block-q",
                "type": "single",
                "prompt": "標題、文字與核取方塊，在 Notion 裡屬於什麼？",
                "feedback": "區塊是組成頁面的內容單位。一般待辦區塊不是資料庫的一列，兩者用途不同。",
                "options": [
                  {
                    "id": "page-block-o0",
                    "text": "只能放在資料庫的欄位。",
                    "correct": false
                  },
                  {
                    "id": "page-block-o1",
                    "text": "頁面中的不同內容區塊。",
                    "correct": true
                  },
                  {
                    "id": "page-block-o2",
                    "text": "三個彼此不能放一起的工作空間。",
                    "correct": false
                  }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      "id": "task-database",
      "title": "建立第一張任務資料庫",
      "status": "published",
      "blocks": [
        {
          "id": "task-database-point",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "tip",
            "title": "這一課只記一件事",
            "text": "資料庫管理一組結構相同的項目；每個項目本身也能打開成頁面。"
          }
        },
        {
          "id": "task-database-action-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "現在做"
          }
        },
        {
          "id": "task-database-action",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>另建「練習任務」資料庫，只放三筆虛構活動準備事項。</p>"
          }
        },
        {
          "id": "task-database-steps",
          "type": "list",
          "settings": {},
          "data": {
            "ordered": true,
            "items": [
              "在練習工作桌輸入 /database，選擇建立新資料庫；不要只插入一般簡易表格。介面翻譯可能不同。",
              "保留標題欄，新增「進度」狀態屬性與「預定日期」日期屬性；進度用未開始、進行中、完成或你介面對應的選項。",
              "輸入下面三筆任務。日期先依自己的練習日填寫；打開其中一筆，在頁面內寫上檢查方式。"
            ]
          }
        },
        {
          "id": "task-database-exercise",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<div class=\"prompt-card\"><div class=\"prompt-top\"><strong>動手練習 · 可複製</strong><button type=\"button\" class=\"copy-prompt\">複製練習內容</button></div><pre tabindex=\"0\">資料庫：練習任務\n標題｜進度｜預定日期\n確認場地｜未開始｜自行選一天\n準備水杯｜進行中｜自行選一天\n草擬通知｜完成｜自行選一天\n\n任務頁正文：完成時要檢查什麼？</pre><span class=\"copy-status\" role=\"status\"></span></div>"
          }
        },
        {
          "id": "task-database-example",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<details class=\"course-detail\"><summary>看示意與說明</summary><p>「確認場地」是一筆任務，點開後還能寫說明；「進度」則是每筆任務共享的屬性。一般表格的格子不會因此自動變成任務頁。</p></details>"
          }
        },
        {
          "id": "task-database-check",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "note",
            "title": "完成檢查",
            "text": "資料庫有三筆項目，每筆都有進度與日期，而且至少一筆能打開看見正文。"
          }
        },
        {
          "id": "task-database-takeaway",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>先用三個欄位就夠。不要為了模板看起來完整，先塞滿不會使用的欄位。</p>"
          }
        },
        {
          "id": "task-database-quiz-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "一題練習 · 可略過"
          }
        },
        {
          "id": "task-database-quiz",
          "type": "quiz",
          "settings": {},
          "data": {
            "showAnswers": true,
            "shuffleOptions": true,
            "passingScore": 100,
            "questions": [
              {
                "id": "task-database-q",
                "type": "single",
                "prompt": "你需要每件任務都有日期、進度與獨立說明，優先用什麼？",
                "feedback": "資料庫適合一組共享屬性的項目；任務頁的正文則能放不適合擠在欄位裡的詳細內容。",
                "options": [
                  {
                    "id": "task-database-o0",
                    "text": "一段用空格對齊的文字。",
                    "correct": false
                  },
                  {
                    "id": "task-database-o1",
                    "text": "只用標題顏色區分。",
                    "correct": false
                  },
                  {
                    "id": "task-database-o2",
                    "text": "任務資料庫，每項任務是一筆頁面。",
                    "correct": true
                  }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      "id": "views",
      "title": "同一份資料，不同看法",
      "status": "published",
      "blocks": [
        {
          "id": "views-point",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "tip",
            "title": "這一課只記一件事",
            "text": "檢視是看資料的方式，不是再複製一份資料；篩選也不是權限隔離。"
          }
        },
        {
          "id": "views-action-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "現在做"
          }
        },
        {
          "id": "views-action",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>替剛剛那張資料庫建立「未完成」表格與依進度分組的看板。</p>"
          }
        },
        {
          "id": "views-steps",
          "type": "list",
          "settings": {},
          "data": {
            "ordered": true,
            "items": [
              "在同一資料庫新增表格檢視，命名「未完成」，設定進度不是完成；保留原本可看全部的檢視。",
              "新增看板檢視，依「進度」分組；確認三筆任務仍然是同一組資料，不要另外建立第二張庫。",
              "把「準備水杯」改成完成，再切回未完成檢視；它應離開篩選結果，但在全部檢視仍找得到。"
            ]
          }
        },
        {
          "id": "views-exercise",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<div class=\"prompt-card\"><div class=\"prompt-top\"><strong>動手練習 · 可複製</strong><button type=\"button\" class=\"copy-prompt\">複製練習內容</button></div><pre tabindex=\"0\">練習紀錄\n全部檢視：3 筆\n未完成檢視：原本 2 筆\n將「準備水杯」改為完成後：未完成剩 1 筆\n全部檢視仍是：3 筆</pre><span class=\"copy-status\" role=\"status\"></span></div>"
          }
        },
        {
          "id": "views-example",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<details class=\"course-detail\"><summary>看示意與說明</summary><p>看不到水杯任務，不代表它被刪了；是目前篩選把完成項目排除。若數量不符，先查篩選與任務進度，不要急著補建一筆。</p></details>"
          }
        },
        {
          "id": "views-check",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "note",
            "title": "完成檢查",
            "text": "你切換表格與看板時不會出現重複任務；能說明水杯任務為何在一個檢視消失。"
          }
        },
        {
          "id": "views-takeaway",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>同一資料可以有不同工作畫面；不能把「只顯示自己的項目」當成別人一定讀不到的保證。</p>"
          }
        },
        {
          "id": "views-quiz-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "一題練習 · 可略過"
          }
        },
        {
          "id": "views-quiz",
          "type": "quiz",
          "settings": {},
          "data": {
            "showAnswers": true,
            "shuffleOptions": true,
            "passingScore": 100,
            "questions": [
              {
                "id": "views-q",
                "type": "single",
                "prompt": "未完成檢視看不到一筆已完成任務，代表什麼？",
                "feedback": "篩選控制顯示結果，不等同刪除資料或設定存取權。",
                "options": [
                  {
                    "id": "views-o0",
                    "text": "它可能只是被篩選隱藏，回全部檢視核對。",
                    "correct": true
                  },
                  {
                    "id": "views-o1",
                    "text": "Notion 一定已自動刪除它。",
                    "correct": false
                  },
                  {
                    "id": "views-o2",
                    "text": "其他人一定也無權看到它。",
                    "correct": false
                  }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      "id": "share-safely",
      "title": "整理入口，分享前停一下",
      "status": "published",
      "blocks": [
        {
          "id": "share-safely-point",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "tip",
            "title": "這一課只記一件事",
            "text": "整理好的頁面，要先確認可見對象與權限，再決定是否分享。"
          }
        },
        {
          "id": "share-safely-action-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "現在做"
          }
        },
        {
          "id": "share-safely-action",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>把練習資料庫入口放回工作桌，打開分享面板檢查；本課不需要實際邀請任何人或公開發布。</p>"
          }
        },
        {
          "id": "share-safely-steps",
          "type": "list",
          "settings": {},
          "data": {
            "ordered": true,
            "items": [
              "在工作桌放練習資料庫連結，確認自己能從入口找到三筆任務。",
              "打開右上方分享，查看目前誰可存取、一般存取範圍及是否發布；若放在共用父頁或團隊空間，也要核對繼承權限。",
              "只用虛構資料做檢查。將來真要分享時，先按需求選擇對象與檢視／編輯權限，再用獲授權的測試帳號確認；不要為本課把私人庫發布到網路。"
            ]
          }
        },
        {
          "id": "share-safely-exercise",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<div class=\"prompt-card\"><div class=\"prompt-top\"><strong>動手練習 · 可複製</strong><button type=\"button\" class=\"copy-prompt\">複製練習內容</button></div><pre tabindex=\"0\">分享前檢查\n□ 頁面沒有帳密、真實客戶或公司機密\n□ 知道目前可存取的人與父頁分享範圍\n□ 沒把篩選誤認為資料隔離\n□ 確認是否需要公開發布\n□ 真正分享後，另驗接收者看得到的範圍</pre><span class=\"copy-status\" role=\"status\"></span></div>"
          }
        },
        {
          "id": "share-safely-example",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<details class=\"course-detail\"><summary>看示意與說明</summary><p>練習頁現在只有你能看，並不代表把它搬到公開父頁後仍一樣。複製連結、邀請特定人與發布網站，是不同動作。</p></details>"
          }
        },
        {
          "id": "share-safely-check",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "note",
            "title": "完成檢查",
            "text": "你能指出分享面板的實際存取範圍，並從工作桌開啟資料庫；不必為通關公開任何內容。"
          }
        },
        {
          "id": "share-safely-takeaway",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>這一課做到「知道如何檢查」。真正的他人登入與權限測試，需要在實際分享情境另行驗證。</p>"
          }
        },
        {
          "id": "share-safely-quiz-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "一題練習 · 可略過"
          }
        },
        {
          "id": "share-safely-quiz",
          "type": "quiz",
          "settings": {},
          "data": {
            "showAnswers": true,
            "shuffleOptions": true,
            "passingScore": 100,
            "questions": [
              {
                "id": "share-safely-q",
                "type": "single",
                "prompt": "同事只需要看一份練習頁，你應先做哪件事？",
                "feedback": "先決定分享範圍，再選最合適的權限；篩選不是授權機制。",
                "options": [
                  {
                    "id": "share-safely-o0",
                    "text": "直接公開整個工作空間。",
                    "correct": false
                  },
                  {
                    "id": "share-safely-o1",
                    "text": "先確認頁面內容、父頁權限與對方需要的存取層級。",
                    "correct": true
                  },
                  {
                    "id": "share-safely-o2",
                    "text": "把資料庫篩選成他的名字，就不用檢查權限。",
                    "correct": false
                  }
                ]
              }
            ]
          }
        }
      ]
    }
  ]
};

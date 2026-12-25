window.__SCORMLY_COURSE__ = {
  "id": "pangyou-claude-basics-v1",
  "title": "Claude AI 新手入門",
  "description": "45 分鐘、4 個單元。從第一段對話開始，練習說清楚需求、帶資料查證，再把草稿修改成能交付的成果。",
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
    "finishMessage": "你已看過四個單元。帶走一份自己核對過的成果：交代 → 產出 → 核對 → 修正 → 保存。閱讀進度不代表正式考核或 Claude 實作已完成。"
  },
  "intro": {
    "enabled": true,
    "layout": "minimal",
    "showOutline": true,
    "eyebrow": "鵬遊 · 免費自學課"
  },
  "courseWording": {
    "zh-TW": {
      "exitedText": "本次閱讀已結束。進度保存狀態請看頁面上方。",
      "answerSaved": "練習已記錄於本頁。",
      "yourScore": "本題練習：{s}%",
      "passed": "答對了",
      "failed": "再想一下"
    }
  },
  "lessons": [
    {
      "id": "first-chat",
      "title": "開始你的第一段對話",
      "status": "published",
      "blocks": [
        {
          "id": "first-chat-point",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "tip",
            "title": "這一課只記一件事",
            "text": "把 Claude 當協作夥伴：交代一件小事，先看它怎麼回答。"
          }
        },
        {
          "id": "first-chat-action-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "現在做"
          }
        },
        {
          "id": "first-chat-action",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>用自己的帳號開啟 claude.ai，新開一段對話，貼上下面的虛構通知。</p>"
          }
        },
        {
          "id": "first-chat-steps",
          "type": "list",
          "settings": {},
          "data": {
            "ordered": true,
            "items": [
              "開啟 Claude 網站並依畫面註冊或登入。這堂課不用 API key，也不用安裝 Claude Code。",
              "找到輸入訊息的地方，貼上範例，送出後看它是否真的遵守你的要求。",
              "介面與可用功能會隨帳號、方案及版本改變。遇到額度限制就先閱讀範例，之後再接著做。"
            ]
          }
        },
        {
          "id": "first-chat-prompt",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<div class=\"prompt-card\"><div class=\"prompt-top\"><strong>貼到 Claude 試試看</strong><button type=\"button\" class=\"copy-prompt\">複製提示詞</button></div><pre tabindex=\"0\">請用繁體中文，把下面的虛構通知整理成 3 個重點，每點不超過 25 字。只能整理原文，不要補上原文沒有的資訊。\n\n通知：本週六上午 10 點舉辦社區讀書會，地點在活動中心二樓。參加者請自備水杯，並提前 10 分鐘到場。活動不提供餐點。</pre><span class=\"copy-status\" role=\"status\"></span></div>"
          }
        },
        {
          "id": "first-chat-example",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<details class=\"course-detail\"><summary>看示意與檢查方式</summary><p>可能的整理方式：① 週六上午 10 點，活動中心二樓。② 自備水杯，提前 10 分鐘到場。③ 現場不提供餐點。這是示意，不要求 Claude 逐字相同。</p></details>"
          }
        },
        {
          "id": "first-chat-check",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "note",
            "title": "完成檢查",
            "text": "你看得到 3 個重點；時間、地點與提醒沒有被改寫成別的事實。"
          }
        },
        {
          "id": "first-chat-takeaway",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>Claude 產生的是待你檢查的回答，不是自動成立的事實。先從短任務開始，比一次交代十件事容易看出問題。</p>"
          }
        },
        {
          "id": "first-chat-quiz-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "一題練習 · 可略過"
          }
        },
        {
          "id": "first-chat-quiz",
          "type": "quiz",
          "settings": {},
          "data": {
            "showAnswers": true,
            "shuffleOptions": true,
            "passingScore": 100,
            "questions": [
              {
                "id": "first-chat-q",
                "type": "single",
                "prompt": "Claude 整理完通知後，你的下一步是什麼？",
                "feedback": "排版漂亮不等於內容正確。原文沒提供的主辦人或電話，不應由 AI 補成事實。",
                "options": [
                  {
                    "id": "first-chat-o0",
                    "text": "直接轉傳，因為它的文字比原文整齊。",
                    "correct": false
                  },
                  {
                    "id": "first-chat-o1",
                    "text": "對照原文核對時間、地點及提醒，再決定使用。",
                    "correct": true
                  },
                  {
                    "id": "first-chat-o2",
                    "text": "要求它補出主辦人與電話，讓通知更完整。",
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
      "id": "clear-request",
      "title": "把需求說清楚",
      "status": "published",
      "blocks": [
        {
          "id": "clear-request-point",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "tip",
            "title": "這一課只記一件事",
            "text": "好提示詞不是咒語，而是讓對方知道：要做什麼、用什麼資料、交成什麼樣子。"
          }
        },
        {
          "id": "clear-request-action-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "現在做"
          }
        },
        {
          "id": "clear-request-action",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>先試一次「幫我寫通知」，再改用下面的完整交代，比較哪個版本更能直接使用。</p>"
          }
        },
        {
          "id": "clear-request-steps",
          "type": "list",
          "settings": {},
          "data": {
            "ordered": true,
            "items": [
              "任務：你要的是活動通知，不是企劃書或招生廣告。",
              "資料：提供確定的時間、地點、對象與準備事項。",
              "界線與格式：指定繁中、長度、語氣，以及不准自行補充的資訊。"
            ]
          }
        },
        {
          "id": "clear-request-prompt",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<div class=\"prompt-card\"><div class=\"prompt-top\"><strong>貼到 Claude 試試看</strong><button type=\"button\" class=\"copy-prompt\">複製提示詞</button></div><pre tabindex=\"0\">請幫我寫一則社區讀書會通知。\n對象：第一次參加的居民。\n已知資料：本週六上午 10 點、活動中心二樓、自備水杯、提前 10 分鐘到場、不提供餐點。\n要求：繁體中文、親切但不誇張，約 100 字。\n格式：一行標題、兩句說明、3 個條列提醒。\n限制：不要加入報名費、聯絡電話或保證效果；缺少的資訊請列在文末「待確認」，不要猜。</pre><span class=\"copy-status\" role=\"status\"></span></div>"
          }
        },
        {
          "id": "clear-request-example",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<details class=\"course-detail\"><summary>看示意與檢查方式</summary><p>檢查時不要只問「好不好看」。逐項看：標題有沒有、提醒是不是 3 點、有沒有擅自加費用或電話。約 100 字是方向，若長度很重要，請自己核算並要求修短。</p></details>"
          }
        },
        {
          "id": "clear-request-check",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "note",
            "title": "完成檢查",
            "text": "你能指出新版比舊版多了哪些必要資訊，並挑出至少一項可核對的交付條件。"
          }
        },
        {
          "id": "clear-request-takeaway",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>不一定每次都要套長模板。簡單任務一句就夠；當回答偏離時，補上最缺的資料或限制。</p>"
          }
        },
        {
          "id": "clear-request-quiz-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "一題練習 · 可略過"
          }
        },
        {
          "id": "clear-request-quiz",
          "type": "quiz",
          "settings": {},
          "data": {
            "showAnswers": true,
            "shuffleOptions": true,
            "passingScore": 100,
            "questions": [
              {
                "id": "clear-request-q",
                "type": "single",
                "prompt": "你要請 Claude 寫客戶回覆，哪種交代最容易核對成果？",
                "feedback": "明確的資料、字數與不承諾未確認交期，才是可核對的條件。角色稱號不能取代必要資訊。",
                "options": [
                  {
                    "id": "clear-request-o0",
                    "text": "寫專業一點，其他你看著辦。",
                    "correct": false
                  },
                  {
                    "id": "clear-request-o1",
                    "text": "請扮演全球最厲害的客服大師。",
                    "correct": false
                  },
                  {
                    "id": "clear-request-o2",
                    "text": "依據這三點事實寫 80 字內回覆；沒有確認的交期不要承諾。",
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
      "id": "use-evidence",
      "title": "帶資料，也要查證",
      "status": "published",
      "blocks": [
        {
          "id": "use-evidence-point",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "tip",
            "title": "這一課只記一件事",
            "text": "讓 Claude 根據你提供的資料整理；重要數字與對外承諾，由你回到原始資料確認。"
          }
        },
        {
          "id": "use-evidence-action-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "現在做"
          }
        },
        {
          "id": "use-evidence-action",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>下載「虛構活動紀錄」，用附件加入對話；若介面沒有附件功能，直接貼上檔案文字也能練習。</p>"
          }
        },
        {
          "id": "use-evidence-file",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p><a href=\"fictional-activity.txt\" download>下載虛構活動紀錄（TXT） ↓</a></p>"
          }
        },
        {
          "id": "use-evidence-steps",
          "type": "list",
          "settings": {},
          "data": {
            "ordered": true,
            "items": [
              "附件通常可從輸入框旁的「＋」加入；按鈕文字可能隨版本不同。只用本課虛構資料，不上傳帳密、客戶個資或未獲授權的文件。",
              "指定「只根據這份資料」，請它把事實、計算與不知道的部分分開。大文件可先問它辨識到哪些段落，再縮小問題。",
              "數字回到原始表格或計算機核算。若要查網路，先確認它真的有使用搜尋並提供來源；不要把流暢回答當成查過。"
            ]
          }
        },
        {
          "id": "use-evidence-prompt",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<div class=\"prompt-card\"><div class=\"prompt-top\"><strong>貼到 Claude 試試看</strong><button type=\"button\" class=\"copy-prompt\">複製提示詞</button></div><pre tabindex=\"0\">請只依據下面的虛構活動紀錄整理，不要自行補資料。\n\n【紀錄】\n報名 24 人，已完成課程 18 人，學習中 4 人，未出席 2 人。\n滿意度：尚未調查。\n下次活動時間：尚未決定。\n\n請輸出：\n1. 三個已知事實。\n2. 完成比例的算式與結果。\n3. 兩個不能從這份資料得出的結論。\n若資訊不足，請直接寫「資料未提供」。</pre><span class=\"copy-status\" role=\"status\"></span></div>"
          }
        },
        {
          "id": "use-evidence-example",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<details class=\"course-detail\"><summary>看示意與檢查方式</summary><p>可核對的結果：18 ÷ 24 = 75%。不能據此說滿意度 98%，也不能自行宣布下次活動日期。若回答寫成完成率 90%，要指出錯誤並用計算機重算。</p></details>"
          }
        },
        {
          "id": "use-evidence-check",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "note",
            "title": "完成檢查",
            "text": "你自己算出完成比例 75%，並確認回答沒有捏造滿意度或下次日期。"
          }
        },
        {
          "id": "use-evidence-takeaway",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>「請查證」是提醒，不是查證本身。真正的核對，是拿原始紀錄、官方頁面或計算結果與回答逐項比對。</p>"
          }
        },
        {
          "id": "use-evidence-quiz-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "一題練習 · 可略過"
          }
        },
        {
          "id": "use-evidence-quiz",
          "type": "quiz",
          "settings": {},
          "data": {
            "showAnswers": true,
            "shuffleOptions": true,
            "passingScore": 100,
            "questions": [
              {
                "id": "use-evidence-q",
                "type": "single",
                "prompt": "原始紀錄沒有滿意度，但 Claude 寫「學員滿意度達 98%」。你該怎麼做？",
                "feedback": "把數字換成模糊形容詞，仍然沒有依據。正確做法是保留「尚未調查」的界線。",
                "options": [
                  {
                    "id": "use-evidence-o0",
                    "text": "保留，這樣比較能吸引人。",
                    "correct": false
                  },
                  {
                    "id": "use-evidence-o1",
                    "text": "改成滿意度很高，就不用數字了。",
                    "correct": false
                  },
                  {
                    "id": "use-evidence-o2",
                    "text": "刪除這個無根據的結論，標明尚未調查。",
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
      "id": "revise-deliver",
      "title": "修改到能交付",
      "status": "published",
      "blocks": [
        {
          "id": "revise-deliver-point",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "tip",
            "title": "這一課只記一件事",
            "text": "第一版不是終稿。指出哪裡不合適、什麼必須保留，再請它只改需要改的地方。"
          }
        },
        {
          "id": "revise-deliver-action-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "現在做"
          }
        },
        {
          "id": "revise-deliver-action",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>回到你的通知草稿，先要求改短，再逐項核對。最後留下可用版本與待確認事項。</p>"
          }
        },
        {
          "id": "revise-deliver-steps",
          "type": "list",
          "settings": {},
          "data": {
            "ordered": true,
            "items": [
              "具體指出差異，例如「太長」「對新手太難」，並說明哪些事實不能改。",
              "一次先調整一個主要方向，方便比較；若需求本來就相關，也可以一起交代，不必死守次數。",
              "換成不同工作時，新開對話並帶上必要摘要。保存最終成果到你平常使用的筆記或文件，不要只靠很長的舊對話找答案。"
            ]
          }
        },
        {
          "id": "revise-deliver-prompt",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<div class=\"prompt-card\"><div class=\"prompt-top\"><strong>貼到 Claude 試試看</strong><button type=\"button\" class=\"copy-prompt\">複製提示詞</button></div><pre tabindex=\"0\">請修改剛才的活動通知：\n主要調整：縮短為 80 字內，讓第一次參加的人一眼看懂。\n必須保留：原本的時間、地點、自備水杯、提前到場與不提供餐點。\n不要做：新增優惠、電話、報名費或未確認的資訊。\n先給可直接使用的新版，再用 2 點簡短說明修改了什麼。</pre><span class=\"copy-status\" role=\"status\"></span></div>"
          }
        },
        {
          "id": "revise-deliver-example",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<details class=\"course-detail\"><summary>看示意與檢查方式</summary><p>交付前問自己：資訊齊不齊？數字對不對？有沒有自行承諾？對象看得懂嗎？如果還有未定日期，清楚列「待確認」，不要為了看起來完整而補上。</p></details>"
          }
        },
        {
          "id": "revise-deliver-check",
          "type": "note",
          "settings": {},
          "data": {
            "variant": "note",
            "title": "完成檢查",
            "text": "你有一份核對過的通知，以及清楚的待確認事項；能說出自己改了什麼，而不是只說 AI 說可以。"
          }
        },
        {
          "id": "revise-deliver-takeaway",
          "type": "paragraph",
          "settings": {},
          "data": {
            "html": "<p>帶走一個可重用的循環：交代 → 產出 → 核對 → 修正 → 保存。這比背一串很長的神奇提示詞更重要。</p>"
          }
        },
        {
          "id": "revise-deliver-quiz-title",
          "type": "heading",
          "settings": {},
          "data": {
            "level": 2,
            "text": "一題練習 · 可略過"
          }
        },
        {
          "id": "revise-deliver-quiz",
          "type": "quiz",
          "settings": {},
          "data": {
            "showAnswers": true,
            "shuffleOptions": true,
            "passingScore": 100,
            "questions": [
              {
                "id": "revise-deliver-q",
                "type": "single",
                "prompt": "第一版內容太長，但時間與地點都正確。哪個修正要求最合適？",
                "feedback": "指出要改的長度與要保留的事實，才能減少修改時把正確資訊一起改掉的風險。",
                "options": [
                  {
                    "id": "revise-deliver-o0",
                    "text": "縮成 80 字內，保留原時間地點與全部提醒，不要新增資訊。",
                    "correct": true
                  },
                  {
                    "id": "revise-deliver-o1",
                    "text": "全部重來，寫一個最吸睛的活動。",
                    "correct": false
                  },
                  {
                    "id": "revise-deliver-o2",
                    "text": "自己看著辦，讓它更完美。",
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

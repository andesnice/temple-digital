"""Generate the public course from course-source.json; no external packages or network."""
import html
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
SOURCE = json.loads((HERE / 'course-source.json').read_text())
esc = html.escape


def block(kind, data, key):
    return {'id': key, 'type': kind, 'settings': {}, 'data': data}


def paragraph(text, key):
    return block('paragraph', {'html': '<p>' + esc(text) + '</p>'}, key)


def prompt_markup(lesson):
    return ('<div class="prompt-card"><div class="prompt-top"><strong>貼到 Claude 試試看</strong>'
            '<button type="button" class="copy-prompt">複製提示詞</button></div>'
            '<pre tabindex="0">' + esc(lesson['prompt']) + '</pre><span class="copy-status" role="status"></span></div>')


lessons = []
transcript = []
handout = [f"# {SOURCE['title']}", SOURCE['description'],
           '鵬遊自製教材，非 Anthropic 官方課程。實作請另開自己的 Claude 帳號。所有案例皆為虛構。',
           '互動版： https://pangyou.xyz/courses/claude-basics/']
for n, lesson in enumerate(SOURCE['lessons'], 1):
    key = lesson['id']
    p = lesson['practice']
    content = [
        block('note', {'variant': 'tip', 'title': '這一課只記一件事', 'text': lesson['point']}, key + '-point'),
        block('heading', {'level': 2, 'text': '現在做'}, key + '-action-title'),
        paragraph(lesson['action'], key + '-action'),
        block('list', {'ordered': True, 'items': lesson['steps']}, key + '-steps'),
        block('paragraph', {'html': prompt_markup(lesson)}, key + '-prompt'),
        block('paragraph', {'html': '<details class="course-detail"><summary>看示意與檢查方式</summary><p>' + esc(lesson['example']) + '</p></details>'}, key + '-example'),
        block('note', {'variant': 'note', 'title': '完成檢查', 'text': lesson['check']}, key + '-check'),
        paragraph(lesson['takeaway'], key + '-takeaway'),
        block('heading', {'level': 2, 'text': '一題練習 · 可略過'}, key + '-quiz-title'),
        block('quiz', {'showAnswers': True, 'shuffleOptions': True, 'passingScore': 100,
                      'questions': [{'id': key + '-q', 'type': 'single', 'prompt': p['prompt'], 'feedback': p['feedback'],
                                     'options': [{'id': key + '-o' + str(i), 'text': text, 'correct': i == p['answer']}
                                                 for i, text in enumerate(p['options'])]}]}, key + '-quiz')
    ]
    if n == 3:
        content.insert(3, block('paragraph', {'html': '<p><a href="fictional-activity.txt" download>下載虛構活動紀錄（TXT） ↓</a></p>'}, key + '-file'))
    lessons.append({'id': key, 'title': lesson['title'], 'status': 'published', 'blocks': content})
    transcript.append(f'<article id="reading-{n}"><h3>{n:02d} · {esc(lesson["title"])}</h3><p><strong>{esc(lesson["point"])}</strong></p><p>{esc(lesson["action"])}</p><ol>'
                      + ''.join('<li>' + esc(v) + '</li>' for v in lesson['steps']) + '</ol>' + prompt_markup(lesson)
                      + f'<p>{esc(lesson["example"])}</p><p class="check"><strong>完成檢查：</strong>{esc(lesson["check"])}</p><p>{esc(lesson["takeaway"])}</p>'
                      + '<details><summary>自我檢查：' + esc(p['prompt']) + '</summary><p>' + esc(p['options'][p['answer']]) + '</p><p>' + esc(p['feedback']) + '</p></details></article>')
    handout += [f'\n## {n}. {lesson["title"]}（{lesson["minutes"]} 分鐘）', lesson['point'], '操作：' + lesson['action'],
                *[f'{i}. {v}' for i, v in enumerate(lesson['steps'], 1)], '\n### 提示詞\n```text\n' + lesson['prompt'] + '\n```',
                '示意：' + lesson['example'], '完成檢查：' + lesson['check'], lesson['takeaway'],
                '自我檢查：' + p['prompt'], '參考答案：' + p['options'][p['answer']], p['feedback']]

assert len(lessons) == 4 and sum(l['minutes'] for l in SOURCE['lessons']) == 45
course = {'id': SOURCE['id'], 'title': SOURCE['title'], 'description': SOURCE['description'], 'theme': 'forest',
          'settings': {'completion': 'view', 'scored': False, 'navigation': 'free', 'playerLanguage': 'zh-TW',
                       'contentLanguage': 'zh-TW', 'contentWidth': 'standard', 'showProgress': True,
                       'blockAnimation': 'none', 'lessonTransition': 'none',
                       'finishMessage': '你已看過四個單元。帶走一份自己核對過的成果：交代 → 產出 → 核對 → 修正 → 保存。閱讀進度不代表正式考核或 Claude 實作已完成。'},
          'intro': {'enabled': True, 'layout': 'minimal', 'showOutline': True, 'eyebrow': '鵬遊 · 免費自學課'},
          'courseWording': {'zh-TW': {'exitedText': '本次閱讀已結束。進度保存狀態請看頁面上方。',
                                     'answerSaved': '練習已記錄於本頁。', 'yourScore': '本題練習：{s}%',
                                     'passed': '答對了', 'failed': '再想一下'}},
          'lessons': lessons}
(HERE / 'course-data.js').write_text('window.__SCORMLY_COURSE__ = ' + json.dumps(course, ensure_ascii=False, indent=2) + ';\n')
(HERE / 'claude-basics-handout.md').write_text('\n\n'.join(handout) + '\n\n## 官方參考\n' + '\n'.join('- [' + s['title'] + '](' + s['url'] + ')' for s in SOURCE['sources']) + '\n')
(HERE / 'fictional-activity.txt').write_text('虛構活動紀錄（僅供本課練習，非真實人員或活動）\n\n報名：24 人\n已完成課程：18 人\n學習中：4 人\n未出席：2 人\n滿意度：尚未調查\n下次活動時間：尚未決定\n')

cards = ''.join(f'<li><span class="number">{n:02d}</span><div><h3>{esc(l["title"])}</h3><p>{esc(l["point"])}</p></div><span class="duration">{l["minutes"]} 分</span></li>' for n, l in enumerate(SOURCE['lessons'], 1))
sources = ''.join(f'<li><a href="{esc(s["url"], quote=True)}" target="_blank" rel="noopener noreferrer">{esc(s["title"])}</a></li>' for s in SOURCE['sources'])
schema = json.dumps({'@context': 'https://schema.org', '@type': 'Course', 'name': SOURCE['title'], 'description': SOURCE['description'],
                     'url': 'https://andesnice.github.io/temple-digital/courses/claude-basics/', 'inLanguage': 'zh-Hant',
                     'provider': {'@type': 'Person', 'name': '韋銘'}, 'timeRequired': 'PT45M', 'isAccessibleForFree': True}, ensure_ascii=False)
page = '''<!doctype html>
<html lang="zh-Hant"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Claude AI 新手入門｜45 分鐘實作課 · 鵬遊</title>
<meta name="description" content="45 分鐘、4 個單元：開始對話、說清需求、帶資料查證、修改交付。含可複製提示詞、互動練習及完整講義。">
<link rel="canonical" href="https://andesnice.github.io/temple-digital/courses/claude-basics/">
<meta property="og:type" content="website"><meta property="og:title" content="Claude AI 新手入門｜鵬遊">
<meta property="og:description" content="不背指令，先完成一件小事。45 分鐘、4 個單元，從對話練到能交付。">
<meta property="og:url" content="https://andesnice.github.io/temple-digital/courses/claude-basics/">
<meta property="og:image" content="https://andesnice.github.io/temple-digital/assets/share-card.png">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Claude AI 新手入門｜鵬遊">
<meta name="twitter:description" content="四個單元，練習把 Claude 回答變成自己核對過的成果。">
<meta name="twitter:image" content="https://andesnice.github.io/temple-digital/assets/share-card.png">
<script type="application/ld+json">SCHEMA</script>
<link rel="stylesheet" href="player/player.css"><link rel="stylesheet" href="course.css">
<script defer src="course-data.js"></script><script defer src="local-runtime.js"></script>
<script defer src="player/scorm.js"></script><script defer src="player/player.js"></script><script defer src="page.js"></script>
</head><body>
<header class="site-bar"><a class="wordmark" href="../../">鵬遊<span>／學習小站</span></a><nav aria-label="網站導覽"><a href="../">免費課程</a><a href="../../notes/">實作筆記</a><a href="../../talks/">分享會</a><button type="button" id="overview-button" hidden>課程總覽</button></nav></header>
<div id="storage-warning" class="storage-warning" role="status" hidden>這個瀏覽器目前不能保存進度；仍可閱讀與練習，但重新整理後可能需要重來。</div>
<main id="overview">
<section class="course-hero"><div><p class="eyebrow">CLAUDE / FIRST STEPS</p><h1>Claude AI<br><em>新手入門</em></h1><p class="subtitle">不背指令，先完成一件小事。</p><p class="hero-description">從第一段對話，練到一份能交付的成果。<br>每課只有一個重點、一個操作、一個完成檢查。</p><div class="facts"><span>45 分鐘</span><span>4 個單元</span><span>免費自學</span></div><a class="primary start-learning" href="#transcript">開始第一課 <span aria-hidden="true">↗</span></a><p class="start-note">不用在本站註冊。實作時，另開自己的 Claude 帳號。</p></div><aside class="outcome"><span class="mini-label">課後帶走</span><h2>不只得到回答，<br>更知道怎麼判斷。</h2><ol><li><span>01</span> 一份清楚的任務交代</li><li><span>02</span> 一份核對過的通知</li><li><span>03</span> 一套能重用的協作方法</li></ol><div class="process"><b>交代</b><span>→</span><b>核對</b><span>→</span><b>修正</b></div></aside></section>
<section class="course-map" aria-labelledby="map-title"><div class="section-heading"><p class="eyebrow">YOUR LEARNING PATH</p><h2 id="map-title">四步，做完一件小事。</h2><p>先跟著虛構案例做，再換成自己的任務。</p></div><ol class="lesson-list">CARDS</ol><div class="resource-links"><a href="https://claude.ai/" target="_blank" rel="noopener noreferrer">開啟 Claude ↗</a><a href="fictional-activity.txt" download>下載練習資料 ↓</a><a href="claude-basics-handout.md" download>下載完整講義 ↓</a></div></section>
<section class="reading"><details id="transcript"><summary>想先看內容？展開完整文字版</summary><p>按「開始第一課」使用互動版；不開 JavaScript 也能閱讀下方四課。</p>TRANSCRIPT</details></section>
<section class="course-info"><details><summary>進度怎麼保存？</summary><p>閱讀位置與練習回饋只存於目前瀏覽器，不上傳、不跨裝置同步。瀏覽器清除網站資料或私密視窗結束後，進度可能消失。播放器也會記住這個瀏覽器的無障礙偏好。</p><p>看過單元不等於完成實作；練習答案是公開的，沒有正式考試、證書或會員成績。</p><button type="button" id="reset-progress" hidden>清除此課的閱讀進度</button></details><details><summary>教材來源與開源授權</summary><p>本課為鵬遊自行編寫的入門教材，非 Anthropic 官方課程；案例皆為虛構。Claude 的介面、額度與功能依當時帳號而異。內容核對日期：2026-12-25。</p><ul>SOURCES</ul><p>互動版實際沿用 <a href="https://github.com/teddashh/Training-System" target="_blank" rel="noopener noreferrer">Training-System</a> 所整合的 Scormly 教材播放器；沒有部署它的會員、資料庫或正式考試後台。</p><p><a href="THIRD-PARTY.txt">開源來源、版本與完整授權</a></p></details></section>
<noscript><p class="no-script">目前 JavaScript 未啟用：請展開完整文字版，或下載講義學習。</p></noscript>
</main>
<section id="classroom" hidden aria-label="互動學習區"><p class="learning-note">先在這裡閱讀，再另開 Claude 實作。練習不計正式成績；本站不會代你送出提示詞。</p><div id="app"></div></section>
<footer class="site-footer"><a href="../../">← 回個人網站</a><span>鵬遊 · 把工具用成自己的方法。</span><a href="THIRD-PARTY.txt">開源授權</a></footer>
</body></html>'''
page = page.replace('SCHEMA', schema).replace('CARDS', cards).replace('TRANSCRIPT', ''.join(transcript)).replace('SOURCES', sources)
(HERE / 'index.html').write_text(page)
print(json.dumps({'lessons': len(lessons), 'minutes': 45, 'generated': ['index.html', 'course-data.js', 'claude-basics-handout.md', 'fictional-activity.txt']}))

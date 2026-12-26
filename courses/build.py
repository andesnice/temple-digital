"""Build the free-course catalogue and original lessons using the existing player.

Run from any directory: python3 courses/build.py. No network or dependencies.
The earlier Claude and AI course generators/content remain independently owned.
"""
import html
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
BASE = 'https://andesnice.github.io/temple-digital'
esc = html.escape


def block(kind, data, key):
    return {'id': key, 'type': kind, 'settings': {}, 'data': data}


def exercise(lesson):
    return ('<div class="prompt-card"><div class="prompt-top"><strong>動手練習 · 可複製</strong>'
            '<button type="button" class="copy-prompt">複製練習內容</button></div>'
            '<pre tabindex="0">' + esc(lesson['exercise']) + '</pre>'
            '<span class="copy-status" role="status"></span></div>')


def explanation(lesson):
    parts = ['<section class="okr-explanation"><h4>' + esc(v['title']) + '</h4><p>' + esc(v['text']) + '</p></section>' for v in lesson.get('story', [])]
    pic = lesson.get('image')
    if pic:
        figure = '<figure class="okr-figure"><img loading="lazy" src="' + esc(pic['src'], quote=True) + '" width="' + str(pic['width']) + '" height="' + str(pic['height']) + '" alt="' + esc(pic['alt'], quote=True) + '"><figcaption>' + esc(pic['caption']) + '</figcaption></figure>'
        if parts:
            index = pic.get('beside_story', 0)
            assert 0 <= index < len(parts)
            parts[index] = '<div class="okr-illustrated">' + parts[index] + figure + '</div>'
        else:
            parts.append(figure)
    return ''.join(parts)


def visual_guide(data):
    g = data['guide']
    cards = ''.join('<li class="okr-story-card" data-okr-card="' + str(i) + '"><span class="okr-label">' + esc(v['label']) + '</span><h3>' + esc(v['title']) + '</h3><p>' + esc(v['text']) + '</p></li>' for i, v in enumerate(g['cards']))
    buttons = ''.join('<button type="button" data-okr-step="' + str(i) + '" aria-pressed="false">' + str(i + 1) + ' ' + esc(v['label'].split('｜')[0]) + '</button>' for i, v in enumerate(g['cards']))
    dots = ''.join('<span class="okr-person' + (' is-counted' if i < g['current'] else '') + '" aria-hidden="true"></span>' for i in range(g['total']))
    return f'''<section class="okr-guide" id="okr-story" aria-labelledby="okr-story-title"><p class="eyebrow">A STORY, NOT A SPREADSHEET</p><h2 id="okr-story-title">{esc(g['title'])}</h2><p class="okr-intro">{esc(g['intro'])}</p>
<div class="okr-demo" data-okr-demo><div class="okr-controls" hidden><button type="button" data-okr-play>播放四個步驟</button><button type="button" data-okr-stop disabled>暫停</button><div class="okr-step-buttons" role="group" aria-label="選擇故事步驟">{buttons}</div></div><p class="okr-motion-note">動畫需按播放才開始，也能直接點步驟；四個步驟的文字一直都在下方。</p><div class="okr-track" aria-hidden="true"><span class="okr-station">1</span><span class="okr-station">2</span><span class="okr-station">3</span><span class="okr-station">4</span><span class="okr-token"></span></div><p class="okr-announcement" data-okr-announcement role="status" aria-live="polite">第 1 步：{esc(g["cards"][0]["title"])}</p><ol class="okr-story-grid">{cards}</ol></div>
<section class="okr-counter" aria-labelledby="okr-counter-title"><h3 id="okr-counter-title">{esc(g['slider_title'])}</h3><p>{esc(g['slider_intro'])}</p><div class="okr-range-controls" hidden><label for="okr-people">這週能自己完成的人數（同一組 20 人）</label><input id="okr-people" data-baseline="{g['baseline']}" data-target="{g['target']}" type="range" min="0" max="{g['total']}" value="{g['current']}" step="1"><p class="okr-range-help">可拖曳，也可用鍵盤方向鍵調整。以下只演示 KR1，不會替真實活動填資料。</p></div><div class="okr-people" aria-hidden="true">{dots}</div><p class="okr-result" data-okr-result role="status" aria-live="polite">本週 12／20 人能自己完成；比原本多 4 人，距離目標還差 4 人。</p><div class="okr-reference"><span>原本：8 人</span><span>期末目標：至少 16 人</span><span>總人數：20 人</span></div><p>深綠色圓點代表這週能獨立完成的人，空心圓點代表仍需協助的人。這是虛構示意，不是本站蒐集的學員資料。</p></section><p class="okr-summary">{esc(g['summary'])}</p></section>'''


def head(title, description, path, extra=''):
    title, description, url = esc(title), esc(description), BASE + '/courses/' + path
    return f'''<!doctype html><html lang="zh-Hant"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>{title}｜鵬遊免費課程</title>
<meta name="description" content="{description}"><link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:title" content="{title}｜鵬遊">
<meta property="og:description" content="{description}"><meta property="og:url" content="{url}">
<meta property="og:image" content="{BASE}/assets/share-card.png"><meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}｜鵬遊"><meta name="twitter:description" content="{description}">
<meta name="twitter:image" content="{BASE}/assets/share-card.png">{extra}</head>'''


def build_course(entry):
    slug = entry['slug']
    dest = HERE / slug
    data = json.loads((dest / 'course-source.json').read_text())
    assert data['id'] == 'pangyou-' + slug + '-v1'
    minutes = sum(l['minutes'] for l in data['lessons'])
    assert len(data['lessons']) == 4 and minutes == entry['minutes']
    lessons, transcript = [], []
    handout = ['# ' + data['title'], data['description'], data['notice'],
               '互動版：https://pangyou.xyz/courses/' + slug + '/',
               '本課案例為虛構；實作在自己的空白練習頁或紙上進行。']
    for n, lesson in enumerate(data['lessons'], 1):
        key, q = lesson['id'], lesson['practice']
        assert 0 <= q['answer'] < len(q['options'])
        content = [
            block('note', {'variant': 'tip', 'title': '這一課只記一件事', 'text': lesson['point']}, key + '-point'),
            block('heading', {'level': 2, 'text': '現在做'}, key + '-action-title'),
            block('paragraph', {'html': '<p>' + esc(lesson['action']) + '</p>'}, key + '-action'),
            block('list', {'ordered': True, 'items': lesson['steps']}, key + '-steps'),
            block('paragraph', {'html': exercise(lesson)}, key + '-exercise'),
            block('paragraph', {'html': '<details class="course-detail"><summary>看示意與說明</summary><p>' + esc(lesson['example']) + '</p></details>'}, key + '-example'),
            block('note', {'variant': 'note', 'title': '完成檢查', 'text': lesson['check']}, key + '-check'),
            block('paragraph', {'html': '<p>' + esc(lesson['takeaway']) + '</p>'}, key + '-takeaway'),
            block('heading', {'level': 2, 'text': '一題練習 · 可略過'}, key + '-quiz-title'),
            block('quiz', {'showAnswers': True, 'shuffleOptions': True, 'passingScore': 100,
                'questions': [{'id': key + '-q', 'type': 'single', 'prompt': q['prompt'], 'feedback': q['feedback'],
                'options': [{'id': key + '-o' + str(i), 'text': t, 'correct': i == q['answer']} for i, t in enumerate(q['options'])]}]}, key + '-quiz')]
        if explanation(lesson):
            content.insert(1, block('paragraph', {'html': explanation(lesson)}, key + '-explanation'))
        lessons.append({'id': key, 'title': lesson['title'], 'status': 'published', 'blocks': content})
        transcript.append(f'<article id="reading-{n}"><h3>{n:02d} · {esc(lesson["title"])}</h3><p><strong>{esc(lesson["point"])}</strong></p>' + explanation(lesson) + f'<p>{esc(lesson["action"])}</p><ol>'
            + ''.join('<li>' + esc(v) + '</li>' for v in lesson['steps']) + '</ol>' + exercise(lesson)
            + '<p>' + esc(lesson['example']) + '</p><p class="check"><strong>完成檢查：</strong>' + esc(lesson['check']) + '</p><p>' + esc(lesson['takeaway']) + '</p>'
            + '<details><summary>自我檢查：' + esc(q['prompt']) + '</summary><p>' + esc(q['options'][q['answer']]) + '</p><p>' + esc(q['feedback']) + '</p></details></article>')
        handout += [f'## {n}. {lesson["title"]}（{lesson["minutes"]} 分鐘）', lesson['point'], *[('### ' + v['title'] + '\n\n' + v['text']) for v in lesson.get('story', [])], *(['![' + lesson['image']['alt'] + '](' + lesson['image']['src'] + ')\n\n' + lesson['image']['caption']] if lesson.get('image') else []), '操作：' + lesson['action'],
            *[f'{i}. {v}' for i, v in enumerate(lesson['steps'], 1)], '### 練習內容\n```text\n' + lesson['exercise'] + '\n```',
            '示意：' + lesson['example'], '完成檢查：' + lesson['check'], lesson['takeaway'], '自我檢查：' + q['prompt'],
            '參考答案：' + q['options'][q['answer']], q['feedback']]
    course = {'id': data['id'], 'title': data['title'], 'description': data['description'], 'theme': 'forest',
        'settings': {'completion': 'view', 'scored': False, 'navigation': 'free', 'playerLanguage': 'zh-TW', 'contentLanguage': 'zh-TW',
            'contentWidth': 'standard', 'showProgress': True, 'blockAnimation': 'none', 'lessonTransition': 'none',
            'finishMessage': data['finish'] + ' 閱讀進度不代表實作通過，也不是正式考試或證書。'},
        'intro': {'enabled': True, 'layout': 'minimal', 'showOutline': True, 'eyebrow': '鵬遊 · 免費新手課程'},
        'courseWording': {'zh-TW': {'exitedText': '本次閱讀已結束。', 'answerSaved': '練習已記錄於本頁。',
            'yourScore': '本題練習：{s}%', 'passed': '答對了', 'failed': '再想一下'}}, 'lessons': lessons}
    (dest / 'course-data.js').write_text('window.__SCORMLY_COURSE__ = ' + json.dumps(course, ensure_ascii=False, indent=2) + ';\n')
    sources = ''.join('<li><a target="_blank" rel="noopener noreferrer" href="' + esc(s['url'], quote=True) + '">' + esc(s['title']) + '</a></li>' for s in data['sources'])
    handout += ['## 來源與延伸閱讀', *['- [' + s['title'] + '](' + s['url'] + ')' for s in data['sources']]]
    (dest / 'handout.md').write_text('\n\n'.join(handout) + '\n')
    cards = ''.join(f'<li><span class="number">{n:02d}</span><div><h3>{esc(l["title"])}</h3><p>{esc(l["point"])}</p></div><span class="duration">{l["minutes"]} 分</span></li>' for n, l in enumerate(data['lessons'], 1))
    schema = json.dumps({'@context': 'https://schema.org', '@type': 'Course', 'name': data['title'], 'description': data['description'],
        'url': BASE + '/courses/' + slug + '/', 'inLanguage': 'zh-Hant', 'provider': {'@type': 'Person', 'name': '韋銘'},
        'timeRequired': f'PT{minutes}M', 'isAccessibleForFree': True}, ensure_ascii=False).replace('<', '\\u003c')
    extra = '''<link rel="stylesheet" href="../claude-basics/player/player.css"><link rel="stylesheet" href="../claude-basics/course.css">
<script defer src="course-data.js"></script><script defer src="../claude-basics/local-runtime.js"></script>
<script defer src="../claude-basics/player/scorm.js"></script><script defer src="../claude-basics/player/player.js"></script><script defer src="../claude-basics/page.js"></script>'''
    if data.get('article_first'):
        extra += '<link rel="stylesheet" href="guide.css"><script defer src="guide.js"></script>'
    page = head(data['title'], data['description'], slug + '/', extra + '<script type="application/ld+json">' + schema + '</script>')
    page += f'''<body data-course-key="pangyou:{slug}:v1" data-copy-label="已複製練習內容，可以貼到自己的練習頁。">
<header class="site-bar"><a class="wordmark" href="../../">鵬遊<span>／學習小站</span></a><nav aria-label="網站導覽"><a href="../">免費課程</a><a href="../../notes/">實作筆記</a><button id="overview-button" type="button" hidden>課程總覽</button></nav></header>
<div id="storage-warning" class="storage-warning" role="status" hidden>這個瀏覽器目前不能保存進度；仍可閱讀與練習，但重新整理後可能需要重來。</div>
<main id="overview"><section class="course-hero"><div><p class="eyebrow">FREE / FIRST STEPS</p><h1>{esc(data['title'])}</h1><p class="subtitle">{esc(data['subtitle'])}</p><p class="hero-description">{esc(data['description'])}</p><div class="facts"><span>{minutes} 分鐘</span><span>4 個單元</span><span>免費自學</span></div><a class="primary start-learning" href="#transcript">開始第一課 ↗</a><p class="start-note">{esc(data['prerequisite'])}</p></div>
<aside class="outcome"><span class="mini-label">課後帶走</span><h2>{esc(data['outcome'])}</h2><ol>''' + ''.join(f'<li><span>{i:02d}</span> {esc(v)}</li>' for i, v in enumerate(data['deliverables'], 1)) + '''</ol></aside></section>
<section class="course-map" aria-labelledby="map-title"><div class="section-heading"><p class="eyebrow">YOUR LEARNING PATH</p><h2 id="map-title">四步，做完一件小事。</h2><p>先在練習區操作，再帶回自己的工作。</p></div><ol class="lesson-list">''' + cards + '''</ol><div class="resource-links"><a href="handout.md" download>下載完整講義 ↓</a><a href="../">查看所有免費課程 →</a></div></section>
<section class="reading"><details id="transcript"><summary>想先看內容？展開完整文字版</summary><p>不開 JavaScript 也能閱讀下方四課。</p>''' + ''.join(transcript) + '''</details></section>
<section class="course-info"><details><summary>進度怎麼保存？</summary><p>閱讀位置與練習回饋只存在目前瀏覽器，各課分開保存，不上傳、不跨裝置同步。清除網站資料或離開私密視窗後，紀錄可能消失。播放器會記住瀏覽器的無障礙偏好。</p><p>閱讀完成不是實作驗收或可信成績；練習答案公開，沒有會員、正式考試或證書。</p><button id="reset-progress" type="button" hidden>清除此課的閱讀進度</button></details><details><summary>教材來源與開源授權</summary><p>''' + esc(data['notice']) + '''</p><p>內容核對日期：2026-12-26。教學情境與練習由鵬遊自行編寫，工具介面與功能以當時帳號為準；免費指本站教材，不代表第三方所有方案免費。</p><ul>''' + sources + '''</ul><p>互動版沿用 Training-System 所整合的 Scormly 播放器，未部署其學員後台。</p><p><a href="../claude-basics/THIRD-PARTY.txt">開源來源、固定版本與完整 MIT 授權</a></p></details></section>
<noscript><p class="no-script">目前 JavaScript 未啟用：請展開完整文字版，或下載講義學習。</p></noscript></main>
<section id="classroom" hidden aria-label="互動學習區"><p class="learning-note">''' + esc(data['learning_note']) + ''' 練習不計正式成績；本站不會讀取或修改你的工作空間。</p><div id="app"></div></section>
<footer class="site-footer"><a href="../">← 免費課程</a><span>鵬遊 · 把工具用成自己的方法。</span><a href="../../">個人網站</a></footer></body></html>'''
    if data.get('article_first'):
        page = page.replace('<a class="primary start-learning" href="#transcript">開始第一課 ↗</a>', '<a class="primary" href="#okr-story">從圖解開始看 ↓</a>')
        page = page.replace('<section class="course-map"', visual_guide(data) + '<section class="course-map"', 1)
        page = page.replace('<details id="transcript"><summary>想先看內容？展開完整文字版</summary><p>不開 JavaScript 也能閱讀下方四課。</p>', '<details id="transcript" open><summary>完整白話文章 · 預設展開</summary><p>直接從頭往下讀就好，不用先進播放器。四段共用同一個例子。</p>')
        page = page.replace('<a href="handout.md" download>', '<a class="start-learning" href="#transcript">想分課練習？進入互動版 →</a><a href="handout.md" download>', 1)
        page = page.replace('請展開完整文字版，或下載講義學習。', '完整白話文章與圖解已展開，也可下載講義學習。')
        page = page.replace('<body data-course-key=', '<body class="okr-article-page" data-course-key=', 1)
    (dest / 'index.html').write_text(page)


def main():
    catalog = json.loads((HERE / 'catalog.json').read_text())
    assert len({c['slug'] for c in catalog}) == len(catalog)
    for entry in catalog:
        if entry.get('generated'):
            build_course(entry)
    cards = ''.join(f'<a class="catalog-card" href="{esc(c["slug"])}/"><span class="mini-label">{esc(c["tag"])}</span><h3>{esc(c["title"])}</h3><p>{esc(c["description"])}</p><p class="catalog-meta">{c["minutes"]} 分鐘 · {c["lessons"]} 個單元</p><strong>開始學習 →</strong></a>' for c in catalog)
    page = head('免費課程', 'Notion、Claude AI、OKR、PARA 與 AI 基礎實作。繁體中文新手課程，免註冊閱讀，含練習與可下載講義。', '', '<link rel="stylesheet" href="claude-basics/course.css"><link rel="stylesheet" href="catalog.css">')
    page += '''<body><header class="site-bar"><a class="wordmark" href="../">鵬遊<span>／免費課程</span></a><nav aria-label="網站導覽"><a href="../notes/">實作筆記</a><a href="../talks/">分享會</a></nav></header><main class="catalog"><section class="catalog-intro"><p class="eyebrow">FREE COURSES</p><h1>免費課程</h1><p class="subtitle">少一點術語，多完成一件小事。</p><p>全部開放閱讀，不用在本站註冊。依你的需求選一堂，不必一次學完。</p><p class="start-note">本站教材免費；使用 Notion 或 Claude 實作時，須自備帳號，第三方方案與額度另計。</p></section><section aria-labelledby="beginner-title"><h2 id="beginner-title">新手課程</h2><p>從零開始，一步一步跟著做。每堂都有操作方向、完成檢查與完整講義。</p><div class="catalog-grid">''' + cards + '''</div></section><section class="catalog-path"><h2>不知道從哪堂開始？</h2><ol><li>想整理日常工作：Notion → PARA。</li><li>想知道忙碌有沒有成果：OKR → Notion。</li><li>想先用 AI 完成一件事：Claude 入門 → AI 基礎實作。</li></ol><p>這是自學順序建議，不是必修或認證。閱讀進度僅保存在當前瀏覽器；AI 基礎實作課的暫存練習重新整理會清除。</p></section></main><footer class="site-footer"><a href="../">← 個人網站</a><span>鵬遊 · 免費自學，持續實作。</span><a href="../notes/">實作筆記</a></footer></body></html>'''
    (HERE / 'index.html').write_text(page)
    print(json.dumps({'catalog_courses': len(catalog), 'new_courses': sum(bool(c.get('generated')) for c in catalog)}, ensure_ascii=False))


if __name__ == '__main__':
    main()

(() => {
  'use strict';
  const grid = document.getElementById('public-projects-grid');
  const message = document.getElementById('public-projects-message');
  const retry = document.getElementById('public-projects-retry');
  let loading = false;
  async function loadPublicProjects() {
    if (loading) return;
    loading = true;
    grid.replaceChildren();
    grid.hidden = true;
    message.hidden = false;
    message.textContent = '正在讀取公開專案…';
    retry.hidden = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch('https://zero-n8n.duckdns.org/webhook/personal-site-projects-v1', {
        cache: 'no-store', headers: { Accept: 'application/json' }, signal: controller.signal
      });
      if (!response.ok) throw new Error('Project feed unavailable');
      const data = await response.json();
      if (!Array.isArray(data.projects)) throw new Error('Invalid project feed');
      const cards = document.createDocumentFragment();
      for (const item of data.projects) {
        if (!item || typeof item.title !== 'string' || !item.title.trim()) continue;
        const card = document.createElement('article'); card.className = 'work-card';
        if (typeof item.category === 'string' && item.category.trim()) {
          const tag = document.createElement('span'); tag.className = 'recent-date'; tag.textContent = item.category; card.append(tag);
        }
        const title = document.createElement('h3'); title.textContent = item.title; card.append(title);
        if (typeof item.summary === 'string' && item.summary.trim()) {
          const summary = document.createElement('p'); summary.textContent = item.summary; card.append(summary);
        }
        if (typeof item.url === 'string') {
          try {
            const url = new URL(item.url);
            if (['https:', 'http:'].includes(url.protocol)) {
              const link = document.createElement('a'); link.className = 'project-link'; link.href = url.href;
              link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = '查看專案 →'; card.append(link);
            }
          } catch { /* Missing or invalid links do not prevent a readable card. */ }
        }
        cards.append(card);
      }
      grid.replaceChildren(cards);
      if (grid.children.length) { grid.hidden = false; message.hidden = true; }
      else message.textContent = '目前尚無公開專案。你仍可閱讀上方工作流程案例與實作筆記。';
    } catch {
      grid.replaceChildren(); grid.hidden = true;
      message.textContent = '即時清單暫時無法載入；你仍可閱讀上方工作流程案例，或重新載入專案。';
      retry.hidden = false;
    } finally {
      clearTimeout(timeout); loading = false;
    }
  }
  retry.addEventListener('click', loadPublicProjects);
  loadPublicProjects();
})();

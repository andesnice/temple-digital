(() => {
  'use strict';
  // Fictional, in-memory interaction only. No network, storage, accounts or real payment.
  const form = document.getElementById('registration-demo-form');
  const plan = document.getElementById('demo-plan');
  const quantity = document.getElementById('demo-quantity');
  const filter = document.getElementById('demo-filter');
  const records = document.getElementById('demo-records');
  const status = document.getElementById('registration-status');
  const add = document.getElementById('demo-add');
  let entries = [];
  const money = n => 'NT$' + n.toLocaleString('en-US');
  function renderEntries() {
    document.getElementById('demo-count').textContent = entries.length;
    document.getElementById('demo-total').textContent = money(entries.reduce((sum, e) => sum + e.total, 0));
    document.getElementById('demo-confirmed').textContent = money(entries.filter(e => e.confirmed).reduce((sum, e) => sum + e.total, 0));
    add.disabled = entries.length >= 10;
    const visible = entries.filter(e => filter.value === 'all' || (filter.value === 'confirmed' ? e.confirmed : !e.confirmed));
    const fragment = document.createDocumentFragment();
    for (const entry of visible) {
      const row = document.createElement('li');
      const detail = document.createElement('div');
      const title = document.createElement('b'); title.textContent = entry.label + ' · ' + money(entry.total);
      const sub = document.createElement('small'); sub.textContent = '範例 ' + String(entry.id).padStart(2, '0') + ' / ' + entry.quantity + ' 份 / ' + (entry.confirmed ? '已核對' : '待核對');
      detail.append(title, sub);
      const button = document.createElement('button'); button.type = 'button';
      button.className = entry.confirmed ? 'confirmed' : '';
      button.textContent = entry.confirmed ? '取消核對' : '標記核對';
      button.setAttribute('aria-label', button.textContent + '範例 ' + String(entry.id).padStart(2, '0'));
      button.addEventListener('click', () => {
        entry.confirmed = !entry.confirmed;
        const message = '範例 ' + String(entry.id).padStart(2, '0') + (entry.confirmed ? ' 已標記核對。這只是示範，沒有付款或入帳。' : ' 已取消核對。');
        renderEntries(); status.textContent = message;
        const next = [...records.querySelectorAll('button')].find(b => b.getAttribute('aria-label').endsWith(String(entry.id).padStart(2, '0')));
        (next || filter).focus();
      });
      row.append(detail, button); fragment.append(row);
    }
    if (!visible.length) {
      const empty = document.createElement('li'); empty.className = 'demo-empty';
      empty.textContent = entries.length ? '這個分類目前沒有範例紀錄。' : '新增一筆範例，這裡會出現金額與核對按鈕。'; fragment.append(empty);
    }
    records.replaceChildren(fragment);
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (entries.length >= 10) return;
    const unit = Number(plan.value), count = Number(quantity.value);
    if (![500, 800].includes(unit) || ![1, 2, 3].includes(count)) return;
    entries.push({id: entries.length + 1, label: unit === 500 ? '方案 A' : '方案 B', quantity: count, total: unit * count, confirmed: false});
    filter.value = 'all'; renderEntries();
    status.textContent = entries.length === 10 ? '已新增 10 筆範例；可重設後繼續體驗。' : '已新增一筆虛構報名，試試「標記核對」或篩選待核對項目。';
    if (add.disabled) document.getElementById('demo-reset-registration').focus();
  });
  filter.addEventListener('change', renderEntries);
  document.getElementById('demo-reset-registration').addEventListener('click', () => {
    entries = []; filter.value = 'all'; plan.value = '500'; quantity.value = '1'; renderEntries();
    status.textContent = '報名示範已重設，沒有保存任何資料。'; add.focus();
  });
  const tasks = [...document.querySelectorAll('[data-demo-task]')].map(row => ({row, state: 0}));
  const labels = ['待處理', '處理中', '待檢核', '已完成'];
  const actions = ['開始處理', '送交檢核', '確認完成', '已完成'];
  function renderTasks() {
    const complete = tasks.filter(t => t.state === 3).length;
    document.getElementById('demo-task-count').textContent = complete + ' / 3';
    document.getElementById('demo-task-progress').value = complete;
    for (const task of tasks) {
      const state = task.row.querySelector('.task-state'), button = task.row.querySelector('button');
      state.textContent = labels[task.state]; state.classList.toggle('done', task.state === 3);
      button.textContent = actions[task.state]; button.disabled = task.state === 3;
      button.setAttribute('aria-label', actions[task.state] + '：' + task.row.querySelector('h4').textContent);
    }
  }
  for (const task of tasks) task.row.querySelector('button').addEventListener('click', () => {
    if (task.state >= 3) return;
    task.state++; renderTasks();
    document.getElementById('tasks-status').textContent = task.row.querySelector('h4').textContent + '：' + labels[task.state] + (task.state === 2 ? '。尚未檢核完成，不計入完成數。' : '。');
    if (task.state === 3) {
      const next = tasks.find(t => t.state < 3);
      (next ? next.row.querySelector('button') : document.getElementById('demo-reset-tasks')).focus();
    }
  });
  document.getElementById('demo-reset-tasks').addEventListener('click', () => {
    tasks.forEach(t => { t.state = 0; }); renderTasks();
    document.getElementById('tasks-status').textContent = '派工示範已重設。回報後仍要檢核，才算完成。'; tasks[0].row.querySelector('button').focus();
  });
  for (const control of document.querySelectorAll('#demo select, #demo-reset-registration, #demo-reset-tasks')) control.disabled = false;
  renderEntries(); renderTasks();
})();

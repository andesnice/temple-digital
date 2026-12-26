/* Local teaching visuals only: no network, storage, or automatic playback. */
(() => {
  'use strict';
  const demo = document.querySelector('[data-okr-demo]');
  if (!demo) return;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = [...demo.querySelectorAll('[data-okr-step]')];
  const cards = [...demo.querySelectorAll('[data-okr-card]')];
  const play = demo.querySelector('[data-okr-play]');
  const stop = demo.querySelector('[data-okr-stop]');
  const message = demo.querySelector('[data-okr-announcement]');
  let step = 0;
  let timer = null;
  let playing = false;
  function select(index, announce = true) {
    step = index;
    demo.style.setProperty('--okr-step', index);
    cards.forEach((card, i) => card.classList.toggle('is-active', i === index));
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    if (announce) message.textContent = `第 ${index + 1} 步：${cards[index].querySelector('h3').textContent}`;
  }
  function pause() {
    clearTimeout(timer);
    timer = null;
    playing = false;
    stop.disabled = true;
    play.textContent = preference.matches ? '逐步看下一步' : (step === 3 ? '重播四個步驟' : '從這步播放');
  }
  function advance() {
    timer = window.setTimeout(() => {
      if (!playing) return;
      if (step === cards.length - 1) { pause(); return; }
      select(step + 1);
      advance();
    }, 1600);
  }
  play.addEventListener('click', () => {
    if (preference.matches) { pause(); select((step + 1) % cards.length); return; }
    pause();
    if (step === cards.length - 1) select(0);
    else select(step);
    playing = true;
    stop.disabled = false;
    play.textContent = '重新播放';
    advance();
  });
  stop.addEventListener('click', pause);
  buttons.forEach((button, index) => button.addEventListener('click', () => { pause(); select(index); }));
  preference.addEventListener('change', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  select(0);
  if (preference.matches) pause();
  demo.querySelector('.okr-controls').hidden = false;

  const input = document.querySelector('#okr-people');
  const result = document.querySelector('[data-okr-result]');
  const dots = [...document.querySelectorAll('.okr-person')];
  const baseline = Number(input.dataset.baseline);
  const target = Number(input.dataset.target);
  const total = Number(input.max);
  function updateCount() {
    const count = Number(input.value);
    const difference = count - baseline;
    const change = difference === 0 ? '和原本相同' : `比原本${difference > 0 ? '多' : '少'} ${Math.abs(difference)} 人`;
    const remaining = count < target ? `距離目標還差 ${target - count} 人` : '已達到這項人數目標，仍需確認完成判準一致';
    input.setAttribute('aria-valuetext', `${count} 人，共 ${total} 人`);
    dots.forEach((dot, i) => dot.classList.toggle('is-counted', i < count));
    result.textContent = `本週 ${count}／${total} 人能自己完成；${change}，${remaining}。`;
  }
  input.addEventListener('input', updateCount);
  updateCount();
  document.querySelector('.okr-range-controls').hidden = false;
})();

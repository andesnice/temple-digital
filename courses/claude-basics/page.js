(function () {
  'use strict';
  var overview = document.getElementById('overview');
  var classroom = document.getElementById('classroom');
  var back = document.getElementById('overview-button');
  function openCourse() {
    if (!window.SCORM || !document.querySelector('#app .player-body')) return;
    overview.hidden = true;
    classroom.hidden = false;
    back.hidden = false;
    history.replaceState(null, '', '#learn');
    var start = document.querySelector('#app .sc-intro-start');
    if (start) start.click();
    else {
      var heading = document.querySelector('#app h1');
      if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus(); }
    }
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('.start-learning').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (window.SCORM && document.querySelector('#app .player-body')) { event.preventDefault(); openCourse(); }
      else document.getElementById('transcript').open = true;
    });
  });
  back.addEventListener('click', function () {
    overview.hidden = false; classroom.hidden = true; back.hidden = true;
    history.replaceState(null, '', location.pathname);
    document.querySelector('.start-learning').focus();
    window.scrollTo(0, 0);
  });
  document.addEventListener('click', async function (event) {
    var button = event.target.closest('.copy-prompt');
    if (!button) return;
    var card = button.closest('.prompt-card');
    var pre = card.querySelector('pre');
    var status = card.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText(pre.textContent);
      status.textContent = document.body.getAttribute('data-copy-label') || '已複製，可以貼到你自己的 Claude 對話。';
    } catch (_) {
      var range = document.createRange(); range.selectNodeContents(pre);
      var selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
      status.textContent = '無法自動複製，已選取文字；請手動複製。';
    }
  });
  var reset = document.getElementById('reset-progress');
  reset.hidden = false;
  reset.addEventListener('click', function () {
    if (!window.confirm('清除這個瀏覽器中，此課程的閱讀進度？其他網站資料不會被清除。')) return;
    if (window.PangyouCourseStorage.reset()) {
      // Existing player unload handlers would rewrite the old state. Navigate with
      // a one-time reset flag; clear that precise key before the player starts.
      location.replace(location.pathname + '?reset-course=1');
    }
  });
  if (location.hash === '#learn') openCourse();
}());

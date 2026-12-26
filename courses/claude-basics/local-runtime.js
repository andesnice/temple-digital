/* A local-only reading adapter, not a server LMS or trusted assessment record. */
(function () {
  'use strict';
  var KEY = document.body.getAttribute('data-course-key') || 'pangyou:claude-basics:v1';
  if (!/^pangyou:[a-z0-9-]+:v1$/.test(KEY)) throw new Error('Invalid course storage key');
  var values = Object.create(null);
  var started = false;
  var storageOK = true;
  var error = '0';
  function warn() {
    storageOK = false;
    var el = document.getElementById('storage-warning');
    if (el) el.hidden = false;
  }
  function valid(key, value) {
    return typeof key === 'string' && /^cmi\.[A-Za-z0-9_.]+$/.test(key) && key.length < 150
      && typeof value === 'string' && value.length <= 64000;
  }
  try {
    var params = new URLSearchParams(location.search);
    if (params.get('reset-course') === '1') {
      localStorage.removeItem(KEY);
      params.delete('reset-course');
      history.replaceState(null, '', location.pathname + (params.size ? '?' + params.toString() : ''));
    }
    var raw = localStorage.getItem(KEY);
    if (raw && raw.length < 300000) {
      var saved = JSON.parse(raw);
      if (saved.version === 1 && saved.values && typeof saved.values === 'object' && !Array.isArray(saved.values)) {
        Object.keys(saved.values).slice(0, 256).forEach(function (key) {
          if (valid(key, saved.values[key])) values[key] = saved.values[key];
        });
      }
    }
    // Probe only this course's key. Never clear the origin's other data.
    localStorage.setItem(KEY, JSON.stringify({ version: 1, values: values }));
  } catch (_) { warn(); }
  var defaults = {
    'cmi.learner_id': 'local-reader', 'cmi.learner_name': '', 'cmi.mode': 'normal',
    'cmi.entry': values['cmi.suspend_data'] ? 'resume' : 'ab-initio',
    'cmi.completion_status': 'incomplete', 'cmi.success_status': 'unknown',
    'cmi.learner_preference.language': 'zh-TW', 'cmi.learner_preference.audio_captioning': '0'
  };
  function persist() {
    if (storageOK) {
      try { localStorage.setItem(KEY, JSON.stringify({ version: 1, values: values })); }
      catch (_) { warn(); }
    }
    // The current-page record remains available when persistent storage is blocked.
    return 'true';
  }
  window.API_1484_11 = {
    Initialize: function () { started = true; error = '0'; return 'true'; },
    GetValue: function (key) {
      error = '0';
      if (Object.prototype.hasOwnProperty.call(values, key)) return values[key];
      if (Object.prototype.hasOwnProperty.call(defaults, key)) return defaults[key];
      if (typeof key === 'string' && key.endsWith('._count')) {
        var prefix = key.slice(0, -7) + '.';
        var count = 0;
        Object.keys(values).forEach(function (name) {
          if (!name.startsWith(prefix)) return;
          var index = Number(name.slice(prefix.length).split('.')[0]);
          if (Number.isInteger(index) && index >= 0) count = Math.max(count, index + 1);
        });
        return String(count);
      }
      return '';
    },
    SetValue: function (key, value) {
      value = String(value);
      if (!started || !valid(key, value) || (!Object.prototype.hasOwnProperty.call(values, key) && Object.keys(values).length >= 256)) {
        error = '406'; return 'false';
      }
      values[key] = value; error = '0'; return 'true';
    },
    Commit: function () { error = '0'; return persist(); },
    Terminate: function () { persist(); started = false; error = '0'; return 'true'; },
    GetLastError: function () { return error; },
    GetErrorString: function (code) { return code === '0' ? 'No error' : 'Invalid local reading value'; },
    GetDiagnostic: function () { return 'Local browser reading record only'; }
  };
  window.PangyouCourseStorage = {
    key: KEY,
    reset: function () {
      try { localStorage.removeItem(KEY); return true; }
      catch (_) { warn(); return false; }
    }
  };
}());
